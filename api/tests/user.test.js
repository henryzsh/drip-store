const jwt = require('jsonwebtoken');
const { api, criarUsuario } = require('./ajuda');
const { User } = require('../src/models');

const novo = { firstname: 'Bia', surname: 'Souza', email: 'bia@mail.com', password: '123@123', confirmPassword: '123@123' };

describe('POST /v1/user', () => {
  test('cadastra sem token e guarda só o hash da senha', async () => {
    const res = await api.post('/v1/user').send(novo);
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: expect.any(Number), firstname: 'Bia', surname: 'Souza', email: 'bia@mail.com' });
    const salvo = await User.scope('withPassword').findByPk(res.body.id);
    expect(salvo.password).toMatch(/^\$2[aby]\$/);
  });

  test('recusa email repetido', async () => {
    expect((await api.post('/v1/user').send({ ...novo, email: 'BIA@mail.com' })).status).toBe(400);
  });

  test('explica o erro em português, com o nome do campo', async () => {
    const mensagem = async (troca) => (await api.post('/v1/user').send({ ...novo, email: 'msg@mail.com', ...troca })).body.message;
    expect(await mensagem({ firstname: undefined })).toBe('firstname é obrigatório');
    expect(await mensagem({ firstname: '' })).toBe('firstname inválido');
    expect(await mensagem({ firstname: { a: 1 } })).toBe('firstname inválido');
    expect(await mensagem({ email: 'x' })).toBe('Email inválido');
    expect(await mensagem({ email: novo.email })).toBe('email já está em uso');
  });

  test.each([
    ['sem nome', { firstname: undefined }],
    ['email inválido', { email: 'nao-e-email' }],
    ['email que não é texto', { email: { a: 1 } }],
    ['senhas diferentes', { confirmPassword: 'outra' }],
    ['sem senha', { password: undefined, confirmPassword: undefined }],
    ['senha que o bcrypt cortaria', { password: 'a'.repeat(73), confirmPassword: 'a'.repeat(73) }]
  ])('400 com %s', async (_, troca) => {
    const res = await api.post('/v1/user').send({ ...novo, email: 'outra@mail.com', ...troca });
    expect(res.status).toBe(400);
  });

  test('ninguém vira administrador pelo cadastro nem pela edição', async () => {
    const res = await api.post('/v1/user').send({ ...novo, email: 'esperta@mail.com', is_admin: true });
    expect((await User.findByPk(res.body.id)).is_admin).toBe(false);
    const u = await criarUsuario();
    await api.put(`/v1/user/${u.id}`).set(u.auth).send({ firstname: 'X', is_admin: true });
    expect((await User.findByPk(u.id)).is_admin).toBe(false);
  });

  test('413 com corpo grande demais', async () => {
    expect((await api.post('/v1/user').send({ ...novo, firstname: 'a'.repeat(200000) })).status).toBe(413);
  });

  test('400 com JSON quebrado', async () => {
    const res = await api.post('/v1/user').set('Content-Type', 'application/json').send('{"firstname":');
    expect(res.status).toBe(400);
  });
});

describe('POST /v1/user/token', () => {
  test('devolve um JWT que vence', async () => {
    const u = await criarUsuario();
    const res = await api.post('/v1/user/token').send({ email: u.email, password: u.password });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ token: expect.any(String) });
    const dados = jwt.verify(res.body.token, process.env.KEY_TOKEN);
    expect(dados.id).toBe(u.id);
    expect(dados.exp).toBeGreaterThan(dados.iat);
  });

  test('mesma resposta 400 para senha errada e email inexistente', async () => {
    const u = await criarUsuario();
    const senha = await api.post('/v1/user/token').send({ email: u.email, password: 'errada' });
    const email = await api.post('/v1/user/token').send({ email: 'ninguem@mail.com', password: 'errada' });
    expect([senha.status, email.status]).toEqual([400, 400]);
    expect(senha.body).toEqual(email.body);
  });

  test('email inexistente também gasta o tempo do bcrypt', async () => {
    const comparar = jest.spyOn(require('bcrypt'), 'compare');
    await api.post('/v1/user/token').send({ email: 'ninguem@mail.com', password: 'errada' });
    expect(comparar).toHaveBeenCalledTimes(1);
    comparar.mockRestore();
  });

  test('400 sem os campos', async () => {
    expect((await api.post('/v1/user/token').send({})).status).toBe(400);
  });
});

describe('GET /v1/user/:id', () => {
  test('403 nos dados de outra pessoa', async () => {
    const [u, outra] = [await criarUsuario(), await criarUsuario()];
    expect((await api.get(`/v1/user/${outra.id}`).set(u.auth)).status).toBe(403);
  });

  test('devolve o usuário sem a senha', async () => {
    const u = await criarUsuario();
    const res = await api.get(`/v1/user/${u.id}`).set(u.auth);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id: u.id, firstname: 'Ana', surname: 'Silva', email: u.email });
  });

  test.each(['999999', 'abc', '1abc'])('404 para o id %s', async (id) => {
    const u = await criarUsuario();
    expect((await api.get(`/v1/user/${id}`).set(u.auth)).status).toBe(404);
  });
});

