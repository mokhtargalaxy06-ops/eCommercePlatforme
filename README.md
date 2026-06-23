# E-Commerce Platform

Production-oriented Laravel 11 + React 18 e-commerce starter.

## Apps

- Backend: `backend`
- Frontend: `frontend`
- Architecture notes: `docs/project-structure.md`

## Local Setup

```bash
cd backend
php artisan migrate --seed
php artisan serve
```

```bash
cd frontend
npm run dev
```

Demo users:

- Admin: `admin@example.com` / `password`
- Customer: `test@example.com` / `password`

## Seeding Products

For a fresh database with users, roles, categories, brands, and products:

```bash
cd backend
php artisan migrate:fresh --seed
```

To add or refresh only the 20 demo catalog products on an existing database:

```bash
cd backend
php artisan db:seed --class=ProductSeeder
```

The product seeder is idempotent: it uses slugs and SKUs to update existing demo records instead of duplicating them.

## Real Payments

Stripe and PayPal use real provider APIs. Add sandbox/test credentials before checkout:

```bash
# backend/.env
FRONTEND_URL=http://127.0.0.1:5174
STRIPE_MODE=test
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET=sk_test_...
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=...
PAYPAL_SECRET=...
```

```bash
# frontend/.env
VITE_API_URL=http://127.0.0.1:8000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

Use Stripe test cards such as `4242 4242 4242 4242` with any future expiry and CVC. PayPal requires a PayPal sandbox buyer account.

Note: Laravel 11 is intentionally used to match the requested stack. Composer currently reports security advisories against the Laravel 11 framework line, so upgrading to the latest supported Laravel major should be considered before production launch.
