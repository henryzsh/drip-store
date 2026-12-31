const express = require('express');
const cors = require('cors');
const { UPLOAD_DIR } = require('./config/uploads');
const { HttpError, tratarErro } = require('./middleware/errors');

const app = express();

// Chaves simples: o parser padrão lê option[2]=GG como lista e perde o id 2.
app.set('query parser', (texto) => Object.fromEntries(new URLSearchParams(texto || '')));

app.use(cors());
app.use('/uploads', express.static(UPLOAD_DIR));

app.get('/', (req, res) => res.json({ message: 'Bem-vindo' }));
app.use('/v1/user', express.json(), require('./routes/user'));
app.use('/v1/category', express.json(), require('./routes/category'));
app.use('/v1/product', require('./routes/product'));

app.use((req, res, next) => next(new HttpError(404, 'Recurso não encontrado')));
app.use(tratarErro);

module.exports = app;
