# Repository Guidelines

## Project Structure & Module Organization

This repository is split into two apps:

- `backend/`: Laravel 11 REST API. Domain code lives in `app/Models`, API controllers in `app/Http/Controllers/Api`, validation in `app/Http/Requests`, API transformers in `app/Http/Resources`, and payment abstractions in `app/Services/Payments`.
- `backend/database/`: migrations, factories, and seeders.
- `backend/tests/`: PHPUnit feature and unit tests.
- `frontend/`: React 18 + Vite + TypeScript storefront/admin app.
- `frontend/src/features/`: feature modules such as `catalog`, `cart`, `checkout`, `auth`, `orders`, `wishlist`, and `admin`.
- `frontend/src/components/`, `frontend/src/lib/`, `frontend/src/stores/`, `frontend/src/routes/`: shared UI, API helpers, Zustand stores, and router config.
- `docs/`: architecture and project notes.

## Build, Test, and Development Commands

Backend:

```bash
cd backend
php artisan migrate --seed      # Prepare local database with demo data
php artisan serve               # Run API at http://127.0.0.1:8000
php artisan test                # Run PHPUnit tests
./vendor/bin/pint               # Format PHP code
composer audit                  # Check PHP dependency advisories
```

Frontend:

```bash
cd frontend
npm run dev                     # Run Vite dev server
npm run build                   # Type-check and build production assets
npm run lint                    # Run ESLint
npm audit --audit-level=high    # Check JS dependency advisories
```

## Coding Style & Naming Conventions

Use PSR-12/Laravel conventions for PHP. Keep controllers thin, validation in Form Requests, and JSON output in Resources. Name Laravel classes by responsibility, for example `ProductController`, `CheckoutRequest`, and `OrderResource`.

Use TypeScript for frontend code. React components use `PascalCase`, hooks/stores use `camelCase`, and feature files stay inside their owning `src/features/*` folder. Prefer Tailwind utility classes and shared UI primitives from `src/components/ui`.

## Testing Guidelines

Backend tests use PHPUnit. Put endpoint and workflow coverage in `backend/tests/Feature`, and isolated logic tests in `backend/tests/Unit`. Name tests after behavior, for example `CustomerCanCreateOrderTest.php`.

Frontend currently relies on TypeScript, ESLint, and production builds for verification. Add component or route tests when introducing complex UI behavior.

## Commit & Pull Request Guidelines

There is no established Git history in this workspace, so use concise conventional commits such as `feat: add checkout flow` or `fix: handle auth errors`.

Pull requests should include a summary, test results, linked issue if applicable, and screenshots for visible UI changes. Call out migrations, new environment variables, payment/webhook changes, and security-sensitive updates.

## Security & Configuration Tips

Never commit real API keys or payment credentials. Store secrets in `.env`. Admin APIs must remain protected by `auth:sanctum` and `role:admin`. Laravel 11 currently reports framework advisories; upgrade the framework line before production launch.
