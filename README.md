# Performance Management System

A Chrome-desktop web app for goals, appraisals, and reporting lines. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase.

Repository: [kunkalkarsunil1-prog/Performance-management-system-](https://github.com/kunkalkarsunil1-prog/Performance-management-system-.git)

## What’s in this slice

- Browser Supabase client: `src/lib/supabaseClient.ts`
- Server Supabase client (`@supabase/ssr` + cookies): `src/lib/supabaseServer.ts`
- PMS types (`Goal`, `Appraisal`, `Profile`): `src/types/pms.ts`
- 18 demo people (local, no database): `src/data/demoEmployees.ts` and `/people`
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

## Deploy on Vercel

This is a standard Next.js App Router app (`npm run build` / `npm start`). Production build succeeds without calling Supabase until those clients are used.

In the Vercel project, add:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Those values must be present at **build** time because they are public Next.js env vars.

From this Cursor conversation, use **Reconnect to Vercel** / **Publish** so the project is linked and deployed. You can also import the GitHub repo in the Vercel dashboard after the code is on GitHub.
