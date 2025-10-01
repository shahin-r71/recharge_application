# Recharge Application

A small Next.js (app router) web app for managing beneficiaries and a simple recharge flow.

## What this is

- Next.js app using the `app/` router.
- API routes live under `app/api/` (example: `api/auth/login`, `api/beneficiaries`).
- Simple state/local store utilities under `lib/`.

## Prerequisites

- Node.js 18+ installed
- pnpm (the repo contains a `pnpm-lock.yaml`, pnpm is recommended)

## Install

Open a PowerShell terminal in the project root and run:

```powershell
pnpm install
```

## Run (development)

```powershell
pnpm dev
```

This will start the Next.js development server (usually at http://localhost:3000).

## Build & production

```powershell
pnpm build
pnpm start
```

## Project layout (important files)

- `app/` - Next.js app router pages and API routes
  - `app/api/auth/login/route.ts` - login API
  - `app/api/beneficiaries/` - beneficiaries API endpoints
- `lib/` - small helpers and store (e.g. `store.ts`)
- `public/` - static assets
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` - project config
