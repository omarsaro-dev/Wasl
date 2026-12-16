# Wasl Agency Website

A bilingual (English / Arabic) agency website with a contact form connected to n8n.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs) ![React](https://img.shields.io/badge/React_19-20232A?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white) ![n8n](https://img.shields.io/badge/n8n-EA4B71?logo=n8n&logoColor=white)

## Features
**Visitors:** English and Arabic content; services, solutions, process and projects sections; validated contact form.

**Agency:** inquiry email through n8n (Gmail) with an auto-reply in the visitor's language. Resend is an alternative when no webhook is set.

## Architecture
```mermaid
flowchart LR
  F[Contact form] --> R[/api/contact/]
  R -->|webhook set| N[n8n] --> G[Gmail: notify + auto-reply]
  R -.->|no webhook| E[Resend]
```

## Tech stack
Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, n8n.

## Project structure
```text
src/app/         pages and contact API route
src/components/  page sections
src/lib/i18n.ts  translations
n8n/             contact workflow
```

## Getting started
```bash
npm install
cp .env.example .env.local
npm run dev
```

| Variable | Description |
|---|---|
| `CONTACT_WEBHOOK_URL` | n8n production webhook |
| `CONTACT_WEBHOOK_SECRET` | Optional, sent as `x-wasl-webhook-secret` |
| `RESEND_API_KEY` | Optional email fallback |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Used by the Resend fallback |

## Scripts and deployment
`npm run dev`, `build`, `start`, `lint`. No automated tests. Deploy to any Next.js host.

## Known limitations
- No rate limiting or CAPTCHA on the contact form
- If a webhook is set and fails, Resend is not tried
- The webhook secret only helps if the n8n workflow is configured to check it

## Author
**Omar Saro**, AI automation and full-stack developer, Egypt. [GitHub](https://github.com/omarsaro-dev)
