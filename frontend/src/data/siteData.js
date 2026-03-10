export const siteInfo = {
  name: "Digital Store",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  address:
    "Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161",
  phone: "(85) 3051-3411",
}

export const menuHeader = [
  { name: "Home",         link: "/" },
  { name: "Produtos",     link: "/produtos" },
  { name: "Categorias",   link: "/categorias" },
  { name: "Meus Pedidos", link: "/meus-pedidos" },
]

export const menuFooter = [
  {
    title: "Informação",
    items: [
      { name: "Sobre Digital Store", link: "/sobre" },
      { name: "Segurança",           link: "/seguranca" },
      { name: "Wishlist",            link: "/wishlist" },
      { name: "Blog",                link: "/blog" },
      { name: "Trabalhe conosco",    link: "/trabalhe-conosco" },
      { name: "Contato",             link: "/contato" },
    ],
  },
  {
    title: "Categorias",
    items: [
      { name: "Camisetas",  link: "/produtos/camisetas" },
      { name: "Calças",     link: "/produtos/calcas" },
      { name: "Bonés",      link: "/produtos/bones" },
      { name: "Headphones", link: "/produtos/headphones" },
      { name: "Tênis",      link: "/produtos/tenis" },
    ],
  },
]

export const socialLinks = [
  { label: "Facebook",  link: "https://facebook.com/",  icon: "facebook" },
  { label: "Instagram", link: "https://instagram.com/", icon: "instagram" },
  { label: "Twitter",   link: "https://x.com/",         icon: "twitter" },
]

export const LogoData = [
    {
        name: "Logo Header",
        image: "./src/assets/images/Logos/logo-header.svg"
    }, 
    {
        name: "Logo Footer",
        image: "./src/assets/images/Logos/logo-footer.svg"
    }
]