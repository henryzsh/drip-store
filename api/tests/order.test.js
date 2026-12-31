const { api, login, customer, prepare, close } = require('./helpers');

let maria;
let admin;
let products;

const order = (items, extra) => ({
  items,
  customer: { name: 'Maria Silva', cpf: '123.456.789-00', email: 'maria@example.com', phone: '(85) 99999-9999' },
  delivery: { street: 'Rua A, 10', district: 'Centro', city: 'Fortaleza', state: 'CE', zipcode: '60000-000' },
  payment: { method: 'credit', holder: 'MARIA SILVA', last4: '4242' },
  ...extra,
});
const buy = (body) => api.post('/v1/order').set(maria.headers).send(body);
const byName = (text) => products.find((p) => p.name.includes(text));

beforeAll(async () => {
  ({ maria, admin } = await prepare());
  products = (await api.get('/v1/product/search?limit=-1')).body.data;
});
afterAll(close);

test('calcula o total com os preços do banco e o cupom', async () => {
  const [tensaur, shirt] = [byName('Tensaur'), byName('Supreme')];
  const { body } = await buy(order([
    { product_id: tensaur.id, quantity: 2, size: '41', color: '#FF6969', price: 1 },
    { product_id: shirt.id, quantity: 1, size: 'M' },
  ], { coupon: 'desconto10', total: 1 })).expect(201);

  // cheio: 2×250 + 180 = 680; com desconto: 2×200 + 126 = 526; cupom: 52,60
  expect(body).toMatchObject({ subtotal: 680, discount: 206.6, freight: 0, total: 473.4, coupon: 'DESCONTO10' });
  expect(body.items).toHaveLength(2);
  expect(body.customer.name).toBe('Maria Silva');

  const after = (await api.get(`/v1/product/${tensaur.id}`)).body;
  expect(after.stock).toBe(98);
});

test('nunca guarda número completo nem CVV do cartão', async () => {
  const payment = { method: 'credit', holder: 'MARIA', last4: '4242', number: '4242424242424242', cvv: '123' };
  const { body } = await buy(order([{ product_id: products[0].id, quantity: 1 }], { payment })).expect(201);
  expect(body.payment).toEqual({ method: 'credit', holder: 'MARIA', last4: '4242' });
  await buy(order([{ product_id: products[0].id, quantity: 1 }], { payment: { ...payment, last4: '4242424242424242' } })).expect(400);
});

test('recusa pedido inválido sem mexer no estoque', async () => {
  const { id } = byName('Puma Runner');
  await buy(order([])).expect(400);
  await buy(order([{ product_id: 9999, quantity: 1 }])).expect(400);
  await buy(order([{ product_id: id, quantity: -1 }])).expect(400);
  await buy(order([{ product_id: id, quantity: 1, size: '99' }])).expect(400);
  await buy(order([{ product_id: id, quantity: 1 }], { coupon: 'toString' })).expect(400);
  await buy(order([{ product_id: id, quantity: 1 }], { delivery: {} })).expect(400);
  await buy(order([{ product_id: id, quantity: 1 }, { product_id: id, quantity: 100 }])).expect(400);
  expect((await api.get(`/v1/product/${id}`)).body.stock).toBe(100);
});

test('cada pessoa só vê os próprios pedidos', async () => {
  await api.get('/v1/order').expect(401);
  const mine = (await api.get('/v1/order').set(maria.headers).expect(200)).body;
  expect(mine.data.length).toBeGreaterThan(0);

  await api.post('/v1/user').send({ ...customer, email: 'outra@example.com' }).expect(201);
  const other = await login('outra@example.com', customer.password);
  expect((await api.get('/v1/order').set(other.headers).expect(200)).body.data).toEqual([]);
  await api.get(`/v1/order/${mine.data[0].id}`).set(other.headers).expect(404);
});

test('apagar o produto mantém o pedido', async () => {
  const { id } = byName('Boné');
  const { body } = await buy(order([{ product_id: id, quantity: 1 }])).expect(201);
  await api.delete(`/v1/product/${id}`).set(admin.headers).expect(204);
  const saved = (await api.get(`/v1/order/${body.id}`).set(maria.headers).expect(200)).body;
  expect(saved.items[0].name).toContain('Boné');
});
