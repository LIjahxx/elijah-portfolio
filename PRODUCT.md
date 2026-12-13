# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js App Router, React, Tailwind, TypeScript — chosen because the spec requires a server-side POST /api/contact route that forwards to an n8n webhook, keeping the webhook URL out of the browser

## Users

Australian agency owners, hiring managers, technical recruiters, and potential clients. Primary situation: evaluating an AI Workflow & Integration Engineer for overflow or fixed-scope builds. Job: view project work and send a message. No sign-up, no booking, no purchase.

## Product Purpose

A portfolio that demonstrates the work itself — the contact form forwards to the user's own n8n webhook, which is the product being sold. Success means a visitor understands who Elijah Rebong is, what he builds, and how to contact him within seconds of landing.

## Positioning

Deterministic AI & Workflow Automation for Agencies. Meaningfully different: APP-compliant PII scrubbing by design, Manila (UTC+8) real-time Sydney/Melbourne overlap, zero data hosting inside the client's workspace, APP-safe error monitoring, and 14-day hypercare included at zero extra cost.

## Operating Context

Australian business hours with Sydney/Melbourne overlap. Agency overflow and fixed-scope builds. n8n + Make + custom JavaScript workflows connecting CRMs, quote forms, and accounting tools.

## Capabilities and Constraints

- Routes: /, /projects, /services, /about, /contact
- Contact form (Name, Email, "what are we automating or fixing?") → POST /api/contact → n8n webhook (server-side only)
- Two flagship build cards with Loom embeds: Speed-to-Lead AI Router and ATO & APP-Compliant Invoice Extractor
- Capabilities matrix grouped by engineering layer; three engagement models
- No user accounts, auth, booking, purchase, or database
- No secrets or webhook URLs in client components; validate all form inputs

## Brand Commitments

Name: Elijah Rebong. Role/H1: Deterministic AI & Workflow Automation for Agencies. Brand mark: assets/initials.jpeg. Monospace tag: // Systems & Automation. Copy is real and specified in docs/spec.md — do not invent testimonials, pricing, or benchmarks.

## Evidence on Hand

- Loom 1: https://www.loom.com/share/1ae43e5be7144187b9140f9af26d4693 (Speed-to-Lead AI Router)
- Loom 2: https://www.loom.com/share/df6ec9e7d0d94a719cebcf90b17436f1 (ATO & APP-Compliant Invoice Extractor)
- Assets: assets/initials.jpeg (brand mark), assets/image.png / image (1).png / image (2).png (error-handler screenshots for Telegram/Discord/email)
- Project copy provided via pasted content for both builds

## Product Principles

1. Proof over claims — show work, don't just describe it
2. Server-side only for anything sensitive (n8n webhook URL, form forwarding)
3. Australian agency context first (UTC+8 overlap, APP compliance, AUD/GST)
4. Clean, credible, senior-engineer aesthetic — no gamification, no hype

## Accessibility & Inclusion

Contrast ≥4.5:1 body text, ≥3:1 large text. Keyboard focus visible. Form inputs labelled with error recovery. Respect prefers-reduced-motion.

## Open Decisions

- Social media URLs (Discord, LinkedIn, Reddit, GitHub): user will provide separately; footer uses @yourhandle placeholders until then
- n8n webhook URL (N8N_CONTACT_WEBHOOK_URL): user will set in Vercel/.env.local later; contact form route is ready to read it
- Real project screenshots: use uploaded error-handler images as visual previews until user supplies project-specific screenshots
