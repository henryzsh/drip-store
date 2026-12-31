const { api, criarUsuario } = require('./ajuda');
const { Order } = require('../src/models');

const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

let admin;
let cliente;
let tenis;
let camisa;
let n = 0;

const OPCOES = [{ title: 'Tamanho', values: ['40', '41'] }, { title: 'Cor', type: 'color', values: ['#000'] }];

const criarProduto = async (troca) =>
  (await api.post('/v1/product').set(admin).send({
    enabled: true, name: 'Produto', slug: `produto-${++n}`, stock: 10, price: 250, price_with_discount: 200,
    images: [{ content: PNG }],
    ...troca
  })).body;

const pedido = (items, troca) => ({
  items,
  customer: { name: 'Ana Silva', cpf: '123.456.789-00', email: 'ana@mail.com', phone: '(85) 99999-9999' },
  delivery: { street: 'Rua A, 10', district: 'Centro', city: 'Fortaleza', state: 'CE', zipcode: '60000-000' },
  payment: { method: 'credit', holder: 'ANA SILVA', last4: '4242' },
  ...troca
});
const comprar = (corpo, auth = cliente) => api.post('/v1/order').set(auth).send(corpo);
const estoque = async (id) => (await api.get(`/v1/product/${id}`)).body.stock;

beforeAll(async () => {
  admin = (await criarUsuario({ admin: true })).auth;
  tenis = await criarProduto({ name: 'Tênis', options: OPCOES });
  camisa = await criarProduto({ name: 'Camisa', price: 180, price_with_discount: 126 });
});

beforeEach(async () => {
  cliente = (await criarUsuario()).auth;
});

test('calcula o total com os preços do banco e o cupom, e baixa o estoque', async () => {
  const res = await comprar(pedido([
    { product_id: tenis.id, quantity: 2, size: '41', color: '#000', unit_price: 1 },
    { product_id: camisa.id, quantity: 1 }
  ], { coupon: 'desconto10', total: 1 }));
  expect(res.status).toBe(201);
  // Cheio: 2 x 250 + 180 = 680. Com desconto: 2 x 200 + 126 = 526. Cupom: 52,60.
  expect(res.body).toMatchObject({ subtotal: 680, discount: 206.6, freight: 0, total: 473.4, coupon: 'DESCONTO10' });
  expect(res.body.items[0]).toEqual({
    product_id: tenis.id, name: 'Tênis', size: '41', color: '#000', quantity: 2, unit_price: 200, image: tenis.images[0].content
  });
  expect(await estoque(tenis.id)).toBe(8);
});

test('desconto zero quer dizer sem desconto', async () => {
  const { id } = await criarProduto({ price: 100, price_with_discount: 0 });
  expect((await comprar(pedido([{ product_id: id, quantity: 1 }]))).body.total).toBe(100);
});

test('nunca guarda o número inteiro nem o CVV do cartão', async () => {
  const payment = { method: 'credit', holder: 'ANA', last4: '4242', number: '4242424242424242', cvv: '123' };
  const item = [{ product_id: camisa.id, quantity: 1 }];
  expect((await comprar(pedido(item, { payment }))).body.payment).toEqual({ method: 'credit', holder: 'ANA', last4: '4242' });
  expect((await comprar(pedido(item, { payment: { ...payment, last4: '4242424242424242' } }))).status).toBe(400);
});

test('recusa pedido inválido sem mexer no estoque', async () => {
  const { id } = await criarProduto();
  const escondido = await criarProduto({ enabled: false });
  const um = { product_id: id, quantity: 1 };
  const ruins = [
    pedido([]),
    pedido([null]),
    pedido([{ product_id: 999999, quantity: 1 }]),
    pedido([{ product_id: escondido.id, quantity: 1 }]),
    pedido([{ ...um, quantity: -1 }]),
    pedido([{ ...um, quantity: '1; DROP TABLE users' }]),
    pedido([{ ...um, size: '99' }]),
    pedido([um], { coupon: 'toString' }),
    pedido([um], { delivery: {} }),
    pedido([um], { customer: undefined }),
    pedido([um, { ...um, quantity: 10 }])
  ];
  for (const corpo of ruins) expect((await comprar(corpo)).status).toBe(400);
  expect(await estoque(id)).toBe(10);
});

