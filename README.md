# Estante Virtual - Backend (API)

Este é o repositório do backend para o aplicativo **Estante Virtual**. Ele consiste em uma API REST desenvolvida em Node.js com Express e persistência de dados em um banco de dados local SQLite gerenciado pelo ORM Sequelize.

---

## Tecnologias Utilizadas

- **Node.js** (Ambiente de execução JavaScript no servidor)
- **Express** (Framework web para roteamento e middlewares)
- **Sequelize** (ORM para mapeamento das tabelas SQL em objetos)
- **SQLite3** (Banco de dados relacional leve em arquivo local)
- **Cors** (Habilitação de acessos de origens externas)
- **Nodemon** (Reinicialização automática do servidor em desenvolvimento)

---

## Estrutura de Pastas

```
backend/
├── src/
│   ├── config/
│   │   └── database.js      # Conexão SQLite do Sequelize
│   ├── models/
│   │   └── Livro.js         # Modelo da tabela de Livros
│   ├── controllers/
│   │   └── LivroController.js # Regras de negócio e lógica do CRUD
│   ├── routes/
│   │   └── livroRoutes.js   # Definição dos endpoints REST
│   └── server.js            # Inicialização da API e semente de dados mockados
├── package.json
└── database.sqlite          # Arquivo do banco de dados (gerado automaticamente)
```

---

## 🚀 Como Instalar e Rodar

### Pré-requisitos
- Ter o [Node.js](https://nodejs.org/) instalado na máquina (versão LTS recomendada).

### Passo a Passo

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Executar em modo de desenvolvimento (com nodemon)**:
   ```bash
   npm run dev
   ```

3. **Executar em produção (sem nodemon)**:
   ```bash
   npm start
   ```

O servidor iniciará localmente no endereço **`http://localhost:3000`**.

---

## 📡 Endpoints da API

Todas as requisições e respostas trafegam em formato JSON.

### 1. Livros

| Método | Endpoint | Descrição | Corpo da Requisição (Body) |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/livros` | Lista todos os livros cadastrados | N/A |
| **GET** | `/api/livros/:id` | Retorna um livro específico pelo ID | N/A |
| **POST** | `/api/livros` | Cadastra um novo livro | JSON contendo `titulo`*, `autor`*, `genero`, `anoPublicacao`, `sinopse` |
| **PUT** | `/api/livros/:id` | Edita as informações de um livro | JSON contendo os campos a serem alterados |
| **DELETE**| `/api/livros/:id` | Exclui um livro pelo ID | N/A |

*\* Campos obrigatórios.*

### 2. Status do Servidor

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| **GET** | `/health` | Verifica se a API está online e respondendo |

---

## 💾 Banco de Dados & População Inicial (Seed)

- O banco de dados SQLite é gerado automaticamente como um arquivo chamado `database.sqlite` na raiz deste diretório na primeira execução.
- Se a tabela estiver vazia, a API insere automaticamente **3 livros de exemplo** para que a interface do aplicativo móvel já seja iniciada com dados de teste.
