import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { IMaskInput } from 'react-imask';
import { ShoppingCart } from 'lucide-react';
import Layout from '@/components/layouts/Layout';
import MobileSummary from '@/components/cart/MobileSummary';
import PriceBlock from '@/components/cart/PriceBlock';
import SummaryCard from '@/components/cart/SummaryCard';
import QuantityControl from '@/components/cart/QuantityControl';
import Section from '@/components/ui/Section';
import ProductListing from '@/components/product-listing/ProductListing';
import { useProducts } from '@/hooks/shop/useProducts';

import { formatBRL } from '@/utils/money';
import { useCart } from '@/context/CartContext';
import {
    calculateDiscount,
    calculateSubtotal,
    calculateTotal,
    getItemOriginalPrice,
    getItemKey,
    getItemQuantity,
    getItemTotal,
    getItemUnitPrice,
} from '@/utils/cart';

import productFallbackImage from '@/assets/images/products/nike-black.png';

function ShoppingCartPage() {
    const { cartItems, increaseQty, decreaseQty, removeFromCart, coupon: appliedCoupon, applyCoupon } = useCart();
    const { products } = useProducts();

    const [cep, setCep] = useState('');
    const [shipping, setShipping] = useState(0);
    const [shippingMessage, setShippingMessage] = useState('');
    const [coupon, setCoupon] = useState(appliedCoupon);
    const [couponMessage, setCouponMessage] = useState('');

    const isEmpty = cartItems.length === 0;

    const subtotal = useMemo(() => calculateSubtotal(cartItems), [cartItems]);
    const discount = calculateDiscount(appliedCoupon, subtotal);
    const total = useMemo(
        () => calculateTotal(subtotal, discount, shipping),
        [subtotal, discount, shipping]
    );

    const handleApplyCoupon = () => {
        setCouponMessage(applyCoupon(coupon) ? 'Cupom aplicado.' : 'Cupom inválido.');
    };

    const handleCalculateShipping = () => {
        const cepLimpo = cep.replace(/\D/g, '');

        if (cepLimpo.length !== 8) {
            setShippingMessage('Informe um CEP com 8 números.');
            return;
        }

        // placeholder até integrar backend/correios
        setShipping(0);
        setShippingMessage(`Frete para ${cep}: ${formatBRL(0)}`);
    };

    return (
        <Layout>
            <div className="flex items-center justify-center">
                <div className="bg-light-gray-3 flex w-full flex-col flex-wrap items-center justify-center lg:flex-row lg:items-start lg:gap-4">
                    {isEmpty ? (
                        <div className="my-12 flex flex-col items-center justify-center rounded-lg bg-white p-6 lg:my-20 lg:w-125">
                            <ShoppingCart className="h-37.5 w-50 object-contain" />
                            <p className="text-dark-gray-2 mt-4 text-lg font-bold">
                                Seu carrinho de compras está vazio
                            </p>

                            <Link to="/produtos">
                                <button
                                    type="button"
                                    className="bg-brand-primary hover:bg-brand-tertiary mt-4 rounded-lg px-4 py-2 text-white cursor-pointer"
                                >
                                    Adicionar produtos
                                </button>
                            </Link>
                        </div>
                    ) : (
                        <section className="mt-12 flex h-auto w-11/12 flex-col gap-3 xl:w-222.5 lg:mt-20 lg:mb-12.5 lg:gap-0">
                            <div className="rounded bg-white p-6.25 lg:rounded-b-none lg:px-7.5 lg:pt-7.5 lg:pb-0">
                                <div className="justify-between text-sm lg:flex">
                                    <h2 className="text-dark-gray-2 text-sm font-bold">
                                        MEU CARRINHO
                                    </h2>

                                    <div className="text-dark-gray-2 hidden text-sm font-medium lg:flex">
                                        <span className="w-28 text-center">QUANTIDADE</span>
                                        <span className="w-28 text-center">UNITÁRIO</span>
                                        <span className="w-28 text-center">TOTAL</span>
                                    </div>
                                </div>

                                <div className="border-light-gray-2 my-5 w-full border-t" />

                                <ul className="flex flex-col gap-5">
                                    {cartItems.map((item) => {
                                        const quantity = getItemQuantity(item);
                                        const originalPrice = getItemOriginalPrice(item);
                                        const unitPrice = getItemUnitPrice(item);
                                        const totalPrice = getItemTotal(item);

                                        return (
                                            <li
                                                key={getItemKey(item)}
                                                className="flex flex-col gap-5 lg:flex-row lg:justify-between lg:border-b lg:pb-5"
                                            >
                                                <div className="flex items-start gap-5">
                                                    <img
                                                        src={item.image || item.imagem || productFallbackImage}
                                                        alt={item.name || item.nome}
                                                        onError={(e) => {
                                                            e.currentTarget.src = productFallbackImage;
                                                        }}
                                                        className="h-14.5 w-17.75 rounded object-cover lg:h-26 lg:w-32"
                                                    />

                                                    <div className="flex w-52 flex-col xl:w-60">
                                                        <h3 className="text-dark-gray mb-2.5 text-sm font-bold tracking-[0.75px]">
                                                            {item.name || item.nome}
                                                        </h3>

                                                        {!!(item.selectedColor) && (
                                                            <p className="text-light-gray text-xs font-medium lg:mb-1.25 lg:text-sm lg:tracking-[0.25px]">
                                                                Cor:
                                                                <span
                                                                    className="ml-2 inline-block h-4 w-4 rounded-full align-middle"
                                                                    style={{ backgroundColor: item.selectedColor }}
                                                                />
                                                            </p>
                                                        )}

                                                        {!!(item.selectedSize) && (
                                                            <p className="text-light-gray text-xs font-medium lg:text-sm lg:tracking-[0.25px]">
                                                                Tamanho:
                                                                <span className="text-dark-gray ml-2 text-xs font-medium lg:text-sm lg:tracking-[0.25px]">
                                                                    {item.selectedSize}
                                                                </span>
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex flex-col justify-center gap-5 lg:flex-row lg:items-center">
                                                    <QuantityControl
                                                        quantity={quantity}
                                                        onDecrease={() => decreaseQty(getItemKey(item))}
                                                        onIncrease={() => increaseQty(getItemKey(item))}
                                                        onRemove={() => removeFromCart(getItemKey(item))}
                                                    />

                                                    <PriceBlock
                                                        title="UNITÁRIO"
                                                        originalPrice={originalPrice}
                                                        finalPrice={unitPrice}
                                                    />

                                                    <PriceBlock
                                                        title="TOTAL"
                                                        originalPrice={originalPrice * quantity}
                                                        finalPrice={totalPrice}
                                                    />
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            <div className="flex w-full flex-col lg:flex-row xl:w-222.5">
                                <div className="mb-2.5 flex w-full flex-col items-center gap-2.5 rounded bg-white p-6.25 lg:mb-0 lg:flex-row lg:items-end lg:rounded-r-none lg:pt-3">
                                    <div className="flex w-full flex-col gap-1.25">
                                        <label
                                            className="text-dark-gray-2 text-xs font-bold"
                                            htmlFor="coupon"
                                        >
                                            Cupom de desconto
                                        </label>

                                        <input
                                            className="bg-light-gray-3 text-dark-gray-2 placeholder:text-light-gray h-15 min-w-63.75 rounded-lg pl-3 text-base xl:w-67.5"
                                            id="coupon"
                                            type="text"
                                            placeholder="Insira seu código"
                                            value={coupon}
                                            onChange={(e) => setCoupon(e.target.value)}
                                        />
                                        <p role="status" className="min-h-4 text-xs text-dark-gray-3">{couponMessage}</p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleApplyCoupon}
                                        className="text-brand-primary bg-light-gray-3 h-15 w-full rounded-lg text-center text-sm font-bold lg:mb-5.25 xl:min-w-28.5 border border-light-gray-2 hover:border-brand-primary"
                                    >
                                        OK
                                    </button>
                                </div>

                                <div className="mb-2.5 flex w-full flex-col items-center gap-2.5 rounded bg-white p-6.25 lg:mb-0 lg:flex-row lg:items-end lg:rounded-r-none lg:pt-3">
                                    <div className="flex w-full flex-col gap-1.25">
                                        <label
                                            className="text-dark-gray-2 text-xs font-bold"
                                            htmlFor="frete"
                                        >
                                            Calcular frete
                                        </label>

                                        <IMaskInput
                                            id="frete"
                                            mask="00000-000"
                                            value={cep}
                                            onAccept={(value) => setCep(value)}
                                            placeholder="Insira seu CEP"
                                            className="bg-light-gray-3 text-dark-gray-2 placeholder:text-light-gray h-15 min-w-63.75 rounded-lg pl-3 text-base xl:w-67.5"
                                        />
                                        <p role="status" className="min-h-4 text-xs text-dark-gray-3">{shippingMessage}</p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleCalculateShipping}
                                        className="text-brand-primary bg-light-gray-3 h-15 w-full rounded-lg text-center text-sm font-bold lg:mb-5.25 xl:min-w-28.5 border border-light-gray-2 hover:border-brand-primary"
                                    >
                                        OK
                                    </button>
                                </div>
                            </div>
                        </section>
                    )}

                    {!isEmpty && (
                        <>
                            <SummaryCard
                                subtotal={subtotal}
                                shipping={shipping}
                                discount={discount}
                                total={total}
                            />
                            <MobileSummary total={total} />
                        </>
                    )}
                </div>
            </div>

            <Section title="Produtos Relacionados" link={{ text: 'Ver todos', href: '/produtos' }} className="hidden lg:block">
                <ProductListing products={products.slice(0, 4)} />
            </Section>
        </Layout>

    );
}

export default ShoppingCartPage;