describe('PUT /v1/user/:id', () => {
  test('atualiza a própria conta', async () => {
    const u = await criarUsuario();
    const res = await api.put(`/v1/user/${u.id}`).set(u.auth).send({ firstname: 'Nova', surname: 'Silva', email: u.email });
    expect(res.status).toBe(204);
    expect((await api.get(`/v1/user/${u.id}`).set(u.auth)).body.firstname).toBe('Nova');
  });

  test('trocar email ou senha exige a senha atual', async () => {
    const u = await criarUsuario();
    const mudar = async (corpo) => (await api.put(`/v1/user/${u.id}`).set(u.auth).send(corpo)).status;
    expect(await mudar({ email: 'novo-email@mail.com' })).toBe(400);
    expect(await mudar({ email: 'novo-email@mail.com', currentPassword: 'errada' })).toBe(400);
    expect(await mudar({ password: 'nova-senha', confirmPassword: 'nova-senha' })).toBe(400);
    expect(await mudar({ password: 'nova-senha', confirmPassword: 'outra', currentPassword: u.password })).toBe(400);
    expect(await mudar({ email: 'novo-email@mail.com', currentPassword: u.password })).toBe(204);
    expect((await api.get(`/v1/user/${u.id}`).set(u.auth)).body.email).toBe('novo-email@mail.com');
  });

  test('trocar a senha derruba os tokens antigos', async () => {
    const u = await criarUsuario();
    const res = await api.put(`/v1/user/${u.id}`).set(u.auth).send({ password: 'nova-senha', confirmPassword: 'nova-senha', currentPassword: u.password });
    expect(res.status).toBe(204);
    expect((await api.get(`/v1/user/${u.id}`).set(u.auth)).status).toBe(401);
    expect((await api.post('/v1/user/token').send({ email: u.email, password: u.password })).status).toBe(400);
    const { token } = (await api.post('/v1/user/token').send({ email: u.email, password: 'nova-senha' })).body;
    expect((await api.get(`/v1/user/${u.id}`).set('Authorization', `Bearer ${token}`)).status).toBe(200);
  });

  test('400 com corpo vazio e com email inválido', async () => {
    const u = await criarUsuario();
    expect((await api.put(`/v1/user/${u.id}`).set(u.auth).send({})).status).toBe(400);
    expect((await api.put(`/v1/user/${u.id}`).set(u.auth).send({ email: 'x', currentPassword: u.password })).status).toBe(400);
  });

  test('404 quando não existe', async () => {
    const u = await criarUsuario();
    expect((await api.put('/v1/user/999999').set(u.auth).send({ firstname: 'X' })).status).toBe(404);
  });

  test('403 na conta de outra pessoa', async () => {
    const [u, outra] = [await criarUsuario(), await criarUsuario()];
    expect((await api.put(`/v1/user/${outra.id}`).set(u.auth).send({ firstname: 'X' })).status).toBe(403);
    expect((await api.delete(`/v1/user/${outra.id}`).set(u.auth)).status).toBe(403);
    expect((await api.get(`/v1/user/${outra.id}`).set(outra.auth)).body.firstname).toBe('Ana');
  });
});

describe('DELETE /v1/user/:id', () => {
  test('apaga a própria conta e o token dela para de valer', async () => {
    const u = await criarUsuario();
    const res = await api.delete(`/v1/user/${u.id}`).set(u.auth);
    expect(res.status).toBe(204);
    expect(res.text).toBe('');
    expect(await User.count({ where: { id: u.id } })).toBe(0);
    expect((await api.get(`/v1/user/${u.id}`).set(u.auth)).status).toBe(401);
  });
});

describe('token', () => {
  const rotas = [
    ['get', '/v1/user/1'], ['put', '/v1/user/1'], ['delete', '/v1/user/1'],
    ['post', '/v1/category'], ['put', '/v1/category/1'], ['delete', '/v1/category/1'],
    ['post', '/v1/product'], ['put', '/v1/product/1'], ['delete', '/v1/product/1']
  ];

  test.each(rotas)('401 em %s %s sem token, inválido, vencido ou sem Bearer', async (metodo, url) => {
    const valido = jwt.sign({ id: 1 }, process.env.KEY_TOKEN, { expiresIn: '1h' });
    const vencido = jwt.sign({ id: 1 }, process.env.KEY_TOKEN, { expiresIn: -10 });
    expect((await api[metodo](url)).status).toBe(401);
    for (const valor of ['Bearer invalido', `Bearer ${vencido}`, valido]) {
      expect((await api[metodo](url).set('Authorization', valor)).status).toBe(401);
    }
  });
});
