# Dejoiy Marketplace

## Overview

India's premium marketplace platform "Powered by Joy" — featuring the Joi AI mascot, seller ecosystem, services marketplace, express delivery, and digital library.

**Tagline:** You + Joy = Dejoiy

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Brand Colors

- Primary: `#0B2D5B` (Deep Royal Blue)
- Accent: `#F5B700` (Joy Gold)
- Secondary: `#00CFFF` (Electric Cyan)
- Background dark: `#0F172A`
- Background light: `#F8FAFC`

## Pages

- `/` — Homepage with animated hero, Joi mascot, product sections, ecosystem cards
- `/marketplace` — Product grid with search, category filters
- `/services` — Services marketplace (freelancers, consulting, manpower, digital)
- `/sellers` — Seller directory
- `/seller-dashboard` — Seller portal with analytics dashboard
- `/seller-dashboard/products` — Product management + bulk CSV upload
- `/seller-dashboard/staff` — Staff & roles management with permissions
- `/library` — Digital ebooks marketplace
- `/express` — Express delivery products
- `/help` — Help center with search
- `/become-seller` — Seller onboarding
- `/*` — Custom 404 with Joi mascot

## Features

1. **UI + Theme** — Futuristic premium design, glass morphism nav, particle hero, animated Joi mascot
2. **Seller Ecosystem** — Role-based permissions (Owner/Manager/Editor/Viewer), staff hiring, product upload, bulk CSV
3. **AI Assistant (Joi)** — Floating chat widget with friendly Joi personality
4. **Logistics & Delivery** — Express section with same-day/1-day delivery products
5. **Services Marketplace** — Freelancers, consulting, manpower, digital services

## Database Tables

- `categories` — Product categories
- `sellers` — Seller stores
- `roles` — Staff roles with permissions
- `staff` — Seller staff members
- `products` — Product listings
- `orders` — Customer orders
- `services` — Service listings
- `chat_logs` — Joi AI conversation logs

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## WordPress Compatibility

This platform is built as a standalone React app but designed to be exported as a WordPress theme + plugin:
- The UI can be exported as a WordPress child theme (dejoiy-marketplace-theme)
- The AI assistant can be exported as a WordPress plugin (dejoiy-ai-assistant)
- Compatible with WooCommerce + WCFM Marketplace plugin hooks
- Can be self-hosted on own servers
- Plugin architecture supports extensibility

## Artifacts

- `artifacts/dejoiy-marketplace` — Main React web app (previewPath: `/`)
- `artifacts/api-server` — Express API server (previewPath: `/api`)
