const path = require('path');
const { Op, fn, col, where: comparar } = require('sequelize');
const { sequelize, Product, Category, ProductImage, ProductOption, ProductCategory } = require('../models');
const { HttpError } = require('../middleware/errors');
const { escolher, escolherPreenchidos, dadosParaAtualizar, buscarOu404, lerPaginacao, lerCampos } = require('./helpers');
const arquivos = require('./image-files');

const CAMPOS = [
  'enabled', 'name', 'slug', 'use_in_menu', 'stock', 'description', 'price', 'price_with_discount',
  'brand', 'gender', 'condition', 'code', 'rating', 'reviews'
];
const DETALHES = CAMPOS.slice(8);
const LISTAS = ['category_ids', 'images', 'options'];
const PUBLICOS = ['id', ...CAMPOS.filter((c) => c !== 'use_in_menu'), ...LISTAS];

const FILHOS = [
  { model: Category, as: 'categories', attributes: ['id'], through: { attributes: [] } },
  { model: ProductImage, as: 'images', separate: true, order: [['id', 'ASC']] },
  { model: ProductOption, as: 'options', separate: true, order: [['id', 'ASC']] }
];

const formatar = (produto) => ({
  ...escolher(produto, PUBLICOS.filter((c) => !DETALHES.includes(c))),
  ...escolherPreenchidos(produto, DETALHES),
  category_ids: produto.categories.map((c) => c.id).sort((a, b) => a - b),
  images: produto.images.map((i) => ({ id: i.id, content: arquivos.enderecoDaImagem(i.path) })),
  options: produto.options.map((o) => ({
    ...escolher(o, ['id', 'title', 'shape', 'radius', 'type']),
    values: o.values.split(',')
  }))
});

async function montarFiltro(query, admin) {
  const filtros = admin ? [] : [{ enabled: true }];

  if (query.match !== undefined) {
    const contem = { [Op.substring]: query.match.replace(/[\\%_]/g, '\\$&') };
    filtros.push({ [Op.or]: [{ name: contem }, { description: contem }] });
  }

  if (query['price-range'] !== undefined) {
    const [, min, max] = /^(\d{1,8}(?:\.\d{1,2})?)-(\d{1,8}(?:\.\d{1,2})?)$/.exec(query['price-range']) || [];
    if (min === undefined || Number(min) > Number(max)) throw new HttpError(400, 'price-range deve ser como 100-200');
    filtros.push({ price: { [Op.between]: [Number(min), Number(max)] } });
  }

  if (query.category_ids !== undefined) {
    if (!/^\d+(,\d+)*$/.test(query.category_ids)) throw new HttpError(400, 'category_ids deve ser como 15,24');
    const ligacoes = await ProductCategory.findAll({ where: { category_id: query.category_ids.split(',') } });
    filtros.push({ id: ligacoes.map((l) => l.product_id) });
  }

  const opcoesPedidas = Object.keys(query).filter((c) => c.startsWith('option'));
  if (opcoesPedidas.length > 10) throw new HttpError(400, 'Use no máximo 10 filtros option');
  for (const chave of opcoesPedidas) {
    const [, opcao] = /^option\[(.+)\]$/.exec(chave) || [];
    if (!opcao) throw new HttpError(400, 'option deve ser como option[45]=GG,PP ou option[Tamanho]=GG,PP');
    const opcoes = await ProductOption.findAll({
      where: {
        [/^\d+$/.test(opcao) ? 'id' : 'title']: opcao,
        [Op.or]: query[chave].split(',').map((v) => comparar(fn('FIND_IN_SET', v, col('values')), { [Op.gt]: 0 }))
      }
    });
    filtros.push({ id: opcoes.map((o) => o.product_id) });
  }

  return { [Op.and]: filtros };
}

async function listar(query, admin) {
  const { limit, page, consulta } = lerPaginacao(query);
  const campos = lerCampos(query.fields, PUBLICOS);
  const { rows, count } = await Product.findAndCountAll({
    where: await montarFiltro(query, admin),
    include: FILHOS,
    distinct: true,
    order: [['id', 'ASC']],
    ...consulta
  });
  return { data: rows.map((p) => escolher(formatar(p), campos)), total: count, limit, page };
}

async function buscar(id, admin) {
  const produto = await buscarOu404(Product, id, { include: FILHOS });
  if (!produto.enabled && !admin) throw new HttpError(404, 'Recurso não encontrado');
  return formatar(produto);
}

async function buscarImagem(nome, admin) {
  const imagem = await ProductImage.findOne({
    where: { path: `uploads/${nome}` },
    include: [{ model: Product, as: 'product', attributes: ['enabled'] }]
  });
  if (!imagem || (!imagem.product.enabled && !admin)) throw new HttpError(404, 'Recurso não encontrado');
  return path.basename(imagem.path);
}

