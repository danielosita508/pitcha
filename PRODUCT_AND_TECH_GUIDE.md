# Pitcha — Complete Product Description, Technical Architecture & Defense Guide

> **One-Sentence Summary:** Pitcha is a multi-page AI business growth workspace that helps entrepreneurs validate, structure, price, stress-test, and present their business ideas in plain language across regional markets (Nigeria, Kenya, India, and Global).

---

## 1. Executive Summary (Plain-English Overview)

Many business owners and aspiring founders have strong practical ideas, but struggle to answer four critical questions before launching or expanding:
1. **Is this idea solving a real problem, and how does it scale?**
2. **What could go wrong, and how do I solve those challenges?**
3. **Do the numbers actually work (costs, pricing, profit, break-even)?**
4. **How do I explain this clearly to partners, customers, banks, or investors?**

**Pitcha** solves all four inside a clean, structured **5-page web application** powered by Google Gemini AI, voice input/playback, interactive financial modeling, and client-side PDF export.

Instead of forcing users to read dense startup jargon or scroll through a cluttered single page, Pitcha breaks the journey into four focused workspaces connected by shared state:
- **Home (`/`)** — Describe or speak your business idea, pick your target market, or pick from auto-rotating local business examples.
- **Idea Check (`/xray`)** — Get a full business definition, scalability roadmap, growth hindrances, concrete problem-and-solution pairs, market opportunity, competitor gaps, a 60-second spoken summary, and a 10-slide business plan.
- **Money Plan (`/financials`)** — Estimate customer acquisition cost, customer lifetime value, profit margin, break-even target, and monthly revenue across scale (10 to 5,000 customers).
- **Advisors (`/judges`)** — Watch three distinct AI advisors (**Ada**, **Tunde**, and **Sarah**) discuss your business individually in a live sidebar before giving detailed multi-paragraph reviews, actionable advice, and a final conclusion—plus 1-on-1 voice Q&A practice.
- **Pitch & Slides (`/stage`)** — Generate a 3-minute walkthrough script, rehearse your 60-second summary with an auto-scrolling timer and voice recorder, present slides full-screen, or download a styled landscape PDF deck.

---

## 2. How Each Feature Works (User Flow)

### 2.1 Voice & Text Idea Capture (`IdeaInput.js`, `StartupContextBar.js`)
- Users select their **Target Market**:
  - **Nigeria (`NG`)** — Naira (`₦`), Lagos/Kano trade corridors, cash/USSD/SMS realities
  - **Kenya (`KE`)** — Kenyan Shillings (`KES`), M-Pesa / SACCO / East African context
  - **India (`IN`)** — Indian Rupee (`₹`), UPI / ONDC / Tier-2 & Tier-3 distribution
  - **Global (`GL`)** — US Dollars (`$`), global SaaS and service standards
- Users can either **type** their business idea or click **Speak Idea** to dictate using the browser's built-in Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`).
- Example business ideas automatically rotate every **2 minutes** (`120,000 ms`) across 12 curated ideas per market (plus a **More Ideas** manual refresh button).

### 2.2 Step 1 — Idea Check & 10-Slide Business Plan (`/xray` + `POST /api/xray`)
When the user submits an idea (minimum 10 characters), `/api/xray` returns structured JSON containing:
1. **Business Strength Score (`0–10`)**: Visual progress bar and plain-English tier verdict (*Strong Business Opportunity*, *Good Idea · Room to Improve*, or *Needs a Clearer Problem*).
2. **Business Definition**: Clear 3–4 sentence definition of what the business does, who it serves, and how revenue flows.
3. **Scalability & How It Grows**: Concrete expansion path across new customers, neighborhoods/cities, and partnerships.
4. **What May Hinder Growth**: Specific local risks (infrastructure, trust, cashflow, competition, or regulation).
5. **Potential Problems & How You Can Solve Them**: 3–4 paired `{ problem, solution }` cards tailored to the chosen market.
6. **Market Size & Competitors**: Local market opportunity and specific competitor gaps the user can win.
7. **60-Second Business Summary**: Spoken script with **Copy Text** and **Practice Reading** (teleprompter modal).
8. **10-Slide Business Plan**: Expandable 10-slide grid with **Present Slides** (full-screen mode) and **Download PDF Slides** (instant A4 landscape PDF).

