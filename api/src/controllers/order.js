const { Op } = require('sequelize');
const { sequelize, Product, ProductImage, ProductOption, Order, OrderItem } = require('../models');
const { HttpError } = require('../middleware/errors');
const { imageUrl } = require('./image-files');

const coupons = { DESCONTO10: 0.1 };
const cents = (value) => Math.round(value * 100);

const show = (order) => ({
  id: order.id,
  created_at: order.createdAt,
  status: order.status,
  subtotal: order.subtotal,
  discount: order.discount,
  freight: order.freight,
  total: order.total,
  coupon: order.coupon,
  customer: order.customer,
  delivery: order.delivery,
  payment: order.payment,
  items: order.items.map((i) => ({
    product_id: i.product_id,
    name: i.name,
    image: i.image && imageUrl(i.image),
    size: i.size,
    color: i.color,
    quantity: i.quantity,
    unit_price: i.unit_price,
  })),
});

function readText(source, fields, optional = []) {
  const result = {};
  for (const field of fields) {
    const value = String(source?.[field] ?? '').trim().slice(0, 255);
    if (!value && !optional.includes(field)) throw new HttpError(400, `Informe ${field}`);
    result[field] = value;
  }
  return result;
}

exports.list = async (req, res) => {
  const orders = await Order.findAll({
    where: { user_id: req.user.id },
    include: [{ model: OrderItem, as: 'items' }],
    order: [['id', 'DESC']],
  });
  res.json({ data: orders.map(show), total: orders.length });
};

exports.get = async (req, res) => {
  const order = await Order.findOne({
    where: { id: req.params.id, user_id: req.user.id },
    include: [{ model: OrderItem, as: 'items' }],
  });
  if (!order) throw new HttpError(404, 'Pedido não encontrado');
  res.json(show(order));
};

exports.create = async (req, res) => {
  const { items, coupon } = req.body;
  if (!Array.isArray(items) || !items.length) throw new HttpError(400, 'O pedido precisa ter itens');

  const customer = readText(req.body.customer, ['name', 'cpf', 'email', 'phone']);
  const delivery = readText(req.body.delivery, ['street', 'district', 'city', 'state', 'zipcode', 'complement'], ['complement']);
  const payment = readText(req.body.payment, ['method', 'holder', 'last4']);
  if (!/^\d{4}$/.test(payment.last4)) throw new HttpError(400, 'last4 deve ter só os 4 últimos dígitos do cartão');

  const couponCode = coupon ? String(coupon).trim().toUpperCase() : null;
  if (couponCode && !Object.hasOwn(coupons, couponCode)) throw new HttpError(400, 'Cupom inválido');

  const id = await sequelize.transaction(async (transaction) => {
    let fullCents = 0;
    let activeCents = 0;
    const lines = [];

    for (const { product_id, quantity, size, color } of items) {
      if (!Number.isInteger(quantity) || quantity < 1) throw new HttpError(400, 'quantity deve ser um inteiro positivo');
      const product = await Product.findOne({
        where: { id: Number(product_id) || 0, enabled: true },
        include: [{ model: ProductImage, as: 'images' }, { model: ProductOption, as: 'options' }],
        transaction,
      });
      if (!product) throw new HttpError(400, `Produto ${product_id} não encontrado`);

      for (const value of [size, color]) {
        if (value && !product.options.some((o) => o.valueList.includes(String(value)))) {
          throw new HttpError(400, `Opção "${value}" não existe em ${product.name}`);
        }
      }

      // a condição no UPDATE impede vender a mesma unidade duas vezes
      const [updated] = await Product.update(
        { stock: sequelize.literal(`stock - ${quantity}`) },
        { where: { id: product.id, stock: { [Op.gte]: quantity } }, transaction, validate: false },
      );
      if (!updated) throw new HttpError(400, `Estoque insuficiente de ${product.name}`);

      fullCents += cents(product.price) * quantity;
      activeCents += cents(product.activePrice) * quantity;
      lines.push({
        product_id: product.id,
        name: product.name,
        image: product.images[0]?.path,
        size: size ? String(size) : null,
        color: color ? String(color) : null,
        quantity,
        unit_price: product.activePrice,
      });
    }

    const couponCents = couponCode ? Math.round(activeCents * coupons[couponCode]) : 0;
    const totalCents = activeCents - couponCents;
    const order = await Order.create({
      user_id: req.user.id,
      subtotal: fullCents / 100,
      discount: (fullCents - totalCents) / 100,
      freight: 0,
      total: totalCents / 100,
      coupon: couponCode,
      customer,
      delivery,
      payment,
    }, { transaction });
    await OrderItem.bulkCreate(lines.map((line) => ({ ...line, order_id: order.id })), { transaction });
    return order.id;
  });

  const order = await Order.findByPk(id, { include: [{ model: OrderItem, as: 'items' }] });
  res.status(201).json(show(order));
};
