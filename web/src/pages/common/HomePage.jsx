import { categoriesData, collectionsData, offersData, sliderData } from '@/data/homeData';
import { useProducts } from "@/hooks/shop/useProducts";
import Notice from "@/components/ui/Notice";
import Layout from "@/components/layouts/Layout";
import HeroSlider from "@/components/ui/HeroSlider";
import Section from "@/components/ui/Section";
import CollectionListing from "@/components/collection-listing/CollectionListing";
import CategoryListing from "@/components/category-listing/CategoryListing";
import ProductListing from "@/components/product-listing/ProductListing";
import SpecialOffer from "@/components/ui/SpecialOffer";

function HomePage() {
    const { products, isPending, isError } = useProducts();

    return (
        <Layout>
            <h1 className="sr-only">Digital Store</h1>
            <HeroSlider items={sliderData} />
            <Section title="Coleções em destaque" titleAlign="center">
                <CollectionListing data={collectionsData} />
            </Section>
            <Section title="Categorias em destaque" titleAlign="center">
                <CategoryListing data={categoriesData} />
            </Section>
            <Section
                title="Produtos em alta"
                link={{ text: 'Ver todos', href: '/produtos' }}
            >
                {isPending && <Notice>Carregando produtos…</Notice>}
                {isError && <Notice>Não foi possível carregar os produtos. Tente de novo em instantes.</Notice>}
                <ProductListing products={products.slice(0, 8)} />
            </Section>
            <Section className="bg-white pt-18 pb-5 xl:pb-12">
                <SpecialOffer data={offersData} />
            </Section>
        </Layout>
    );
}

export default HomePage;
