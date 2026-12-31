const { HttpError } = require('../middleware/errors');

function readPagination({ limit = '12', page = '1' }) {
  const limitNumber = Number(limit);
  const pageNumber = Number(page);

  if (!Number.isInteger(limitNumber) || (limitNumber < 1 && limitNumber !== -1)) {
    throw new HttpError(400, 'limit deve ser um número inteiro positivo ou -1');
  }
  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    throw new HttpError(400, 'page deve ser um número inteiro positivo');
  }
  if (limitNumber === -1) return { limit: -1, page: 1, query: {} };

  return {
    limit: limitNumber,
    page: pageNumber,
    query: { limit: limitNumber, offset: limitNumber * (pageNumber - 1) },
  };
}

function readFields(fields, allowed) {
  if (!fields) return allowed;
  const list = fields.split(',').map((f) => f.trim()).filter(Boolean);
  const invalid = list.filter((f) => !allowed.includes(f));
  if (invalid.length) throw new HttpError(400, `Campos inválidos: ${invalid.join(', ')}`);
  return list;
}

module.exports = { readPagination, readFields };
