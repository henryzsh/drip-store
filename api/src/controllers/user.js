const service = require('../services/user');

const buscar = async (req, res) => res.json(await service.buscar(req.params.id, req.user.id));

const criar = async (req, res) => res.status(201).json(await service.criar(req.body));

const atualizar = async (req, res) => {
  await service.atualizar(req.params.id, req.user.id, req.body);
  res.status(204).end();
};

const apagar = async (req, res) => {
  await service.apagar(req.params.id, req.user.id);
  res.status(204).end();
};

const gerarToken = async (req, res) => res.json({ token: await service.gerarToken(req.body) });

module.exports = { buscar, criar, atualizar, apagar, gerarToken };
