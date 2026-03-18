export function getActivePrice(price, price2) {
    const promo = parseFloat(price2);
    return !isNaN(promo) ? promo : parseFloat(price) || 0;
}