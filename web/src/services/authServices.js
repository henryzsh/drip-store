const USERS_STORAGE_KEY = 'mock_users';

function getUsers() {
  const saved = localStorage.getItem(USERS_STORAGE_KEY);

  if (!saved) return [];

  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function sanitizeCpf(cpf) {
  return String(cpf || '').replace(/\D/g, '');
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function findUserByEmail(users, email) {
  const normalizedEmail = normalizeEmail(email);

  return users.find(
    (user) => normalizeEmail(user.usuario_email) === normalizedEmail
  );
}

function userExistsByEmail(users, email) {
  return Boolean(findUserByEmail(users, email));
}

function userExistsByCpf(users, cpf) {
  const sanitizedCpf = sanitizeCpf(cpf);

  return users.some(
    (user) => sanitizeCpf(user.usuario_cpf) === sanitizedCpf
  );
}

export async function createUserRequest(data) {
  const users = getUsers();

  if (userExistsByEmail(users, data.usuario_email)) {
    throw new Error('Já existe uma conta com este e-mail.');
  }

  if (userExistsByCpf(users, data.usuario_cpf)) {
    throw new Error('Já existe uma conta com este CPF.');
  }

  const newUser = {
    usuario_id: Date.now(),
    usuario_nome: data.usuario_nome,
    usuario_email: normalizeEmail(data.usuario_email),
    usuario_cpf: data.usuario_cpf,
    usuario_celular: data.usuario_celular,
    usuario_senha: data.usuario_senha,
  };

  saveUsers([...users, newUser]);

  return {
    usuario_id: newUser.usuario_id,
    detail: 'Usuário criado com sucesso!',
  };
}

export async function createAddressRequest(data) {
  console.log('endereço criado:', data);

  return {
    detail: 'Endereço criado com sucesso!',
  };
}

export async function loginRequest({ email, senha }) {
  const users = getUsers();
  const user = findUserByEmail(users, email);

  if (!user) {
    throw new Error('E-mail não encontrado.');
  }

  if (user.usuario_senha !== senha) {
    throw new Error('Senha inválida.');
  }

  return {
    token: 'fake-token',
    user: {
      id: user.usuario_id,
      nome: user.usuario_nome,
      email: user.usuario_email,
    },
  };
}