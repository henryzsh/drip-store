const jwt = require('jsonwebtoken');
const request = require('supertest');
const app = require('../src/app');
const { User } = require('../src/models');

// Servidor único: o supertest abriria uma porta por chamada e a URL das imagens mudaria.
const servidor = app.listen(0);
const api = request(servidor);
afterAll(() => new Promise((fim) => servidor.close(fim)));

let n = 0;

async function criarUsuario({ admin = false } = {}) {
  const dados = { firstname: 'Ana', surname: 'Silva', email: `ana${++n}@mail.com`, password: '123@123' };
  const { id } = await User.create({ ...dados, is_admin: admin });
  return { ...dados, id, auth: { Authorization: `Bearer ${jwt.sign({ id, v: 0 }, process.env.KEY_TOKEN)}` } };
}

module.exports = { api, criarUsuario };