### 2.3 Step 2 — Money & Profit Planner (`/financials`)
Powered by `FinancialSimulator.js`, using the AI-calibrated `financialModel` (or clean baseline defaults):
- **5 Core Metrics**: Cost Per Customer (`CAC`), Value Per Customer (`LTV`), Return vs Cost (`LTV:CAC`, targeting `3x+`), Profit Margin (`%`), and Break-Even Goal (customers needed to cover costs).
- **Interactive Growth Estimator**: Slider from `10` to `5,000` monthly paying customers dynamically recalculates **Monthly Income**, **Estimated Profit**, and **Months to Recover Customer Cost** in both USD and local currency (`₦`, `KSh`, `₹`, `$`).
- **Suggested Pricing Plans**: 3-tier pricing breakdown (`Starter`, `Growth`, `Enterprise`) calibrated to local purchasing power.

### 2.4 Step 3 — Business Advisor Board & Q&A (`/judges` + `POST /api/judge/panel`, `/api/judge/question`, `/api/judge/score`)
Features three specialized AI advisor personas defined in `lib/judges.js`:
- **Ada (Operations & Tech Advisor)**: Focuses on reliability, low-data resilience, tools, and day-to-day execution.
- **Tunde (Business & Money Advisor)**: Focuses on realistic pricing, acquiring the first 100 customers, payment collection, and margins.
- **Sarah (Customer & Growth Advisor)**: Focuses on simplicity, trust, local language clarity, and onboarding friction.

Two interactive modes live side-by-side:
1. **Full 3-Advisor Board Review + Live Sidebar Discussion (`POST /api/judge/panel`)**:
   - In the **Advisor Discussion** right sidebar, messages appear sequentially one by one (`1,100 ms` intervals) so the user watches Ada, Tunde, and Sarah discuss and react to each other's points *as individuals* before reaching consensus. (Includes **Replay** and **Skip to Conclusion** controls.)
   - Once the discussion finishes, the main column reveals the **Final Board Conclusion** (Readiness Score `/100`, headline, summary, and Top 3 Priorities) plus **3 Detailed Individual Reviews** (4–5 sentences each + 3 concrete action steps + **Listen** audio playback via `speechSynthesis`).
2. **1-on-1 Advisor Q&A Practice (`POST /api/judge/question` & `POST /api/judge/score`)**:
   - Pick Ada, Tunde, or Sarah, receive a tailored 1–2 sentence question, answer by text or **Speak Answer** (voice dictation), and receive a `0–100` score, detailed 3–5 sentence feedback, and an **Example Strong Answer**.

### 2.5 Step 4 — Pitch & Slides Studio (`/stage` + `POST /api/demo-script`)
Combines three presentation tools in one workspace:
- **Practice Your 60s Summary (`TeleprompterModal.js`)**: Full-screen auto-scrolling reader with `Slow / Normal / Fast` speed, adjustable font size (`20px–42px`), 60-second circular SVG countdown ring, spacebar pause/resume, and browser `MediaRecorder` voice rehearsal playback.
- **Present Slides Full-Screen (`DeckPresenter.js`)**: Keyboard-navigable (`←` / `→` / `Esc`) crisp editorial slide presenter with varied layouts (competitor comparison cards, revenue KPIs + pricing tiers, multi-card feature grids), `12s` auto-play, and presenter tips.
- **Google Slides / PPTX Export (`lib/deckPptx.js` + `pptxgenjs`)**: Client-side 16:9 widescreen `.pptx` builder producing an editable 12-slide presentation ready to open directly in Google Slides or PowerPoint with zero user sign-in.
- **Live Google Slides API (`lib/googleSlides.js` + `POST /api/slides/google`)**: Optional server-side Google Service Account integration (`GOOGLE_SERVICE_ACCOUNT_EMAIL` + `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`) that creates a formatted Google Slides deck via `slides.googleapis.com/v1/presentations` and shares a view/copy link via Google Drive API without requiring end-users to connect a Google Cloud account.
- **Download PDF Slides (`lib/deckPdf.js`)**: Client-side `jsPDF` generator producing a clean editorial A4 landscape PDF containing the Cover Slide, 10 Business Plan Slides, and the 60-Second Summary Script.
- **3-Minute Business Walkthrough Script (`DemoTimeline.js` + `POST /api/demo-script`)**: Generates a 5–6 step timestamped 180-second walkthrough (`00:00` to `03:00`) detailing what to show, what to say, and delivery tips.

---

## 3. Technology Stack & Exact Versions

