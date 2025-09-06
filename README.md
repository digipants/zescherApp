# Zescher — Phase 1 (Lean MVP) — FULL Starter

This pack includes:
- **web/** Next.js 14 storefront (catalog, cart, Stripe Checkout, webhooks)
- **mobile/** Expo React Native app (consumes web API, opens Stripe checkout URL)
- **supabase/** SQL schema for Products/Orders
- **docker/** optional Postgres for local dev
- A minimal **admin page** to create products (dev-only, password-protected)

## Quick Start
1) **Supabase (recommended):**
   - Create a Supabase project → copy **SUPABASE_URL**, **SUPABASE_ANON_KEY**, **SERVICE_ROLE**.
   - Run `supabase/schema.sql` in SQL editor.
2) **Stripe:**
   - Get `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET` (from Stripe CLI or dashboard).
3) **Web app:**
   ```bash
   cd web
   npm i
   cp .env.example .env.local
   # Fill envs
   npm run dev
   ```
4) **Mobile app:**
   ```bash
   cd mobile
   npm i
   npm run start
   ```
5) **Stripe webhook (dev):**
   ```bash
   # Install Stripe CLI then:
   stripe listen --forward-to http://localhost:3000/api/stripe/webhook
   ```

> Admin page at `/admin` — set `ADMIN_PASSWORD` in env. For dev only.
