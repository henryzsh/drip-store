import { calculateDiscount, calculateSubtotal } from '../cart';
import { calculateCheckoutDiscount } from './discount';
import { calculateCheckoutFreight } from './freight';

export function calculateCheckoutTotal(items, coupon) {
  // calculateSubtotal já usa o preço com desconto; aqui o subtotal é o valor cheio
  const activeSubtotal = calculateSubtotal(items);
  const productDiscount = calculateCheckoutDiscount(items);
  const subtotal = activeSubtotal + productDiscount;
  const discount = productDiscount + calculateDiscount(coupon, activeSubtotal);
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
