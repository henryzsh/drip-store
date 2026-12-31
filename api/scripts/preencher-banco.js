// Põe na API o mesmo catálogo do site. Pode rodar mais de uma vez: o que já existe não muda.
const fs = require('fs/promises');
const path = require('path');
const { sequelize, Category, Product } = require('../src/models');
const produtos = require('../src/services/product');
const catalogo = require('../../web/src/data/catalog.json');

const IMAGENS = path.join(__dirname, '../../web/src/assets/images');

const slugDe = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

(async () => {
  await sequelize.sync();

  const categorias = {};
  for (const { text, value } of catalogo.category) {
    const [categoria] = await Category.findOrCreate({ where: { slug: value }, defaults: { name: text, use_in_menu: true } });
    categorias[value] = categoria.id;
  }

  for (const item of catalogo.products) {
    const slug = slugDe(item.name);
    if (await Product.count({ where: { slug } })) continue;
    await produtos.criar({
      ...item,
      slug,
      enabled: true,
      stock: 100,
      price_with_discount: item.priceDiscount ?? item.price,
      category_ids: item.categories.map((c) => categorias[c]),
      images: [{ content: await fs.readFile(path.join(IMAGENS, item.image), 'base64') }],
      options: [
        { title: 'Tamanho', type: 'text', shape: 'square', radius: 4, values: item.sizes },
        { title: 'Cor', type: 'color', shape: 'circle', values: item.colors }
      ].filter(({ values }) => values.length)
    });
  }
  console.log('Catálogo pronto');
})()
  .catch((erro) => {
    console.error('Não foi possível preencher o banco:', erro.message || erro);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
