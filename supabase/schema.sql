-- Run this once in the Supabase SQL editor.
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text,
  list text not null default 'general',
  created_at timestamptz not null default now(),
  unique (email, list)
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  provider text not null check (provider in ('stripe', 'paypal')),
  provider_ref text not null,
  email text,
  name text,
  currency text not null,
  subtotal_cents integer not null,
  shipping_cents integer not null default 0,
  total_cents integer not null,
  items jsonb not null,
  shipping_address jsonb,
  status text not null,
  created_at timestamptz not null default now(),
  unique (provider, provider_ref)
);

-- Only the server (service role key) writes to these tables. Nobody can read them from the browser.
alter table public.subscribers enable row level security;
alter table public.contact_messages enable row level security;
alter table public.orders enable row level security;
