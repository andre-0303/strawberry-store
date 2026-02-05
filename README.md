# 🍓 Strawberry Store — Case de Estudo DDD com Microserviços

## Sobre o Projeto

O Strawberry Store é um estudo prático de arquitetura moderna usando:

- **NestJS**
- **DDD (Domain-Driven Design)**
- **GraphQL Gateway**
- **Microserviços**
- **PostgreSQL (Neon)**
- **Turborepo (Monorepo)**

O sistema simula um e-commerce focado na venda de morangos, com fluxo completo de:

- ✅ Cadastro de usuários
- ✅ Catálogo de produtos
- ✅ Criação de pedidos
- ✅ Confirmação de pedidos

## 🧠 Arquitetura

```
                    ┌────────────────────┐
                    │   GraphQL Gateway  │
                    └─────────┬──────────┘
                              │
            ┌─────────────────┼─────────────────┐
            │                 │                 │
    ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
    │ Users Service│  │ Catalog Svc  │  │ Orders Svc   │
    │ DDD + TypeORM│  │ DDD + TypeORM│  │ DDD + TypeORM│
    └──────────────┘  └──────────────┘  └──────────────┘
            │                 │                 │
            └────────────── PostgreSQL (Neon) ───────────┘
```

## 🧩 Serviços

### 👤 Users Service

Responsável pelo domínio de usuários.

**Regras de Negócio**
- Não permite e-mails duplicados

**Eventos**
- `users.create`
- `users.findAll`

### 🍓 Catalog Service

Gerencia os produtos (morangos 🍓).

**Regras de Negócio**
- Produto possui estoque
- Preço deve ser maior que zero

**Eventos**
- `products.create`
- `products.findAll`

### 🧾 Orders Service

Gerencia pedidos e orquestra regras entre serviços.

**Regras de Negócio**
- Pedido só pode ser confirmado se:
  - Usuário existir
  - Produto existir
  - Houver estoque suficiente

**Eventos**
- `orders.create`
- `orders.confirm`
- `orders.byUser`

## 🔥 Stack Técnica

| Camada | Tecnologia |
|--------|------------|
| Backend | NestJS |
| Arquitetura | DDD + Clean Architecture |
| API Gateway | GraphQL |
| Comunicação | NestJS Microservices (TCP) |
| Banco | PostgreSQL (Neon) |
| ORM | TypeORM |
| Monorepo | Turborepo |
| Linguagem | TypeScript |

## ▶️ Como Rodar o Projeto

### 1️⃣ Instalar Dependências

```bash
pnpm install
```

### 2️⃣ Subir Banco no Neon

Crie um banco PostgreSQL em https://neon.tech

Depois adicione nos `.env` dos serviços:

```env
DATABASE_URL=postgresql://user:password@host/db
```

### 3️⃣ Rodar os Serviços

Em terminais separados:

```bash
pnpm --filter users-service dev
pnpm --filter catalog-service dev
pnpm --filter orders-service dev
pnpm --filter gateway dev
```

## 🧪 Testar via GraphQL

Acesse:

```
http://localhost:3000/graphql
```

### Criar Usuário

```graphql
mutation {
  createUser(name: "João", email: "joao@email.com") {
    id
    name
    email
    createdAt
  }
}
```

### Criar Produto

```graphql
mutation {
  createProduct(name: "Morango Orgânico 550g", price: 15.5, stock: 100) {
    id
    name
    price
    stock
    createdAt
  }
}
```

### Criar Pedido

```graphql
mutation {
  createOrder(userId: "USER_ID", items: "PRODUCT_ID:2") {
    id
    userId
    status
    createdAt
  }
}
```

### Confirmar Pedido

```graphql
mutation {
  confirmOrder(orderId: "ORDER_ID") {
    id
    status
  }
}
```

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido como case de estudo técnico para demonstrar:

- Modelagem com DDD
- Separação de Bounded Contexts
- Comunicação entre microserviços
- Orquestração de regras de negócio
- Uso de GraphQL como API Gateway
- Organização de monorepo com Turborepo

## 🚀 Próximos Passos (Nível Avançado)

- Event Bus (RabbitMQ ou Kafka)
- Saga Pattern para Pedidos
- Autenticação com JWT no Gateway
- Observabilidade (Logs + Tracing)
- Deploy em Containers (Docker + Fly.io)
