import { calculateSubtotal } from '../cart';
import { calculateCheckoutDiscount } from './discount';
import { calculateCheckoutFreight } from './freight';

export function calculateCheckoutTotal(items) {
  const subtotal = calculateSubtotal(items);
  const discount = calculateCheckoutDiscount(items);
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