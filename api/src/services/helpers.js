const { HttpError } = require('../middleware/errors');

const escolher = (origem, campos) =>
  Object.fromEntries(campos.filter((c) => origem[c] !== undefined).map((c) => [c, origem[c]]));

function dadosParaAtualizar(corpo, campos) {
  const dados = escolher(corpo, campos);
  if (Object.keys(dados).length === 0) throw new HttpError(400, 'Envie pelo menos um campo para atualizar');
  return dados;
}

async function buscarOu404(model, id, opcoes) {
  const registro = await model.findByPk(id, opcoes);
  if (!registro) throw new HttpError(404, 'Recurso não encontrado');
  return registro;
}

function lerPaginacao({ limit = '12', page = '1' }) {
  if (limit === '-1') return { limit: -1, page: 1, consulta: {} };
  if (!/^[1-9]\d{0,8}$/.test(limit)) throw new HttpError(400, 'limit deve ser -1 ou um número maior que zero');
  if (!/^[1-9]\d{0,8}$/.test(page)) throw new HttpError(400, 'page deve ser um número maior que zero');
  const [l, p] = [Number(limit), Number(page)];
  return { limit: l, page: p, consulta: { limit: l, offset: l * (p - 1) } };
}

function lerCampos(fields, permitidos) {
  if (fields === undefined) return permitidos;
  const campos = fields.split(',');
  if (!campos.every((c) => permitidos.includes(c))) throw new HttpError(400, `fields aceita: ${permitidos.join(', ')}`);
  return campos;
}

module.exports = { escolher, dadosParaAtualizar, buscarOu404, lerPaginacao, lerCampos };
