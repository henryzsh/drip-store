# Drip Store API

API da loja Drip Store: usuários, login, categorias, produtos com imagens e opções, e pedidos. Segue o escopo do [projeto de backend da Digital College](https://github.com/digitalcollegebr/projeto-backend).

Feita com Node.js, Express, Sequelize, MySQL, JWT e Jest.

## Como rodar

Precisa do Node.js 20 ou mais novo e do Docker.

```bash
npm install
cp .env.example .env     # depois preencha KEY_TOKEN
docker compose -p drip-store up -d
npm run dev
```

A API abre em http://localhost:3000 e cria as tabelas sozinha.

Para colocar os produtos do site no banco:

```bash
npm run seed
```

Para criar o primeiro administrador, cadastre um usuário e rode:

```bash
npm run admin -- email@exemplo.com
```

## Testes

Com o MySQL ligado:

```bash
npm test
```

Os testes criam bancos próprios (`drip_store_test_*`) e não mexem no de desenvolvimento.

## Endereços

| Método | Endereço | Precisa de token |
|---|---|---|
| POST | `/v1/user` | não |
| POST | `/v1/user/token` | não |
| GET, PUT, DELETE | `/v1/user/:id` | sim, só a própria conta |
| GET | `/v1/category/search`, `/v1/category/:id` | não |
| POST | `/v1/category` | sim, administrador |
| PUT, DELETE | `/v1/category/:id` | sim, administrador |
| GET | `/v1/product/search`, `/v1/product/:id` | não |
| POST | `/v1/product` | sim, administrador |
| PUT, DELETE | `/v1/product/:id` | sim, administrador |
| GET, POST | `/v1/order` | sim, só os próprios pedidos |
| GET | `/v1/order/:id` | sim, só os próprios pedidos |

O token vai no cabeçalho `Authorization: Bearer <token>` e vale por 1 hora. Trocar a senha derruba os tokens antigos.

- Para trocar email ou senha em `PUT /v1/user/:id`, envie também a senha atual em `currentPassword`. Senha nova vai em `password` e `confirmPassword`.
- Produto desabilitado, e as imagens dele, só aparecem para o administrador.
- O total do pedido sai dos preços do banco, nunca do que o site envia. Do cartão, a API aceita só o titular e os 4 últimos dígitos.
- `price_with_discount` igual a `price`, ou zero, quer dizer sem desconto.
- Há limite de tentativas por visitante: 10 erros de login, 20 cadastros e 20 edições de conta a cada 15 minutos, e 100 buscas por minuto.
- Cada busca devolve no máximo 1000 itens, inclusive com `limit=-1`, e `page` vai até 999999.
- Cada produto aceita no máximo 100 imagens, 100 opções e 100 categorias por pedido.

Para filtrar por opção, use o id (`option[45]=GG,PP`) ou o nome, que vale para todos os produtos (`option[Tamanho]=GG,PP`).

## Antes de hospedar

- Crie um usuário do MySQL só para o banco da loja, com senha forte. O `root/root` serve só para o seu computador.
- Gere um `KEY_TOKEN` novo.
- Coloque em `BASE_URL` o endereço público da API, com `https`.
- Coloque em `TRUST_PROXY` o número de proxies da hospedagem.

## Colaboradores
Desenvolvedores responsáveis pelo projeto:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/henrymzs" title="link github">
        <img src="./public/gitHenry.png" width="100px;" alt="Foto do Henry no GitHub"/><br>
        <sub>
          <b>Henry de Oliveira Menezes</b>
        </sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/IporanRM" title="link github">
        <img src="./public/gitIporan.jpeg" width="100px;" alt="Foto do Iporan no GitHub"/><br>
        <sub>
          <b>Iporã Alves dos Santos</b>
        </sub>
      </a>
    </td>
    <td align="center">
      <a href="https://github.com/Nathan-Mn" title="link github">
        <img src="./public/profileNathan.jpeg" width="60px;" alt="Foto do Nathan no GitHub"/><br>
        <sub>
          <b>Antonio Nathan Moreno de Sousa</b>
        </sub>
      </a>
    </td>
  </tr>
</table>
