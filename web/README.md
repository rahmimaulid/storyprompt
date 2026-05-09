# Story Prompt — Next.js app

Week 1 prototype (App Router + TypeScript + Tailwind v4).

## Setup

```bash
npm install
cp .env.local.example .env.local
```

Put your gateway key in `OPENAI_API_KEY` and keep `OPENAI_BASE_URL=https://ai.sumopod.com/v1` (or your own LiteLLM base). Pick `OPENAI_MODEL` from `GET /v1/models` on that host.

**Security:** if a key was ever pasted in chat or committed by mistake, rotate it on the gateway.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static mockup

The Material You HTML mockup (working form + generator) stays at:

`../site/index.html`

Run from repo: `cd ../site && python3 -m http.server 8765` or open the file directly.

## Design tokens

MD3 colors are defined in `app/globals.css` under `@theme inline` (`bg-md-primary`, `bg-md-surface`, etc.) — aligned with `../site/index.html` Tailwind config.

## Scripts

- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — ESLint
