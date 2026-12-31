import { Award, Flame, Footprints, Siren } from 'lucide-react';
import tenisNike from '@/assets/images/slider/tenis-nike.webp';
import tenisKswis from '@/assets/images/slider/tenis-kswis.webp';
import tenisAdidas from '@/assets/images/slider/tenis-adidas.webp';
import tenisAirJordan from '@/assets/images/slider/tenis-air-jordan.webp';
import camisa from '@/assets/images/collections/camisa.webp';
import fone from '@/assets/images/collections/fone.webp';
import iconCamisa from '@/assets/images/categories/icon-camisa.webp';
import iconCalca from '@/assets/images/categories/icon-calca.webp';
import iconBone from '@/assets/images/categories/icon-bone.webp';
import iconFones from '@/assets/images/categories/icon-fones.webp';
import iconTenis from '@/assets/images/categories/icon-tenis.webp';
import ofertaAirJordan from '@/assets/images/offers/oferta-air-jordan.webp';

export const sliderData = [
    {
        title: "Queima de Estoque Nike",
        icon: Flame,
        subtitle: "Melhores ofertas da semana",
        description: "Air Force, Air Max e Air Jordan com desconto. São os clássicos que combinam com tudo, por menos.",
        src: tenisNike,
        label: "Ver Ofertas",
        link: "/produtos?brand=nike",
    },
    {
        title: "Sinal Vermelho K-Swiss V8",
        icon: Siren,
        subtitle: "Edição limitada",
        description: "Pare tudo: o V8 está pela metade do preço. Solado alto, visual esportivo e detalhes em laranja.",
        src: tenisKswis,
        label: "Ver Ofertas",
        link: "/produtos?brand=k-swiss",
    },
    {
        title: "Coleção Tênis Adidas",
        icon: Footprints,
        subtitle: "Novidades imperdíveis",
        description: "Do treino ao passeio: tênis leves, com as três listras de sempre e desconto em toda a linha.",
        src: tenisAdidas,
        label: "Ver Coleção",
        link: "/produtos?brand=adidas",
    },
    {
        title: "Promoção Air Jordan 1",
        icon: Award,
        subtitle: "Edição Colecionador",
        description: "O cano alto que saiu da quadra e virou peça de coleção. Garanta o seu enquanto está com desconto.",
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
        badge: "20% OFF",
        name: "Coleção Adidas",
        label: "Comprar",
        link: "/produtos?brand=adidas",
        image: tenisAdidas,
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
    description: "Cano alto, recortes em preto e creme e cadarço amarelo para fechar o visual. Um modelo feito para quem coleciona e também para quem usa.",
    label: "Ver Oferta",
    link: "/produtos?filter=jordan",
}
