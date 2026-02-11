# 2Cents — AI Financial Advice

High-fidelity frontend prototype for the 2Cents AI Financial Advice app. Built from wireframes and reviewer feedback. **Frontend only**—no backend, auth, or real data.

## Tech stack

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router**
- **Lucide React** (icons)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # preview production build
```

## What’s included

- **Design system:** Theme tokens (colors, radius, shadows), reusable UI components (Button, Card, Input, Select, Checkbox), shared layout shell with top nav and mobile menu.
- **Pages (match wireframe flow):**
  - **Landing** — Logo, tagline, chat input, Log in / Sign up.
  - **Login** — Email/password, “Sign in,” Create account link; placeholder Google/Apple buttons; reassurance copy.
  - **Create account** — Email/password, Register; note about what comes next.
  - **About you** — Survey (name, state, income, rent, car, groceries, eat out, preferences); reassurance that estimates are OK and it’s optional.
  - **Orientation** — What the app does for you, what it won’t do, privacy note; “Get started” → app.
  - **Home dashboard** — Daily tip, footnote that small steps count, line chart (savings vs goal) with clear “how this connects to you” copy; floating chat button.
  - **Chat** — Suggested prompts, ChatGPT-style bubbles, demo reply; “no dumb questions” tone.
  - **Finance report** — Mock report sections (spending, savings, next steps).
  - **Update financial situation** — Same fields as About you, optional/low-pressure copy, “Save changes” with saved state.
  - **Privacy** — Static “Privacy & your data” page (linked from app footer).

All data is **mock** in `src/data/mockData.ts`. Interactivity is UI-only (local state); nothing is persisted.

## Feedback applied

- **Chat:** Suggested prompts so users aren’t staring at a blank screen; copy that it’s safe to ask “dumb” questions.
- **Home:** Tip + chart tied to “your habits” with a clear explanation; acknowledgment that small or uneven steps count.
- **Survey / Update finances:** Optional, low-pressure wording; rough estimates OK; can update later.
- **Orientation:** Quick value (“how this makes your life easier”), what the app will and won’t do.
- **Login:** Placeholder Google/Apple; reassurance that signup doesn’t lock you in or pull bank info.
- **Create account:** Reassurance that signup is quick and a note about what comes next.
- **Privacy:** Dedicated privacy page and footer link (addresses “what happens to my data?”).
- **Visuals:** Modern, clean UI (no “2004” look); chart is a clear line chart with legend.
