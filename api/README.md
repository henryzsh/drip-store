# Drip Store API

API da loja Drip Store: usuários, login, categorias e produtos com imagens e opções. Segue o escopo do [projeto de backend da Digital College](https://github.com/digitalcollegebr/projeto-backend).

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

O token vai no cabeçalho `Authorization: Bearer <token>` e vale por 1 hora. Produto desabilitado só aparece para o administrador, e o login bloqueia por 15 minutos depois de 10 erros, assim como o cadastro depois de 10 contas criadas do mesmo endereço.

Para filtrar por opção, use o id (`option[45]=GG,PP`) ou o nome, que vale para todos os produtos (`option[Tamanho]=GG,PP`).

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
