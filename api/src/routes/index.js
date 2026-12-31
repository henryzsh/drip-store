const { Router } = require('express');
const { rateLimit } = require('express-rate-limit');
const { authenticate, adminOnly, selfOrAdmin } = require('../middleware/authentication');
const user = require('../controllers/user');
const category = require('../controllers/category');
const product = require('../controllers/product');
const order = require('../controllers/order');

// o Express 4 não encaminha erros de funções async
const run = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const auth = run(authenticate);

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Muitas tentativas. Tente de novo em alguns minutos.' },
});

const router = Router();

router.post('/user/token', loginLimit, run(user.token));
router.post('/user', run(user.create));
router.get('/user/:id', auth, selfOrAdmin, run(user.get));
router.put('/user/:id', auth, selfOrAdmin, run(user.update));
router.delete('/user/:id', auth, selfOrAdmin, run(user.remove));

for (const [path, controller] of [['category', category], ['product', product]]) {
  router.get(`/${path}/search`, run(controller.search));
  router.get(`/${path}/:id`, run(controller.get));
  router.post(`/${path}`, auth, adminOnly, run(controller.create));
  router.put(`/${path}/:id`, auth, adminOnly, run(controller.update));
  router.delete(`/${path}/:id`, auth, adminOnly, run(controller.remove));
}

router.get('/order', auth, run(order.list));
router.get('/order/:id', auth, run(order.get));
router.post('/order', auth, run(order.create));

module.exports = router;
