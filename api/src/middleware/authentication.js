const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { HttpError, assincrono } = require('./errors');

const autenticar = assincrono(async (req, res, next) => {
  const [tipo, token] = (req.get('Authorization') || '').split(' ');
  let dados;
  try {
    dados = tipo === 'Bearer' && jwt.verify(token, process.env.KEY_TOKEN, { algorithms: ['HS256'] });
  } catch {
    dados = null;
  }
  req.user = dados && (await User.findByPk(dados.id));
  if (!req.user || req.user.token_version !== dados.v) throw new HttpError(401, 'Token ausente ou inválido');
  next();
});

const autenticarSeHouver = (req, res, next) => (req.get('Authorization') ? autenticar(req, res, next) : next());

const somenteAdmin = [
  autenticar,
  (req, res, next) => next(req.user.is_admin ? undefined : new HttpError(403, 'Só administradores podem fazer isso'))
];

module.exports = { autenticar, autenticarSeHouver, somenteAdmin };
