const { Router } = require('express');
const controller = require('../controllers/order');
const { autenticar } = require('../middleware/authentication');
const { assincrono } = require('../middleware/errors');

const router = Router();

router.use(autenticar);
router.get('/', assincrono(controller.listar));
router.get('/:id(\\d+)', assincrono(controller.buscar));
router.post('/', assincrono(controller.criar));

module.exports = router;
