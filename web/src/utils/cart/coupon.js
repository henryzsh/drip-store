const coupons = { DESCONTO10: 0.1 };

const normalize = (code) => String(code ?? '').trim().toUpperCase();

export function isValidCoupon(code) {
    return Object.hasOwn(coupons, normalize(code));
}

// arredonda em centavos, como a API
export function calculateDiscount(code, subtotal) {
    if (!isValidCoupon(code)) return 0;
    return Math.round(subtotal * 100 * coupons[normalize(code)]) / 100;
}
