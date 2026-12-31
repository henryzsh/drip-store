const { api, customer, login, prepare, close } = require('./helpers');

let maria;
let admin;

beforeAll(async () => ({ maria, admin } = await prepare()));
afterAll(close);

test('a página inicial responde', async () => {
  const { body } = await api.get('/').expect(200);
  expect(body).toEqual({ message: 'Bem-vindo' });
});

test('o cadastro nunca devolve a senha nem aceita virar administrador', async () => {
  const { body } = await api.post('/v1/user').send({ ...customer, email: 'Joao@Example.com', is_admin: true }).expect(201);
  expect(body).toMatchObject({ firstname: 'Maria', email: 'joao@example.com' });
  expect(JSON.stringify(body)).not.toMatch(/password|is_admin/);

  const joao = await login('joao@example.com', customer.password);
  await api.post('/v1/category').set(joao.headers).send({ name: 'X', slug: 'x' }).expect(403);
});

test.each([
  ['e-mail repetido', {}],
  ['e-mail inválido', { email: 'maria' }],
  ['senhas diferentes', { email: 'a@example.com', confirmPassword: 'outra-senha' }],
  ['senha curta', { email: 'a@example.com', password: '123', confirmPassword: '123' }],
  ['nome vazio', { email: 'a@example.com', firstname: '' }],
])('recusa cadastro com %s', async (_, changes) => {
  await api.post('/v1/user').send({ ...customer, ...changes }).expect(400);
});

test('recusa login errado com a mesma mensagem para e-mail e senha', async () => {
  const wrongPassword = await api.post('/v1/user/token').send({ email: customer.email, password: 'errada' }).expect(400);
  const wrongEmail = await api.post('/v1/user/token').send({ email: 'x@example.com', password: 'errada' }).expect(400);
  expect(wrongPassword.body).toEqual(wrongEmail.body);
  await api.post('/v1/user/token').send({ email: { $ne: '' }, password: 'x' }).expect(400);
});

test('cada pessoa só mexe na própria conta', async () => {
  await api.get(`/v1/user/${maria.user.id}`).expect(401);
  await api.get(`/v1/user/${maria.user.id}`).set('Authorization', 'Bearer invalido').expect(401);
  await api.get(`/v1/user/${admin.user.id}`).set(maria.headers).expect(403);
  await api.put(`/v1/user/${admin.user.id}`).set(maria.headers).send({ firstname: 'X' }).expect(403);
  await api.get('/v1/user/9999').set(admin.headers).expect(404);
});

test('atualiza os dados e continua entrando com a mesma senha', async () => {
  await api.put(`/v1/user/${maria.user.id}`).set(maria.headers).send({ city: 'Fortaleza' }).expect(204);
  const { body } = await api.get(`/v1/user/${maria.user.id}`).set(maria.headers).expect(200);
  expect(body.city).toBe('Fortaleza');
  expect((await login(customer.email, customer.password)).user.id).toBe(maria.user.id);
});

test('conta apagada perde o acesso', async () => {
  const { body } = await api.post('/v1/user').send({ ...customer, email: 'sai@example.com' }).expect(201);
  const session = await login('sai@example.com', customer.password);
  await api.delete(`/v1/user/${body.id}`).set(session.headers).expect(204);
  await api.get(`/v1/user/${body.id}`).set(session.headers).expect(401);
});
