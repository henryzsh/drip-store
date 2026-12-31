import { getActivePrice } from "../money";

export function getItemUnitPrice(item) {
    return getActivePrice(item.price, item.price2);
}

export function getItemOriginalPrice(item) {
    return Number(item.price || 0);
}

export function getItemQuantity(item) {
    return item?.qty ? Number(item.qty) : 1;
}

export function getItemTotal(item) {
    return getItemUnitPrice(item) * getItemQuantity(item);
}