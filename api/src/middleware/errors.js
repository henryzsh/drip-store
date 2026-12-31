const { ValidationError, ForeignKeyConstraintError } = require('sequelize');

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof ValidationError) {
    return res.status(400).json({ message: 'Dados incorretos', details: error.errors.map((e) => e.message) });
  }
  if (error instanceof ForeignKeyConstraintError) {
    return res.status(400).json({ message: 'Dados incorretos: referência inexistente' });
  }
  // HttpError e erros do express.json (JSON inválido, corpo grande demais)
  const status = error.status || 500;
  if (status >= 500) console.error(error);
  res.status(status).json({ message: status >= 500 ? 'Erro interno' : error.message });
}

module.exports = { HttpError, errorHandler };
