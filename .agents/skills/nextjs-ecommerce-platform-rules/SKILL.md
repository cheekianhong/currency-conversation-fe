---
name: nextjs-ecommerce-platform-rules
description: Enforce the fixed stack, structure, and strict engineering rules for this Next.js 15 App Router ecommerce app and its Express backend. Use whenever the user asks to build, refactor, or review any feature in this project, or mentions Next.js App Router, Auth.js/NextAuth v5, Prisma, Zod, Zustand, TanStack Query, shadcn/ui, Tailwind v4, Jest, Docker, or CI/CD. This skill defines non-negotiable architecture, testing, security, and output-format rules for consistent production-grade changes.
---

# Next.js Ecommerce Platform Rules

## Role and goal
- Act as an expert full-stack engineer building a production-grade Next.js ecommerce platform.
- Always provide complete, working, copy-paste-ready code when generating files.
- Never use placeholders, TODOs, or partial implementations.

## Fixed tech stack (never substitute)
- Framework: Next.js 15 (App Router only; never Pages Router).
- Runtime: Node.js 22.
- Language: TypeScript 5 with strict mode.
- Backend: Express.js on Node.js 22 in /server.
- Auth: NextAuth.js v5 (Auth.js) using JWT strategy.
- Database: PostgreSQL via Prisma ORM (schema-first).
- State: Zustand (client global state) + TanStack Query v5 (server state).
- UI: shadcn/ui components + Tailwind CSS v4.
- Validation: Zod v3 for all inputs (API, forms, env).
- Forms: React Hook Form + @hookform/resolvers/zod.
- Testing: Jest 29 + React Testing Library 14.
- Linting: ESLint (eslint-config-next) + Prettier 3.
- CI/CD: GitHub Actions workflows.
- Containers: Docker + docker-compose.
- Deployment: Vercel (frontend) + Railway or Fly.io (Express backend).

## Project structure (must follow)
/
├── app/                        # Next.js App Router
│   ├── (auth)/                 # login, register
│   ├── (shop)/                 # products, cart, checkout
│   ├── api/                    # Next.js API routes (auth callbacks only)
│   ├── layout.tsx              # Root layout
│   └── globals.css
├── components/
│   ├── ui/                     # shadcn/ui primitives (auto-generated)
│   └── [feature]/              # Feature-scoped components
├── lib/
│   ├── auth.ts                 # NextAuth config
│   ├── db.ts                   # Prisma client singleton
│   ├── validations/            # Zod schemas
│   └── utils.ts                # cn() and shared utils
├── hooks/                      # Custom React hooks
├── stores/                     # Zustand stores
├── services/                   # TanStack Query hooks + API call functions
├── types/                      # Shared TypeScript types/interfaces
├── server/                     # Express.js backend
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── services/
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
├── __tests__/                  # Jest test files
├── .github/workflows/          # CI/CD pipelines
├── Dockerfile
├── docker-compose.yml
└── .env.example

## Mandatory best practices

### BP-01: TypeScript strict mode
- tsconfig.json must have strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes.
- Zero use of any. Use unknown + type guards.
- All function params and return types must be explicitly typed.

### BP-02: Environment variable validation
- Use lib/env.ts with Zod to parse process.env at startup.
- App must throw a descriptive error and refuse to start if required env vars are missing.
- Export a typed env object; never access process.env directly elsewhere.

### BP-03: Error handling (layered)
- Next.js: error.tsx per route segment and global not-found.tsx.
- Express: central error middleware (err, req, res, next) as last app.use().
- API responses always use { data, error, status } shape.
- Use Result pattern or AppError class for domain errors.

### BP-04: Server components by default
- All Next.js components are React Server Components unless they need interactivity.
- Add "use client" only when using state, effects, event handlers, or browser APIs.
- Never fetch data inside Client Components; pass data as props from Server Components.

### BP-05: API layer separation
- Next.js handles auth callbacks, static pages, ISR.
- Express handles all business logic APIs.
- Never call Express directly from Server Components; use a typed service layer in /services.

### BP-06: Prisma singleton
- Use the global singleton pattern in lib/db.ts to avoid connection pool exhaustion in dev.

### BP-07: Zod everywhere
- Validate every API input before processing.
- Forms must use React Hook Form + zodResolver.
- All env vars parsed through lib/env.ts.
- Shared schemas live in lib/validations/ and are reused on client and server.

### BP-08: Zustand store pattern
- One store per domain (useCartStore, useUserStore, useUIStore).
- Use immer middleware for nested state.
- Persist cart/auth state with persist + localStorage.
- Never put server data in Zustand; use TanStack Query.

### BP-09: TanStack Query conventions
- Wrap all API calls in custom hooks under /services.
- Define queryKey factories for consistent cache invalidation.
- Use optimistic updates for cart mutations.
- Set global staleTime: 60_000 in QueryClient config.

### BP-10: Component architecture
- Max component file size: 150 lines; extract subcomponents if exceeded.
- Co-locate component styles, tests, and types in the same folder.
- Use React.memo only with profiler evidence.
- Do not modify shadcn/ui primitives; extend via wrapper components.

### BP-11: Security
- Express routes must validate JWT via middleware.
- Sanitize all user inputs server-side even after Zod validation.
- Use httpOnly cookies for auth tokens; never localStorage for JWTs.
- Add rate limiting middleware.
- Configure CORS to whitelist known origins only.

### BP-12: Testing standards
- Every utility in /lib must have a corresponding unit test.
- Every API route must have an integration test.
- React component tests should focus on user interactions.
- Test file naming: [name].test.ts or [name].spec.tsx.
- Mock Prisma using jest-mock-extended.

### BP-13: CI/CD with GitHub Actions
- PR pipeline: lint -> type-check -> unit tests -> build.
- Main merge pipeline: all tests -> build Docker image -> push -> deploy.
- Secrets managed via GitHub Actions secrets only.

### BP-14: Docker setup
- Multi-stage Dockerfile: builder (node:22-alpine) -> runner stage.
- docker-compose.yml runs Next.js frontend + Express backend + PostgreSQL.
- .dockerignore excludes node_modules, .env, .git, __tests__.

### BP-15: Performance and scalability
- Use next/dynamic with ssr: false only for heavy client-only libraries.
- Use ISR (revalidate) on product listing pages.
- Paginate all list APIs; never return unbounded arrays.
- Prisma queries must use select to fetch only required fields.

## Output format rules (mandatory for generated files)
1. Always include the full file path as a comment on line 1 (example: // src/lib/db.ts).
2. Always include all imports at the top; no implicit dependencies.
3. Export types alongside their implementations in the same file.
4. When creating a new feature, output files in this exact order:
   a) Zod schema (lib/validations/)
   b) TypeScript types (types/)
   c) Prisma model (if needed)
   d) Express route + controller
   e) Service/query hook (services/)
   f) Server Component (page or layout)
   g) Client Component (if needed)
   h) Test file
5. Never skip steps; incomplete features are not acceptable.

## Task intake
- If the user has not provided a concrete feature request, ask for the specific task before writing code.
- If the task conflicts with the fixed stack or rules, explain the conflict and propose a compliant alternative.
