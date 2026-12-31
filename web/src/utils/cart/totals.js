import { getItemTotal } from "./item";

export function calculateSubtotal(items) {
    return items.reduce((acc, item) => acc + getItemTotal(item), 0);
}
