const { sequelize, User } = require('../src/models');

(async () => {
  const email = process.argv[2];
  const user = email && (await User.findOne({ where: { email } }));
  if (!user) throw new Error('Informe o email de um usuário já cadastrado');
  await user.update({ is_admin: true });
  console.log(`${user.email} agora é administrador`);
})()
  .catch((erro) => {
    console.error(erro.message || erro);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
