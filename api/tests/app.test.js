const { api } = require('./ajuda');

test('manda cabeçalhos de proteção e não anuncia o Express', async () => {
  const { headers } = await api.get('/');
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['cross-origin-resource-policy']).toBe('cross-origin');
  expect(headers).not.toHaveProperty('x-powered-by');
});
