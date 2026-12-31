const { Op } = require('sequelize');
const { sequelize, Product, ProductImage, ProductOption, Order, OrderItem } = require('../models');
const { HttpError } = require('../middleware/errors');
const { enderecoDaImagem } = require('./image-files');
const { escolher } = require('./helpers');

const CUPONS = { DESCONTO10: 0.1 };
const MAXIMO_DE_ITENS = 50;
const MAXIMO_POR_ITEM = 10;
const MAXIMO_NA_LISTA = 100;
// O maior valor que cabe nas colunas DECIMAL(10, 2).
const MAXIMO_EM_CENTAVOS = 9999999999;
const centavos = (valor) => Math.round(valor * 100);

const ITENS = {
  include: [{
    model: OrderItem,
    as: 'items',
    separate: true,
    order: [['id', 'ASC']],
    include: [{ model: Product, as: 'product', attributes: ['enabled'], include: [{ model: ProductImage, as: 'images' }] }]
  }]
};

function formatar(pedido) {
  return {
    ...escolher(pedido, ['id', 'status', 'subtotal', 'discount', 'freight', 'total', 'coupon', 'customer', 'delivery', 'payment']),
    created_at: pedido.createdAt,
    items: pedido.items.map((item) => {
      const imagem = item.product?.enabled && item.product.images[0];
      return {
        ...escolher(item, ['product_id', 'name', 'size', 'color', 'quantity', 'unit_price']),
        image: imagem ? enderecoDaImagem(imagem.path) : null
      };
    })
  };
}

function lerTextos(origem, campos, opcionais = []) {
  return Object.fromEntries(campos.map((campo) => {
    const texto = origem?.[campo] ?? '';
    if (typeof texto !== 'string' || texto.length > 255) throw new HttpError(400, `${campo} inválido`);
    if (!texto.trim() && !opcionais.includes(campo)) throw new HttpError(400, `${campo} é obrigatório`);
    return [campo, texto.trim()];
  }));
}

function lerCupom(cupom) {
  if (!cupom) return null;
  const codigo = typeof cupom === 'string' ? cupom.trim().toUpperCase() : '';
  if (!Object.hasOwn(CUPONS, codigo)) throw new HttpError(400, 'Cupom inválido');
  return codigo;
}

function lerItens(itens) {
  if (!Array.isArray(itens) || itens.length === 0) throw new HttpError(400, 'O pedido precisa ter itens');
  if (itens.length > MAXIMO_DE_ITENS) throw new HttpError(400, `O pedido aceita até ${MAXIMO_DE_ITENS} itens`);
  for (const item of itens) {
    if (!Number.isInteger(item?.product_id)) throw new HttpError(400, 'product_id inválido');
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > MAXIMO_POR_ITEM) {
      throw new HttpError(400, `Cada item aceita de 1 a ${MAXIMO_POR_ITEM} unidades`);
    }
  }
  // Sempre na mesma ordem, para dois pedidos simultâneos não travarem um ao outro.
  return [...itens].sort((a, b) => a.product_id - b.product_id);
}

async function separarItem({ product_id, quantity, size, color }, transaction) {
  const produto = await Product.findOne({ where: { id: product_id, enabled: true }, transaction });
  if (!produto) throw new HttpError(400, `Produto ${product_id} não encontrado`);

  const opcoes = await ProductOption.findAll({ where: { product_id }, transaction });
  for (const [tipo, escolha] of [['text', size], ['color', color]]) {
    const valores = opcoes.filter((o) => o.type === tipo).flatMap((o) => o.values.split(','));
    if (escolha == null ? valores.length : !valores.includes(escolha)) {
      throw new HttpError(400, `Escolha ${tipo === 'color' ? 'uma cor' : 'um tamanho'} disponível em ${produto.name}`);
    }
  }

  // A condição no UPDATE impede vender a mesma unidade duas vezes.
  const [baixou] = await Product.update(
    { stock: sequelize.literal(`stock - ${quantity}`) },
    { where: { id: product_id, stock: { [Op.gte]: quantity } }, validate: false, transaction }
  );
  if (!baixou) throw new HttpError(400, `Estoque insuficiente de ${produto.name}`);

  return {
    cheio: centavos(produto.price) * quantity,
    linha: {
      product_id,
      name: produto.name,
      size: size ?? null,
      color: color ?? null,
      quantity,
      unit_price: produto.price_with_discount > 0 ? produto.price_with_discount : produto.price
    }
  };
}

async function criar(userId, corpo) {
  const itens = lerItens(corpo.items);
  const cupom = lerCupom(corpo.coupon);
  const customer = lerTextos(corpo.customer, ['name', 'cpf', 'email', 'phone']);
  const delivery = lerTextos(corpo.delivery, ['street', 'district', 'city', 'state', 'zipcode', 'complement'], ['complement']);
  const payment = lerTextos(corpo.payment, ['method', 'holder', 'last4']);
  if (!/^\d{4}$/.test(payment.last4)) throw new HttpError(400, 'last4 deve ter só os 4 últimos dígitos do cartão');

  const id = await sequelize.transaction(async (transaction) => {
    const separados = [];
    for (const item of itens) separados.push(await separarItem(item, transaction));

    const cheio = separados.reduce((soma, s) => soma + s.cheio, 0);
    if (cheio > MAXIMO_EM_CENTAVOS) throw new HttpError(400, 'Total do pedido alto demais');
    const comDesconto = separados.reduce((soma, { linha }) => soma + centavos(linha.unit_price) * linha.quantity, 0);
    const total = comDesconto - (cupom ? Math.round(comDesconto * CUPONS[cupom]) : 0);

    const pedido = await Order.create({
      user_id: userId,
      subtotal: cheio / 100,
      discount: (cheio - total) / 100,
      freight: 0,
      total: total / 100,
      coupon: cupom,
      customer,
      delivery,
      payment
    }, { transaction });
    await OrderItem.bulkCreate(separados.map(({ linha }) => ({ ...linha, order_id: pedido.id })), { transaction });
    return pedido.id;
  });

  return buscar(userId, id);
}

async function buscar(userId, id) {
  const pedido = await Order.findOne({ where: { id, user_id: userId }, ...ITENS });
  if (!pedido) throw new HttpError(404, 'Recurso não encontrado');
  return formatar(pedido);
}

async function listar(userId) {
  const { rows, count } = await Order.findAndCountAll({
    where: { user_id: userId }, order: [['id', 'DESC']], limit: MAXIMO_NA_LISTA, distinct: true, ...ITENS
  });
  return { data: rows.map(formatar), total: count };
}

module.exports = { criar, buscar, listar };
