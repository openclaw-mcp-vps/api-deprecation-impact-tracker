# Build Task: api-deprecation-impact-tracker

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: api-deprecation-impact-tracker
HEADLINE: Track API deprecations across your entire tech stack
WHAT: Monitors APIs your app depends on for deprecation notices, breaking changes, and sunset dates with migration timeline planning
WHY: API breaking changes cause 40% of production outages and developers miss deprecation notices
WHO PAYS: Development teams, DevOps engineers, CTOs
NICHE: developer-tools
PRICE: $$16/mo

ARCHITECTURE SPEC:
A Next.js SaaS application that continuously monitors API endpoints and documentation sources for deprecation notices, breaking changes, and sunset announcements. Uses scheduled jobs to check APIs, parse changelogs, and send alerts with migration timelines and impact assessments.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/dashboard/apis/page.tsx
- app/dashboard/alerts/page.tsx
- app/api/auth/[...nextauth]/route.ts
- app/api/webhooks/lemonsqueezy/route.ts
- app/api/monitor/route.ts
- app/api/apis/route.ts
- components/ui/button.tsx
- components/ui/card.tsx
- components/ui/input.tsx
- components/ApiMonitor.tsx
- components/AlertsList.tsx
- components/PricingSection.tsx
- lib/auth.ts
- lib/db.ts
- lib/lemonsqueezy.ts
- lib/api-monitor.ts
- lib/changelog-parser.ts
- prisma/schema.prisma
- middleware.ts

DEPENDENCIES: next, react, typescript, tailwindcss, prisma, @prisma/client, next-auth, @auth/prisma-adapter, @lemonsqueezy/lemonsqueezy.js, axios, cheerio, node-cron, zod, lucide-react, class-variance-authority, clsx, tailwind-merge, @radix-ui/react-dialog, @radix-ui/react-select, recharts, date-fns

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/api-deprecation-impact-tracker
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e82c6-ac46-71e2-a1a8-72a2ca81efef
--------
user
# Build Task: api-deprecation-impact-tracker

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: api-deprecation-impact-tracke
Please fix the above errors and regenerate.