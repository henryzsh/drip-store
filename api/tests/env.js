// valores fixos: os testes nunca usam o banco nem a chave do .env
Object.assign(process.env, {
  KEY_TOKEN: 'chave-de-teste',
  BASE_URL: 'http://localhost:3000',
  DB_DIALECT: 'sqlite',
  DB_STORAGE: ':memory:',
  ADMIN_EMAIL: 'admin@example.com',
  ADMIN_PASSWORD: 'senha-do-admin',
});
