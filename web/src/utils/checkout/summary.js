import { calculateSubtotal } from '../cart';
import { calculateCheckoutDiscount } from './discount';
import { calculateCheckoutFreight } from './freight';

export function calculateCheckoutTotal(items) {
  const discount = calculateCheckoutDiscount(items);
  // calculateSubtotal já usa o preço com desconto; aqui o subtotal é o valor cheio
  const subtotal = calculateSubtotal(items) + discount;
  const freight = calculateCheckoutFreight();
  const total = subtotal - discount + freight;

  return {
    subtotal,
    discount,
    freight,
    total,
    installments: total / 10,
  };
}