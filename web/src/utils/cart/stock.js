// o estoque é do produto, então soma as linhas de todos os tamanhos e cores
// sem a API não há estoque, e o produto fica sem limite
export function getRemainingStock({ id, stock }, cartItems) {
    if (stock == null) return Infinity;
    return cartItems.reduce((left, item) => (item.id === id ? left - (item.qty || 1) : left), stock);
}
