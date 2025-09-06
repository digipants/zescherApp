-- Products & simple orders for Phase 1

create extension if not exists "uuid-ossp";

create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  description text,
  price numeric(12,2) not null default 0,
  image_url text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  email text,
  total_amount numeric(12,2) not null default 0,
  currency text not null default 'INR',
  status text not null default 'payment_pending',
  stripe_session_id text,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  qty int not null default 1,
  unit_price numeric(12,2) not null default 0
);

-- helpful indexes
create index if not exists idx_products_active on products(active);
create index if not exists idx_orders_created on orders(created_at desc);
