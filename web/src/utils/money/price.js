export function getActivePrice(price, priceDiscount) {
  const promo = parseFloat(priceDiscount);
  return !isNaN(promo) ? promo : parseFloat(price) || 0;
}