# Katta Lakshmi Kameswara Rao — IoT & Embedded Systems Portfolio

Personal engineering portfolio for **Katta Lakshmi Kameswara Rao**, showcasing IoT and embedded systems projects, technical expertise, professional experience, credentials, research publication, and a Brevo SMTP contact form.

## Architecture

The live site is a fast, zero-build **HTML5 / CSS3 / Vanilla JS** single-page application paired with a **Node.js + Nodemailer** email backend supporting both local hosting and Vercel Serverless Functions.

```text
.
├── index.html            # Single-page portfolio (White & Berry theme, light/dark toggle)
├── styles.css            # Design tokens, responsive layout, animations
├── script.js             # Interactivity, PCB trace, expertise reveal, carousel, contact form
├── public/               # Static media & documents
│   ├── profile.jpeg
│   ├── certificates/     # NPTEL Elite e-Certificate (view-only modal)
│   ├── images/           # Project visuals & live screenshots
│   ├── logos/            # Company & education logos
│   └── papers/           # Published ISJEM April 2026 PDF (view-only modal)
├── lib/
│   └── contactMailer.js  # Validation, honeypot, rate limit, HTML email templates & Brevo transport
├── api/
│   └── contact.js        # Vercel Serverless Function for POST /api/contact
├── server.js             # Local Node.js static server + /api/contact handler
├── vercel.json           # Explicit static + serverless deployment config
├── .vercelignore         # Excludes .env, local server, and unused scaffold files
├── .env.example          # Environment variable placeholders
├── robots.txt
└── sitemap.xml
```

> **Note:** Legacy files in `src/`, `vite.config.ts`, and `tsconfig.json` are unused by the active portfolio. `vercel.json` sets `"framework": null`, `"buildCommand": ""`, and `"outputDirectory": "."` so Vercel deploys the root standalone site instead of running Vite.

## Portfolio Highlights

- **01 — About:** Background, engineering focus, and terminal `whoami` card.
- **02 — Technical Expertise:** Filterable, deduplicated showcase of 55 tools and technologies across 8 categories (Languages, IDEs, PCB Design, Simulation, Debugging, Platforms & Linux, Protocols, Data/Cloud/Web).
- **03 — Experience:** Hover-to-reveal career timeline (ABTechVille LLP, SmartBridge with APSCHE, Amara Raja Group).
- **04 — Selected Work:** Infinite-loop carousel featuring 4 verified projects:
  1. `PRJ-01` — **Smart Energy Metering System Using IoT** (B.Tech Major Project, Grade A+, **Patent Filed**: App. No. `202641048568`)
  2. `PRJ-02` — **IoT-Based Smart Tobacco Curing Chamber** (College R&D Project)
  3. `PRJ-03` — **Terrace Garden – Sensor Data to Webpage** (Client Project, ABTechVille LLP — [Live](https://terrace-garden-smoky.vercel.app/))
  4. `PRJ-04` — **Official Website – ABTechVille LLP** ([Live](https://abtv.in/))
- **05 — Credentials:** NPTEL Elite Certificate (view-only), ISJEM April 2026 research paper (`DOI: 10.55041/ISJEM06403`), and academic education.
- **06 — Achievements:** 5 hackathons, project expo, entrepreneurship, and design awards.
- **07 — Contact:** Validated form sending both an owner notification email and a visitor auto-reply via Brevo SMTP.

## Local Development

### Prerequisites
- Node.js 18+ (tested with Node.js 26)
- npm

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a local `.env` from `.env.example` (never commit `.env`):
   ```bash
   cp .env.example .env
   ```

3. Fill in your Brevo SMTP credentials in `.env`:
   - `BREVO_SMTP_HOST` (`smtp-relay.brevo.com`)
   - `BREVO_SMTP_PORT` (`587`)
   - `BREVO_SMTP_USER` (your Brevo SMTP login)
   - `BREVO_SMTP_KEY` (your Brevo SMTP key)
   - `BREVO_SENDER_EMAIL` (must be a verified sender in Brevo)
   - `BREVO_SENDER_NAME`
   - `CONTACT_RECIPIENT_EMAIL`

4. Start the local server (serves both frontend and `/api/contact`):
   ```bash
   npm start
   ```

5. Open `http://127.0.0.1:4173/`.

## Environment Variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `BREVO_SMTP_HOST` | Yes (SMTP) | `smtp-relay.brevo.com` | Brevo SMTP relay host |
| `BREVO_SMTP_PORT` | Yes (SMTP) | `587` | SMTP port (`587` TLS / `465` SSL) |
| `BREVO_SMTP_USER` | Yes (SMTP) | — | Brevo SMTP login username |
| `BREVO_SMTP_KEY` | Yes (SMTP) | — | Brevo SMTP key (keep secret!) |
| `BREVO_API_KEY` | Optional | — | Fallback Brevo REST API key if `BREVO_SMTP_KEY` is unset |
| `BREVO_SENDER_EMAIL` | Yes | `kameswararaokatta@gmail.com` | Verified sender email in Brevo |
| `BREVO_SENDER_NAME` | Optional | `Katta Lakshmi Kameswara Rao` | Display name for outgoing mail |
| `CONTACT_RECIPIENT_EMAIL` | Optional | `kameswararaokatta@gmail.com` | Inbox receiving owner notifications |
| `PORT` | Optional | `4173` | Local server port (unused on Vercel) |

## Deploying to Vercel

1. Push this repository to GitHub (`main` branch).
2. Import the repository into [Vercel](https://vercel.com/new).
   - `vercel.json` automatically configures **Framework Preset: Other**, empty build command, output directory `.`, and the `/api/contact` Serverless Function.
3. Add the required `BREVO_*` environment variables in **Project Settings → Environment Variables** (Production & Preview).
4. **Important Brevo Setting:** In Brevo (`Security → Authorized IPs`), disable IP blocking so Vercel Serverless Functions (which use dynamic outgoing IPs) can send email.
5. Deploy and verify `POST /api/contact` via the live form.
6. Replace `REPLACE_WITH_PRODUCTION_DOMAIN` in `sitemap.xml` and uncomment the `Sitemap:` line in `robots.txt` once your final URL or custom domain is assigned.

## Security Notes

- Zero SMTP or API credentials exist in frontend code (`index.html`, `styles.css`, `script.js`).
- `.env` and `.env.*` are excluded via both `.gitignore` and `.vercelignore`.
- `server.js` explicitly allowlists only public files and blocks `.env`, `server.js`, `lib/`, `api/`, and `package.json`.
- `/api/contact` enforces server-side input validation, header-control stripping, HTML escaping, honeypot field rejection, minimum fill-time check, sliding-window IP rate limiting (5 req / 15 min), and explicit SMTP/HTTP timeouts.
