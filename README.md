# Pitcha

**Pitcha** is a multi-page AI business growth workspace that helps entrepreneurs validate, structure, price, stress-test, and present business ideas across regional markets (Nigeria, Kenya, India, and Global).

See **[PRODUCT_AND_TECH_GUIDE.md](./PRODUCT_AND_TECH_GUIDE.md)** for the full product description, architecture breakdown, technology stack, and Q&A defense guide.

## Pages
- `/` — Home workspace, voice/text idea input, and rotating local business examples
- `/xray` — Idea breakdown (definition, scalability, hindrances, problems & solutions, market size, competitors, 10-slide plan, PDF export)
- `/financials` — Money & profit estimator (customer cost, value, margin, break-even, pricing tiers)
- `/judges` — 3-Advisor Business Board (live individual discussion sidebar, detailed reviews, and 1-on-1 voice Q&A)
- `/stage` — Pitch & Slides Studio (3-minute walkthrough script, 60-second teleprompter with voice recording, full-screen presenter, PDF download)

## Local Development

```bash
npm install
# Add GEMINI_API_KEY=... to .env.local
npm run dev
```
