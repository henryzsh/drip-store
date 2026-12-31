import { getActivePrice } from "../money";

// o mesmo produto em outro tamanho ou cor é outra linha do carrinho
export function getItemKey({ id, selectedSize, selectedColor }) {
    return [id, selectedSize ?? '', selectedColor ?? ''].join('|');
}

export function getItemUnitPrice(item) {
    return getActivePrice(item.price, item.priceDiscount);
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