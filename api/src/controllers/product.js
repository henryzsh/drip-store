const service = require('../services/product');
const { UPLOAD_DIR } = require('../config/uploads');
const { HttpError } = require('../middleware/errors');

const ehAdmin = (req) => Boolean(req.user?.is_admin);

const listar = async (req, res) => res.json(await service.listar(req.query, ehAdmin(req)));

const buscar = async (req, res) => res.json(await service.buscar(req.params.id, ehAdmin(req)));

const buscarImagem = async (req, res, next) => {
  const nome = await service.buscarImagem(req.params.nome, ehAdmin(req));
  res.sendFile(nome, { root: UPLOAD_DIR }, (erro) => {
    if (erro && !res.headersSent) next(new HttpError(404, 'Recurso não encontrado'));
  });
};

const criar = async (req, res) => {
  const { id } = await service.criar(req.body);
  res.status(201).json(await service.buscar(id, true));
};

const atualizar = async (req, res) => {
  await service.atualizar(req.params.id, req.body);
  res.status(204).end();
};

const apagar = async (req, res) => {
  await service.apagar(req.params.id);
  res.status(204).end();
};

module.exports = { listar, buscar, buscarImagem, criar, atualizar, apagar };
