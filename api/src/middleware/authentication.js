const jwt = require('jsonwebtoken');
const { tokenSecret } = require('../config/env');
const { User } = require('../models');

async function authenticate(req, res, next) {
  const [scheme, token] = (req.header('Authorization') || '').split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ message: 'Envie o token de acesso' });

  let payload;
  try {
    payload = jwt.verify(token, tokenSecret, { algorithms: ['HS256'] });
  } catch {
    return res.status(401).json({ message: 'Token inválido ou expirado' });
  }

  const user = await User.findByPk(payload.id);
  if (!user) return res.status(401).json({ message: 'Token inválido ou expirado' });

  req.user = user;
  next();
}

function adminOnly(req, res, next) {
  if (!req.user.is_admin) return res.status(403).json({ message: 'Apenas administradores' });
  next();
}

function selfOrAdmin(req, res, next) {
  if (!req.user.is_admin && req.user.id !== Number(req.params.id)) {
    return res.status(403).json({ message: 'Você só pode acessar a sua conta' });
  }
  next();
}

module.exports = { authenticate, adminOnly, selfOrAdmin };
