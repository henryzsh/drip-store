// Coloca no banco o mesmo catálogo que o site usa sem API. Pode rodar mais de uma vez.
const fs = require('fs/promises');
const path = require('path');
const catalog = require('../../../web/src/data/catalog.json');
const { sequelize, User, Category, Product, ProductImage, ProductOption } = require('../models');
const { publicDir } = require('../controllers/image-files');

const siteImages = path.join(__dirname, '../../../web/src/assets/images');

const slugify = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function seedProduct(item, categories) {
  const slug = slugify(item.name);
  if (await Product.count({ where: { slug } })) return;

  const image = `products/${path.basename(item.image)}`;
  await fs.copyFile(path.join(siteImages, item.image), path.join(publicDir, image));

  await sequelize.transaction(async (transaction) => {
    const product = await Product.create({
      ...item, id: undefined, slug, enabled: true, stock: 100, price_with_discount: item.priceDiscount ?? 0,
    }, { transaction });

    await product.setCategories(item.categories.map((value) => categories.get(value)), { transaction });
    await ProductImage.create({ product_id: product.id, enabled: true, path: image }, { transaction });

    const options = [
      { title: 'Tamanho', type: 'text', shape: 'square', radius: 4, values: item.sizes.join(',') },
      { title: 'Cor', type: 'color', shape: 'circle', values: item.colors.join(',') },
    ].filter(({ values }) => values);
    await ProductOption.bulkCreate(options.map((o) => ({ ...o, product_id: product.id })), { transaction });
  });
}

async function seedAdmin() {
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
  if (!email || !password) return console.log('Sem ADMIN_EMAIL e ADMIN_PASSWORD no .env: administrador não criado.');
  if (await User.findByEmailWithPassword(email)) return;
  await User.create({ firstname: 'Admin', surname: 'Drip Store', email, password, is_admin: true });
}

async function seed() {
  await sequelize.sync();
  await fs.mkdir(path.join(publicDir, 'products'), { recursive: true });

  const categories = new Map();
  for (const { text, value } of catalog.category) {
    const [category] = await Category.findOrCreate({ where: { slug: value }, defaults: { name: text, use_in_menu: true } });
    categories.set(value, category.id);
  }
  for (const item of catalog.products) await seedProduct(item, categories);
  await seedAdmin();
}

module.exports = seed;

if (require.main === module) {
  seed()
    .then(() => console.log('Banco preenchido.'))
    .catch((error) => {
      console.error('Não foi possível preencher o banco:', error.message);
      process.exitCode = 1;
    })
    .finally(() => sequelize.close());
}
