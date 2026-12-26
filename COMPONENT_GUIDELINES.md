# COMPONENT_GUIDELINES.md

Implementation standards for reusable UI components inside `web/src/components/`.

## 1. Navigation (`Navbar.jsx`)
- Sticky full-width top bar (`h-[68px]`) anchored cleanly to the viewport top (`bg-[var(--bg)]/95` with subtle `border-b border-[var(--border)]`).
- Single horizontal line on desktop (`Paths`, `Ecosystems`, `Booth`, `Immersion`, `Arena`).
- Right side: compact search button (`Ctrl K`), light/dark toggle (`aria-label` dynamic), and primary CTA (`Join ecosystem`).
- Mobile (`< lg`): solid full-screen slide menu with large readable links (`min-h-[52px]`), clear focus order, `Escape` dismissal, and zero horizontal overflow.

## 2. Buttons (`Button.jsx`)
- Uniform height (`h-10` or `h-11` for touch comfort), `rounded-lg`, crisp `whitespace-nowrap`, single-line label (max 3 words).
- **Primary:** Solid `--primary` (`#14533C` light / `#2A8261` dark) with crisp white text (`contrast >= 4.5:1`). No outer glow, no nested circular arrow bubble.
- **Secondary:** Solid `--bg-elevated` with `1px solid var(--border-strong)` and `--text-primary` text.
- **Quiet / Link:** Text-only with subtle underline or directional arrow icon on hover.
- Feedback: `transition-colors duration-150` and restrained `active:scale-[0.98]`.

## 3. Tabs & Filters
- Use **underline tab bars** with a shared `layoutId` crisp `2px` bottom rule (or clean bordered filter segments) instead of floating SaaS pill clusters.
- Always expose semantic `role="tablist"`, `role="tab"`, and `aria-selected`.
- Ensure mobile tabs fit cleanly on a single line (`grid-cols-4` for 4 audience tabs, horizontal wrap with balanced spacing for 5 ecosystem categories).

## 4. Ecosystem Directory & Cards
- Reserve boxed `rounded-xl` cards strictly for the 3 featured visual items and interactive workspaces.
- Display the remaining 10 ecosystems in a structured, open 2-column hairline index with crisp icon, title, concise description, cadence, and open-drawer trigger — zero box fatigue.
- Never overlay badges, pills, or tags on top of photographs.

## 5. Forms & Validation
- Every input carries an explicit `<label htmlFor>` placed above the control.
- Use `rounded-lg` inputs with `--bg-subtle` fill and `--border-strong` border, high-contrast placeholder text (`--text-muted`), and crisp `2px` focus outline.
- Inline error text renders below the offending field in `--error` AND uses readable phrasing (never colour alone).

## 6. Interactive Studios (Speaker Booth, Immersion Estimator, Arena)
- **Speaker Booth:** Static terracotta dot + explicit label text (`Recording active`, `Microphone ready`, `Diagnostic complete`) — no infinite pulsing animations. Clear privacy statement (`Audio stays local inside your browser`). Real `getUserMedia` + `AnalyserNode` waveform with graceful sample-run fallback.
- **Immersion Estimator:** Accessible native `<input type="range">` styled with clean forest thumb, live Indian-locale INR formatting (`en-IN`), explicit `(indicative add-ons)` notice, and copyable summary.
- **Certificate Verifier:** Exact-ID uppercase input, one-click demo ID helpers, distinct success state with icon + label (not colour alone), and explicit demo-dataset disclosure.

## 7. 3D Cartographic Globe (`Scene3D.jsx`)
- Frameless, ambiently integrated into the Hero's right column (no enclosing card border or glowing box).
- Styled with porcelain/charcoal core, muted forest-green meridian lines, and terracotta New Delhi & global arcs — matching the exact design tokens.
- Wraps `Canvas` inside an error boundary with static fallback and respects `prefers-reduced-motion`.

## 8. Icons & Motion
- **Icons:** Exclusively `@phosphor-icons/react` (`regular` weight for crisp UI uniformity, `fill` only for semantic checkmarks).
- **Motion:** Functional transitions only (`180ms-320ms`, calm cubic-bezier `[0.22, 1, 0.36, 1]`). Zero floating animations, zero background noise overlays, zero `window.addEventListener('scroll')`. Wrap root in `<MotionConfig reducedMotion="user">`.

