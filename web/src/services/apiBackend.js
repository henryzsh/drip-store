import { buildProduct } from '@/data/productsData';
import { SESSION_EXPIRED, getSession } from './session';

const baseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, { method = 'GET', body, token = getSession()?.token } = {}) {
  let response;

  try {
    response = await fetch(`${baseUrl}/v1${path}`, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Não foi possível falar com a loja. Tente de novo.');
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (response.ok) return data;

  if (response.status === 401 && token) window.dispatchEvent(new Event(SESSION_EXPIRED));
  throw new Error(data.message || 'Algo deu errado. Tente de novo.');
}

const fieldNames = {
  email: 'email',
  cpf: 'cpf',
  celular: 'phone',
  cep: 'zipcode',
  rua: 'street',
  numero: 'number',
  complemento: 'complement',
  bairro: 'district',
  cidade: 'city',
  estado: 'state',
};

function toApiUser({ nome, ...user }) {
  const [firstname, ...rest] = nome.trim().split(/\s+/);
  const fields = Object.entries(fieldNames).map(([ours, theirs]) => [theirs, user[ours] ?? '']);
  return { firstname, surname: rest.join(' '), ...Object.fromEntries(fields) };
}

function fromApiUser(user) {
  const fields = Object.entries(fieldNames).map(([ours, theirs]) => [ours, user[theirs] ?? '']);
  return { id: user.id, nome: `${user.firstname} ${user.surname}`, ...Object.fromEntries(fields) };
}

// a API devolve só o token, e o id de quem entrou vem dentro dele
function readUserId(token) {
  const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(atob(payload)).id;
}

export async function login({ email, senha }) {
  const { token } = await request('/user/token', { method: 'POST', body: { email, password: senha }, token: null });
  const user = await request(`/user/${readUserId(token)}`, { token });
  return { token, user: fromApiUser(user) };
}

export async function createUser({ senha, confirmarSenha, ...user }) {
  await request('/user', {
    method: 'POST',
    body: { ...toApiUser(user), password: senha, confirmPassword: confirmarSenha },
  });
  return login({ email: user.email, senha });
}

export async function updateUser({ senhaAtual, ...user }) {
  await request(`/user/${user.id}`, { method: 'PUT', body: { ...toApiUser(user), currentPassword: senhaAtual } });
  return fromApiUser(await request(`/user/${user.id}`));
}

export async function getProducts() {
  const [products, categories] = await Promise.all([
    request('/product/search?limit=-1'),
    request('/category/search?limit=-1'),
  ]);
  const categoryById = new Map(categories.data.map(({ id, name, slug }) => [id, { name, value: slug }]));

  return products.data.map((product) => {
    const optionValues = (type) => product.options.find((option) => option.type === type)?.values ?? [];

    return buildProduct({
      id: product.id,
      name: product.name,
      description: product.description,
      image: product.images[0]?.content,
      categories: product.category_ids.map((id) => categoryById.get(id)).filter(Boolean),
      brand: product.brand,
      gender: product.gender,
      condition: product.condition,
      price: product.price,
      // na API, desconto zero ou igual ao preço quer dizer "sem desconto"
      priceDiscount: product.price_with_discount < product.price ? product.price_with_discount || undefined : undefined,
      code: product.code,
      stock: product.stock,
      rating: product.rating ?? 0,
      reviews: product.reviews,
      sizes: optionValues('text'),
      colors: optionValues('color'),
    });
  });
}

export const createOrder = (order) => request('/order', { method: 'POST', body: order });
export const getOrder = (id) => request(`/order/${encodeURIComponent(id)}`);
export const getOrders = async () => (await request('/order')).data;
