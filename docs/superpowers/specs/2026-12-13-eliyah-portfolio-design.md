# Design — Elijah Rebong Portfolio

**Date:** 2026-12-13  
**Status:** Draft — awaiting your approval  
**Author:** Claude (builder's calls marked as such)

---

## Intent & why

A personal portfolio for Elijah Rebong, an AI Workflow & Integration Engineer. Audience: Australian agency owners, hiring managers, technical recruiters, potential clients. Main action: view project work and send a message. No sign-up, no booking, no purchase. The site itself demonstrates the work — the contact form forwards to your n8n webhook, which is the product you sell.

## Goals

1. Five routes: `/`, `/projects`, `/services`, `/about`, `/contact`
2. Home page: hero (availability badge, H1, sub-headline, 3 trust badges, 2 CTAs, visual proof), production builds, reliability standards, capabilities matrix, engagement models, contact footer
3. Two flagship build cards (title + stack tags, 45–60s Loom embed, architecture strip, problem, solution, benchmark)
4. Contact: optional 3-field form (Name, Email, "what are we automating or fixing?") → `POST /api/contact` → n8n webhook, server-side; plus direct links (email + copy button, Discord, LinkedIn, Reddit)
5. Tailwind CSS + emil motion skills; deploy to Vercel
6. No secrets or webhook URLs in client components; validate all form inputs

## Non-goals

- No user accounts, auth, booking, or purchase flows
- No database (the form forwards to n8n; nothing is stored on the site)
- No CMS — content lives in code until you ask for one

## Anti-goals (would be a failure even if it technically works)

- n8n webhook URL visible in browser source
- Form submissions accepted without validation
- Videos/screenshot placeholders that break layout when assets arrive

## Constraints

- CLAUDE.md hard boundaries: never commit `.env*`/credentials/secrets; no secrets in client components; validate inputs on protected routes/APIs
- Stack per your delegation: Next.js App Router, React, Tailwind, TypeScript
- Assets missing per spec section 6 (headshot, videos, screenshots, social URLs, brand colors/fonts) — placeholders used until supplied

## Approaches considered

| Approach | Fit | Trade-off |
|----------|-----|-----------|
| Next.js App Router (picked) | Server route for `/api/contact` keeps n8n URL server-side; next/image + next/font; Vercel-native | Slightly more setup than Vite |
| Vite + client-only form | Simpler start | Webhook URL would live in client code — violates CLAUDE.md; no `/api/contact` route as spec'd |
| Next.js Pages Router | Works | App Router is the current standard and better matches `app/api/contact` |

## How it gets built (your delegation → my calls)

**Stack:** Next.js App Router, React 19, Tailwind CSS, TypeScript. Deploy to Vercel.

**Folder structure:**
```
app/
  layout.tsx           # root layout, fonts, metadata
  page.tsx             # / — hero, builds, reliability, capabilities, engagement, contact footer
  projects/
    page.tsx           # /projects — build cards
  services/
    page.tsx           # /services — capabilities matrix + engagement models
  about/
    page.tsx           # /about — bio
  contact/
    page.tsx           # /contact — form + direct links
  api/
    contact/
      route.ts         # POST → validates, forwards to n8n webhook (server-only)
components/
  nav.tsx              # 3 anchors + Copy Email button
  hero.tsx
  build-card.tsx
  reliability.tsx
  capabilities.tsx
  engagement.tsx
  contact-form.tsx     # client form + submit handler
  footer.tsx
  copy-button.tsx
lib/
  contact.ts           # validation + n8n forward (server-only)
  n8n.ts               # webhook URL from env (server-only)
public/
  placeholder assets   # headshot, build thumbnails, discord card — swap when you supply real assets
env:
  N8N_CONTACT_WEBHOOK_URL  # set in Vercel, never committed
```

**Data flow — contact form:**
1. User fills Name, Email, message on `/contact` (and the home-page footer).
2. Client component POSTs JSON to `/api/contact`.
3. Server route validates (required fields, email format), forwards to `N8N_CONTACT_WEBHOOK_URL`, returns success/error.
4. Webhook URL lives only in `.env` (Vercel env vars) and server code — never in the browser.

**Motion plan (emil skills):** after pages build, add press/hover states on the Copy Email button and CTAs, a staggered entrance for build cards, and respect `prefers-reduced-motion`.

**Asset placeholders:** colored blocks with alt text where images/videos go; each marked with a TODO comment so you can swap in real assets.

## What's left to the builder

- Component implementation per this structure
- Validation rules + n8n forward in `lib/contact.ts`
- Vercel env var setup (`N8N_CONTACT_WEBHOOK_URL`)
- Motion layer after pages are in place

---

Approval: say yes and I'll move to the plan (`superpowers:writing-plans`) then build. If anything above should change, tell me now and I'll revise.
