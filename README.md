# 💰 Financial Management API

API de gestão financeira desenvolvida com Node.js, TypeScript e PostgreSQL, aplicando conceitos de DDD (Domain-Driven Design) e Clean Architecture.

O projeto simula um sistema de contas financeiras onde é possível:

- Criar contas
- Registrar transações (INCOME / EXPENSE)
- Consultar saldo
- Listar transações de uma conta

---

## 🏗 Arquitetura

O projeto foi estruturado utilizando os princípios de Clean Architecture e DDD:

src
├── domain
│ ├── entities
│ ├── errors
│ └── repositories
├── application
│ ├── use-cases
│ └── errors
├── infrastructure
│ ├── database
│ └── repositories
└── interfaces
└── http
├── controllers
└── middleware

### 📌 Separação de responsabilidades

- **Domain** → Regras de negócio e Aggregate Root
- **Application** → Casos de uso (orquestração)
- **Infrastructure** → Prisma e persistência
- **Interface** → HTTP (Express)

---

## 🧠 Conceitos aplicados

- Clean Architecture
- DDD (Aggregate Root)
- Repository Pattern
- Inversão de Dependência
- Factory Methods (`create` e `restore`)
- Separação de erros por camada
- DTOs para resposta da API
- Validação estrutural no Controller
- Persistência consistente do Aggregate
- Docker para banco de dados

---

## 🚀 Tecnologias

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Docker
- Pino (logger)
- JWT (configurado para futura expansão)

---

## 🐳 Como rodar o projeto

### 1️⃣ Subir o PostgreSQL com Docker

```bash
docker run --name financial-api-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=financial_db \
  -p 5432:5432 \
  -d postgres:15



2️⃣ Instalar dependências

npm install

3️⃣ Rodar migrations

npx prisma migrate dev

4️⃣ Iniciar aplicação

npm run dev


Servidor rodando em:

http://localhost:3333


```
