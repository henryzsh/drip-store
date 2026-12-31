const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { buscarImagem } = require('./controllers/product');
const { autenticarSeHouver } = require('./middleware/authentication');
const { HttpError, assincrono, tratarErro } = require('./middleware/errors');

const app = express();

// Chaves simples: o parser padrão lê option[2]=GG como lista e perde o id 2.
app.set('query parser', (texto) => Object.fromEntries(new URLSearchParams(texto || '')));

// Quantos proxies existem na frente da API; sem isso o limite de tentativas vê todos os visitantes como um só.
app.set('trust proxy', Number(process.env.TRUST_PROXY) || 0);

// cross-origin: o site fica em outro endereço e precisa mostrar as imagens.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors());

app.get('/', (req, res) => res.json({ message: 'Bem-vindo' }));
app.get('/uploads/:nome', autenticarSeHouver, assincrono(buscarImagem));
app.use('/v1/user', express.json(), require('./routes/user'));
app.use('/v1/category', express.json(), require('./routes/category'));
app.use('/v1/product', require('./routes/product'));
app.use('/v1/order', express.json(), require('./routes/order'));

app.use((req, res, next) => next(new HttpError(404, 'Recurso não encontrado')));
app.use(tratarErro);

module.exports = app;
