# GLOBAL_DESIGN_RULES.md

Universal UI/UX design constitution applied across every web and application project in this repository.

## 1. Fundamental Design Philosophy
Design interfaces that feel intentionally crafted and appropriate for their specific purpose. Every project must earn its own visual identity from:
- Project purpose and functional requirements
- Target audience and real user behaviour
- Industry, civic, or cultural context
- Existing brand identity and assets
- Content hierarchy and accessibility needs

Prioritize usability, clarity, consistency, and craft over decorative effects.

## 2. Avoid Generic Template Aesthetics
Do not blindly default to:
- Ordinary blue/purple combinations or dark neon palettes
- Generic SaaS dashboard layouts and repetitive card grids
- Unnecessary gradients, glows, floating blobs, or background noise patterns
- Glassmorphism everywhere
- Excessive rounded containers on every section
- Oversized headings with weak hierarchy
- Unnecessary animations or constant pulsing indicators

Use expressive effects only when they directly serve the project's purpose and visual direction.

## 3. Design Before Implementation
Before modifying UI code:
1. Understand the complete project purpose and real content.
2. Inspect the existing repository and assets.
3. Map target audiences and core user journeys.
4. Preserve real brand strengths and identify structural UX issues.
5. Define a project-specific design system (`PROJECT_DESIGN_SYSTEM.md`).
6. Specify reusable component rules (`COMPONENT_GUIDELINES.md`).
7. Implement cleanly and verify visually across viewports.

## 4. Context-Driven Visual Identity
Visual language adapts to domain:
- Civic / NGO / Education: Warm, credible, clear, structured, approachable.
- Corporate: Refined, confident, restrained.
- SaaS / Tools: Functional, systematic, efficient.
- Editorial / Debate / Leadership: Balanced typographic hierarchy, calm reading measure, documentary visuals.

## 5. Colour System Rules
- Define semantic tokens for primary, secondary, background, surface, text, borders, interactive states, success, warning, and error.
- Avoid defaulting to blue/purple or high-saturation accents.
- Ensure every colour has a clear functional role and WCAG AA contrast minimum.
- Avoid decorative gradients and glows without explicit functional purpose.

## 6. Typography & Hierarchy
- Select font families suited to the project identity and audience.
- Keep to 2 core families (plus monospace strictly for IDs, timers, or tabular figures).
- Maintain clear heading scale, comfortable body line-height (1.5-1.65), readable labels, and responsive sizing.

## 7. Spacing & Layout
- Use predictable spacing tokens and aligned container grids.
- Vary section composition to fit content (open split views, structured rows, editorial features, interactive studios) rather than repeating identical card grids.
- Let whitespace clarify grouping without leaving hollow gaps.

## 8. Component Quality
- Buttons show clear hierarchy (primary, secondary, quiet link) and crisp hover/focus/active states.
- Cards are used only when elevation or boundary genuinely aids grouping; prefer open layouts with subtle hairline dividers otherwise.
- Forms always place labels above inputs, with clear inline validation and accessible focus rings.
- One consistent icon library (`@phosphor-icons/react`), used only where recognition improves clarity.

## 9. Motion & Interactions
- Motion serves feedback, orientation, or state transition (150ms-300ms standard).
- Avoid constant pulsing, gratuitous hover bounces, and heavy decorative parallax.
- Always honour `prefers-reduced-motion`.

## 10. Responsive & Accessible Delivery
- Adapt intentionally across desktop (`1440px`), laptop (`1280px`), tablet (`768px`), and mobile (`390px`).
- Zero horizontal overflow, readable mobile typography, proper touch targets (min `40px-44px`).
- Semantic HTML landmarks, keyboard navigation, visible focus rings, ARIA labels, and never rely on colour alone to convey status.

## 11. Existing Project Preservation & Quality Control
- Never remove working features, break real external links, or replace live tools with static mockups.
- Audit every finished build against purpose fit, identity distinction, readability, spacing, responsiveness, accessibility, and zero leftover decoration before shipping.

