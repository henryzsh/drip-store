const fs = require('fs');
const { api, criarUsuario } = require('./ajuda');
const { Product, ProductImage, ProductOption } = require('../src/models');

const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const JPG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0x10]).toString('base64');
const arquivos = () => (fs.existsSync(process.env.UPLOAD_DIR) ? fs.readdirSync(process.env.UPLOAD_DIR) : []);

let auth;
let cat1;
let cat2;
let n = 0;

const modelo = (troca = {}) => ({
  enabled: true,
  name: 'Produto 01',
  slug: `produto-${++n}`,
  stock: 10,
  description: 'Descrição do produto 01',
  price: 119.9,
  price_with_discount: 99.9,
  category_ids: [cat1, cat2],
  images: [{ type: 'image/png', content: PNG }, { type: 'image/jpg', content: JPG }],
  options: [
    { title: 'Tamanho', shape: 'square', radius: '4px', type: 'text', value: ['PP', 'GG', 'M'] },
    { title: 'Cor', shape: 'circle', type: 'color', values: ['#000', '#333'] }
  ],
  ...troca
});

const criar = async (troca) => {
  const res = await api.post('/v1/product').set(auth).send(modelo(troca));
  expect(res.status).toBe(201);
  return (await api.get(`/v1/product/${res.body.id}`).set(auth)).body;
};
const mudar = (id, corpo) => api.put(`/v1/product/${id}`).set(auth).send(corpo);

beforeAll(async () => {
  auth = (await criarUsuario({ admin: true })).auth;
  cat1 = (await api.post('/v1/category').set(auth).send({ name: 'Tênis', slug: 'tenis' })).body.id;
  cat2 = (await api.post('/v1/category').set(auth).send({ name: 'Casual', slug: 'casual' })).body.id;
});

describe('POST e GET /v1/product/:id', () => {
  test('cria com categorias, imagens e opções', async () => {
    const p = await criar();
    expect(p).toEqual({
      id: expect.any(Number), enabled: true, name: 'Produto 01', slug: expect.any(String), stock: 10,
      description: 'Descrição do produto 01', price: 119.9, price_with_discount: 99.9, category_ids: [cat1, cat2],
      images: [
        { id: expect.any(Number), content: expect.stringMatching(/^http.*\/uploads\/.+\.png$/) },
        { id: expect.any(Number), content: expect.stringMatching(/^http.*\/uploads\/.+\.jpg$/) }
      ],
      options: [
        { id: expect.any(Number), title: 'Tamanho', shape: 'square', radius: 4, type: 'text', values: ['PP', 'GG', 'M'] },
        { id: expect.any(Number), title: 'Cor', shape: 'circle', radius: 0, type: 'color', values: ['#000', '#333'] }
      ]
    });
    const imagem = await api.get(new URL(p.images[0].content).pathname);
    expect(imagem.status).toBe(200);
    expect(imagem.body.equals(Buffer.from(PNG, 'base64'))).toBe(true);
  });

  test.each([
    ['sem price', { price: undefined }],
    ['sem price_with_discount', { price_with_discount: undefined }],
    ['price que não é número', { price: 'caro' }],
    ['price null', { price: null }],
    ['desconto maior que o preço', { price: 10, price_with_discount: 20 }],
    ['estoque negativo', { stock: -1 }],
    ['enabled inválido', { enabled: 'talvez' }],
    ['categoria inexistente', { category_ids: [999999] }],
    ['opções demais', { options: Array.from({ length: 101 }, () => ({ title: 'T', values: ['a'] })) }],
    ['imagens demais', { images: Array.from({ length: 101 }, () => ({ content: PNG })) }],
    ['categorias demais', { category_ids: Array.from({ length: 101 }, (_, i) => i + 1) }],
    ['enabled null', { enabled: null }],
    ['use_in_menu null', { use_in_menu: null }],
    ['category_ids que não é lista', { category_ids: 'x' }],
    ['imagem que não é imagem', { images: [{ type: 'image/png', content: 'base64 da imagem 1' }] }],
    ['images com item nulo', { images: [null] }],
    ['opção sem valores', { options: [{ title: 'Cor' }] }],
    ['valor de opção com vírgula', { options: [{ title: 'Tamanho', values: ['42,5'] }] }],
    ['shape inválido', { options: [{ title: 'Cor', shape: 'star', values: ['a'] }] }],
    ['radius inválido', { options: [{ title: 'Cor', radius: 'abc', values: ['a'] }] }]
  ])('400 com %s, sem deixar produto nem arquivo para trás', async (_, troca) => {
    const antes = [await Product.count(), arquivos().length];
    expect((await api.post('/v1/product').set(auth).send(modelo(troca))).status).toBe(400);
    expect([await Product.count(), arquivos().length]).toEqual(antes);
  });

  test('o endereço da imagem não segue o cabeçalho Host', async () => {
    const p = await criar();
    const res = await api.get(`/v1/product/${p.id}`).set('Host', 'evil.com');
    expect(res.body.images).toEqual(p.images);
  });

  test('aceita imagem maior que o limite das outras rotas', async () => {
    const grande = Buffer.concat([Buffer.from(PNG, 'base64'), Buffer.alloc(200000)]).toString('base64');
    expect((await criar({ images: [{ content: grande }] })).images).toHaveLength(1);
  });

  test('403 para quem não é administrador', async () => {
    const p = await criar();
    const comum = (await criarUsuario()).auth;
    expect((await api.post('/v1/product').set(comum).send(modelo())).status).toBe(403);
    expect((await api.put(`/v1/product/${p.id}`).set(comum).send({ price: 1 })).status).toBe(403);
    expect((await api.delete(`/v1/product/${p.id}`).set(comum)).status).toBe(403);
    expect((await api.get(`/v1/product/${p.id}`)).body).toEqual(p);
  });

  test('404 quando não existe', async () => {
    expect((await api.get('/v1/product/999999')).status).toBe(404);
  });
});

