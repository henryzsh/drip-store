const express = require('express');
const controller = require('../controllers/order');
const { autenticar } = require('../middleware/authentication');
const { limitarPedido } = require('../middleware/limits');
const { assincrono } = require('../middleware/errors');

const router = express.Router();

router.use(autenticar, express.json());
router.get('/', assincrono(controller.listar));
router.get('/:id(\\d+)', assincrono(controller.buscar));
router.post('/', limitarPedido, assincrono(controller.criar));

module.exports = router;
