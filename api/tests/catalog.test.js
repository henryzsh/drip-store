const fs = require('fs');
const path = require('path');
const { api, prepare, close } = require('./helpers');

let maria;
let admin;

beforeAll(async () => ({ maria, admin } = await prepare()));
afterAll(close);

const search = async (query) => (await api.get(`/v1/product/search?${query}`).expect(200)).body;

describe('categorias', () => {
  test('lista, pagina e filtra', async () => {
    const all = (await api.get('/v1/category/search?limit=-1').expect(200)).body;
    expect(all).toMatchObject({ total: 9, limit: -1, page: 1 });
    const page = (await api.get('/v1/category/search?limit=4&page=3&fields=name').expect(200)).body;
    expect(page.data).toEqual([{ name: 'Tênis' }]);
    expect((await api.get('/v1/category/search?use_in_menu=false').expect(200)).body.total).toBe(0);
    await api.get('/v1/category/search?limit=doze').expect(400);
    await api.get('/v1/category/search?fields=password').expect(400);
  });

  test('cria, atualiza e apaga', async () => {
    const category = { name: 'Meias', slug: 'meias', use_in_menu: false };
    await api.post('/v1/category').send(category).expect(401);
    await api.post('/v1/category').set(maria.headers).send(category).expect(403);
    const { body } = await api.post('/v1/category').set(admin.headers).send(category).expect(201);
    await api.post('/v1/category').set(admin.headers).send(category).expect(400);
    await api.put(`/v1/category/${body.id}`).set(admin.headers).send({ ...category, name: 'Meias altas' }).expect(204);
    expect((await api.get(`/v1/category/${body.id}`).expect(200)).body.name).toBe('Meias altas');
    await api.delete(`/v1/category/${body.id}`).set(admin.headers).expect(204);
    await api.get(`/v1/category/${body.id}`).expect(404);
  });
});

describe('busca de produtos', () => {
  test('o total conta todos, não só os da página', async () => {
    const page = await search('limit=5&page=3');
    expect(page.total).toBe(13);
    expect(page.data).toHaveLength(3);
  });

  test('filtra por texto, preço, categoria e opção', async () => {
    expect((await search('match=supreme')).data.map((p) => p.name)).toEqual(['Camiseta Supreme - Unissex']);
    expect((await search('price-range=100-150&limit=-1')).data.every((p) => p.price >= 100 && p.price <= 150)).toBe(true);

    const [shirt] = (await search('match=supreme')).data;
    const byCategory = await search(`category_ids=${shirt.category_ids[0]}`);
    expect(byCategory.data.map((p) => p.id)).toEqual([shirt.id]);

    const size = shirt.options.find((o) => o.title === 'Tamanho');
    expect(size.values).toEqual(['P', 'M', 'G', 'GG']);
    expect((await search(`option[${size.id}]=GG,XG`)).total).toBe(1);
    expect((await search(`option[${size.id}]=XG`)).total).toBe(0);
  });

  test('devolve só os campos pedidos e recusa valores inválidos', async () => {
    const { data } = await search('fields=name,price&limit=1');
    expect(Object.keys(data[0])).toEqual(['name', 'price']);
    await api.get('/v1/product/search?price-range=abc').expect(400);
    await api.get('/v1/product/search?fields=senha').expect(400);
    await api.get('/v1/product/search?page=0').expect(400);
  });
});

test('cria, atualiza e apaga um produto com imagem e opções', async () => {
  const pixel = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const product = {
    enabled: true, name: 'Meia', slug: 'meia', stock: 2, price: 20, price_with_discount: 10, category_ids: [1],
    images: [{ type: 'image/png', content: pixel }],
    options: [{ title: 'Tamanho', type: 'text', values: ['P', 'M'] }, { title: 'Tipo', type: 'text', values: ['Algodão'] }],
  };
  await api.post('/v1/product').set(maria.headers).send(product).expect(403);
  await api.post('/v1/product').set(admin.headers).send({ ...product, price_with_discount: 30 }).expect(400);
  await api.post('/v1/product').set(admin.headers).send({ ...product, images: [{ type: 'image/svg+xml', content: pixel }] }).expect(400);
  expect((await search('match=meia')).total).toBe(0);

  const { body } = await api.post('/v1/product').set(admin.headers).send(product).expect(201);
  const file = path.join(__dirname, '../public', new URL(body.images[0].content).pathname);
  expect(fs.existsSync(file)).toBe(true);

  await api.put(`/v1/product/${body.id}`).set(admin.headers).send({
    price: 25,
    images: [{ id: body.images[0].id, deleted: true }],
    options: [{ id: body.options[0].id, values: ['G'] }, { id: body.options[1].id, deleted: true }],
  }).expect(204);
  const updated = (await api.get(`/v1/product/${body.id}`).expect(200)).body;
  expect(updated).toMatchObject({ price: 25, images: [], options: [{ title: 'Tamanho', values: ['G'] }] });
  expect(fs.existsSync(file)).toBe(false);

  await api.delete(`/v1/product/${body.id}`).set(admin.headers).expect(204);
  await api.get(`/v1/product/${body.id}`).expect(404);
});
