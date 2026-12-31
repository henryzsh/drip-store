const express = require('express');
const cors = require('cors');
const { corsOrigin, trustProxy } = require('./config/env');
const { publicDir } = require('./controllers/image-files');
const { errorHandler } = require('./middleware/errors');
const routes = require('./routes');

const app = express();

app.set('trust proxy', trustProxy);
// cada parâmetro é sempre um texto; o padrão do Express perde o id de option[7]=GG
app.set('query parser', (text) => Object.fromEntries(new URLSearchParams(text)));
app.use(cors({ origin: corsOrigin }));
// as imagens dos produtos chegam em base64 no corpo
app.use(express.json({ limit: '10mb' }));
app.use(express.static(publicDir));

app.get('/', (req, res) => res.json({ message: 'Bem-vindo' }));
app.use('/v1', routes);
app.use((req, res) => res.status(404).json({ message: 'Rota não encontrada' }));
app.use(errorHandler);

module.exports = app;
