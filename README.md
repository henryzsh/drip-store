<p align="center">
  <img src="docs/capa.jpg" alt="Página inicial da Drip Store" width="800">
</p>

# Drip Store

Loja virtual de tênis, roupas e acessórios, do catálogo ao pedido.

**No ar:** https://drip-store.movimento.workers.dev

É um projeto de estudo: nenhuma compra é cobrada nem entregue. O site no ar funciona sem a API e guarda conta, carrinho e pedidos só no navegador de quem usa.

Para testar, entre com `teste@example.com` e a senha `teste1234`. No pagamento, use o cartão `4242 4242 4242 4242` com qualquer validade futura e CVV. Essa conta existe só no site sem a API.

## O que faz

- Mostra os produtos com busca, filtros e ordenação
- Guarda favoritos e carrinho, com tamanho, cor e cupom (`DESCONTO10`)
- Cria conta, entra e edita os dados
- Fecha o pedido e mostra o histórico em Meus Pedidos
- Tem uma API com cadastro de produtos e categorias só para administradores

## Feito com

- **Site:** React, Vite, Tailwind CSS e TanStack Query
- **API:** Node.js, Express, Sequelize e MySQL

## Como rodar

### Só o site

```bash
cd web
npm install
npm run dev
```

Abra http://localhost:5173.

### Site com a API

Você precisa do Docker, que sobe o MySQL.

```bash
cd api
npm install
cp .env.example .env
docker compose -p drip-store up -d
```

Preencha o `KEY_TOKEN` no `.env`. Depois:

```bash
npm run seed
npm run dev
```

No site, crie o arquivo `.env` e abra de novo:

```bash
cd web
cp .env.example .env
npm run dev
```

## No dia a dia

- **Mudar ou incluir um produto do site:** edite `web/src/data/catalog.json`. O `npm run seed` põe na API os produtos novos, sem mexer nos que já existem.
- **Virar administrador:** crie a conta e rode `npm run admin -- email@exemplo.com` dentro de `api`.
- **Testar a API:** `npm test` dentro de `api`, com o MySQL ligado.
- **Conferir o site antes de enviar:** `npm run lint` e `npm run build` dentro de `web`.
- **Ver os endereços da API e o que fazer antes de hospedar:** [README da API](api/README.md).
- **Publicar:** o que entra na `main` vai para o ar sozinho pela Cloudflare.

## Créditos

Feito a partir do desafio da Digital College: [site](https://github.com/digitalcollegebr/projeto-digital-store), [API](https://github.com/digitalcollegebr/projeto-backend) e [Figma](https://www.figma.com/design/cfb4F7ZXMFQmvmTn3PKI4z/DRIP-STORE---DIGITAL-COLLEGE?node-id=22-30).

<table>
  <tr>
    <td align="center"><a href="https://github.com/henrymzs"><img src="api/public/gitHenry.png" width="80" alt=""><br><b>Henry de Oliveira Menezes</b></a></td>
    <td align="center"><a href="https://github.com/IporanRM"><img src="api/public/gitIporan.jpeg" width="80" alt=""><br><b>Iporã Alves dos Santos</b></a></td>
    <td align="center"><a href="https://github.com/Nathan-Mn"><img src="api/public/profileNathan.jpeg" width="80" alt=""><br><b>Antonio Nathan Moreno de Sousa</b></a></td>
  </tr>
</table>
