# Wisho – frontend

Next.js 16 (App Router, Cache Components), TypeScript strict, Tailwind CSS 4, shadcn/ui,
TanStack Query v5, Axios, React Hook Form + Zod, Lucide, Sonner.

```bash
npm run dev          # http://localhost:3000 (backend must run on NEXT_PUBLIC_API_BASE_URL)
npm run build        # production build
npm run typecheck    # tsc --noEmit
npm run lint         # eslint (Next, React Compiler hook rules, TanStack Query plugin)
npm run format       # prettier (+ Tailwind class sorting)
```

See `../README.md` for the auth flow and architecture, and
`../docs/api-integration.md` for the backend contract.
