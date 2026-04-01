import { getItemTotal } from "./item";

export function calculateSubtotal(items) {
    return items.reduce((acc, item) => acc + getItemTotal(item), 0);
}

export function calculateTotal(subtotal, discount = 0, shipping = 0) {
    return Math.max(subtotal - discount + shipping, 0);
}