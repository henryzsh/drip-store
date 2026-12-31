import { useParams } from 'react-router-dom';
import { useProducts } from '@/hooks/shop/useProducts';
import Notice from '@/components/ui/Notice';
import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import ProductListing from '@/components/product-listing/ProductListing';
import BreadCrumb from '@/components/ui/BreadCrumb';
import ProductDetails from '@/components/product-view/ProductDetails';
import NotFoundPage from '@pages/common/NotFoundPage';

function ProductViewPage() {
    const { id } = useParams();
    const { products, isPending, isError } = useProducts();
    const product = products.find((item) => item.id === parseInt(id));

    if (isPending || isError) {
        return (
            <Layout>
                <Section>
                    <Notice>{isPending ? 'Carregando produto…' : 'Não foi possível carregar o produto. Tente de novo em instantes.'}</Notice>
                </Section>
            </Layout>
        );
    }

    if (!product) return <NotFoundPage />

    const recommended = products.filter((item) => item.id !== product.id).slice(0, 4);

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
