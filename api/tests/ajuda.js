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
  const criado = await api.post('/v1/user').send({ ...dados, confirmPassword: dados.password });
  if (admin) await User.update({ is_admin: true }, { where: { id: criado.body.id } });
  const login = await api.post('/v1/user/token').send({ email: dados.email, password: dados.password });
  return { ...dados, id: criado.body.id, auth: { Authorization: `Bearer ${login.body.token}` } };
}

module.exports = { api, criarUsuario };
