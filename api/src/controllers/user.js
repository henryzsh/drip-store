const jwt = require('jsonwebtoken');
const { tokenSecret } = require('../config/env');
const { User } = require('../models');
const { HttpError } = require('../middleware/errors');

const profileFields = ['cpf', 'phone', 'zipcode', 'street', 'number', 'complement', 'district', 'city', 'state'];
const editableFields = ['firstname', 'surname', 'email', ...profileFields];

const pick = (source, fields) =>
  Object.fromEntries(fields.filter((f) => source[f] !== undefined).map((f) => [f, source[f]]));

const show = (user) => pick(user, ['id', ...editableFields]);

async function findUser(id) {
  const user = await User.findByPk(id);
  if (!user) throw new HttpError(404, 'Usuário não encontrado');
  return user;
}

exports.get = async (req, res) => {
  res.json(show(await findUser(req.params.id)));
};

exports.create = async (req, res) => {
  const { password, confirmPassword } = req.body;
  if (typeof password !== 'string' || password.length < 8) throw new HttpError(400, 'A senha deve ter no mínimo 8 caracteres');
  // o bcrypt ignora tudo depois do byte 72
  if (Buffer.byteLength(password) > 72) throw new HttpError(400, 'A senha é longa demais');
  if (password !== confirmPassword) throw new HttpError(400, 'As senhas não são iguais');

  const email = String(req.body.email || '').trim().toLowerCase();
  if (await User.count({ where: { email } })) throw new HttpError(400, 'Já existe uma conta com este e-mail');

  const user = await User.create({ ...pick(req.body, editableFields), password });
  res.status(201).json(show(user));
};

exports.update = async (req, res) => {
  const user = await findUser(req.params.id);
  const changes = pick(req.body, editableFields);
  if (!Object.keys(changes).length) throw new HttpError(400, 'Nenhum campo para atualizar');
  await user.update(changes);
  res.status(204).end();
};

exports.remove = async (req, res) => {
  await (await findUser(req.params.id)).destroy();
  res.status(204).end();
};

exports.token = async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string') throw new HttpError(400, 'Informe e-mail e senha');

  const user = await User.findByEmailWithPassword(email);
  if (!user || !(await user.comparePassword(password))) throw new HttpError(400, 'E-mail ou senha incorretos');

  res.json({
    token: jwt.sign({ id: user.id }, tokenSecret, { expiresIn: '1d' }),
    user: show(user),
  });
};
