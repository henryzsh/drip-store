const request = require('supertest');
const app = require('../src/app');
const seed = require('../src/seed');
const { sequelize } = require('../src/models');

const api = request(app);
const customer = {
  firstname: 'Maria', surname: 'Silva', email: 'maria@example.com', password: 'senha-segura', confirmPassword: 'senha-segura',
};

async function login(email, password) {
  const { body } = await api.post('/v1/user/token').send({ email, password });
  return { headers: { Authorization: `Bearer ${body.token}` }, user: body.user };
}

async function prepare() {
  await seed();
  await api.post('/v1/user').send(customer).expect(201);
  return {
    maria: await login(customer.email, customer.password),
    admin: await login(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD),
  };
}

module.exports = { api, customer, login, prepare, close: () => sequelize.close() };
