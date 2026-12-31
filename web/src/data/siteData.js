import logoHeader from '@/assets/images/logos/logo-header.svg';
import logoFooter from '@/assets/images/logos/logo-footer.svg';

export const siteInfo = {
  name: "Digital Store",
  description:
    "Tênis, roupas e acessórios das marcas que você já conhece, escolhidos para o treino, o trabalho e o fim de semana.",
  address:
    "Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161",
  phone: "(85) 3051-3411",
}

export const menuHeader = [
  {
    name: "Home",
    link: "/",
    activeOn: ["/"],
  },
  {
    name: "Produtos",
    link: "/produtos",
    activeOn: ["/produtos", "/produto", "/carrinho", "/finalizar-compra"],
  },
  {
    name: "Categorias",
    link: "/categorias",
    activeOn: ["/categorias"],
  },
  {
    name: "Meus Pedidos",
    link: "/meu-perfil",
    activeOn: ["/meu-perfil" ,"/meu-perfil/minhas-informacoes", "/meu-perfil/metodos-de-pagamentos"],
  },
];


export const menuFooter = [
  {
    title: "Informação",
    informations: [
      { text: "Sobre Digital Store", link: "/sobre" },
      { text: "Segurança", link: "/seguranca" },
      { text: "Blog", link: "/blog" },
      { text: "Trabalhe conosco", link: "/trabalhe-conosco" },
      { text: "Contato", link: "/contato" },
    ],
  },
  {
    title: "Categorias",
    informations: [
      { text: "Camisetas", link: "/produtos/camisetas" },
      { text: "Calças", link: "/produtos/calcas" },
      { text: "Bonés", link: "/produtos/bones" },
      { text: "Headphones", link: "/produtos/headphones" },
      { text: "Tênis", link: "/produtos/tenis" },
    ],
  },
]

export const socialLinks = [
  { label: "Facebook", link: "https://facebook.com/", icon: "facebook" },
  { label: "Instagram", link: "https://instagram.com/", icon: "instagram" },
  { label: "Twitter", link: "https://x.com/", icon: "twitter" },
]

export const LogoData = {
  header: { name: siteInfo.name, image: logoHeader },
  footer: { name: siteInfo.name, image: logoFooter },
}
