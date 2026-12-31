import tenisNike from '@/assets/images/slider/tenis-nike.png';
import tenisKswis from '@/assets/images/slider/tenis-kswis.png';
import tenisAdidas from '@/assets/images/slider/tenis-adidas.png';
import tenisAirJordan from '@/assets/images/slider/tenis-air-jordan.png';
import camisa from '@/assets/images/collections/camisa.png';
import tenisOrigine from '@/assets/images/collections/tenis-origine.png';
import fone from '@/assets/images/collections/fone.png';
import iconCamisa from '@/assets/images/categories/icon-camisa.png';
import iconCalca from '@/assets/images/categories/icon-calca.png';
import iconBone from '@/assets/images/categories/icon-bone.png';
import iconFones from '@/assets/images/categories/icon-fones.png';
import iconTenis from '@/assets/images/categories/icon-tenis.png';
import ofertaAirJordan from '@/assets/images/offers/oferta-air-jordan.png';

export const sliderData = [
    {
        title: "Queima de Estoque Nike 🔥",
        subtitle: "Melhores ofertas personalizadas",
        description: "Consequat culpa exercitation mollit nisi excepteur do tempor laboris eiusmod nure consectetur.",
        src: tenisNike,
        label: "Ver Ofertas",
        link: "/produtos?brand=nike",
    },
    {
        title: "Sinal Vermelho K-Swiss V8 🔴",
        subtitle: "Edição limitada",
        description:
            "Consequat culpa exercitation mollit nisi excepteur do tempor laboris eiusmod nure consectetur.",
        src: tenisKswis,
        label: "Ver Ofertas",
        link: "/produtos?brand=k-swiss",
    },
    {
        title: "Coleção Tênis Adidas 2025 🏃",
        subtitle: "Novidades imperdíveis",
        description:
            "Consequat culpa exercitation mollit nisi excepteur do tempor laboris eiusmod nure consectetur.",
        src: tenisAdidas,
        label: "Ver Coleção",
        link: "/produtos?brand=adidas",
    },
    {
        title: "Promoção Air Jordans 1 🥾",
        subtitle: "Edição Colecionador",
        description:
            "Consequat culpa exercitation mollit nisi excepteur do tempor laboris eiusmod nure consectetur.",
        src: tenisAirJordan,
        label: "Ver Promoção",
        link: "/produtos?filter=jordan",
    },
]

export const collectionsData = [
    {
        badge: "30% OFF",
        name: "Novo drop Supreme",
        label: "Comprar",
        link: "/produtos/camisetas",
        image: camisa,
        width: 90,
        rotate: 335,
        top: 3,
        left: 10,
    },
    {
        badge: "30% OFF",
        name: "Coleção Adidas",
        label: "Comprar",
        link: "/produtos?brand=adidas",
        image: tenisOrigine,
        width: 72,
        rotate: 325,
        top: 4.7,
        left: 9.2,
    },
    {
        badge: "30% OFF",
        name: "Novo Beats Bass",
        label: "Comprar",
        link: "/produtos/headphones",
        image: fone,
        width: 55,
        rotate: 30,
        top: 1.5,
        left: 13,
    },
]

export const categoriesData = [
    {
        name: "Camisetas",
        link: "/produtos/camisetas",
        image: iconCamisa,
    },
    {
        name: "Calças",
        link: "/produtos/calcas",
        image: iconCalca,
    },
    {
        name: "Bonés",
        link: "/produtos/bones",
        image: iconBone,
    },
    {
        name: "Headphones",
        link: "/produtos/headphones",
        image: iconFones,
    },
    {
        name: "Tênis",
        link: "/produtos/tenis",
        image: iconTenis,
    },
]

export const offersData = {
    image: ofertaAirJordan,
    title: "Oferta especial",
    subtitle: "Air Jordan edição de colecionador",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    label: "Ver Oferta",
    link: "/produtos/tenis",
}