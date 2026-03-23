import { useParams } from 'react-router-dom';
import { productsData } from '../data/productsData';
import Layout from '../components/Layout';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import BreadCrumb from '../components/BeadCrumb';
import BuyBox from '../components/ProductView/BuyBox';
import Gallery from '../components/ProductView/Gallery';
import NotFoundPage from './NotFoundPage';

function ProductViewPage() {
    const { id } = useParams();
    const product = productsData.find((item) => item.id === parseInt(id));

    if (!product) return <NotFoundPage /> 

    return (
        <Layout>
            <Section>
                <BreadCrumb product={product} />
                <div className="flex flex-col xl:flex-row gap-6">
                    <div className="flex-1">
                        <Gallery product={product} />
                    </div>
                    <div className="w-full xl:w-120 shrink-0">
                        <BuyBox product={product} />
                    </div>
                </div>
            </Section>

            <Section title="Produtos Relacionados" link={{ text: 'Ver todos', href: '/produtos' }}>
                <ProductListing data={productsData} numProducts={4} />
            </Section>

        </Layout>
    );
}

export default ProductViewPage;