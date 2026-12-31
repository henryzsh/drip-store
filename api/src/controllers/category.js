const { Category } = require('../models');
const { HttpError } = require('../middleware/errors');
const { readPagination, readFields } = require('./pagination');

const fields = ['id', 'name', 'slug', 'use_in_menu'];

async function findCategory(id) {
  const category = await Category.findByPk(id, { attributes: fields });
  if (!category) throw new HttpError(404, 'Categoria não encontrada');
  return category;
}

const readBody = ({ name, slug, use_in_menu }) => {
  if (!name || !slug) throw new HttpError(400, 'Informe name e slug');
  return { name, slug, use_in_menu };
};

exports.search = async (req, res) => {
  const { limit, page, query } = readPagination(req.query);
  const where = {};
  if (req.query.use_in_menu !== undefined) where.use_in_menu = req.query.use_in_menu === 'true';

  const attributes = readFields(req.query.fields, fields);
  const { rows, count } = await Category.findAndCountAll({ where, attributes, order: [['id', 'ASC']], ...query });
  res.json({ data: rows, total: count, limit, page });
};

exports.get = async (req, res) => {
  res.json(await findCategory(req.params.id));
};

exports.create = async (req, res) => {
  const { id, name, slug, use_in_menu } = await Category.create(readBody(req.body));
  res.status(201).json({ id, name, slug, use_in_menu });
};

exports.update = async (req, res) => {
  const category = await findCategory(req.params.id);
  await category.update(readBody(req.body));
  res.status(204).end();
};

exports.remove = async (req, res) => {
  await (await findCategory(req.params.id)).destroy();
  res.status(204).end();
};
