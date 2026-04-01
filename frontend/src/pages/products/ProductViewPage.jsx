import { useParams } from 'react-router-dom';
import { productsData } from '@/data/productsData';
import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import ProductListing from '@/components/product-listing/ProductListing';
import BreadCrumb from '@/components/ui/BreadCrumb';
import BuyBox from '@/components/product-view/BuyBox';
import Gallery from '@/components/product-view/Gallery';
import NotFoundPage from '@pages/common/NotFoundPage';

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