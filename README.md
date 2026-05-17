# GlowCart

GlowCart is a full-stack AI-powered beauty and cosmetics marketplace. It combines ecommerce, beauty services booking, influencer storefronts, livestream shopping, realtime chat/order updates, admin moderation, and role-based dashboards.

## Stack

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS, ShadCN-style UI primitives, Framer Motion, Zustand, TanStack Query
- Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL, Redis, Socket.IO
- Auth: JWT access/refresh token helpers, RBAC middleware, OAuth handoff placeholders
- Payments: Stripe-ready checkout model, Apple Pay, Google Pay, Cash on Delivery support surfaces
- Realtime: chat, typing, order updates, inventory sync, notifications, livestream comments
- Deployment: Docker Compose for local/full stack, CI workflow, Vercel/Railway-ready environment layout

## Apps

- `apps/web`: mobile-first marketplace UI with landing, products, services, social feed, livestream, checkout, account, and dashboards.
- `apps/api`: versioned REST API with Prisma schema, RBAC, seed data, marketplace routes, and Socket.IO.
- `packages/shared`: shared roles and Zod validation schemas.

## Quick Start

1. Copy environment variables:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
npm install
```

3. Start Postgres and Redis:

```bash
docker compose up -d postgres redis
```

4. Generate Prisma client, migrate, and seed:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

5. Run the apps:

```bash
npm run dev
```

Frontend: http://localhost:3000  
Backend: http://localhost:4000/health

## Demo Users

All seed users use password `GlowCart123!`.

- `customer@glowcart.test`
- `seller@glowcart.test`
- `provider@glowcart.test`
- `creator@glowcart.test`
- `admin@glowcart.test`

## API Surface

All REST APIs are versioned under `/api/v1`.

- `POST /auth/register`
- `POST /auth/login`
- `GET /products`
- `POST /products`
- `PATCH /products/:id/inventory`
- `GET /services`
- `POST /services`
- `POST /services/:id/book`
- `POST /orders/checkout`
- `GET /orders/mine`
- `POST /ai/beauty-quiz`
- `GET /ai/search-suggestions`
- `POST /reviews`
- `GET /notifications`
- `POST /notifications/broadcast`
- `POST /chats`
- `POST /chats/:chatId/messages`
- `POST /affiliate/links`
- `GET /marketplace/feed`
- `GET /marketplace/analytics/overview`
- `GET /admin/overview`

## Database Coverage

The Prisma schema includes users, roles, brands, categories, products, variants, services, bookings, orders, payments, reviews, chats, notifications, affiliate links, commissions, campaigns, coupons, wallets, livestreams, analytics, and audit logs.

## Production Notes

- Replace placeholder OAuth endpoints with provider callbacks using Google, Apple, and Facebook credentials.
- Add Stripe PaymentIntent creation and webhook signature verification before accepting live card payments.
- Move file uploads to Cloudinary or S3 using signed uploads and MIME/size validation.
- Add queue workers for email, SMS, push notifications, abandoned cart recovery, and analytics rollups.
- Put the API behind HTTPS with managed secrets, WAF/rate limits, request logging, and backup policies.
- Run Prisma migrations through CI/CD and apply database indexes based on production query plans.

## Deployment

- Web: deploy `apps/web` to Vercel with `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SOCKET_URL`.
- API: deploy `apps/api` to Railway/AWS with managed Postgres and Redis.
- Full local stack: `docker compose up --build`.

## Verification

Use these commands before shipping:

```bash
npm run lint
npm run typecheck
npm run build
```