| Layer | Technology | Version / Details | Why It Was Chosen |
| :--- | :--- | :--- | :--- |
| **Framework** | **Next.js (App Router + Turbopack)** | `16.4.6` | Unified full-stack React framework supporting static page prerendering, server-side API route handlers, and zero-config Vercel deployment. |
| **UI Library** | **React** | `19.3.0` | Component-driven UI with hooks (`useState`, `useEffect`, `useContext`, `useSyncExternalStore` for SSR-safe browser API detection). |
| **Styling** | **Tailwind CSS v4 + Custom CSS Design Tokens** | `4.3.3` (`@tailwindcss/turbopack`) | Rapid responsive utility styling combined with centralized CSS custom properties (`--bg-canvas`, `--ink-primary`, `.editorial-card`, `.btn-primary`) in `app/globals.css`. |
| **AI Engine** | **Google Gemini REST API** (`lib/gemini.js`) | Primary: `gemini-3.5-flash-lite`<br>Fallbacks: `gemini-3.5-flash`, `gemini-3.8-flash`, `gemini-flash-latest` | Fast JSON-mode generation (`responseMimeType: "application/json"`) with automatic model fallback and retry-on-malformed-JSON resilience. |
| **Slide Export** | **PptxGenJS + jsPDF** | `pptxgenjs` + `jspdf` (`4.2.1`) | 100% client-side editable `.pptx` (Google Slides/PowerPoint compatible) and A4 landscape PDF generation with zero server storage overhead. |
| **Google Slides API** | **Google Slides & Drive REST API** | Optional Service Account (`lib/googleSlides.js`) | Allows server-side creation of live Google Slides links without requiring end-users to log in or configure Google Cloud. |
| **Browser Voice & Audio** | **Web Speech API + MediaRecorder** | Native browser APIs (`SpeechRecognition`, `speechSynthesis`, `MediaRecorder`) | Zero-cost voice dictation for idea/answer input, spoken advisor feedback, and rehearsal voice recording without external audio APIs. |
| **State & Persistence** | **React Context + `localStorage`** | `PitchaContext.js` + `lib/storage.js` | Keeps active idea, market, breakdown, advisor reviews, Q&A, and walkthrough scripts synced across all 5 pages without requiring user accounts or a database. |
| **Icons** | **Custom Vector SVG Library** | `components/Icons.js` | Consistent `1.75px` stroke, zero external icon-bundle bloat, zero platform-dependent emojis, and `aria-hidden="true"` accessibility discipline. |
| **Linting & Quality** | **ESLint (`eslint-config-next`)** | `^9` / `16.4.6` | Enforces Next.js and React 19 rules including `react-hooks/set-state-in-effect`. |
| **Hosting** | **Vercel** | Production deployment | Seamless Next.js hosting with serverless API routes (`maxDuration = 60`) and encrypted environment variables (`GEMINI_API_KEY`). |

---

## 4. Architecture & File Structure

```text
pitcha/
├── app/
│   ├── layout.js                  # Root HTML shell wrapping PitchaProvider
│   ├── globals.css                # Editorial SaaS CSS tokens, cards, buttons, slider, reduced-motion
│   ├── page.js                    # Home (/): Hero, IdeaInput, 4-Step Workspace Grid
│   ├── xray/page.js               # Idea Check (/xray): Full business breakdown & slides
│   ├── financials/page.js         # Money Plan (/financials): Unit economics & pricing estimator
│   ├── judges/page.js             # Advisors (/judges): 3-Advisor board + live sidebar + Q&A
│   ├── stage/page.js              # Pitch & Slides (/stage): Teleprompter, Presenter, PDF, 3m script
│   ├── not-found.js               # Clean 404 fallback
│   └── api/
│       ├── xray/route.js          # POST /api/xray — definition, scalability, hindrances, solutions, deck, financials
│       ├── judge/panel/route.js   # POST /api/judge/panel — 7-turn discussion, 3 detailed reviews, conclusion
│       ├── judge/question/route.js# POST /api/judge/question — 1-on-1 advisor question
│       ├── judge/score/route.js   # POST /api/judge/score — 1-on-1 answer scoring & advice
│       └── demo-script/route.js   # POST /api/demo-script — 3-minute walkthrough script
├── components/
│   ├── PitchaContext.js           # Global React Context synced with localStorage
│   ├── AppShell.js                # Shared page frame (Navbar, background, Toast, Footer)
│   ├── Navbar.js                  # Multi-page navigation, completion dots, market selector, New Idea
│   ├── StartupContextBar.js       # Page header + inline editable active idea with voice input
│   ├── IdeaInput.js               # Main idea input, voice dictation, market selector, rotating examples
│   ├── XRayResults.js             # Structured breakdown cards + 10-slide grid + PDF/stage triggers
│   ├── ProblemScoreGauge.js       # 0-10 Business Strength Score card
│   ├── FinancialSimulator.js      # Interactive 10-5,000 customer scale & profit simulator
│   ├── JudgeSimulator.js          # 2-column Advisor Boardroom (Reviews/Q&A + Live Discussion Sidebar)
│   ├── DemoTimeline.js            # 3-minute walkthrough timeline
│   ├── TeleprompterModal.js       # 60s auto-scroll teleprompter + countdown + voice recorder
│   ├── DeckPresenter.js           # Full-screen keyboard-driven slide deck presenter
│   ├── CinematicBackground.js     # Clean subtle editorial dot-grid canvas
│   ├── Icons.js                   # Centralized uniform-stroke vector SVG icons
│   └── Toast.js                   # Accessible status/error notification banner
└── lib/
    ├── gemini.js                  # Server-side IPv4 HTTPS Gemini REST client + fallback chain + JSON parser
    ├── judges.js                  # Ada, Tunde, and Sarah persona definitions
    ├── markets.js                 # NG, KE, IN, GL market configs + 12 rotating examples each
    ├── deckPdf.js                 # jsPDF A4 landscape slide deck builder
    └── storage.js                 # Safe client-side localStorage persistence helpers
```

