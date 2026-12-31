const { Category } = require('../models');
const { HttpError } = require('../middleware/errors');
const { escolher, dadosParaAtualizar, buscarOu404, lerPaginacao, lerCampos } = require('./helpers');

const CAMPOS = ['name', 'slug', 'use_in_menu'];
const PUBLICOS = ['id', ...CAMPOS];

async function listar(query) {
  const { limit, page, consulta } = lerPaginacao(query);
  const where = {};
  if (query.use_in_menu !== undefined) {
    if (!['true', 'false'].includes(query.use_in_menu)) throw new HttpError(400, 'use_in_menu aceita true ou false');
    where.use_in_menu = query.use_in_menu === 'true';
  }
  const attributes = lerCampos(query.fields, PUBLICOS);
  const { rows, count } = await Category.findAndCountAll({ where, attributes, order: [['id', 'ASC']], ...consulta });
  return { data: rows, total: count, limit, page };
}

const buscar = (id) => buscarOu404(Category, id, { attributes: PUBLICOS });

const criar = async (corpo) => escolher(await Category.create(escolher(corpo, CAMPOS)), PUBLICOS);

async function atualizar(id, corpo) {
  const categoria = await buscarOu404(Category, id);
  await categoria.update(dadosParaAtualizar(corpo, CAMPOS));
}

const apagar = async (id) => (await buscarOu404(Category, id)).destroy();

module.exports = { listar, buscar, criar, atualizar, apagar };
