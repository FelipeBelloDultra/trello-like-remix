# Trello-like (Remix + Prisma + Better Auth)

A **Trello-inspired project management app** built with **Remix (React Router v7)**, featuring **role-based access control (RBAC)** powered by CASL, **authentication** with Better Auth, and **Prisma + PostgreSQL** for the database layer.

The project supports **organizations**, **members**, **permissions**, **projects**, **columns**, **tasks**, **comments**, **invites**, and **notifications** — with private and public routes, layouts, and type-safe communication via tRPC.

---

## 🚀 Features

- 🔐 **Authentication**
  - Email + password
  - GitHub OAuth

- 🏢 **Organizations**
  - Create and switch between organizations
  - Invite members with specific roles

- 👥 **Role & Permissions (RBAC)**
  - Managed via CASL
  - Custom roles with permissions per organization

- 📑 **Projects & Tasks**
  - Kanban-style columns
  - Task assignment, comments, due dates

- 🔔 **Notifications**
  - Invite notifications
  - Mentions and comments

- 📊 **Modern DX**
  - Type-safe backend/frontend communication with **tRPC**
  - Form handling with **React Hook Form + Zod**
  - Global state with **Zustand**
  - URL state sync with **nuqs**

---

## 🛠️ Tech Stack

- **Frontend:** Remix (React Router v7), [TailwindCSS](https://tailwindcss.com/), Radix UI, Lucide Icons
- **Backend:** tRPC, Better Auth
- **Database:** Prisma + [PostgreSQL](https://www.postgresql.org/)
- **State Management:** Zustand, TanStack Query
- **Validation:** Zod, React Hook Form
- **RBAC:** CASL

---

## 📂 Project Structure

```bash
 ├── components/        # Shared UI components
 ├── feature/           # Feature-based modules (auth, orgs, members, etc
 ├── hooks/             # Custom hooks
 ├── layouts/           # Public/Private/Dashboard layouts
 ├── lib/               # Auth, prisma, trpc, casl, utilities
 ├── routes/            # Remix routes (pages + APIs
 ├── styles/            # Global styles
 └── utils/             # Helpers
prisma/                 # Database schema &amp; migrations
```

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** v20+
- **pnpm** (preferred) or npm/yarn
- **Docker** (for local Postgres) or external PostgreSQL

### Installation

1. Clone repo:

```bash
git clone git@github.com:FelipeBelloDultra/trello-like-remix.git

cd trello-like-remix
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

Fill in:

```bash
# Database config
DATABASE_URL=

# Better auth config
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

# Github client keys
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

4. Run database:

```bash
docker-compose up -d
```

5. Run migrations & seed:

```bash
pnpm db:migrate:dev

pnpm prisma db seed
```

6. Start dev server:

```bash
pnpm dev
```

Visit: [http://localhost:5173](http://localhost:5173)

---

## 📜 Scripts

- `pnpm dev` → Start dev server
- `pnpm build` → Build app
- `pnpm start` → Run production build
- `pnpm db:migrate:dev` → Run Prisma migrations
- `pnpm db:preview` → Open Prisma Studio
- `pnpm lint` → Lint codebase
- `pnpm typecheck` → Type check with TS

---

## 🧩 Roadmap

### ✅ Already Done

- Authentication flow:
  - Sign-in with email + password
  - Sign-in with GitHub
  - Sign-up flow

- Authorization & RBAC:
  - CASL integrated with roles/permissions
  - Private & public routes
  - Private & public layouts

- Organizations:
  - List organizations
  - Select/switch organizations
  - Create organizations

- Permissions:
  - Create permissions
  - List permissions
  - View role permission details

### 🔜 Working In Progress

- Members:
  - Invite members
  - Accept invites

### 🔜 Next Steps

- Implement drag & drop for tasks
- Add board/project activity feed
- Real-time sync with WebSockets
- Mobile-friendly layout improvements
- Granular notification settings
