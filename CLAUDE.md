# Website Project Rules

## Stack & Commands
- Framework: [Next.js App Router / React + Vite]
- Styling & Motion: [Tailwind CSS / CSS], `emil:*` motion skills
- Dev server: `[npm run dev]`
- Build: `[npm run build]`
- Lint & Typecheck: `[npm run lint && npx tsc --noEmit]`
- Security & deps: `[gitleaks dir -v . && npm audit --audit-level=high]`

## Hard Boundaries
- Never read, print, log, or commit `.env*`, credentials, or private keys.
- Never put secret keys, service tokens, or privileged DB mutations in client components.
- Validate all inputs and enforce auth + ownership checks on every protected route or API endpoint.
- Do not modify database migrations or deployment configs unless explicitly asked.

## Sequential Workflow (Do Not Overlap)
1. Plan & architect first (`superpowers:brainstorming`, `superpowers:writing-plans`, `vercel-react-best-practices`).
2. Build initial pages and layout (`impeccable` / `taste` if installed).
3. Add motion and interactive states (`emil:*`).
4. Run security review (`security-review` + `gitleaks` + `npm audit`).
5. Audit UI/accessibility (`impeccable`, `web-design-guidelines`) and verify in a real browser (`playwright`).