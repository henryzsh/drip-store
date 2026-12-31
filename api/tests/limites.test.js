const { api, criarUsuario } = require('./ajuda');

test('bloqueia o login depois de 10 erros, sem contar os acertos', async () => {
  const u = await criarUsuario();
  const entrar = async (password) => (await api.post('/v1/user/token').send({ email: u.email, password })).status;
  for (let i = 0; i < 12; i++) expect(await entrar(u.password)).toBe(200);
  for (let i = 0; i < 10; i++) expect(await entrar('errada')).toBe(400);
  expect(await entrar('errada')).toBe(429);
  expect(await entrar(u.password)).toBe(429);
});

test('bloqueia o cadastro depois de 10 contas criadas, sem contar os erros', async () => {
  const cadastrar = async (email) =>
    (await api.post('/v1/user').send({ firstname: 'A', surname: 'B', email, password: '123@123', confirmPassword: '123@123' })).status;
  for (let i = 0; i < 12; i++) expect(await cadastrar('invalido')).toBe(400);
  for (let i = 0; i < 10; i++) expect(await cadastrar(`conta${i}@mail.com`)).toBe(201);
  expect(await cadastrar('demais@mail.com')).toBe(429);
});
