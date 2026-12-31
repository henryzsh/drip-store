const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { HttpError } = require('../middleware/errors');
const { escolher, dadosParaAtualizar, buscarOu404 } = require('./helpers');

const CAMPOS = ['firstname', 'surname', 'email'];
const PUBLICOS = ['id', ...CAMPOS];

async function criar(corpo) {
  const { password, confirmPassword } = corpo;
  // O bcrypt ignora tudo depois de 72 bytes.
  if (typeof password !== 'string' || password.length < 6 || Buffer.byteLength(password) > 72) {
    throw new HttpError(400, 'A senha deve ter de 6 a 72 caracteres');
  }
  if (password !== confirmPassword) throw new HttpError(400, 'As senhas não são iguais');
  return escolher(await User.create({ ...escolher(corpo, CAMPOS), password }), PUBLICOS);
}

async function buscarPropria(id, userId) {
  const user = await buscarOu404(User, id);
  if (user.id !== userId) throw new HttpError(403, 'Você só pode acessar a sua própria conta');
  return user;
}

const buscar = async (id, userId) => escolher(await buscarPropria(id, userId), PUBLICOS);

async function atualizar(id, userId, corpo) {
  const user = await buscarPropria(id, userId);
  await user.update(dadosParaAtualizar(corpo, CAMPOS));
}

const apagar = async (id, userId) => (await buscarPropria(id, userId)).destroy();

async function gerarToken({ email, password }) {
  if (typeof email !== 'string' || typeof password !== 'string') throw new HttpError(400, 'Informe email e password');
  const user = await User.scope('withPassword').findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) throw new HttpError(400, 'Email ou senha incorretos');
  return jwt.sign({ id: user.id }, process.env.KEY_TOKEN, { expiresIn: '1h' });
}

module.exports = { buscar, criar, atualizar, apagar, gerarToken };
