const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatBRL(value) {
  return formatter.format(Number(value || 0));
}

export function formatPriceParts(value) {
  const formatted = formatter.format(Number(value || 0));

  const match = formatted.match(/^(\D+)\s?(\d+)(,\d{2})$/);

  return {
    symbol: match?.[1] || '',
    integer: match?.[2] || '',
    cents: match?.[3] || '',
  };
}