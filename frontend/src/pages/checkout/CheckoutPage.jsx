import CheckoutForm from '@/components/checkout/CheckoutForm';
import OrderSummary from '@/components/checkout/OrderSummary';
import CheckoutTotalCard from '@/components/checkout/CheckoutTotalCard';
import { useCart } from '@/context/CartContext';
import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';

function CheckoutPage() {
    const { cartItems } = useCart();

    if (!cartItems.length) {
        return (
            <main className="mt-8 px-7.5 md:mt-0 md:w-dvw md:px-25 md:pt-15 md:pb-44">
                <h1 className="mb-2.5 text-xl font-bold text-dark-gray md:mb-7.5 md:text-3xl">
                    Finalizar Compra
                </h1>

                <section className="rounded bg-white p-7.5">
                    <p className="text-dark-gray-2">
                        Seu carrinho está vazio.
                    </p>
                </section>
            </main>
        );
    }

    return (
        <Layout>
            <Section title="Finalizar Compra">
                <div className="grid gap-5 md:grid-cols-[60.48%_37.74%] items-start">
                    <CheckoutForm />
                    <OrderSummary />
                </div>
                <CheckoutTotalCard />
            </Section>
        </Layout>
    );
}

export default CheckoutPage;