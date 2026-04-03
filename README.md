# ResumeForge — Ready to Run

## ▶️  Start the app

```bash
node server.js
```
Open → http://localhost:3000

OR use VS Code Live Server → right-click index.html → Open with Live Server

---

## ⚠️  Supabase Tables Required

Run this SQL once in Supabase → SQL Editor:

```sql
create table if not exists public.users (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text,
  display_name text,
  created_at   timestamptz default now()
);

create table if not exists public.resumes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid unique references auth.users(id) on delete cascade,
  resume_data jsonb default '{}',
  updated_at  timestamptz default now()
);

alter table public.users   enable row level security;
alter table public.resumes enable row level security;

create policy "users_own"   on public.users   for all using (auth.uid() = id);
create policy "resumes_own" on public.resumes for all using (auth.uid() = user_id);
```

---

## Flow

index.html → login → dashboard.html → builder.html → preview.html → download PDF
