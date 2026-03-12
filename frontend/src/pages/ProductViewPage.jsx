import { useParams } from 'react-router-dom'
import BreadCrumb from '../components/BeadCrumb'
import Section from '../components/Section'
import ProductListing from '../components/ProductListing'
import BuyBox from '../components/BuyBox'
import Gallery from '../components/Gallery'
import { productsData } from '../data/productsData'
import Layout from '../components/Layout'

function ProductViewPage() {
    const { id } = useParams()
    const product = productsData.find((item) => item.id === parseInt(id))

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
};

export default ProductViewPage