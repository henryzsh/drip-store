const { api, criarUsuario } = require('./ajuda');

test('bloqueia o login depois de 10 erros, sem contar os acertos', async () => {
  const u = await criarUsuario();
  const entrar = async (password) => (await api.post('/v1/user/token').send({ email: u.email, password })).status;
  for (let i = 0; i < 12; i++) expect(await entrar(u.password)).toBe(200);
  for (let i = 0; i < 10; i++) expect(await entrar('errada')).toBe(400);
  expect(await entrar('errada')).toBe(429);
  expect(await entrar(u.password)).toBe(429);
});

test('bloqueia o cadastro depois de 20 tentativas, contando os erros', async () => {
  const cadastrar = async (email) =>
    (await api.post('/v1/user').send({ firstname: 'A', surname: 'B', email, password: '123@123', confirmPassword: '123@123' })).status;
  expect(await cadastrar('conta@mail.com')).toBe(201);
  for (let i = 0; i < 19; i++) expect(await cadastrar('conta@mail.com')).toBe(400);
  expect(await cadastrar('outra@mail.com')).toBe(429);
});

test('bloqueia a edição da conta depois de 20 tentativas', async () => {
  const u = await criarUsuario();
  const tentar = async () => (await api.put(`/v1/user/${u.id}`).set(u.auth).send({ email: 'novo@mail.com', currentPassword: 'errada' })).status;
  for (let i = 0; i < 20; i++) expect(await tentar()).toBe(400);
  expect(await tentar()).toBe(429);
});

test('bloqueia mais de 100 buscas por minuto', async () => {
  const buscar = async () => (await api.get('/v1/category/search')).status;
  for (let i = 0; i < 100; i++) expect(await buscar()).toBe(200);
  expect(await buscar()).toBe(429);
});

test('bloqueia pedidos da mesma conta depois de 20 tentativas', async () => {
  const [ana, bia] = [await criarUsuario(), await criarUsuario()];
  const pedir = async ({ auth }) => (await api.post('/v1/order').set(auth).send({})).status;
  for (let i = 0; i < 20; i++) expect(await pedir(ana)).toBe(400);
  expect(await pedir(ana)).toBe(429);
  expect(await pedir(bia)).toBe(400);
});
