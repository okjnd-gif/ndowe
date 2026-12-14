-- Supabase schema for the Jundan Arya Pratama portfolio.
-- Run this file in Supabase SQL Editor before deploying the Vercel API.

create extension if not exists pgcrypto;

create table if not exists public.contact_messages (
    id uuid primary key default gen_random_uuid(),
    name text not null check (char_length(name) between 1 and 120),
    email text not null check (char_length(email) between 3 and 254),
    service_type text not null check (char_length(service_type) between 1 and 120),
    message text not null check (char_length(message) between 1 and 5000),
    status text not null default 'new'
        check (status in ('new', 'read', 'replied', 'archived')),
    created_at timestamptz not null default timezone('utc', now())
);

create index if not exists contact_messages_created_at_idx
    on public.contact_messages (created_at desc);

create index if not exists contact_messages_status_idx
    on public.contact_messages (status);

alter table public.contact_messages enable row level security;

-- The Vercel API uses SUPABASE_SERVICE_ROLE_KEY, which bypasses RLS.
-- No public insert/select policy is intentionally created.

create table if not exists public.portfolio_state (
    id text primary key default 'default',
    content jsonb not null default '{}'::jsonb,
    updated_at timestamptz not null default timezone('utc', now())
);

alter table public.portfolio_state enable row level security;

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;
