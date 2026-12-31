export function calculateDiscount(coupon, subtotal) {
    if (coupon?.trim().toUpperCase() === "DESCONTO10") {
        return subtotal * 0.1;
    }
    return 0;
}