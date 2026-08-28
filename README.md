# Performance Management System

A Chrome-desktop web app for goals, appraisals, and reporting lines. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase.

Repository: [kunkalkarsunil1-prog/Performance-management-system-](https://github.com/kunkalkarsunil1-prog/Performance-management-system-.git)

## What’s in this slice

- Browser Supabase client: `src/lib/supabaseClient.ts`
- Server Supabase client (`@supabase/ssr` + cookies): `src/lib/supabaseServer.ts`
- PMS types (`Goal`, `Appraisal`, `Profile`): `src/types/pms.ts`
- Env template: `.env.example` (copy to `.env.local`)

## Setup

```bash
npm install
cp .env.example .env.local
```

Fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Run locally

```bash
npm run dev -- --port 43123
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123).