---

## 5. How to Defend Key Engineering & Product Decisions (Q&A Cheat Sheet)

If someone reviews this project technically or commercially, here is how to explain and defend every major decision:

### Q1: Why use Next.js App Router with separate pages instead of a single page?
- **Answer:** Real business tools separate distinct workflows so users aren't overwhelmed. Splitting into `/`, `/xray`, `/financials`, `/judges`, and `/stage` gives each task focused screen space, clean URLs, and independent loading states—while `PitchaContext` + `localStorage` keeps the active business idea and generated outputs synchronized instantaneously across pages without page-reload data loss.

### Q2: Why call the Gemini REST API via Node `https.request` with `family: 4` instead of the default `fetch`?
- **Answer:** On certain Windows and dual-stack networks, Node's built-in `undici` `fetch` attempts IPv6 first with a strict 10-second connect timeout, causing intermittent `fetch failed` TLS handshake timeouts. Using `node:https` with `family: 4` (IPv4) and a 45-second timeout in `lib/gemini.js` eliminates those timeouts, keeps the API key strictly on the server (`process.env.GEMINI_API_KEY`), and supports an automatic model fallback chain (`gemini-3.5-flash-lite` -> `gemini-3.5-flash` -> `gemini-3.8-flash` -> `gemini-flash-latest`) plus JSON fence-stripping and automatic retry if the LLM returns malformed JSON.

### Q3: How is the API key protected?
- **Answer:** `GEMINI_API_KEY` has no `NEXT_PUBLIC_` prefix and is read **only** inside server-side API routes (`app/api/*/route.js` via `lib/gemini.js`). It is never bundled into client JavaScript or exposed to the browser, and `.env.local` is excluded via `.gitignore`.

### Q4: Why `localStorage` instead of setting up a database right now?
- **Answer:** Zero-friction onboarding. Anyone can open the app, type or speak an idea, and immediately get value without creating an account or managing passwords. `lib/storage.js` cleanly isolates persistence, making it straightforward to swap in Postgres/Supabase later when multi-device user accounts are needed.

### Q5: Why does the advisor discussion stream sequentially in a sidebar before showing the conclusion?
- **Answer:** Showing three distinct perspectives conversing individually (`Ada` on operations -> `Tunde` on pricing/profit -> `Sarah` on customer usability) lets the user understand *why* the board reached its final conclusion instead of receiving an opaque score. Users can also click **Skip to Conclusion** or **Replay** anytime.

### Q6: How did you ensure UI quality, accessibility, and React 19 compliance?
- **Answer:**
  - Followed a structured **Crisp Editorial SaaS** design system in `app/globals.css` with high-contrast ink (`#0f172a` on `#ffffff` / `#f8fafc`), `tabular-nums` on all metrics, and `prefers-reduced-motion` support.
  - Replaced all decorative emojis with consistent `1.75px` vector SVGs (`components/Icons.js`) marked `aria-hidden="true"`, with `role="status"` / `role="alert"` on dynamic banners and `>=36–44px` interactive controls.
  - Used `useSyncExternalStore` for SSR-safe browser capability checks (`SpeechRecognition`, `speechSynthesis`, hydration status) so there are zero hydration mismatches and zero `react-hooks/set-state-in-effect` ESLint errors.

### Q7: How does PDF export work without a backend PDF service?
- **Answer:** `lib/deckPdf.js` uses `jsPDF` directly in the browser to render a styled 12-page A4 landscape presentation (Cover Slide + 10 structured slides + 60-second summary script), making exports instant and free of server compute costs.

---

## 6. Local Setup & Environment Variables

To run Pitcha locally:

```bash
git clone https://github.com/danielosita508/pitcha.git
cd pitcha
npm install
```

Create `.env.local` in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the development server:

```bash
npm run dev
```

Run checks:

```bash
npm run lint
npm run build
```
