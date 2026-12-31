// Faz o papel da API quando VITE_API_URL não está definida: tudo fica no navegador.
import { productsData } from '@/data/productsData';
import { calculateCheckoutTotal } from '@/utils/checkout';
import { getSession } from './session';

const USERS_KEY = 'drip_users';
const ORDERS_KEY = 'drip_orders';

// versões antigas guardavam a senha sem proteção nesta chave
localStorage.removeItem('mock_users');

// conta pública para testar a loja; a senha está no README
const demoUser = {
  id: 1,
  nome: 'Cliente Teste',
  email: 'teste@example.com',
  cpf: '529.982.247-25',
  celular: '(85) 99999-9999',
  cep: '60150-161',
  rua: 'Av. Santos Dumont',
  numero: '1510',
  complemento: '',
  bairro: 'Aldeota',
  cidade: 'Fortaleza',
  estado: 'CE',
  salt: 'conta-de-teste',
  hash: '31150097847dae4a6ed689c985685a0507e97ef6141f37ffc566e58aafb2e97c',
};

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? [];
  } catch {
    return [];
  }
}

function readUsers() {
  const users = read(USERS_KEY);
  return users.some(({ id }) => id === demoUser.id) ? users : [demoUser, ...users];
}

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const toHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
const onlyDigits = (value) => String(value ?? '').replace(/\D/g, '');

async function hashPassword(password, salt) {
  const encode = (text) => new TextEncoder().encode(text);
  const key = await crypto.subtle.importKey('raw', encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encode(salt), iterations: 210000 }, key, 256
  );
  return toHex(new Uint8Array(bits));
}

function assertAvailable(users, { id, email, cpf }) {
  const others = users.filter((user) => user.id !== id);
  if (others.some((user) => user.email === email)) throw new Error('Já existe uma conta com este e-mail.');
  if (others.some((user) => onlyDigits(user.cpf) === onlyDigits(cpf))) throw new Error('Já existe uma conta com este CPF.');
}

// eslint-disable-next-line no-unused-vars
const withoutSecrets = ({ hash, salt, ...user }) => user;

export async function login({ email, senha }) {
  const user = readUsers().find((item) => item.email === email);
  if (!user || user.hash !== await hashPassword(senha, user.salt)) {
    throw new Error('E-mail ou senha incorretos.');
  }
  return { token: 'local', user: withoutSecrets(user) };
}

// eslint-disable-next-line no-unused-vars
export async function createUser({ senha, confirmarSenha, ...data }) {
  const users = readUsers();
  assertAvailable(users, data);

  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const user = { ...data, id: Date.now(), salt, hash: await hashPassword(senha, salt) };
  write(USERS_KEY, [...users, user]);
  return { token: 'local', user: withoutSecrets(user) };
}

export async function updateUser({ senhaAtual, ...data }) {
  const users = readUsers();
  const current = users.find((user) => user.id === data.id);
  if (data.email !== current.email && current.hash !== await hashPassword(senhaAtual ?? '', current.salt)) {
    throw new Error('Senha atual incorreta.');
  }
  assertAvailable(users, data);
  write(USERS_KEY, users.map((user) => (user.id === data.id ? { ...user, ...data } : user)));
  return data;
}

export const initialProducts = productsData;
export const getProducts = async () => productsData;

const findProduct = (id) => productsData.find((product) => product.id === id);

export async function createOrder({ items, coupon, customer, delivery, payment }) {
  if (items.some((item) => !findProduct(item.product_id))) throw new Error('Um produto do carrinho não está mais à venda.');
  const cartItems = items.map((item) => ({ ...findProduct(item.product_id), qty: item.quantity }));
  const { subtotal, discount, freight, total } = calculateCheckoutTotal(cartItems, coupon);
  const orders = read(ORDERS_KEY);

  const order = {
    id: orders.length + 1,
    user_id: getSession().user.id,
    created_at: new Date().toISOString(),
    status: 'Pedido recebido',
    subtotal, discount, freight, total, coupon, customer, delivery, payment,
    items: items.map((item, index) => ({
      ...item,
      name: cartItems[index].name,
      unit_price: cartItems[index].priceDiscount ?? cartItems[index].price,
    })),
  };
  write(ORDERS_KEY, [...orders, order]);
  return order;
}

// a foto vem do catálogo porque o endereço dela muda a cada build
const withImages = (order) => ({
  ...order,
  items: order.items.map((item) => ({ ...item, image: findProduct(item.product_id)?.image })),
});

export async function getOrders() {
  const userId = getSession()?.user.id;
  return read(ORDERS_KEY).filter((order) => order.user_id === userId).map(withImages).reverse();
}

export async function getOrder(id) {
  const order = (await getOrders()).find((item) => String(item.id) === String(id));
  if (!order) throw new Error('Pedido não encontrado.');
  return order;
}
