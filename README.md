# InteractUp Reimagined (Round 1 Submission)

This workspace contains the complete redesign and rebuild of **InteractUp** (`https://www.interactup.in/`), created in a dedicated directory on `D:\InteractUp-Redesign`.

## Folder Structure

- `web/` — Production React 19 + Vite + Tailwind CSS v4 + Three.js (`@react-three/fiber` & `@react-three/drei`) + Motion + Phosphor Icons web application.
- `submission/` — Round 1 submission documents and supporting materials:
  - `InteractUp_Round1_Submission.docx` — Master Round 1 submission document (concept, audit, design decisions, feature guide, links template, embedded screenshots).
  - `InteractUp_Tools_and_AI_Disclosure.docx` — Detailed Tools & AI Disclosure document in `.docx` format.
  - `WALKTHROUGH_SCRIPT.md` — Shot-by-shot 2-minute walkthrough video script.
  - `DEPLOYMENT_GUIDE.md` — Step-by-step instructions to deploy to Vercel, Netlify, or GitHub Pages.
  - `screenshots/` — Verification screenshots captured from the production build (dark mode, light mode, mobile).

## Quick Start

```powershell
cd D:\InteractUp-Redesign\web
npm install
npm run dev
```

To build for production:

```powershell
cd D:\InteractUp-Redesign\web
npm run build
npm run preview
```

## Highlights

1. **Interactive 3D Network Globe (React Three Fiber + Three.js)** linking Indian campus hubs and international summit arcs with pointer-reactive motion, dual-theme materials, and graceful WebGL / reduced-motion fallback.
2. **4-Audience Pathway Switcher** giving Students, Colleges, Brands, and Builders tailored entry points without clutter.
3. **13-Ecosystem Asymmetrical Bento Explorer** with category filtering and slide-over detail drawers.
4. **Live 30-Second Speaker Booth** featuring browser Web Audio API real-time waveforms, optional `SpeechRecognition` transcription, filler-word and WPM analysis, and instant coaching tips.
5. **New Delhi University Immersion Estimator** using InteractUp's real `₹3,000 / student / day` baseline with sliders, optional module add-ons, modular day tabs, and copyable summary.
6. **Streak Arena Pause-on-Loss Simulator & Exact-ID Certificate Verifier** (with clearly labeled sample demo records matching the `IU-CERT-2026-XXXX` format).
7. **3-Step "Find Your Circle" Diagnostic**, **Keyboard Command Palette (`Ctrl+K` / `Cmd+K`)**, **Light & Dark Mode Persistence**, and **Pre-filled WhatsApp / Official Form Inquiry Flow**.

