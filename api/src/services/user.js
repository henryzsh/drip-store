const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { HttpError } = require('../middleware/errors');
const { escolher, escolherPreenchidos, dadosParaAtualizar, buscarOu404 } = require('./helpers');

const CAMPOS = [
  'firstname', 'surname', 'email',
  'cpf', 'phone', 'zipcode', 'street', 'number', 'complement', 'district', 'city', 'state'
];
const PUBLICOS = ['id', ...CAMPOS];
// Comparado quando o email não existe, para o tempo de resposta não revelar quem tem conta.
const HASH_FALSO = bcrypt.hashSync('ninguém', 10);

function validarSenha({ password, confirmPassword }) {
  // O bcrypt ignora tudo depois de 72 bytes.
  if (typeof password !== 'string' || password.length < 6 || Buffer.byteLength(password) > 72) {
    throw new HttpError(400, 'A senha deve ter de 6 a 72 caracteres');
  }
  if (password !== confirmPassword) throw new HttpError(400, 'As senhas não são iguais');
}

async function criar(corpo) {
  validarSenha(corpo);
  return escolher(await User.create(escolher(corpo, [...CAMPOS, 'password'])), PUBLICOS);
}

async function buscarPropria(id, userId) {
  const user = await buscarOu404(User.scope('withPassword'), id);
  if (user.id !== userId) throw new HttpError(403, 'Você só pode acessar a sua própria conta');
  return user;
}

const buscar = async (id, userId) => escolherPreenchidos(await buscarPropria(id, userId), PUBLICOS);

async function atualizar(id, userId, corpo) {
  const user = await buscarPropria(id, userId);
  const dados = dadosParaAtualizar(corpo, [...CAMPOS, 'password']);
  const trocaSenha = dados.password !== undefined;
  if (trocaSenha || (dados.email !== undefined && dados.email !== user.email)) {
    if (typeof corpo.currentPassword !== 'string' || !(await bcrypt.compare(corpo.currentPassword, user.password))) {
      throw new HttpError(400, 'Senha atual incorreta ou não informada');
    }
  }
  if (trocaSenha) {
    validarSenha(corpo);
    dados.token_version = user.token_version + 1;
  }
  await user.update(dados);
}

const apagar = async (id, userId) => (await buscarPropria(id, userId)).destroy();

async function gerarToken({ email, password }) {
  if (typeof email !== 'string' || typeof password !== 'string') throw new HttpError(400, 'Informe email e password');
  const user = await User.scope('withPassword').findOne({ where: { email } });
  const confere = await bcrypt.compare(password, user ? user.password : HASH_FALSO);
  if (!user || !confere) throw new HttpError(400, 'Email ou senha incorretos');
  return jwt.sign({ id: user.id, v: user.token_version }, process.env.KEY_TOKEN, { algorithm: 'HS256', expiresIn: '1h' });
}

module.exports = { buscar, criar, atualizar, apagar, gerarToken };
