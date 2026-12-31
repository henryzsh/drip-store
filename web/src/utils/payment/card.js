export function isExpiredDate(expiry) {
  const [mes, ano] = expiry.split('/').map(Number);

  if (!mes || !ano) return true;

  const anoAtual = new Date().getFullYear();
  const mesAtual = new Date().getMonth() + 1;
  const anoCompleto = ano < 100 ? 2000 + ano : ano;

  return anoCompleto < anoAtual || (anoCompleto === anoAtual && mes < mesAtual);
}

export function getLastDigits(number) {
  return String(number || '').replace(/\D/g, '').slice(-4);
}

export function maskCardLastDigits(number) {
  return `**** **** **** ${getLastDigits(number)}`;
}

export function isVisa(number) {
  return String(number || '').trim().startsWith('4');
}
