import { Link, useParams } from 'react-router-dom';
import lancaConfetes from '@/assets/images/checkout/lanca-confetes.png';
import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import InfoList from '@/components/ui/InfoList';
import Notice from '@/components/ui/Notice';
import { useOrder } from '@/hooks/shop/useOrders';
import { formatBRL } from '@/utils/money';

function InfoSection({ title, children }) {
    return (
        <section>
            <h3 className="mb-2 text-base font-bold tracking-[0.75px] text-dark-gray-2">
                {title}
            </h3>
            {children}
        </section>
    );
}

function Divider() {
    return <div className="my-[23px] w-full border-t border-light-gray-2" />;
}

function PurchaseSummaryCard({ total }) {
    return (
        <div className="rounded border border-solid border-[#F6AA1C26] bg-[#F6AA1C0D] p-5">
            <div className="flex justify-between text-lg leading-[34px] tracking-[0.75px] font-bold text-dark-gray">
                <span>Total</span>
                <span>{formatBRL(total)}</span>
            </div>
            <div className="text-xs leading-[22px] tracking-[1px] font-medium text-light-gray lg:text-end">
                ou 10x de {formatBRL(total / 10)} sem juros
            </div>
        </div>
    );
}

function PurchaseSuccessPage() {
    const { id } = useParams();
    const { data: order, isPending } = useOrder(id);

    if (!order) {
        return (
            <Layout>
                <Section>
                    <Notice>{isPending ? 'Carregando pedido…' : 'Pedido não encontrado.'}</Notice>
                </Section>
            </Layout>
        );
    }

    const { customer, delivery, payment } = order;

    const personalInfo = [
        { label: 'Nome:', value: customer.name },
        { label: 'CPF:', value: customer.cpf },
        { label: 'Email:', value: customer.email },
        { label: 'Celular:', value: customer.phone },
    ];

    const deliveryInfo = [
        { label: 'Endereço:', value: [delivery.street, delivery.complement].filter(Boolean).join(' - ') },
        { label: 'Bairro:', value: delivery.district },
        { label: 'Cidade:', value: `${delivery.city}, ${delivery.state}` },
        { label: 'CEP:', value: delivery.zipcode },
    ];

    const paymentInfo = [
        { label: 'Titular do Cartão:', value: payment.holder.toUpperCase() },
        { label: 'Final:', value: `*********${payment.last4}` },
    ];

    return (
        <Layout>
            <main className="bg-light-gray-3 flex flex-grow items-center justify-center">
                <div className="mb-[30px] flex min-h-[1048px] w-full flex-col items-center justify-center gap-10">
                    <div className="mt-[30px] flex w-full max-w-[315px] flex-col justify-center rounded bg-white p-5 font-sans md:max-w-[700px] lg:max-w-[838px]">
                        <div className="flex flex-col items-center justify-center">
                            <img
                                className="mb-3"
                                src={lancaConfetes}
                                alt="emoji lança confetes"
                            />

                            <h1 className="text-dark-gray text-center text-2xl leading-[38px] tracking-[0.75px] font-bold lg:w-[652px] lg:text-[32px] lg:leading-9 lg:tracking-[1px]">
                                Compra Realizada
                                <br />
                                com sucesso!
                            </h1>
                        </div>

                        <p className="mt-3 text-center text-sm font-medium text-light-gray">Pedido nº {order.id}</p>

                        <Divider />

                        <InfoSection title="Informações Pessoais">
                            <InfoList items={personalInfo} />
                        </InfoSection>

                        <Divider />

                        <InfoSection title="Informações de Entrega">
                            <InfoList items={deliveryInfo} />
                        </InfoSection>

                        <Divider />

                        <InfoSection title="Informações de Pagamento">
                            <InfoList items={paymentInfo} />
                        </InfoSection>

                        <Divider />

                        <InfoSection title="Resumo da compra">
                            {order.items.map((item, index) => (
                                <div key={index} className="mb-[23px] flex w-full items-center gap-3">
                                    <img
                                        src={item.image}
                                        alt=""
                                        className="h-[58px] w-[71.18px] rounded-[2.67px] bg-[#E2E3FF] object-contain"
                                    />
                                    <div className="text-dark-gray text-sm leading-5 tracking-[0.75px] font-bold">
                                        {item.name}
                                        <span className="text-light-gray block text-xs font-medium">
                                            {item.size && `Tamanho: ${item.size} · `}Quantidade: {item.quantity}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </InfoSection>

                        <PurchaseSummaryCard total={order.total} />
                    </div>

                    <Link to="/" className="flex w-full justify-center">
                        <div className="bg-warning hover:bg-warning-hover text-light-gray-3 hover:text-white flex w-full max-w-[315px] items-center justify-center rounded-lg p-3 text-sm leading-[22px] tracking-[0.75px] font-bold transition duration-300 ease-out md:max-w-[700px] lg:max-w-[778px]">
                            Voltar para Home
                        </div>
                    </Link>
                </div>
            </main>
        </Layout>

    );
}

export default PurchaseSuccessPage;