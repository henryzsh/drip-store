import { getItemOriginalPrice, getItemQuantity, getItemUnitPrice } from "../cart";

export function calculateCheckoutDiscount(items) {
    return items.reduce((acc, item) => {
        const originalPrice = getItemOriginalPrice(item);
        const activePrice = getItemUnitPrice(item);
        const qty = getItemQuantity(item);
        const itemDiscount = Math.max(originalPrice - activePrice, 0) * qty;
        return acc + itemDiscount;
    }, 0);
}