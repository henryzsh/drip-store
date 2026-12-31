const { Router } = require('express');
const controller = require('../controllers/user');
const { autenticar } = require('../middleware/authentication');
const { limitarLogin, limitarCadastro, limitarEdicaoDeConta } = require('../middleware/limits');
const { assincrono } = require('../middleware/errors');

const router = Router();

router.post('/', limitarCadastro, assincrono(controller.criar));
router.post('/token', limitarLogin, assincrono(controller.gerarToken));
router.get('/:id(\\d+)', autenticar, assincrono(controller.buscar));
router.put('/:id(\\d+)', autenticar, limitarEdicaoDeConta, assincrono(controller.atualizar));
router.delete('/:id(\\d+)', autenticar, assincrono(controller.apagar));

module.exports = router;
