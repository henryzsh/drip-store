const { HttpError } = require('../middleware/errors');

const escolher = (origem, campos) =>
  Object.fromEntries(campos.filter((c) => origem[c] !== undefined).map((c) => [c, origem[c]]));

// Campos que a pessoa pode não ter preenchido ficam fora da resposta.
const escolherPreenchidos = (origem, campos) => escolher(origem, campos.filter((c) => origem[c] !== null));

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

// Teto por busca, inclusive no limit=-1, para um pedido só não derrubar a API.
const MAXIMO = 1000;

function lerPaginacao({ limit = '12', page = '1' }) {
  if (limit === '-1') return { limit: -1, page: 1, consulta: { limit: MAXIMO } };
  if (!/^[1-9]\d{0,3}$/.test(limit) || Number(limit) > MAXIMO) throw new HttpError(400, `limit deve ser -1 ou de 1 a ${MAXIMO}`);
  if (!/^[1-9]\d{0,8}$/.test(page)) throw new HttpError(400, 'page deve ser um número maior que zero');
  const [l, p] = [Number(limit), Number(page)];
  return { limit: l, page: p, consulta: { limit: l, offset: l * (p - 1) } };
}

function lerCampos(fields, permitidos) {
  if (fields === undefined) return permitidos;
  const campos = [...new Set(fields.split(','))];
  if (!campos.every((c) => permitidos.includes(c))) throw new HttpError(400, `fields aceita: ${permitidos.join(', ')}`);
  return campos;
}

module.exports = { escolher, escolherPreenchidos, dadosParaAtualizar, buscarOu404, lerPaginacao, lerCampos };
