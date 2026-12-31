import { siteInfo } from './siteData';

export const pagesData = {
  sobre: {
    title: 'Sobre a Digital Store',
    sections: [
      { title: 'Quem somos', text: ['A Digital Store é uma loja virtual de tênis, roupas e acessórios. Reunimos marcas conhecidas, como Nike, Adidas, Puma e K-Swiss, em um lugar simples de navegar e de comprar.'] },
      { title: 'O que você encontra', text: ['Tênis para corrida, treino e dia a dia, além de camisetas, calças, bonés e headphones. Há produtos novos e usados, e a página de cada um mostra tamanhos, cores e avaliações.'] },
      { title: 'Como comprar', text: ['Escolha o tamanho e a cor, coloque no carrinho e entre na sua conta para fechar o pedido. O cupom DESCONTO10 dá 10% de desconto.', 'Depois da compra, o pedido fica em Meus Pedidos.'] },
      { title: 'Sobre o projeto', text: ['Este site é um projeto de estudo, feito a partir do desafio Projeto Digital Store, da Digital College. Os produtos e os preços são de demonstração, e nada é cobrado nem entregue.'] },
    ],
  },
  seguranca: {
    title: 'Segurança',
    sections: [
      { title: 'Sua senha', text: ['A senha é guardada embaralhada. Nem quem cuida da loja consegue ler.'] },
      { title: 'Seu cartão', text: ['Do cartão ficam só o nome do titular e os quatro últimos números. O número completo, a validade e o CVV não são guardados nem enviados.'] },
      { title: 'Seu endereço', text: ['O CEP que você digita é consultado no ViaCEP, só para preencher rua, bairro, cidade e estado.'] },
      { title: 'Loja de demonstração', text: ['Nenhuma compra é cobrada nem entregue. Não use os dados de um cartão de verdade.'] },
    ],
  },
  blog: {
    title: 'Blog',
    sections: [
      { title: 'Como medir o pé antes de comprar', text: ['Apoie o pé em uma folha, marque o calcanhar e o dedo mais comprido e meça a distância entre as marcas. Meça os dois pés no fim do dia, quando estão mais inchados, e use a medida maior.'] },
      { title: 'Tênis branco limpo por mais tempo', text: ['Limpe com pano úmido e sabão neutro logo depois de usar e tire os cadarços para lavar à parte. Seque sempre na sombra, porque o sol amarela a borracha.'] },
      { title: 'Corrida ou casual: qual tênis escolher', text: ['O tênis de corrida tem mais amortecimento e solado preparado para o impacto. O casual é mais firme e dura mais no uso do dia a dia. Para treinar, prefira o de corrida.'] },
    ],
  },
  'trabalhe-conosco': {
    title: 'Trabalhe conosco',
    sections: [{ text: ['Não temos vagas abertas no momento.'] }],
  },
  contato: {
    title: 'Contato',
    sections: [
      { title: 'Telefone', link: { text: siteInfo.phone, href: `tel:${siteInfo.phone.replace(/\D/g, '')}` } },
      { title: 'Endereço', link: { text: siteInfo.address, href: `https://www.google.com/maps/dir//${encodeURIComponent(siteInfo.address)}` } },
    ],
  },
}
