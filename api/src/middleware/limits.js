const { rateLimit } = require('express-rate-limit');

const MINUTO = 60 * 1000;

// shortcut: contagem na memória e por IP, trocar por um store compartilhado se houver mais de um processo.
const limitar = (minutos, limit, extra) =>
  rateLimit({ windowMs: minutos * MINUTO, limit, message: { message: 'Muitas tentativas. Tente de novo mais tarde' }, ...extra });

module.exports = {
  limitarLogin: limitar(15, 10, { skipSuccessfulRequests: true }),
  limitarCadastro: limitar(15, 20),
  limitarEdicaoDeConta: limitar(15, 20),
  limitarPedido: limitar(15, 20, { keyGenerator: (req) => String(req.user.id) }),
  limitarBusca: limitar(1, 100)
};
