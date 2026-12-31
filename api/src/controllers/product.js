const service = require('../services/product');

const baseUrl = (req) => `${req.protocol}://${req.get('host')}`;

const ehAdmin = (req) => Boolean(req.user?.is_admin);

const listar = async (req, res) => res.json(await service.listar(req.query, baseUrl(req), ehAdmin(req)));

const buscar = async (req, res) => res.json(await service.buscar(req.params.id, baseUrl(req), ehAdmin(req)));

const criar = async (req, res) => {
  const { id } = await service.criar(req.body);
  res.status(201).json(await service.buscar(id, baseUrl(req), true));
};

const atualizar = async (req, res) => {
  await service.atualizar(req.params.id, req.body);
  res.status(204).end();
};

const apagar = async (req, res) => {
  await service.apagar(req.params.id);
  res.status(204).end();
};

module.exports = { listar, buscar, criar, atualizar, apagar };
