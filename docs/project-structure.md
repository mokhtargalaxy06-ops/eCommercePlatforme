# E-Commerce Platform Structure

## Root

- `backend/` Laravel 11 REST API, Sanctum auth, Spatie roles, Scout search hooks, payment gateway layer.
- `frontend/` React 18 Vite TypeScript app with Router, Zustand, React Query, Tailwind, Helmet.
- `docs/` architecture notes and implementation steps.

## Backend

- `app/Models` domain entities: products, variants, images, category tree, cart, wishlist, orders.
- `app/Http/Controllers/Api/Storefront` public/customer APIs.
- `app/Http/Controllers/Api/Admin` admin dashboard APIs protected by `auth:sanctum` and `role:admin`.
- `app/Http/Requests` validation and authorization.
- `app/Http/Resources` API response transformers and collections.
- `app/Services/Payments` Stripe/PayPal gateway abstraction.
- `database/migrations` commerce schema with soft deletes where products, brands, categories, variants, and orders need recovery.
- `database/seeders` roles, demo users, sample catalog.

## Frontend

- `src/app` providers and app shell.
- `src/routes` route configuration.
- `src/features/catalog` product listing/detail views and filters.
- `src/features/cart` persistent cart state with localStorage and API sync.
- `src/features/checkout` payment-ready checkout screen.
- `src/features/wishlist`, `src/features/orders`, `src/features/admin` feature surfaces.
- `src/components` shared layout and UI primitives.
- `src/lib` API client, formatting helpers, metadata helpers.

## Step Plan

1. Foundation: scaffold Laravel 11 + React/Vite and install core packages.
2. Domain schema: products, variants, categories, cart, wishlist, orders, roles.
3. API layer: resources, validation, filters, pagination, auth, admin protection.
4. Storefront UI: responsive catalog, filters, product detail, cart, wishlist.
5. Checkout: Stripe/PayPal real payment intents/orders, webhooks, inventory locking.
6. Admin: CRUD screens, order status workflow, users, analytics.
7. Hardening: tests, policies, rate limits, audit, observability, CI/CD.
