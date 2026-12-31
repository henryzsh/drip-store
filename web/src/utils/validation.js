import { isExpiredDate } from './payment';

export const emailRule = {
  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  message: 'O e-mail é inválido.',
};

const hasDigits = (count, message) => (value) => value.replace(/\D/g, '').length === count || message;

export const validateCpf = hasDigits(11, 'O CPF deve ter 11 números.');
export const validateCep = hasDigits(8, 'O CEP deve ter 8 números.');
export const validateCardNumber = hasDigits(16, 'O cartão deve ter 16 números.');
export const validateCvv = hasDigits(3, 'O CVV deve ter 3 números.');
export const validatePhone = (value) =>
  [10, 11].includes(value.replace(/\D/g, '').length) || 'O celular está incompleto.';
export const validateFullName = (value) =>
  value.trim().split(/\s+/).length > 1 || 'Informe nome e sobrenome.';
export const validateExpiry = (value) => {
  const month = Number(value.split('/')[0]);
  return (value.length === 5 && month >= 1 && month <= 12 && !isExpiredDate(value)) || 'O cartão está vencido ou a data é inválida.';
};
