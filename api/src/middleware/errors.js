const { ValidationError, ForeignKeyConstraintError } = require('sequelize');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// O Express 4 não captura erro de função async sozinho.
const assincrono = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const MENSAGENS = { 'notNull Violation': 'é obrigatório', 'unique violation': 'já está em uso', 'string violation': 'inválido' };

function mensagemDeCampo({ type, path, message, original }) {
  if (MENSAGENS[type]) return `${path} ${MENSAGENS[type]}`;
  return message.startsWith('Validation ') || original instanceof TypeError ? `${path} inválido` : message;
}

function tratarErro(erro, req, res, next) {
  if (res.headersSent) return next(erro);
  if (erro instanceof ValidationError) {
    return res.status(400).json({ message: [...new Set(erro.errors.map(mensagemDeCampo))].join('; ') });
  }
  if (erro instanceof ForeignKeyConstraintError) return res.status(400).json({ message: 'Registro relacionado não existe' });
  if (erro.type === 'entity.parse.failed') return res.status(400).json({ message: 'JSON inválido' });
  if (erro.status >= 400 && erro.status < 500) return res.status(erro.status).json({ message: erro.message });
  console.error(erro);
  res.status(500).json({ message: 'Erro interno' });
}

module.exports = { HttpError, assincrono, tratarErro };
