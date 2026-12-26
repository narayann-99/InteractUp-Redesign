# InteractUp Reimagined

A redesigned web platform concept for **[InteractUp](https://www.interactup.in/)**, a national-level NGO connecting students, young professionals, campus chapters, universities, and industry partners across India and international youth summits.

Built in an **Obsidian Navy & Cobalt Pulse** dual-theme aesthetic (`#070C17` dark default, `#F6F8FC` light mode) with floating glass pill navigation, double-bezel cards, `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono` typography, and interactive browser-native tools.

## What Is Inside

- **Interactive 3D Network Globe:** WebGL orbital sphere (React Three Fiber + Three.js) connecting Indian campus hubs with international summit arcs, moving signal pulses, pointer parallax, drag-to-orbit controls, and graceful static/reduced-motion fallbacks.
- **Four-Audience Gateway:** Sliding tab switcher tailored for **Students**, **Colleges**, **Brands**, and **Builders**, surfacing relevant outcomes, metrics, and inquiry routes.
- **13-Ecosystem Asymmetrical Bento Explorer:** Category-filterable grid with editorial photography, accent highlights, adaptive column spans, and slide-over detail drawers.
- **Pan-India Live Projects:** Interactive track viewer covering Mystery Audits, Fixed Asset Audits, Stock Audits, Market & Youth Research, Campus Activation, and Corporate Case Leagues.
- **30-Second Speaker Booth:** Local browser speaking studio using the Web Audio API (`AnalyserNode`) for real-time waveforms, optional `SpeechRecognition` (`en-IN`), WPM pace tracking, filler-word counts, topic relevance, coaching feedback, and a sample-run mode. Audio stays local in the browser.
- **New Delhi University Immersion Estimator:** Interactive budget planner anchored to InteractUp's `₹3,000 / student / day` core rate across 20-200 students and 2-7 days, optional add-on modules, day-by-day itinerary tabs, and copyable summaries.
- **Streak Arena & Certificate Verification:** Interactive pause-on-loss rank simulator alongside an exact-ID verifier preloaded with clearly labeled demo records (`IU-CERT-2026-0001`, `IU-CERT-2026-0042`, `IU-CERT-2026-0108`).
- **Find Your Circle Quiz & Command Palette (`Ctrl+K` / `Cmd+K`):** Quick 3-step ecosystem matcher and keyboard-driven navigation across sections, tools, and theme preferences.

## Tech Stack

- **Core:** React 19, Vite 7, Tailwind CSS v4
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, Motion (`motion/react`), GSAP
- **Typography & Icons:** Locally bundled `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` via `@fontsource`, plus `@phosphor-icons/react`
- **Browser APIs:** Web Audio API, MediaDevices, Web Speech API (optional), Clipboard API, `localStorage`

## Project Structure

```text
.
├── web/                        # Frontend web application
│   ├── public/images/          # Bundled editorial imagery
│   ├── public/favicon.svg      # Vector favicon
│   └── src/
│       ├── components/         # UI sections, 3D scene, tools, and modals
│       ├── data/               # Structured ecosystem, city, and FAQ data
│       ├── App.jsx             # Root layout and theme/modal orchestration
│       ├── index.css           # Design tokens and base styles
│       └── main.jsx            # Entry point and bundled font imports
├── GLOBAL_DESIGN_RULES.md      # General UI/UX principles
├── PROJECT_DESIGN_SYSTEM.md    # Colour tokens, typography, and layout specs
└── COMPONENT_GUIDELINES.md     # Component-level standards
```

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
cd web
npm install
npm run dev
```

### Production Build

```bash
cd web
npm run build
npm run preview
```

Output is generated in `web/dist/` and can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages) with `web` as the root directory and `dist` as the publish directory.

## Notes on Demo Data

- Core organizational facts, program descriptions, the New Delhi Immersion base rate (`₹3,000 / student / day`), and public community links are sourced from [interactup.in](https://interactup.in/).
- Sample certificate lookup entries in the Streak Arena and optional Immersion add-on module figures are **demo/indicative values** provided for evaluation.
- All audio processing in the 30-Second Speaker Booth runs locally inside the user's browser; no audio is uploaded.

## Links

- Official InteractUp portal: [interactup.in](https://interactup.in/)
- LinkedIn: [linkedin.com/company/interactup](https://www.linkedin.com/company/interactup/)
- Instagram: [instagram.com/interactup](https://www.instagram.com/interactup/)
