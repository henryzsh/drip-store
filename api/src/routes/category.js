const { Router } = require('express');
const controller = require('../controllers/category');
const { somenteAdmin } = require('../middleware/authentication');
const { assincrono } = require('../middleware/errors');

const router = Router();

router.get('/search', assincrono(controller.listar));
router.get('/:id(\\d+)', assincrono(controller.buscar));
router.post('/', somenteAdmin, assincrono(controller.criar));
router.put('/:id(\\d+)', somenteAdmin, assincrono(controller.atualizar));
router.delete('/:id(\\d+)', somenteAdmin, assincrono(controller.apagar));

module.exports = router;