describe('PUT /v1/product/:id', () => {
  test('atualiza campos, categorias, imagens e opções como no escopo', async () => {
    const p = await criar({ images: [{ content: PNG }, { content: PNG }, { content: PNG }] });
    const [mantida, apagada, trocada] = p.images;
    const antes = arquivos().length;
    const res = await mudar(p.id, {
      name: 'Atualizado', price: 49.9, price_with_discount: 0, category_ids: [cat2],
      images: [
        { type: 'image/png', content: PNG },
        { id: apagada.id, deleted: true },
        { id: trocada.id, content: JPG },
        { id: mantida.id, content: mantida.content.replace('localhost', '127.0.0.1') }
      ],
      options: [
        { id: p.options[0].id, deleted: true },
        { id: p.options[1].id, radius: '10px', value: ['#FFF'] },
        { title: 'Tipo', shape: 'square', type: 'text', values: ['100% algodão'] }
      ]
    });
    expect(res.status).toBe(204);
    const novo = (await api.get(`/v1/product/${p.id}`)).body;
    expect(novo).toMatchObject({ name: 'Atualizado', slug: p.slug, stock: 10, price: 49.9, price_with_discount: 0, category_ids: [cat2] });
    expect(novo.images).toEqual([mantida, { id: trocada.id, content: expect.stringMatching(/\.jpg$/) }, { id: expect.any(Number), content: expect.stringMatching(/\.png$/) }]);
    expect(novo.options).toEqual([
      { ...p.options[1], radius: 10, values: ['#FFF'] },
      { id: expect.any(Number), title: 'Tipo', shape: 'square', radius: 0, type: 'text', values: ['100% algodão'] }
    ]);
    expect(arquivos()).toHaveLength(antes);
  });

  test('aceita zero e false', async () => {
    const p = await criar();
    expect((await mudar(p.id, { stock: 0, enabled: false })).status).toBe(204);
    expect((await api.get(`/v1/product/${p.id}`).set(auth)).body).toMatchObject({ stock: 0, enabled: false });
  });

  test('erro no meio desfaz tudo', async () => {
    const [p, outro] = [await criar(), await criar()];
    const antes = arquivos().length;
    const res = await mudar(p.id, { name: 'Não pode ficar', images: [{ id: p.images[0].id, content: JPG }], options: [{ id: outro.options[0].id, deleted: true }] });
    expect(res.status).toBe(400);
    expect((await api.get(`/v1/product/${p.id}`)).body).toEqual(p);
    expect((await api.get(`/v1/product/${outro.id}`)).body).toEqual(outro);
    expect(arquivos()).toHaveLength(antes);
    expect((await api.get(new URL(p.images[0].content).pathname)).status).toBe(200);
  });

  test('edições simultâneas não deixam o desconto maior que o preço', async () => {
    for (let i = 0; i < 5; i++) {
      const p = await criar({ price: 100, price_with_discount: 10 });
      const res = await Promise.all([mudar(p.id, { price: 20 }), mudar(p.id, { price_with_discount: 90 })]);
      expect(res.map((r) => r.status).sort()).toEqual([204, 400]);
    }
  });

  test('400 vazio ou com preço abaixo do desconto atual, 404 inexistente', async () => {
    const p = await criar();
    expect((await mudar(p.id, {})).status).toBe(400);
    expect((await mudar(p.id, { price: 50 })).status).toBe(400);
    expect((await mudar(999999, { name: 'X' })).status).toBe(404);
  });
});

