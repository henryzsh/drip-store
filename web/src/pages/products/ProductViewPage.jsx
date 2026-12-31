import { useParams } from 'react-router-dom';
import { productsData } from '@/data/productsData';
import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import ProductListing from '@/components/product-listing/ProductListing';
import BreadCrumb from '@/components/ui/BreadCrumb';
import ProductDetails from '@/components/product-view/ProductDetails';
import NotFoundPage from '@pages/common/NotFoundPage';

function ProductViewPage() {
    const { id } = useParams();
    const product = productsData.find((item) => item.id === parseInt(id));

    if (!product) return <NotFoundPage /> 

    const recommended = productsData.filter((item) => item.id !== product.id).slice(0, 4);

    return (
        <Layout>
            <Section>
                <BreadCrumb product={product} />
                <ProductDetails key={product.id} product={product} />
            </Section>

            <Section title="Produtos recomendados" link={{ text: 'Ver todos', href: '/produtos' }}>
                <ProductListing products={recommended} />
            </Section>
        </Layout>
    );
}

export default ProductViewPage;
