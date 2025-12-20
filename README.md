<h1 align="center">🍴 Kitchen Sync API</h1>

<p align="center">
  <strong>Backend NestJS para plataforma de gestão de restaurantes</strong><br>
  Sistema completo de delivery e gestão com cardápio, pedidos, pagamentos, estoque e analytics
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-arquitetura">Arquitetura</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-api-documentation">API</a> •
  <a href="#-frontend">Frontend</a>
</p>

---

## ✨ Features

### 🏪 Multi-Restaurante
- Gestão completa de múltiplos restaurantes
- Configurações independentes por estabelecimento
- Isolamento de dados e operações

### 📋 Cardápio Digital
- CRUD completo de itens do menu
- Controle de preços e disponibilidade
- Categorização e imagens
- Tempo de preparo estimado

### 🛒 Gestão de Pedidos
- Ciclo completo: criação → preparo → entrega → conclusão
- Suporte para diferentes tipos: delivery, retirada, local
- Status em tempo real
- Agendamento de pedidos
- Cálculo automático de totais (subtotal, taxas, descontos)

### 💳 Pagamentos
- Orquestração de gateways de pagamento
- Arquitetura plugável para múltiplos provedores
- Rastreamento completo de transações
- Suporte a diferentes métodos

### 👥 CRM de Clientes
- Cadastro e gestão de clientes
- Sistema de pontos de fidelidade
- Histórico de pedidos
- Dados de contato e preferências

### 📦 Controle de Estoque
- Registro e ajuste de itens
- Controle FIFO com lotes e validade
- Alertas de estoque mínimo
- Unidades de medida personalizáveis

### 📊 Analytics
- Relatórios de vendas por período
- Produtos mais vendidos
- Receita total e ticket médio
- Análise diária de performance
- Distribuição por tipo de pedido

### 🔐 Autenticação
- **NextAuth Ready**: Endpoints otimizados para Next.js + NextAuth
- **JWT tradicional**: Suporte a autenticação direta para mobile/APIs
- Sistema de roles granular
- Gestão de usuários por restaurante

### 🏥 Health & Monitoring
- Endpoint de health check
- Validação automática de DTOs
- Error handling padronizado
- CORS configurável

## 🧱 Arquitetura

### Clean Architecture + Hexagonal Architecture

```
src/
├── domain/              # Camada de domínio (core)
│   ├── entities/        # Entidades de negócio
│   ├── repositories/    # Interfaces de repositórios
│   └── value-objects/   # Objetos de valor
│
├── application/         # Casos de uso / Services
│   ├── auth/
│   ├── restaurants/
│   ├── orders/
│   ├── menus/
│   ├── customers/
│   ├── inventory/
│   ├── analytics/
│   └── payments/
│
├── infrastructure/      # Implementações técnicas
│   ├── persistence/     # TypeORM adapters
│   │   └── typeorm/
│   │       ├── entities/
│   │       └── repositories/
│   └── payments/        # Gateways de pagamento
│
├── interfaces/          # Camada de apresentação
│   └── http/
│       ├── controllers/
│       └── dto/
│
└── modules/             # Módulos NestJS
    ├── auth/
    ├── restaurants/
    ├── orders/
    └── ...
```

### Princípios

- **Dependency Inversion**: Domain não depende de nada
- **Port & Adapters**: Interfaces abstratas + implementações concretas
- **Single Responsibility**: Cada camada tem uma responsabilidade clara
- **Testability**: Fácil de mockar e testar

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ ou 20+
- **PostgreSQL** 13+ (local ou cloud)
- **npm** ou **yarn**

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# Server
PORT=3000
GLOBAL_PREFIX=api

# Frontend URL (para CORS)
FRONTEND_URL=http://localhost:3001

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/kitchen_sync
# OU
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=user
DB_PASSWORD=password
DB_DATABASE=kitchen_sync

# JWT (para autenticação direta)
JWT_SECRET=seu-secret-super-seguro-aqui
AUTH_TOKEN_EXPIRES_IN=3600
AUTH_SALT_ROUNDS=10
```

### 3. Gerar secret JWT

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 4. Executar migrations (TypeORM)

```bash
npm run build
npm run typeorm migration:run
```

### 5. Rodar o servidor

**Modo desenvolvimento:**
```bash
npm run start:dev
```

**Modo produção:**
```bash
npm run build
npm run start:prod
```

O servidor estará disponível em: `http://localhost:3000/api`

### 6. Testar a API

```bash
# Health check
curl http://localhost:3000/api/health

# Criar um restaurante
curl -X POST http://localhost:3000/api/restaurants \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pizzaria do Chef",
    "address": "Rua das Flores, 123",
    "phone": "(11) 99999-9999",
    "email": "contato@pizzaria.com"
  }'
```

