<div align="center">

<img src="web/public/favicon.svg" width="96" height="96" alt="Símbolo da loja">

# Drip Store

**Loja virtual de tênis, roupas e acessórios, do catálogo ao pedido**

![2º lugar no Geração Tech](https://img.shields.io/badge/Gera%C3%A7%C3%A3o_Tech-2%C2%BA_lugar-C92071)
![Site em React](https://img.shields.io/badge/Site-React-149ECA)
![API em Node.js](https://img.shields.io/badge/API-Node.js-3C873A)
![Banco MySQL](https://img.shields.io/badge/Banco-MySQL-00618A)

### [Abrir a loja no ar](https://drip-store.movimento.workers.dev)

[Recursos](#recursos) · [Testar](#testar-a-loja) · [Rodar com uma IA](#rodar-com-uma-ia) · [Rodar você mesmo](#rodar-você-mesmo) · [Problemas comuns](#problemas-comuns) · [Quem fez](#quem-fez)

</div>

![Página inicial da loja, com o tênis em destaque](web/public/capa.jpg)

<sub>Na tela a loja se chama Digital Store, o nome do desafio que deu origem ao projeto.</sub>

Uma loja completa: a pessoa procura o produto, escolhe tamanho e cor, usa cupom, cria a conta, fecha o pedido e acompanha o histórico. Por trás, uma API própria cuida de contas, produtos, estoque e pedidos.

## 2º lugar no Geração Tech

Com a primeira versão deste projeto, feita em 2024, o nosso grupo ficou em **2º lugar no Geração Tech**, formação do IEL Ceará em parceria com o Governo do Estado, e entre os **25 melhores**. A conquista é dos três: [Henry, Iporã e Nathan](#quem-fez).

<div align="center">
<img src="docs/imagens/mencao-honrosa.jpg" width="560" alt="Certificado de menção honrosa do Geração Tech para Henry Kauã, entre os 25 melhores alunos da formação Desenvolvedor Full Stack, de setembro a dezembro de 2024">
<br><sub>Menção honrosa entre os 25 melhores alunos. O certificado é individual, e este é o do Henry.</sub>
</div>

A versão que está aqui é a continuação, que fiz depois do programa: refiz a API seguindo o escopo oficial, liguei o site a ela, fechei falhas de segurança e escrevi testes.

## Recursos

<table>
<tr>
<td width="50%" valign="top"><img src="docs/imagens/produtos.jpg" alt="Lista de produtos com os filtros Nike e Adidas marcados"><br><b>Catálogo</b>: busca com sugestões, filtros por marca, categoria, gênero e condição, e ordem por preço.</td>
<td width="50%" valign="top"><img src="docs/imagens/produto.jpg" alt="Página de um tênis, com fotos, preço, tamanhos e cores"><br><b>Produto</b>: foto, avaliação, desconto, tamanhos e cores.</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/imagens/carrinho.jpg" alt="Carrinho com dois produtos, cupom aplicado e o resumo dos valores"><br><b>Carrinho</b>: quantidade, cupom de desconto e resumo do pedido. Continua lá depois de fechar o navegador.</td>
<td width="50%" valign="top"><img src="docs/imagens/pedidos.jpg" alt="Meus Pedidos, com um pedido recebido"><br><b>Conta</b>: pedidos, dados pessoais, endereço e cartões.</td>
</tr>
</table>

- **Funciona no celular e no computador**, e a busca, o carrinho e as janelas também pelo teclado.
- **O preço vem do banco.** Na API, o total nunca sai do que o navegador envia, e duas compras ao mesmo tempo não vendem a mesma unidade.
- **O estoque aparece na loja.** Com a API ligada, o site avisa quando restam poucas unidades e não deixa comprar o que acabou.
- **O cartão não fica guardado.** Só o nome do titular e os 4 últimos números.
- **Cada um vê só o que é seu.** Conta e pedidos exigem login, e só o administrador cadastra produtos.

## Testar a loja

Abra a [loja no ar](https://drip-store.movimento.workers.dev) e use:

| | |
| --- | --- |
| **Conta** | `teste@example.com` |
| **Senha** | `teste1234` |
| **Cupom** | `DESCONTO10` |
| **Cartão** | `4242 4242 4242 4242`, com qualquer validade futura e CVV |

> [!NOTE]
> É um projeto de estudo: nada é cobrado nem entregue. O site no ar funciona sem a API e guarda conta, carrinho e pedidos só no seu navegador, mesmo depois de sair da conta.

## Rodar com uma IA

Usa Claude Code, Cursor, Copilot ou outra IA que roda comandos no computador? Copie o texto abaixo, cole nela e deixe que ela baixe e ligue o projeto inteiro:

```text
Baixe e rode no meu computador o projeto https://github.com/henryzsh/drip-store
Ele tem um site (pasta web, React) e uma API (pasta api, Node.js com MySQL no Docker).

1. Confira se tenho Git, Node.js 22.12 ou mais novo e Docker aberto. Se faltar algo, me diga o que instalar e espere.
2. Clone o repositório e leia o README.md antes de rodar qualquer coisa.
3. Na pasta api: rode npm install, copie .env.example para .env e preencha KEY_TOKEN com uma chave aleatória. O comando que gera a chave está no próprio arquivo. Não mostre a chave.
4. Ainda na pasta api: rode docker compose -p drip-store up -d --wait, depois npm run seed, e deixe npm run dev ligado.
5. Na pasta web: rode npm install, copie .env.example para .env e deixe npm run dev ligado.
6. Confira se http://localhost:3000/v1/product/search responde com produtos e se http://localhost:5173 abre a loja.

Se as portas 3000, 3306 ou 5173 já estiverem em uso, me avise antes de fechar qualquer programa.
No fim, me passe o endereço da loja, explique como criar uma conta e como desligar tudo.
```

## Rodar você mesmo

Precisa do [Git](https://git-scm.com) e do [Node.js](https://nodejs.org) 22.12 ou mais novo. Para usar a API, também do [Docker](https://www.docker.com/products/docker-desktop/).

```bash
git clone https://github.com/henryzsh/drip-store.git
cd drip-store
```

### Só o site

```bash
cd web
npm install
npm run dev
```

Abra http://localhost:5173. A conta de teste já funciona.

### Site com a API

1. Ligue o banco, na pasta `api`:

   ```bash
   npm install
   cp .env.example .env
   docker compose -p drip-store up -d --wait
   ```

2. Gere uma chave e cole em `KEY_TOKEN`, no arquivo `api/.env`:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. Coloque os produtos no banco e ligue a API:

   ```bash
   npm run seed
   npm run dev
   ```

4. Em outro terminal, na pasta `web`:

   ```bash
   npm install
   cp .env.example .env
   npm run dev
   ```

Abra http://localhost:5173 e crie uma conta. A conta de teste existe só no site sem a API.

Para desligar, aperte <kbd>Ctrl</kbd>+<kbd>C</kbd> nos dois terminais e rode `docker compose -p drip-store stop` na pasta `api`.

## No dia a dia

| Quero | Faço |
| --- | --- |
| Mudar ou incluir um produto do site | Edito `web/src/data/catalog.json`. O `npm run seed` põe na API os novos, sem mexer nos que já existem |
| Virar administrador da API | Crio a conta e rodo `npm run admin -- email@exemplo.com` na pasta `api` |
| Testar a API | `npm test` na pasta `api`, com o banco ligado |
| Conferir o site antes de enviar | `npm run lint`, `npm test` e `npm run build` na pasta `web` |
| Ver se os testes passaram | O GitHub roda todos a cada envio. O resultado fica na aba Actions |
| Publicar | O que entra na `main` vai para o ar sozinho pela Cloudflare |

Os endereços da API, os limites e o que fazer antes de hospedar estão no [README da API](api/README.md).

## Problemas comuns

| O que acontece | O que fazer |
| --- | --- |
| "Não foi possível carregar os produtos" | A API está desligada. Rode `npm run dev` na pasta `api` |
| A loja abre sem nenhum produto | Falta colocar o catálogo no banco: `npm run seed` na pasta `api` |
| A API não liga e fala de conexão recusada | O banco está desligado. Abra o Docker e rode `docker compose -p drip-store up -d --wait` |
| A conta de teste não entra | Ela só existe sem a API. Crie uma conta ou apague o arquivo `web/.env` |
| "Muitas tentativas. Tente de novo mais tarde" | É a proteção contra abuso. Espere 15 minutos ou reinicie a API |

## Feito com

- **Site:** React, Vite, Tailwind CSS e TanStack Query
- **API:** Node.js, Express, Sequelize, MySQL e Jest

## Quem fez

- **Henry Kauã**: [@henryzsh](https://github.com/henryzsh)
- **Iporã Alves dos Santos**: [@IporanRM](https://github.com/IporanRM)
- **Antonio Nathan Moreno de Sousa**: [@Nathan-Mn](https://github.com/Nathan-Mn)

Feito a partir do desafio da Digital College: [site](https://github.com/digitalcollegebr/projeto-digital-store), [API](https://github.com/digitalcollegebr/projeto-backend) e [Figma](https://www.figma.com/design/cfb4F7ZXMFQmvmTn3PKI4z/DRIP-STORE---DIGITAL-COLLEGE?node-id=22-30).
