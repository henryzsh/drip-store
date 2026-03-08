import Layout from "./Layout";
import { collectionsData, sliderData } from '../data/homeData';
import HeroSlider from "../components/HeroSlider";
import Section from "../components/Section";
import CollectionListing from "../components/Collectionlisting";

function HomePage() {
    return (
        <>
            <Layout>
                <HeroSlider items={sliderData} />
                <Section title="Coleções em Destaque">
                    <CollectionListing cols={[12, 6, 4]} data={collectionsData} />
                </Section>
            </Layout>
        </>
    )
}

export default HomePage;