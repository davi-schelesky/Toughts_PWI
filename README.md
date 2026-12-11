# 💭 Toughts

Aplicação web desenvolvida em Node.js onde usuários podem criar conta, fazer login e publicar, visualizar, buscar, editar e excluir pensamentos compartilhados na plataforma.

🔗 **Acesse o projeto online:** [https://toughts-pwi.onrender.com/](https://toughts-pwi.onrender.com/)

>**Nota**: O projeto hospedado no link pode demorar cerca de 50 segundos para carregar pois o servidor entra em hibernação após certo tempo sem visitantes.

## ✨ Funcionalidades

- **Autenticação e proteção de rotas:** cadastro com validação de senha e e-mail único, criptografia de senha com `bcryptjs`, login, logout, middleware de verificação de autenticação (`auth.js`) e mensagens de feedback com `express-flash`.
- **Feed público (`/toughts`):** visualização de pensamentos compartilhados com identificação do autor, busca por título e ordenação por mais recentes ou mais antigos.
- **Dashboard do usuário (`/toughts/dashboard`):** gerenciamento dos pensamentos do usuário autenticado, com criação (`/toughts/add`), edição e exclusão.
- **Sessões e persistência:** controle de sessão com `express-session` e `session-file-store`, além de mapeamento objeto-relacional via Sequelize.

## 🛠️ Tecnologias Utilizadas

- **Back-end:** Node.js, Express (`^5.3.0`), `express-session`, `session-file-store`, `express-flash`, `bcryptjs`, `dotenv`
- **Front-end / Views:** Handlebars (`express-handlebars`), HTML, CSS / Bootstrap, Bootstrap Icons, JavaScript e a biblioteca GSAP para animações da página.
- **Banco de Dados e ORM:** Sequelize (`^6.37.8`), PostgreSQL (`pg`, `pg-hstore`) e SQLite (`sqlite3`)
- **Desenvolvimento:** `nodemon`

## 📁 Estrutura do Projeto

```text
Toughts_PWI/
├── controllers/
│   ├── AuthController.js
│   └── ToughtController.js
├── db/
│   └── conn.js
├── middlewares/
│   └── auth.js
├── models/
│   ├── Tought.js
│   └── User.js
├── public/
│   ├── css/
│   └── img/
├── routes/
│   ├── authRoutes.js
│   └── toughtsRoutes.js
├── storage/
├── views/
│   ├── auth/
│   ├── layout/
│   ├── toughts/
│   └── capa.handlebars
├── .env_example
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (baseado no `.env_example`) e configure as variáveis abaixo:

```env
DATABASE_URL=sua_url_do_postgresql
PORT=3000
```

> **Nota:** Para execução local sem PostgreSQL hospedado, o projeto também conta com suporte ao SQLite (`storage/*.sqlite`), conforme a configuração do arquivo `db/conn.js`, logo não crie a variável DATABASE_URL para rodar o projeto localmente.

## 🚀 Como executar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/davi-schelesky/Toughts_PWI.git](https://github.com/davi-schelesky/Toughts_PWI.git)
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd Toughts_PWI
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Configure o arquivo `.env` com as variáveis de ambiente necessárias.
5. Inicie o servidor:
   - Em modo de desenvolvimento:
     ```bash
     npm run dev
     ```
   - Em modo padrão:
     ```bash
     npm start
     ```
6. Abra no navegador:
   ```text
   http://localhost:3000
   ```

## 📄 Licença

Este projeto está sob a licença **ISC**.

---
#### Desenvolvido com dedicação e muito código por Davi Schelesky🧑‍💻