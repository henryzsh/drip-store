const { port } = require('./config/env');
const { sequelize } = require('./models');
const app = require('./app');

async function start() {
  await sequelize.authenticate();
  await sequelize.sync();
  app.listen(port, () => console.log(`API em http://localhost:${port}`));
}

start().catch((error) => {
  console.error('Não foi possível iniciar a API:', error.message);
  process.exit(1);
});