---

## 📚 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Autenticação

#### 🔹 NextAuth Integration (Recomendado para Next.js)

**POST** `/auth/credentials` - Validar credenciais

```json
// Request
{
  "email": "user@example.com",
  "password": "senha123"
}

// Response (sucesso)
{
  "id": "uuid",
  "email": "user@example.com",
  "restaurantId": "uuid",
  "roles": ["RESTAURANT_ADMIN"]
}

// Response (falha)
null
```

**GET** `/auth/user/:id` - Buscar usuário por ID

**GET** `/auth/user/email/:email` - Buscar usuário por email

#### 🔹 JWT Authentication (Para APIs diretas/mobile)

**POST** `/auth/login` - Login tradicional

```json
// Request
{
  "email": "user@example.com",
  "password": "senha123"
}

// Response
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600
}
```

#### Registrar usuário

**POST** `/auth/register`

```json
{
  "email": "user@example.com",
  "password": "senha123",
  "restaurantId": "uuid (opcional)",
  "roles": ["RESTAURANT_ADMIN"]
}
```

### Roles Disponíveis

```typescript
SUPER_ADMIN       // Acesso total ao sistema
RESTAURANT_ADMIN  // Gestão completa do restaurante
KITCHEN_STAFF     // Visualizar e atualizar pedidos
ANALYST           // Apenas analytics e relatórios
```

---

### 🏪 Restaurantes

**GET** `/restaurants` - Listar todos
**GET** `/restaurants/:id` - Buscar por ID
**POST** `/restaurants` - Criar novo
**PATCH** `/restaurants/:id` - Atualizar

<details>
<summary>Ver exemplo de request/response</summary>

```json
// POST /restaurants
{
  "name": "Pizzaria do Chef",
  "address": "Rua das Flores, 123",
  "phone": "(11) 99999-9999",
  "email": "contato@pizzaria.com"
}

// Response
{
  "id": "uuid",
  "name": "Pizzaria do Chef",
  "address": "Rua das Flores, 123",
  "phone": "(11) 99999-9999",
  "email": "contato@pizzaria.com",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```
</details>

---

### 📋 Cardápio

**GET** `/restaurants/:restaurantId/menu-items` - Listar itens
**POST** `/restaurants/:restaurantId/menu-items` - Criar item
**PATCH** `/restaurants/:restaurantId/menu-items/:id` - Atualizar
**DELETE** `/restaurants/:restaurantId/menu-items/:id` - Deletar

<details>
<summary>Ver exemplo de request/response</summary>

```json
// POST /restaurants/:restaurantId/menu-items
{
  "name": "Pizza Margherita",
  "description": "Molho de tomate, mussarela e manjericão",
  "price": 45.90,
  "category": "Pizzas",
  "imageUrl": "https://...",
  "preparationTime": 30,
  "isAvailable": true
}

// Response
{
  "id": "uuid",
  "restaurantId": "uuid",
  "name": "Pizza Margherita",
  "description": "Molho de tomate, mussarela e manjericão",
  "price": 45.90,
  "category": "Pizzas",
  "imageUrl": "https://...",
  "preparationTime": 30,
  "isAvailable": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```
</details>

---

### 🛒 Pedidos

**GET** `/restaurants/:restaurantId/orders` - Listar todos
**GET** `/restaurants/:restaurantId/orders/open` - Listar abertos
**GET** `/restaurants/:restaurantId/orders/:id` - Buscar por ID
**POST** `/restaurants/:restaurantId/orders` - Criar pedido
**PATCH** `/restaurants/:restaurantId/orders/:id/status` - Atualizar status

**Status disponíveis:**
- `PENDING` - Aguardando confirmação
- `CONFIRMED` - Confirmado
- `PREPARING` - Em preparação
- `READY` - Pronto
- `IN_DELIVERY` - Em entrega
- `COMPLETED` - Concluído
- `CANCELLED` - Cancelado

**Tipos de pedido:**
- `DINE_IN` - No local
- `TAKEOUT` - Para viagem
- `DELIVERY` - Delivery

<details>
<summary>Ver exemplo de request/response</summary>

```json
// POST /restaurants/:restaurantId/orders
{
  "customerId": "uuid (opcional)",
  "orderType": "DELIVERY",
  "items": [
    {
      "menuItemId": "uuid",
      "quantity": 2,
      "priceAtOrder": 45.90,
      "notes": "Sem cebola"
    }
  ],
  "serviceFee": 5.00,
  "deliveryFee": 8.00,
  "discount": 0,
  "deliveryAddress": "Rua das Flores, 456",
  "notes": "Tocar campainha"
}

// Response
{
  "id": "uuid",
  "restaurantId": "uuid",
  "customerId": "uuid",
  "orderType": "DELIVERY",
  "status": "PENDING",
  "items": [...],
  "subtotal": 91.80,
  "serviceFee": 5.00,
  "deliveryFee": 8.00,
  "discount": 0,
  "total": 104.80,
  "deliveryAddress": "Rua das Flores, 456",
  "notes": "Tocar campainha",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```
