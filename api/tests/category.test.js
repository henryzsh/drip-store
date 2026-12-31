const { api, criarUsuario } = require('./ajuda');

let auth;
const ids = [];

beforeAll(async () => {
  auth = (await criarUsuario({ admin: true })).auth;
  for (const [name, slug, use_in_menu] of [['Shoes', 'shoes', true], ['Offers', 'offers', true], ['Black Friday', 'black-friday', false]]) {
    ids.push((await api.post('/v1/category').set(auth).send({ name, slug, use_in_menu })).body.id);
  }
});

describe('GET /v1/category/search', () => {
  test('lista com os padrões', async () => {
    const res = await api.get('/v1/category/search');
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ total: 3, limit: 12, page: 1 });
    expect(res.body.data[0]).toEqual({ id: ids[0], name: 'Shoes', slug: 'shoes', use_in_menu: true });
  });

  test('pagina, e limit=-1 traz tudo ignorando page', async () => {
    const pagina = await api.get('/v1/category/search?limit=2&page=2');
    expect(pagina.body).toMatchObject({ total: 3, limit: 2, page: 2 });
    expect(pagina.body.data.map((c) => c.slug)).toEqual(['black-friday']);
    const tudo = await api.get('/v1/category/search?limit=-1&page=9');
    expect(tudo.body).toMatchObject({ total: 3, limit: -1, page: 1 });
    expect(tudo.body.data).toHaveLength(3);
  });

  test('filtra por menu, com o total do filtro, e escolhe os campos', async () => {
    const res = await api.get('/v1/category/search?use_in_menu=true&fields=name,slug');
    expect(res.body.total).toBe(2);
    expect(res.body.data).toEqual([{ name: 'Shoes', slug: 'shoes' }, { name: 'Offers', slug: 'offers' }]);
  });

  test('fields repetido não multiplica o trabalho', async () => {
    expect((await api.get('/v1/category/search?limit=1&fields=name,name')).body.data).toEqual([{ name: 'Shoes' }]);
  });

  test.each(['limit=doze', 'limit=0', 'limit=-2', 'limit=1001', 'page=0', 'page=x', 'fields=senha', 'use_in_menu=talvez'])('400 com %s', async (q) => {
    expect((await api.get(`/v1/category/search?${q}`)).status).toBe(400);
  });
});

test('GET por id', async () => {
  const res = await api.get(`/v1/category/${ids[2]}`);
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ id: ids[2], name: 'Black Friday', slug: 'black-friday', use_in_menu: false });
  expect((await api.get('/v1/category/999999')).status).toBe(404);
});

test.each([
  ['sem name', { slug: 'x' }],
  ['sem slug', { name: 'X' }],
  ['slug repetido', { name: 'X', slug: 'shoes' }],
  ['slug inválido', { name: 'X', slug: 'Com Espaço' }],
  ['use_in_menu que não é booleano', { name: 'X', slug: 'x', use_in_menu: 'talvez' }],
  ['use_in_menu null', { name: 'X', slug: 'x', use_in_menu: null }]
])('POST 400 %s', async (_, corpo) => {
  expect((await api.post('/v1/category').set(auth).send(corpo)).status).toBe(400);
});

test('PUT atualiza e valida', async () => {
  expect((await api.put(`/v1/category/${ids[1]}`).set(auth).send({ name: 'Ofertas', slug: 'ofertas', use_in_menu: false })).status).toBe(204);
  expect((await api.get(`/v1/category/${ids[1]}`)).body).toEqual({ id: ids[1], name: 'Ofertas', slug: 'ofertas', use_in_menu: false });
  expect((await api.put(`/v1/category/${ids[1]}`).set(auth).send({})).status).toBe(400);
  expect((await api.put(`/v1/category/${ids[1]}`).set(auth).send({ name: '' })).status).toBe(400);
  expect((await api.put('/v1/category/999999').set(auth).send({ name: 'X' })).status).toBe(404);
});

test('DELETE apaga', async () => {
  expect((await api.delete(`/v1/category/${ids[1]}`).set(auth)).status).toBe(204);
  expect((await api.get(`/v1/category/${ids[1]}`)).status).toBe(404);
  expect((await api.delete(`/v1/category/${ids[1]}`).set(auth)).status).toBe(404);
});

test('403 para quem não é administrador', async () => {
  const comum = (await criarUsuario()).auth;
  expect((await api.post('/v1/category').set(comum).send({ name: 'X', slug: 'x' })).status).toBe(403);
  expect((await api.put(`/v1/category/${ids[0]}`).set(comum).send({ name: 'X' })).status).toBe(403);
  expect((await api.delete(`/v1/category/${ids[0]}`).set(comum)).status).toBe(403);
  expect((await api.get(`/v1/category/${ids[0]}`)).body.name).toBe('Shoes');
});
