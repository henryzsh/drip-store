require('dotenv').config({ quiet: true });

if (!process.env.KEY_TOKEN) {
  throw new Error('Defina KEY_TOKEN no arquivo .env (veja .env.example).');
}

module.exports = {
  port: Number(process.env.PORT) || 3000,
  baseUrl: (process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/$/, ''),
  corsOrigin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim()) : '*',
  // quantos proxies ficam na frente da API; o limite de tentativas de login depende do IP certo
  trustProxy: Number(process.env.TRUST_PROXY) || 0,
  tokenSecret: process.env.KEY_TOKEN,
};
