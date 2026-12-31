const fs = require('fs');
const mysql = require('mysql2/promise');
const { sequelize } = require('../src/models');

beforeAll(async () => {
  const conexao = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS
  });
  await conexao.query(`DROP DATABASE IF EXISTS \`${process.env.DB_NAME}\``);
  await conexao.query(`CREATE DATABASE \`${process.env.DB_NAME}\``);
  await conexao.end();
  await sequelize.sync();
});

afterAll(async () => {
  await sequelize.close();
  fs.rmSync(process.env.UPLOAD_DIR, { recursive: true, force: true });
});