</details>

---

### 👥 Clientes

**GET** `/restaurants/:restaurantId/customers` - Listar clientes
**POST** `/restaurants/:restaurantId/customers` - Criar cliente
**PATCH** `/restaurants/:restaurantId/customers/:id` - Atualizar

<details>
<summary>Ver exemplo de request/response</summary>

```json
// POST /restaurants/:restaurantId/customers
{
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "(11) 98888-7777",
  "birthDate": "1990-05-15"
}

// Response
{
  "id": "uuid",
  "restaurantId": "uuid",
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "(11) 98888-7777",
  "birthDate": "1990-05-15",
  "loyaltyPoints": 0,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```
</details>

---

### 📦 Estoque

**GET** `/restaurants/:restaurantId/inventory` - Listar itens
**POST** `/restaurants/:restaurantId/inventory` - Registrar item
**POST** `/restaurants/:restaurantId/inventory/:id/increase` - Aumentar
**POST** `/restaurants/:restaurantId/inventory/:id/decrease` - Diminuir

<details>
<summary>Ver exemplo de request/response</summary>

```json
// POST /restaurants/:restaurantId/inventory
{
  "name": "Farinha de Trigo",
  "quantity": 50,
  "unit": "kg",
  "minThreshold": 10,
  "fifoEnabled": true,
  "batchCode": "LOTE-2024-001",
  "expiresAt": "2024-12-31"
}

// POST /restaurants/:restaurantId/inventory/:id/increase
{
  "amount": 10
}

// Response
{
  "id": "uuid",
  "restaurantId": "uuid",
  "name": "Farinha de Trigo",
  "quantity": 60,
  "unit": "kg",
  "minThreshold": 10,
  "fifoEnabled": true,
  "batchCode": "LOTE-2024-001",
  "expiresAt": "2024-12-31",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```
</details>

---

### 📊 Analytics

**POST** `/restaurants/:restaurantId/analytics/report` - Gerar relatório

<details>
<summary>Ver exemplo de request/response</summary>

```json
// POST /restaurants/:restaurantId/analytics/report
{
  "start": "2024-01-01",
  "end": "2024-01-31"
}

// Response
{
  "id": "uuid",
  "restaurantId": "uuid",
  "start": "2024-01-01T00:00:00.000Z",
  "end": "2024-01-31T23:59:59.999Z",
  "totalOrders": 150,
  "totalRevenue": 12500.50,
  "averageOrderValue": 83.34,
  "topProducts": [
    {
      "productId": "uuid",
      "productName": "Pizza Margherita",
      "quantity": 45,
      "revenue": 2065.50
    }
  ],
  "ordersByType": {
    "DELIVERY": 100,
    "TAKEOUT": 30,
    "DINE_IN": 20
  },
  "dailyRevenue": [
    {
      "date": "2024-01-01",
      "revenue": 450.00,
      "orders": 5
    }
  ],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```
</details>

---

## 🎨 Frontend

### Guia Completo do Frontend

📖 **[FRONTEND_GUIDE.md](./FRONTEND_GUIDE.md)** - Guia completo com:
- Setup do projeto Next.js
- Configuração do NextAuth
- API Client completo
- Estrutura de pastas recomendada
- Exemplos de componentes
- Sistema de permissões
- Variáveis de ambiente
- Checklist de features

### Integração NextAuth

📖 **[NEXTAUTH_SETUP.md](./NEXTAUTH_SETUP.md)** - Configuração específica do NextAuth

### Quick Start Frontend

```bash
# Criar projeto Next.js
npx create-next-app@latest kitchen-sync-frontend

# Instalar dependências essenciais
npm install next-auth axios @tanstack/react-query

# Configurar variáveis de ambiente
echo "NEXT_PUBLIC_API_URL=http://localhost:3000" > .env.local
echo "NEXTAUTH_URL=http://localhost:3001" >> .env.local
echo "NEXTAUTH_SECRET=$(openssl rand -base64 32)" >> .env.local

# Rodar frontend
npm run dev
```

Frontend rodará em: `http://localhost:3001`

---

## 🧪 Testes

### Executar testes

```bash
# Testes unitários
npm run test

# Testes com coverage
npm run test:cov

# Testes E2E
npm run test:e2e

# Watch mode
npm run test:watch
```

---

## 📦 Scripts Disponíveis

