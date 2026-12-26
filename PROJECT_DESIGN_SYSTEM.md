# PROJECT_DESIGN_SYSTEM.md (InteractUp Reimagined)

Active design tokens, typography, and layout system matching the shipped **InteractUp** web application (`web/`).

## Visual Identity
- **Theme Default:** Obsidian Navy (`#070C17`) with full Alabaster Slate Light Mode (`#F6F8FC`) parity.
- **Primary Accent:** Cobalt Pulse (`#2F6BFF` dark / `#1D4ED8` light), locked consistently across actions, 3D orbital arcs, focus states, and interactive tools.
- **Navigation:** Floating frosted-glass pill bar (`64px`, single horizontal line on desktop, morphing full-screen drawer on mobile).
- **Depth:** Double-bezel containers (`.bezel-shell` outer ring + `.bezel-core` inner surface) paired with button-in-button pill CTAs (`PillButton`).

## Colour Tokens

| Token | Dark Mode (Default) | Light Mode | Purpose |
| --- | --- | --- | --- |
| `--bg` | `#070C17` | `#F6F8FC` | Page canvas |
| `--bg-elevated` | `#0D1525` | `#FFFFFF` | Primary surface |
| `--bg-subtle` | `#111C30` | `#EDF1F8` | Recessed workspace / inputs |
| `--text-primary` | `#F1F5F9` | `#0B1220` | Headings & primary copy |
| `--text-secondary` | `#B4C0D4` | `#3B475C` | Body copy |
| `--text-muted` | `#8494AD` | `#58657C` | Secondary labels & metadata |
| `--accent` | `#2F6BFF` | `#1D4ED8` | Primary interactive accent |
| `--accent-hover` | `#477DFF` | `#1E40AF` | Hover state |
| `--border` | `rgba(241,245,249,0.09)` | `rgba(11,18,32,0.09)` | Hairline borders |

## Typography
- **Display:** `Space Grotesk` (`500`, `600`, `700`)
- **Body & UI:** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`)
- **Tabular Telemetry & IDs:** `JetBrains Mono` (`400`, `500`)

## Geometry & Motion
- Containers: `.bezel-shell` (`rounded-[1.75rem]`) with concentric `.bezel-core`.
- Interactive buttons & nav tabs: `rounded-full`.
- Inputs & compact cards: `rounded-xl` / `rounded-2xl`.
- Icons: `@phosphor-icons/react` exclusively.
- Motion: `MotionConfig reducedMotion="user"`, `layoutId` shared pills, GPU-safe `transform`/`opacity` only.