test('duas compras ao mesmo tempo não vendem a mesma unidade', async () => {
  const { id } = await criarProduto({ stock: 1 });
  const respostas = await Promise.all([1, 2, 3].map(() => comprar(pedido([{ product_id: id, quantity: 1 }]))));
  expect(respostas.map((r) => r.status).sort()).toEqual([201, 400, 400]);
  expect(await estoque(id)).toBe(0);
});

test('cada pessoa só vê os próprios pedidos', async () => {
  expect((await api.get('/v1/order')).status).toBe(401);
  const { id } = (await comprar(pedido([{ product_id: camisa.id, quantity: 1 }]))).body;
  expect((await api.get('/v1/order').set(cliente)).body.data[0].id).toBe(id);
  const outra = (await criarUsuario()).auth;
  expect((await api.get('/v1/order').set(outra)).body).toEqual({ data: [], total: 0 });
  expect((await api.get(`/v1/order/${id}`).set(outra)).status).toBe(404);
});

test('apagar o produto mantém o pedido', async () => {
  const produto = await criarProduto({ name: 'Boné' });
  const { id } = (await comprar(pedido([{ product_id: produto.id, quantity: 1 }]))).body;
  expect((await api.delete(`/v1/product/${produto.id}`).set(admin)).status).toBe(204);
  const { items } = (await api.get(`/v1/order/${id}`).set(cliente)).body;
  expect(items[0]).toMatchObject({ product_id: null, name: 'Boné', image: null });
});

test('a conta guarda CPF, telefone e endereço', async () => {
  const { id, auth } = await criarUsuario();
  expect((await api.put(`/v1/user/${id}`).set(auth).send({ cpf: '123.456.789-00', city: 'Natal' })).status).toBe(204);
  expect((await api.get(`/v1/user/${id}`).set(auth)).body).toMatchObject({ cpf: '123.456.789-00', city: 'Natal' });
});

test('size e color precisam ser opções do produto, cada um do seu tipo', async () => {
  const { id } = await criarProduto({ options: OPCOES });
  const tentar = async (escolha) => (await comprar(pedido([{ product_id: id, quantity: 1, ...escolha }]))).status;
  for (const escolha of [
    {}, { size: '40' }, { color: '#000' }, { size: '#000', color: '40' }, { size: { toString: 1 }, color: '#000' }, { size: '40,41', color: '#000' }
  ]) {
    expect(await tentar(escolha)).toBe(400);
  }
  expect(await estoque(id)).toBe(10);
  expect(await tentar({ size: '40', color: '#000' })).toBe(201);
});

test('responde 400, e não 500, com cupom que não é texto ou total alto demais', async () => {
  const { id } = await criarProduto({ price: 99999999.99, price_with_discount: 0 });
  expect((await comprar(pedido([{ product_id: camisa.id, quantity: 1 }], { coupon: { toString: 1 } }))).status).toBe(400);
  expect((await comprar(pedido([{ product_id: id, quantity: 2 }]))).status).toBe(400);
  expect((await comprar(pedido([{ product_id: id, quantity: 1 }]))).status).toBe(201);
});

test('cada item vai até 10 unidades', async () => {
  const { id } = await criarProduto({ stock: 100 });
  expect((await comprar(pedido([{ product_id: id, quantity: 11 }]))).status).toBe(400);
  expect(await estoque(id)).toBe(100);
});

test('a lista traz os 100 pedidos mais novos e o total de verdade', async () => {
  const { id, auth } = await criarUsuario();
  const base = { user_id: id, subtotal: 1, discount: 0, freight: 0, total: 1, customer: {}, delivery: {}, payment: {} };
  await Order.bulkCreate(Array.from({ length: 101 }, () => base));
  const { data, total } = (await api.get('/v1/order').set(auth)).body;
  expect([data.length, total]).toEqual([100, 101]);
  expect(data[0].id).toBeGreaterThan(data[99].id);
});

test('apagar a conta que tem pedidos funciona', async () => {
  const { id, auth } = await criarUsuario();
  expect((await comprar(pedido([{ product_id: camisa.id, quantity: 1 }]), auth)).status).toBe(201);
  expect((await api.delete(`/v1/user/${id}`).set(auth)).status).toBe(204);
  expect(await Order.count({ where: { user_id: id } })).toBe(0);
});
