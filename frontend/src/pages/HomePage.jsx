import Layout from "./Layout";
import { categoriesData, collectionsData, sliderData } from '../data/homeData';
import { productsData } from "../data/productsData";
import HeroSlider from "../components/HeroSlider";
import Section from "../components/Section";
import CollectionListing from "../components/Collectionlisting";
import CategoryListing from "../components/CategoryListing";
import ProductListing from "../components/ProductListing";

function HomePage() {
    return (
        <>
            <Layout>
                <HeroSlider items={sliderData} />
                <Section title="Coleções em Destaque">
                    <CollectionListing cols={[12, 6, 4]} data={collectionsData} />
                </Section>
                <Section title="Categorias em Destaque" titleAlign="center">
                    <CategoryListing data={categoriesData} />
                </Section>
                <Section
                    title="Produtos em Alta"
                    link={{ text: "Ver todos", href: "/produtos" }}
                >
                    <ProductListing data={productsData} numProducts={8} />
                </Section>
            </Layout>
        </>
    )
}

export default HomePage;