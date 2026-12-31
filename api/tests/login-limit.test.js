const { api, criarUsuario } = require('./ajuda');

test('bloqueia o login depois de 10 erros, sem contar os acertos', async () => {
  const u = await criarUsuario();
  const entrar = async (password) => (await api.post('/v1/user/token').send({ email: u.email, password })).status;
  for (let i = 0; i < 12; i++) expect(await entrar(u.password)).toBe(200);
  for (let i = 0; i < 10; i++) expect(await entrar('errada')).toBe(400);
  expect(await entrar('errada')).toBe(429);
  expect(await entrar(u.password)).toBe(429);
});
