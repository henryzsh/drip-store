const { Router } = require('express');
const { rateLimit } = require('express-rate-limit');
const controller = require('../controllers/user');
const { autenticar } = require('../middleware/authentication');
const { assincrono } = require('../middleware/errors');

const router = Router();

// shortcut: contagem na memória e por IP, trocar por um store compartilhado se houver mais de um processo ou proxy.
const limite = {
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: 'Muitas tentativas. Tente de novo em 15 minutos' }
};
const limitarLogin = rateLimit({ ...limite, skipSuccessfulRequests: true });
const limitarCadastro = rateLimit({ ...limite, skipFailedRequests: true });

router.post('/', limitarCadastro, assincrono(controller.criar));
router.post('/token', limitarLogin, assincrono(controller.gerarToken));
router.get('/:id(\\d+)', autenticar, assincrono(controller.buscar));
router.put('/:id(\\d+)', autenticar, assincrono(controller.atualizar));
router.delete('/:id(\\d+)', autenticar, assincrono(controller.apagar));

module.exports = router;
