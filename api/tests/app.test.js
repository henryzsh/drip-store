const { api, criarUsuario } = require('./ajuda');

test('manda cabeçalhos de proteção e não anuncia o Express', async () => {
  const { headers } = await api.get('/');
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['cross-origin-resource-policy']).toBe('cross-origin');
  expect(headers).not.toHaveProperty('x-powered-by');
});

test('recusa corpo anônimo grande sem fazer o parse', async () => {
  const grande = { lixo: 'a'.repeat(200000) };
  expect((await api.post('/v1/category').send(grande)).status).toBe(401);
  expect((await api.post('/v1/product').send(grande)).status).toBe(401);
  expect((await api.post('/v1/order').send(grande)).status).toBe(401);
});

test('erro de formato não mostra texto interno em inglês', async () => {
  const { id, auth } = await criarUsuario();
  const cpf = await api.put(`/v1/user/${id}`).set(auth).send({ cpf: { toString: 1 } });
  expect([cpf.status, cpf.body.message]).toEqual([400, 'cpf inválido']);
  const quebrado = await api.post('/v1/user').set('Content-Type', 'application/json').send('{"a":');
  expect([quebrado.status, quebrado.body.message]).toEqual([400, 'JSON inválido']);
});
