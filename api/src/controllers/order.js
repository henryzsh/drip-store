const service = require('../services/order');

const listar = async (req, res) => res.json(await service.listar(req.user.id));

const buscar = async (req, res) => res.json(await service.buscar(req.user.id, req.params.id));

const criar = async (req, res) => res.status(201).json(await service.criar(req.user.id, req.body));

module.exports = { listar, buscar, criar };
