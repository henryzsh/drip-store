import { Link, useNavigate } from 'react-router-dom';
import CheckoutForm from '@/components/checkout/CheckoutForm';
import OrderSummary from '@/components/checkout/OrderSummary';
import CheckoutTotalCard from '@/components/checkout/CheckoutTotalCard';
import { useCart } from '@/context/CartContext';
import { useCreateOrder } from '@/hooks/shop/useOrders';
import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import Notice from '@/components/ui/Notice';

function CheckoutPage() {
    const navigate = useNavigate();
    const { cartItems, coupon, clearCart } = useCart();
    const { mutate: createOrder, isPending, error } = useCreateOrder();

    const handlePay = (data) => {
        const items = cartItems.map(({ id, qty, selectedSize, selectedColor }) => ({
            product_id: id,
            quantity: qty,
            size: selectedSize,
            color: selectedColor,
        }));

        createOrder({ ...data, items, coupon }, {
            onSuccess: (order) => {
                navigate(`/compra-realizada/${order.id}`, { replace: true });
                clearCart();
            },
        });
    };

    return (
        <Layout>
            <Section as="h1" title="Finalizar Compra">
                {cartItems.length ? (
                    <>
                        <div className="grid gap-5 md:grid-cols-[60.48%_37.74%] items-start">
                            <CheckoutForm onPay={handlePay} isPending={isPending} errorMessage={error?.message} />
                            <OrderSummary isPending={isPending} />
                        </div>
                        <CheckoutTotalCard isPending={isPending} />
                    </>
                ) : (
                    <Notice>
                        Seu carrinho está vazio.{' '}
                        <Link to="/produtos" className="text-brand-primary underline">Ver produtos</Link>
                    </Notice>
                )}
            </Section>
        </Layout>
    );
}

export default CheckoutPage;
