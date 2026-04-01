export function isExpiredDate(expiry) {
  const [mes, ano] = expiry.split('/').map(Number);

  if (!mes || !ano) return true;

  const anoAtual = new Date().getFullYear();
  const mesAtual = new Date().getMonth() + 1;
  const anoCompleto = ano < 100 ? 2000 + ano : ano;

  return anoCompleto < anoAtual || (anoCompleto === anoAtual && mes < mesAtual);
}

export function maskCardLastDigits(number) {
  const digits = String(number || '').replace(/\s/g, '');
  return `**** **** **** ${digits.slice(-4)}`;
}

// nao esta sendo usado
export function getCardBrandLogo() {
  return null;
}