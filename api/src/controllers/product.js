const { Op } = require('sequelize');
const { sequelize, Product, ProductImage, ProductOption, Category } = require('../models');
const { HttpError } = require('../middleware/errors');
const { readPagination, readFields } = require('./pagination');
const { saveImage, removeImage, imageUrl } = require('./image-files');

const columns = [
  'enabled', 'name', 'slug', 'use_in_menu', 'stock', 'description', 'price', 'price_with_discount',
  'brand', 'gender', 'condition', 'code', 'rating', 'reviews',
];
const responseFields = ['id', ...columns, 'category_ids', 'images', 'options'];

const relations = [
  { model: Category, as: 'categories', attributes: ['id'], through: { attributes: [] } },
  { model: ProductImage, as: 'images', where: { enabled: true }, required: false },
  { model: ProductOption, as: 'options' },
];
const relationOrder = [['id', 'ASC'], [{ model: ProductImage, as: 'images' }, 'id', 'ASC'], [{ model: ProductOption, as: 'options' }, 'id', 'ASC']];

function show(product, fields = responseFields) {
  const all = {
    id: product.id,
    ...Object.fromEntries(columns.map((c) => [c, product[c]])),
    category_ids: product.categories.map((c) => c.id),
    images: product.images.map(({ id, path }) => ({ id, content: imageUrl(path) })),
    options: product.options.map((o) => ({
      id: o.id, title: o.title, shape: o.shape, radius: o.radius, type: o.type, values: o.valueList,
    })),
  };
  return Object.fromEntries(fields.map((f) => [f, all[f]]));
}

async function findProduct(id) {
  const product = await Product.findByPk(id, { include: relations, order: relationOrder });
  if (!product) throw new HttpError(404, 'Produto não encontrado');
  return product;
}

async function readFilters(query) {
  const filters = [{ enabled: true }];

  if (query.match) {
    const like = { [Op.like]: `%${query.match}%` };
    filters.push({ [Op.or]: [{ name: like }, { description: like }] });
  }

  const range = query['price-range'];
  if (range) {
    const [min, max] = range.split('-').map(Number);
    if (!(min >= 0 && max >= min)) throw new HttpError(400, 'price-range deve ter o formato 100-200');
    filters.push({ price: { [Op.between]: [min, max] } });
  }

  if (query.category_ids) {
    const ids = query.category_ids.split(',').map(Number);
    if (!ids.every(Number.isInteger)) throw new HttpError(400, 'category_ids deve ter números separados por vírgula');
    const rows = await Product.findAll({
      attributes: ['id'],
      include: [{ model: Category, as: 'categories', attributes: [], where: { id: ids } }],
    });
    filters.push({ id: rows.map((p) => p.id) });
  }

  // option[45]=GG,PP: a opção de id 45 tem GG ou PP
  for (const [key, wanted] of Object.entries(query)) {
    const [, optionId] = key.match(/^option\[(\d+)\]$/) || [];
    if (!optionId) continue;
    const values = wanted.split(',');
    const options = await ProductOption.findAll({ where: { id: optionId } });
    filters.push({ id: options.filter((o) => o.valueList.some((v) => values.includes(v))).map((o) => o.product_id) });
  }

  return { [Op.and]: filters };
}

const readColumns = (body) =>
  Object.fromEntries(columns.filter((c) => body[c] !== undefined).map((c) => [c, body[c]]));

function readOption(option) {
  // o exemplo da especificação usa "value" e "values"
  const values = option.values ?? option.value;
  const data = {};
  for (const key of ['title', 'shape', 'type']) if (option[key] !== undefined) data[key] = option[key];
  if (option.radius !== undefined) data.radius = parseInt(option.radius, 10) || 0;
  if (values !== undefined) data.values = [].concat(values).join(',');
  return data;
}

function readList(value, name) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) throw new HttpError(400, `${name} deve ser uma lista`);
  return value;
}

exports.search = async (req, res) => {
  const { limit, page, query } = readPagination(req.query);
  const fields = readFields(req.query.fields, responseFields);
  const where = await readFilters(req.query);

  const total = await Product.count({ where });
  const products = await Product.findAll({ where, include: relations, order: relationOrder, ...query });
  res.json({ data: products.map((p) => show(p, fields)), total, limit, page });
};

exports.get = async (req, res) => {
  const product = await findProduct(req.params.id);
  if (!product.enabled) throw new HttpError(404, 'Produto não encontrado');
  res.json(show(product));
};

exports.create = async (req, res) => {
  const { body } = req;
  const images = readList(body.images, 'images');
  const options = readList(body.options, 'options');
  const categoryIds = readList(body.category_ids, 'category_ids');
  if (!body.name || !body.slug || body.price === undefined || body.price_with_discount === undefined) {
    throw new HttpError(400, 'Informe name, slug, price e price_with_discount');
  }

  const id = await sequelize.transaction(async (transaction) => {
    const product = await Product.create(readColumns(body), { transaction });
    await product.setCategories(categoryIds, { transaction });
    for (const option of options) await ProductOption.create({ ...readOption(option), product_id: product.id }, { transaction });
    for (const image of images) {
      await ProductImage.create({ product_id: product.id, enabled: true, path: await saveImage(image) }, { transaction });
    }
    return product.id;
  });

  res.status(201).json(show(await findProduct(id)));
};

exports.update = async (req, res) => {
  const { body } = req;
  const product = await findProduct(req.params.id);
  const images = readList(body.images, 'images');
  const options = readList(body.options, 'options');
  const oldFiles = [];

  await sequelize.transaction(async (transaction) => {
    await product.update(readColumns(body), { transaction });
    if (body.category_ids) await product.setCategories(readList(body.category_ids, 'category_ids'), { transaction });

    for (const item of images) {
      const image = item.id && product.images.find((i) => i.id === item.id);
      if (item.id && !image) throw new HttpError(400, `A imagem ${item.id} não é deste produto`);
      if (item.deleted) {
        if (!image) continue;
        oldFiles.push(image.path);
        await image.destroy({ transaction });
      } else {
        const path = await saveImage(item);
        if (image && image.path !== path) oldFiles.push(image.path);
        if (image) await image.update({ path }, { transaction });
        else await ProductImage.create({ product_id: product.id, enabled: true, path }, { transaction });
      }
    }

    for (const item of options) {
      const option = item.id && product.options.find((o) => o.id === item.id);
      if (item.id && !option) throw new HttpError(400, `A opção ${item.id} não é deste produto`);
      if (item.deleted) await option?.destroy({ transaction });
      else if (option) await option.update(readOption(item), { transaction });
      else await ProductOption.create({ ...readOption(item), product_id: product.id }, { transaction });
    }
  });

  await Promise.all(oldFiles.map(removeImage));
  res.status(204).end();
};

exports.remove = async (req, res) => {
  const product = await findProduct(req.params.id);
  await product.destroy();
  await Promise.all(product.images.map(({ path }) => removeImage(path)));
  res.status(204).end();
};