```bash
npm run build          # Build para produção
npm run start          # Rodar produção
npm run start:dev      # Rodar desenvolvimento (watch)
npm run start:debug    # Rodar com debug
npm run lint           # Executar ESLint
npm run format         # Formatar código com Prettier
npm run test           # Executar testes
npm run test:cov       # Testes com coverage
npm run test:e2e       # Testes E2E
```

---

## 🔧 Configuração Avançada

### Variáveis de Ambiente Completas

```env
# Server
PORT=3000
NODE_ENV=development
GLOBAL_PREFIX=api

# Frontend (CORS)
FRONTEND_URL=http://localhost:3001

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/kitchen_sync
# OU separadamente:
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=user
DB_PASSWORD=password
DB_DATABASE=kitchen_sync
DB_SYNCHRONIZE=false  # true apenas em dev
DB_LOGGING=false      # true para debug

# Authentication
JWT_SECRET=seu-secret-super-seguro-aqui
AUTH_TOKEN_EXPIRES_IN=3600  # segundos (1 hora)
AUTH_SALT_ROUNDS=10

# Payment Gateway (exemplo)
PAYMENT_GATEWAY_URL=https://api.pagamento.com
PAYMENT_API_KEY=sua-chave-aqui

# Logs & Monitoring (opcional)
LOG_LEVEL=info
SENTRY_DSN=https://...
```

---

## 🚢 Deploy

### Preparar para produção

1. **Build do projeto**
```bash
npm run build
```

2. **Configurar variáveis de ambiente** no servidor

3. **Executar migrations**
```bash
npm run typeorm migration:run
```

4. **Rodar aplicação**
```bash
npm run start:prod
```

### Docker (Opcional)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
CMD ["node", "dist/main"]
```

---

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Add nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto é privado e proprietário.

---

## 📞 Suporte

Para dúvidas ou suporte:
- 📖 Consulte o [Guia do Frontend](./FRONTEND_GUIDE.md)
- 📖 Veja a [Configuração do NextAuth](./NEXTAUTH_SETUP.md)
- 🐛 Reporte bugs via Issues

---

<p align="center">
  Desenvolvido com ❤️ usando NestJS
</p>

- Provider switches: `PAYMENT_PROVIDER`, `NOTIFICATION_PROVIDER`

### Database setup

Create the schema in PostgreSQL and let TypeORM run migrations or enable `DB_SYNCHRONIZE=true` for local experiments. (Production deployments should rely on managed migrations.)

### Run the service

```bash
npm run start:dev
```

The API will expose routes under `http://localhost:3000/api` (customizable via env vars). Health check lives at `/health`.

## 📡 API Highlights

| Module | Base Route | Selected Endpoints |
| --- | --- | --- |
| Restaurants | `/api/restaurants` | create, list, update, detail |
| Menu items | `/api/restaurants/:restaurantId/menu-items` | create, update, delete, list |
| Orders | `/api/restaurants/:restaurantId/orders` | create, open queue, status updates |
| Payments | `/api/restaurants/:restaurantId/payments` | authorize, capture, refund, by-order |
| Customers | `/api/restaurants/:restaurantId/customers` | create, update, list |
| Inventory | `/api/restaurants/:restaurantId/inventory` | register, increase/decrease, list |
| Notifications | `/api/restaurants/:restaurantId/notifications` | queue, pending, mark sent/failed |
| Analytics | `/api/restaurants/:restaurantId/analytics/report` | generate sales + product insights |
| Auth | `/api/auth` | register, login, change password |
| Health | `/health` | readiness probe |

All controllers rely on DTOs with `class-validator` and map to domain responses. Authentication middleware and external gateway integrations can be swapped in by replacing the service tokens defined under `src/common/constants.ts`.

## 🧪 Testing & Quality

- Unit tests (Jest): `npm run test`
- End-to-end tests: `npm run test:e2e`
- Linting (ESLint + Prettier): `npm run lint`

## 🧭 Clean Architecture Notes

- **Domain** layer holds pure business models and invariants (e.g., `Money`, `Order`, `Restaurant`).
- **Application** layer orchestrates use cases using dependency-injected repository interfaces and service ports.
- **Infrastructure** layer adapts to TypeORM entities and external providers (currently mock implementations for payments and notifications).
- **Interfaces** expose HTTP controllers and DTOs, decoupled from underlying business logic.
- Tokens in `src/common/constants.ts` ensure each module can swap adapters without touching core logic.

## 📚 Next Steps

- Replace mock gateways with real providers (payment, notification)
- Add authentication guards and role-based access for admin/kitchen dashboards
- Introduce migrations & seed runners for repeatable provisioning
- Implement webhook consumers for external delivery integrations

## 📄 License

Proprietary – internal project for the Connect Food platform.
