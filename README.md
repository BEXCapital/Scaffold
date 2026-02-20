# ✦ True Religion Clone — Full-Stack E-Commerce

> Next.js 15 · TypeScript · PostgreSQL · Stripe · Vercel  
> Auto-deploy: GitHub → Vercel (frontend) + Railway (API) → Live in ~90s

---

## 🚀 Quick Start (Local Dev)

### Prerequisites
- Node.js 20+
- pnpm 9+ (`npm install -g pnpm`)
- Git

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/tr-ecommerce.git
cd tr-ecommerce
pnpm install
```

### 2. Environment Variables
```bash
cp .env.example apps/web/.env.local
cp .env.example apps/admin/.env.local
# Fill in your values from each cloud service
```

### 3. Setup Database
```bash
# Push schema to Neon PostgreSQL
pnpm db:push

# Seed with sample products
pnpm db:seed
```

### 4. Run Development Servers
```bash
# Runs all apps in parallel
pnpm dev

# Frontend: http://localhost:3000
# Admin:    http://localhost:3001
# DB Studio: http://localhost:4983 (run: pnpm db:studio)
```

---

## 🌐 Deployment

| Service | Purpose | Auto-Deploy |
|---------|---------|-------------|
| **Vercel** (tr-web) | Frontend storefront | ✅ On every push to `main` |
| **Vercel** (tr-admin) | Admin dashboard | ✅ On every push to `main` |
| **Railway** | API server (future) | ✅ On every push to `main` |
| **Neon** | PostgreSQL database | Migrations run via CI |

### Connect to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Link frontend
cd apps/web && vercel

# Link admin  
cd apps/admin && vercel
```

---

## 📁 Project Structure

```
tr-ecommerce/
├── apps/
│   ├── web/          # Next.js storefront → vercel
│   └── admin/        # Next.js admin dashboard → vercel
├── packages/
│   ├── db/           # Drizzle ORM schema + migrations
│   ├── types/        # Shared TypeScript types
│   └── ui/           # Shared UI components
├── .github/
│   └── workflows/    # CI/CD pipelines
├── turbo.json        # Turborepo config
└── pnpm-workspace.yaml
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS + Framer Motion |
| Database | PostgreSQL (Neon serverless) |
| ORM | Drizzle ORM |
| Cache | Redis (Upstash) |
| Auth | NextAuth.js v5 |
| API | tRPC v11 + Zod |
| Search | Meilisearch |
| Payments | Stripe |
| Storage | Cloudflare R2 |
| Email | Resend |
| Monitoring | Sentry |
| CI/CD | GitHub Actions + Vercel |
| Monorepo | Turborepo + pnpm workspaces |

---

## 📋 Development Workflow

```bash
# Start a new feature
git checkout -b feature/step-10-header-nav

# Code, commit frequently
git add .
git commit -m "feat(web): add mega menu with animation"
git push origin feature/step-10-header-nav
# → Vercel creates preview URL automatically ⚡

# Create PR to staging → review → merge
# Create PR staging → main → production 🚀
```

---

## 🔑 Required Secrets (GitHub + Vercel)

Add these to GitHub Secrets (Settings → Secrets → Actions):
- `DATABASE_URL` — Neon connection string

Add all vars from `.env.example` to Vercel project settings.

---

## 📊 Build Status

![CI](https://github.com/YOUR_USERNAME/tr-ecommerce/workflows/CI/badge.svg)

---

Built with ❤️ following the 58-step roadmap
