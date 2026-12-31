import PayButton from './PayButton';
import { useCart } from '@/context/CartContext';
import { formatBRL } from '@/utils/money';
import { calculateCheckoutTotal } from '@/utils/checkout';

function CheckoutTotalCard({ isPending }) {
    const { cartItems, coupon } = useCart();
    const { total, installments } = calculateCheckoutTotal(cartItems, coupon);

    return (
        <section className="mt-2.5 flex flex-col gap-5 bg-white p-7.5 md:w-[60.48%]">
            <div>
                <div className="flex justify-between text-dark-gray">
                    <span className="text-base font-bold">Total</span>
                    <span className="text-base font-bold text-error">
                        {formatBRL(total)}
                    </span>
                </div>

                <p className="mt-1 text-right text-xs text-light-gray">
                    ou 10x de {formatBRL(installments)} sem juros
                </p>
            </div>

            <PayButton isPending={isPending} />
        </section>
    );
}

export default CheckoutTotalCard;