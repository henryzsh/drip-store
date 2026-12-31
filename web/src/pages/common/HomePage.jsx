import { categoriesData, collectionsData, sliderData } from '@/data/homeData';
import { productsData } from "@/data/productsData";
import { offersData } from "@/data/homeData";
import Layout from "@/components/layouts/Layout";
import HeroSlider from "@/components/ui/HeroSlider";
import Section from "@/components/ui/Section";
import CollectionListing from "@/components/collection-listing/CollectionListing";
import CategoryListing from "@/components/category-listing/CategoryListing";
import ProductListing from "@/components/product-listing/ProductListing";
import SpecialOffer from "@/components/ui/SpecialOffer";

function HomePage() {
    return (
        <Layout>
            <HeroSlider items={sliderData} />
            <Section title="Coleções em Destaque">
                <CollectionListing data={collectionsData} />
            </Section>
            <Section title="Categorias em Destaque" titleAlign="center">
                <CategoryListing data={categoriesData} />
            </Section>
            <Section
                title="Produtos em Alta"
                link={{ text: 'Ver todos', href: '/produtos' }}
            >
                <ProductListing data={productsData} numProducts={8} />
            </Section>
            <Section className="bg-white pt-18 pb-5 xl:pb-12">
                <SpecialOffer data={offersData} />
            </Section>
        </Layout>
    );
}

export default HomePage;