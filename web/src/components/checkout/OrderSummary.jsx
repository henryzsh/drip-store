import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { formatBRL } from '@/utils/money';
import { getItemKey } from '@/utils/cart';
import { calculateCheckoutTotal } from '@/utils/checkout';
import productFallbackImage from '@/assets/images/products/nike-black.png';

function OrderSummary() {
    const { cartItems } = useCart();

    const { subtotal, discount, freight, total, installments } =
        calculateCheckoutTotal(cartItems);

    return (
        <section className="flex flex-col gap-5 bg-white p-7.5">
            <h2 className="text-sm font-bold tracking-[0.75px] text-dark-gray-2">
                RESUMO
            </h2>

            <div className="border-t border-light-gray-2" />

            {cartItems.map((item) => (
                <div key={getItemKey(item)} className="flex gap-5">
                    <div className="flex h-14.5 w-17.75 items-center justify-center rounded bg-[#E2E3FF]">
                        <img
                            className="w-15"
                            src={item.image || item.imagem || productFallbackImage}
                            alt={item.name || item.nome}
                            onError={(e) => {
                                e.currentTarget.src = productFallbackImage;
                            }}
                        />
                    </div>

                    <div className="flex min-h-14.5 items-center">
                        <p className="text-sm font-bold leading-5 tracking-[0.75px] text-dark-gray">
                            {item.name || item.nome}
                            {!!item.selectedSize && (
                                <span className="block text-xs font-medium text-light-gray">
                                    Tamanho: {item.selectedSize}
                                </span>
                            )}
                        </p>
                    </div>
                </div>
            ))}

            <div className="border-t border-light-gray-2" />

            <div className="flex flex-col gap-5 text-sm text-dark-gray">
                <div className="flex justify-between">
                    <span className="text-light-gray">Subtotal:</span>
                    <span>{formatBRL(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-light-gray">Frete:</span>
                    <span>{formatBRL(freight)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-light-gray">Desconto:</span>
                    <span>{formatBRL(discount)}</span>
                </div>
            </div>

            <div className="rounded border border-[#F6AA1C26] bg-[#F6AA1C0d] p-5 text-dark-gray">
                <div className="flex items-center justify-between">
                    <span className="text-base font-bold">Total</span>
                    <span className="text-base font-bold">{formatBRL(total)}</span>
                </div>

                <p className="mt-1 text-right text-xs text-light-gray">
                    ou 10x de {formatBRL(installments)} sem juros
                </p>
            </div>

            <Link to="/compra-realizada">
                <button
                    type="button"
                    className="h-12 w-full cursor-pointer rounded-lg bg-warning text-sm font-bold text-light-gray-3 transition-all duration-200 hover:bg-warning-hover active:scale-[0.98]"
                >
                    Realizar Pagamento
                </button>
            </Link>
        </section>
    );
}

export default OrderSummary;