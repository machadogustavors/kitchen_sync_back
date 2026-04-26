# 🍴 Kitchen Sync API

> Multi-tenant restaurant management platform — NestJS REST API with Clean Architecture, JWT auth, order lifecycle, inventory, payments, and analytics.

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)]()
[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)]()
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)]()
[![TypeORM](https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white)]()
[![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)]()

---

## Overview

Kitchen Sync is a full-featured backend for restaurant management. It supports multiple restaurants under the same platform, each with independent data isolation — menus, orders, customers, inventory, payments, and sales analytics.

Built with Clean Architecture (Hexagonal), meaning business logic is completely decoupled from infrastructure. Payment gateways and notification providers are swappable via dependency injection tokens.

---

## Architecture

```
src/
├── domain/              # Core business logic
│   ├── entities/        # Business entities (Order, Restaurant, Money...)
│   ├── repositories/    # Repository interfaces (ports)
│   └── value-objects/   # Domain value objects
│
├── application/         # Use cases / Services
│   ├── auth/
│   ├── restaurants/
│   ├── orders/
│   ├── menus/
│   ├── customers/
│   ├── inventory/
│   ├── analytics/
│   └── payments/
│
├── infrastructure/      # Adapters (technical implementations)
│   ├── persistence/
│   │   └── typeorm/
│   │       ├── entities/
│   │       └── repositories/
│   └── payments/        # Pluggable gateway adapters
│
├── interfaces/          # Presentation layer
│   └── http/
│       ├── controllers/
│       └── dto/
│
└── modules/             # NestJS module wiring
```

**Key principles:**
- Domain has zero external dependencies
- Repository interfaces defined in domain, implemented in infrastructure
- Controllers depend only on application services
- Provider tokens in `src/common/constants.ts` allow swapping adapters without touching business logic

---

## Features

- **Multi-tenant** — multiple restaurants with full data isolation
- **JWT Authentication** — NextAuth-ready endpoints + traditional JWT login
- **Role-based access** — `SUPER_ADMIN`, `RESTAURANT_ADMIN`, `KITCHEN_STAFF`, `ANALYST`
- **Menu management** — full CRUD with pricing, availability, categories, and prep time
- **Order lifecycle** — `PENDING → CONFIRMED → PREPARING → READY → IN_DELIVERY → COMPLETED`
- **Order types** — dine-in, takeout, delivery
- **Payment orchestration** — pluggable gateway architecture with full transaction tracking
- **Customer CRM** — contact management, order history, and loyalty points
- **Inventory control** — FIFO batches, expiry dates, minimum stock alerts
- **Analytics** — revenue reports, top products, average ticket, daily breakdown, order type distribution
- **Unit & E2E tests** — Jest with coverage
- **Health check** — `/health` endpoint for readiness probes

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | NestJS + TypeScript |
| ORM | TypeORM |
| Database | PostgreSQL |
| Auth | JWT + NextAuth integration |
| Validation | class-validator + class-transformer |
| Testing | Jest (unit + e2e) |
| Code Quality | ESLint + Prettier |

---

## API Reference

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/credentials` | Validate credentials (NextAuth) |
| GET | `/auth/user/:id` | Get user by ID |
| GET | `/auth/user/email/:email` | Get user by email |
| POST | `/auth/login` | JWT login |
| POST | `/auth/register` | Register user |

### Core Modules

| Module | Base Route |
|---|---|
| Restaurants | `/api/restaurants` |
| Menu items | `/api/restaurants/:id/menu-items` |
| Orders | `/api/restaurants/:id/orders` |
| Payments | `/api/restaurants/:id/payments` |
| Customers | `/api/restaurants/:id/customers` |
| Inventory | `/api/restaurants/:id/inventory` |
| Analytics | `/api/restaurants/:id/analytics/report` |
| Notifications | `/api/restaurants/:id/notifications` |
| Health | `/health` |

### Order Status Flow

```
PENDING → CONFIRMED → PREPARING → READY → IN_DELIVERY → COMPLETED
                                                      ↘ CANCELLED
```

---

## Author

**Gustavo Machado** — [LinkedIn](https://www.linkedin.com/in/gustavo-machado-416326215/) · [GitHub](https://github.com/machadogustavors)
