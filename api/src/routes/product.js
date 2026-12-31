const express = require('express');
const controller = require('../controllers/product');
const { autenticarSeHouver, somenteAdmin } = require('../middleware/authentication');
const { limitarBusca } = require('../middleware/limits');
const { assincrono } = require('../middleware/errors');

const router = express.Router();
// somenteAdmin vem antes para não ler corpo grande de quem não pode enviar.
const receberProduto = [somenteAdmin, express.json({ limit: '10mb' })];

router.get('/search', limitarBusca, autenticarSeHouver, assincrono(controller.listar));
router.get('/:id(\\d+)', autenticarSeHouver, assincrono(controller.buscar));
router.post('/', receberProduto, assincrono(controller.criar));
router.put('/:id(\\d+)', receberProduto, assincrono(controller.atualizar));
router.delete('/:id(\\d+)', somenteAdmin, assincrono(controller.apagar));

module.exports = router;
