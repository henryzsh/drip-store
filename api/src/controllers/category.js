const service = require('../services/category');

const listar = async (req, res) => res.json(await service.listar(req.query));

const buscar = async (req, res) => res.json(await service.buscar(req.params.id));

const criar = async (req, res) => res.status(201).json(await service.criar(req.body));

const atualizar = async (req, res) => {
  await service.atualizar(req.params.id, req.body);
  res.status(204).end();
};

const apagar = async (req, res) => {
  await service.apagar(req.params.id);
  res.status(204).end();
};

module.exports = { listar, buscar, criar, atualizar, apagar };
