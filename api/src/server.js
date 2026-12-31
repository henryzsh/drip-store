const app = require('./app');
const { sequelize } = require('./models');

const port = process.env.PORT || 3000;

async function iniciar() {
  if ((process.env.KEY_TOKEN || '').length < 32) throw new Error('KEY_TOKEN no .env precisa de pelo menos 32 caracteres (veja o .env.example)');
  await sequelize.sync();
  app.listen(port, () => console.log(`Servidor rodando no endereço http://localhost:${port}`));
}

iniciar().catch((erro) => {
  console.error('Não foi possível iniciar a API:', erro.message || erro);
  process.exit(1);
});