test('apagar uma categoria mantém o produto', async () => {
  const id = (await api.post('/v1/category').set(auth).send({ name: 'Temporária', slug: 'temporaria' })).body.id;
  const p = await criar({ category_ids: [cat1, id] });
  expect((await api.delete(`/v1/category/${id}`).set(auth)).status).toBe(204);
  expect((await api.get(`/v1/product/${p.id}`)).body.category_ids).toEqual([cat1]);
});

test('DELETE apaga o produto, os filhos e os arquivos', async () => {
  const antes = arquivos().length;
  const p = await criar();
  expect((await api.delete(`/v1/product/${p.id}`).set(auth)).status).toBe(204);
  expect((await api.get(`/v1/product/${p.id}`)).status).toBe(404);
  expect(await ProductImage.count({ where: { product_id: p.id } })).toBe(0);
  expect(await ProductOption.count({ where: { product_id: p.id } })).toBe(0);
  expect(arquivos()).toHaveLength(antes);
  expect((await api.delete(`/v1/product/${p.id}`).set(auth)).status).toBe(404);
});

describe('GET /v1/product/search', () => {
  let a;
  let b;
  const busca = async (q) => {
    const res = await api.get(`/v1/product/search?${q}`);
    expect(res.status).toBe(200);
    return res.body;
  };
  const nomes = async (q) => (await busca(q)).data.map((p) => p.name);

  beforeAll(async () => {
    await Product.destroy({ where: {} });
    a = await criar({ name: 'Tênis Azul', description: 'corrida', price: 100, price_with_discount: 90, category_ids: [cat1, cat2] });
    b = await criar({ name: 'Camisa', description: 'combina com tênis', price: 119.9, price_with_discount: 0, category_ids: [cat2] });
    await criar({ name: 'Boné', description: 'aba reta', price: 300, price_with_discount: 0, category_ids: [] });
  });

  test('lista completa com total real', async () => {
    const tudo = await busca('');
    expect(tudo).toMatchObject({ total: 3, limit: 12, page: 1 });
    expect(tudo.data[0]).toEqual(a);
    const pagina = await busca('limit=2&page=2');
    expect(pagina).toMatchObject({ total: 3, limit: 2, page: 2 });
    expect(pagina.data).toHaveLength(1);
    expect(await busca('limit=-1&page=5')).toMatchObject({ total: 3, limit: -1, page: 1 });
  });

  test('filtros', async () => {
    expect(await nomes(`match=${encodeURIComponent('Tênis')}`)).toEqual(['Tênis Azul', 'Camisa']);
    expect(await nomes(`category_ids=${cat1}`)).toEqual(['Tênis Azul']);
    expect(await nomes(`category_ids=${cat1},${cat2}`)).toEqual(['Tênis Azul', 'Camisa']);
    expect(await nomes('price-range=100-119.90')).toEqual(['Tênis Azul', 'Camisa']);
    expect(await nomes(`option[${b.options[0].id}]=GG,XX`)).toEqual(['Camisa']);
    expect(await nomes(`option[${b.options[0].id}]=G`)).toEqual([]);
    expect(await busca('match=nada')).toMatchObject({ data: [], total: 0 });
    expect((await busca(`category_ids=${cat2}`)).data[0].category_ids).toEqual([cat1, cat2]);
  });

  test('filtra opção pelo nome em produtos diferentes', async () => {
    const p = await criar({ name: 'Só G', category_ids: [], options: [{ title: 'Tamanho', values: ['G'] }, { title: 'Cor', values: ['Azul'] }] });
    expect(await nomes('option[Tamanho]=PP')).toEqual(['Tênis Azul', 'Camisa', 'Boné']);
    expect(await nomes('option[Tamanho]=PP,G')).toEqual(['Tênis Azul', 'Camisa', 'Boné', 'Só G']);
    expect(await nomes('option[Tamanho]=G&option[Cor]=Azul')).toEqual(['Só G']);
    expect(await nomes('option[Tamanho]=PP&option[Cor]=Azul')).toEqual([]);
    await api.delete(`/v1/product/${p.id}`).set(auth);
  });

  test('% e _ são texto comum', async () => {
    expect(await nomes('match=%25')).toEqual([]);
    expect(await nomes('match=_')).toEqual([]);
  });

  test('desabilitado só aparece para o administrador', async () => {
    const oculto = await criar({ name: 'Oculto', enabled: false });
    const comum = (await criarUsuario()).auth;
    for (const quem of [{}, comum]) {
      expect((await api.get('/v1/product/search?match=Oculto').set(quem)).body.total).toBe(0);
      expect((await api.get(`/v1/product/${oculto.id}`).set(quem)).status).toBe(404);
    }
    const imagem = new URL(oculto.images[0].content).pathname;
    expect((await api.get(imagem)).status).toBe(404);
    expect((await api.get(imagem).set(auth)).status).toBe(200);
    expect((await api.get('/v1/product/search?match=Oculto').set(auth)).body.total).toBe(1);
    expect((await api.get(`/v1/product/${oculto.id}`).set(auth)).status).toBe(200);
    await api.delete(`/v1/product/${oculto.id}`).set(auth);
  });

  test('fields escolhe os campos', async () => {
    expect((await busca('fields=name,images,price&limit=1')).data).toEqual([{ name: a.name, images: a.images, price: 100 }]);
  });

  test.each(['limit=doze', 'page=0', 'fields=senha', 'category_ids=a', 'price-range=100', 'price-range=200-100', 'page=9999999', `price-range=0-${'9'.repeat(400)}`, Array.from({ length: 11 }, (_, i) => `option[${i + 1}]=a`).join('&'), 'option[]=a', 'option=a'])('400 com %s', async (q) => {
    expect((await api.get(`/v1/product/search?${q}`)).status).toBe(400);
  });
});

test('400 com id de categoria fora do limite do banco', async () => {
  const { auth } = await criarUsuario({ admin: true });
  const corpo = { name: 'X', slug: 'categoria-fora', price: 1, price_with_discount: 0, category_ids: [3000000000] };
  expect((await api.post('/v1/product').set(auth).send(corpo)).status).toBe(400);
});