function validarListas(corpo) {
  for (const nome of LISTAS) {
    if (corpo[nome] !== undefined && !Array.isArray(corpo[nome])) throw new HttpError(400, `${nome} deve ser uma lista`);
  }
  if (!(corpo.category_ids || []).every((id) => Number.isInteger(id) && id > 0 && id <= 2147483647)) {
    throw new HttpError(400, 'category_ids deve ter só ids de categoria');
  }
  for (const nome of LISTAS) {
    if ((corpo[nome] || []).length > 100) throw new HttpError(400, `${nome} aceita no máximo 100 itens`);
  }
  for (const item of [...(corpo.images || []), ...(corpo.options || [])]) {
    if (!item || typeof item !== 'object') throw new HttpError(400, 'Item inválido em images ou options');
  }
}

function lerOpcao(opcao) {
  const dados = escolher(opcao, ['title', 'shape', 'radius', 'type']);
  if (typeof dados.radius === 'string') dados.radius = dados.radius.replace(/px$/, '');
  // O escopo usa "value" e "values" para a mesma coisa.
  const valores = opcao.values ?? opcao.value;
  if (valores !== undefined) {
    if (!Array.isArray(valores) || valores.some((v) => !['string', 'number'].includes(typeof v) || /^\s*$|,/.test(v))) {
      throw new HttpError(400, 'values deve ser uma lista de textos sem vírgula');
    }
    dados.values = valores.join(',');
  }
  return dados;
}

async function salvarListas(produto, corpo, { transaction, arquivosNovos, arquivosVelhos }) {
  const guardar = async (content) => {
    const caminho = await arquivos.salvar(content);
    arquivosNovos.push(caminho);
    return caminho;
  };
  const doProduto = async (model, id) => {
    const filho = await model.findOne({ where: { id: Number(id) || 0, product_id: produto.id }, transaction });
    if (!filho) throw new HttpError(400, `O id ${id} não pertence a este produto`);
    return filho;
  };

  if (corpo.category_ids) await produto.setCategories([...new Set(corpo.category_ids)], { transaction });

  for (const imagem of corpo.images || []) {
    if (imagem.id === undefined) {
      await ProductImage.create({ product_id: produto.id, enabled: true, path: await guardar(imagem.content) }, { transaction });
      continue;
    }
    const atual = await doProduto(ProductImage, imagem.id);
    if (imagem.deleted === true) {
      arquivosVelhos.push(atual.path);
      await atual.destroy({ transaction });
    } else if (!String(imagem.content).endsWith(`/${atual.path}`)) {
      arquivosVelhos.push(atual.path);
      await atual.update({ path: await guardar(imagem.content) }, { transaction });
    }
  }

  for (const opcao of corpo.options || []) {
    if (opcao.id === undefined) {
      await ProductOption.create({ product_id: produto.id, ...lerOpcao(opcao) }, { transaction });
      continue;
    }
    const atual = await doProduto(ProductOption, opcao.id);
    if (opcao.deleted === true) await atual.destroy({ transaction });
    else await atual.update(lerOpcao(opcao), { transaction });
  }
}

async function gravar(corpo, salvarProduto) {
  validarListas(corpo);
  const arquivosNovos = [];
  const arquivosVelhos = [];
  let produto;
  try {
    produto = await sequelize.transaction(async (transaction) => {
      const salvo = await salvarProduto(transaction);
      await salvarListas(salvo, corpo, { transaction, arquivosNovos, arquivosVelhos });
      return salvo;
    });
  } catch (erro) {
    await arquivos.apagar(arquivosNovos);
    throw erro;
  }
  await arquivos.apagar(arquivosVelhos);
  return produto;
}

const criar = (corpo) =>
  gravar(corpo, (transaction) => Product.create(escolher(corpo, CAMPOS), { transaction }));

async function atualizar(id, corpo) {
  dadosParaAtualizar(corpo, [...CAMPOS, ...LISTAS]);
  await gravar(corpo, async (transaction) => {
    const produto = await buscarOu404(Product, id, { transaction, lock: true });
    return produto.update(escolher(corpo, CAMPOS), { transaction });
  });
}

async function apagar(id) {
  const caminhos = await sequelize.transaction(async (transaction) => {
    const produto = await buscarOu404(Product, id, { include: [{ model: ProductImage, as: 'images' }], transaction, lock: true });
    await produto.destroy({ transaction });
    return produto.images.map((i) => i.path);
  });
  await arquivos.apagar(caminhos);
}

module.exports = { listar, buscar, buscarImagem, criar, atualizar, apagar };
