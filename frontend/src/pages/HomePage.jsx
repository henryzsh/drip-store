import Layout from "./Layout";
import { sliderData } from '../data/homeData';
import HeroSlider from "../components/HeroSlider";

function HomePage() {
    return (
        <>
            <Layout>
                <HeroSlider items={sliderData} />
            </Layout>
        </>
    )
}

export default HomePage;