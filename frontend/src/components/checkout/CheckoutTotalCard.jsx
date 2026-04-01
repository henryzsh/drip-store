import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { formatBRL } from '@/utils/money';
import { calculateCheckoutTotal } from '@/utils/checkout';

function CheckoutTotalCard() {
    const { cartItems } = useCart();
    const { total, installments } = calculateCheckoutTotal(cartItems);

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

            <Link to="/compra-realizada">
                <button
                    type="button"
                    className="h-10 w-full cursor-pointer rounded-lg bg-warning text-sm font-bold text-light-gray-3 transition-all duration-200 hover:bg-warning-hover active:scale-[0.98]"
                >
                    Realizar Pagamento
                </button>
            </Link>
        </section>
    );
}

export default CheckoutTotalCard;