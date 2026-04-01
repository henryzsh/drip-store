import { Link } from 'react-router-dom';
import lancaConfetes from '@/assets/images/checkout/lanca-confetes.png';
import tennis from '@/assets/images/products/nike-black.png';
import Layout from '@/components/layouts/Layout';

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

function InfoList({ items }) {
    return (
        <dl className="text-sm leading-[22px] tracking-[0.25px] font-medium">
            {items.map((item) => (
                <div key={item.label} className="mb-[10px] flex gap-2 last:mb-0">
                    <dt className="text-light-gray">{item.label}</dt>
                    <dd className="text-dark-gray">{item.value}</dd>
                </div>
            ))}
        </dl>
    );
}

function Divider() {
    return <div className="my-[23px] w-full border-t border-light-gray-2" />;
}

function PurchaseSummaryCard() {
    return (
        <div className="rounded border border-solid border-[#F6AA1C26] bg-[#F6AA1C0D] p-5">
            <div className="flex justify-between text-lg leading-[34px] tracking-[0.75px] font-bold text-dark-gray">
                <span>Total</span>
                <span>R$ 219,00</span>
            </div>
            <div className="text-xs leading-[22px] tracking-[1px] font-medium text-light-gray lg:text-end">
                ou 10x de R$ 21,00 sem juros
            </div>
        </div>
    );
}

const personalInfo = [
    { label: 'Nome:', value: 'Francisco Antonio Pereira' },
    { label: 'CPF:', value: '123485913-35' },
    { label: 'Email:', value: 'francisco@gmail.com' },
    { label: 'Celular:', value: '(85) 5555-5555' },
];

const deliveryInfo = [
    { label: 'Endereço:', value: 'Rua João Pessoa, 333' },
    { label: 'Bairro:', value: 'Centro' },
    { label: 'Cidade:', value: 'Fortaleza, Ceará' },
    { label: 'CEP:', value: '433-8800' },
];

const paymentInfo = [
    { label: 'Titular do Cartão:', value: 'FRANCISCO A P' },
    { label: 'Final:', value: '*********2020' },
];

function PurchaseSuccessPage() {
    return (
        <Layout>
            <main className="bg-light-gray-3 flex flex-grow items-center justify-center">
                <div className="mb-[30px] flex min-h-[1048px] w-full flex-col items-center justify-center gap-10">
                    <div className="mx-3 mt-[30px] flex w-[315px] flex-col justify-center rounded bg-white p-5 font-sans md:w-[700px] lg:w-[838px]">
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
                            <div className="mb-[23px] flex w-full items-start gap-3">
                                <img
                                    src={tennis}
                                    alt="Tênis Nike"
                                    className="h-[58px] w-[71.18px] rounded-[2.67px] object-cover"
                                />
                                <span className="text-dark-gray text-sm leading-5 tracking-[0.75px] font-bold md:w-[317.82px]">
                                    Tênis Nike Revolution 6 Next Nature Masculino
                                </span>
                            </div>
                        </InfoSection>

                        <PurchaseSummaryCard />
                    </div>

                    <Link to="/">
                        <div className="bg-warning hover:bg-warning-hover text-light-gray-3 hover:text-white flex w-[315px] items-center justify-center rounded-lg p-3 text-sm leading-[22px] tracking-[0.75px] font-bold transition duration-300 ease-out md:w-[700px] lg:w-[778px]">
                            Voltar para Home
                        </div>
                    </Link>
                </div>
            </main>
        </Layout>

    );
}

export default PurchaseSuccessPage;