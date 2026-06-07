# Deimos AI

Premium Next.js website for Deimos AI, the parent AI company and innovation hub behind Luna AI Hub and future intelligence products.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Three.js + React Three Fiber
- GSAP
- Zustand
- Radix UI primitives
- Shadcn-style component structure
- Lucide Icons

## Local Development

```bash
pnpm install
pnpm dev
```

Open `http://127.0.0.1:3000`.

This environment may block default network-interface discovery, so the production local script pins the host:

```bash
pnpm build
pnpm start:local -p 3000
```

## Verification

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm audit --audit-level moderate
```

The app includes hardened response headers in `next.config.ts`, generated SEO routes, a branded Open Graph image route, and a GPU-conscious client-only Three.js hero scene.
