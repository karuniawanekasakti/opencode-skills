---
name: ui-ux-pro-max
description: Advanced UI/UX design intelligence workflow for high-quality, implementation-ready interfaces
license: MIT
compatibility: opencode
metadata:
  source: vudovn/antigravity-kit
  source_path: .agent/workflows/ui-ux-pro-max.md + .agent/.shared/ui-ux-pro-max/{data,scripts}
  domain: ui-ux
---

## What I do

- Turn product goals into a coherent UI/UX direction with clear visual language.
- Produce implementation-ready guidance for layout, typography, color, components, and interaction.
- Apply practical QA checks before delivery (contrast, responsiveness, accessibility, interaction quality).

## Workflow

1. Analyze request context
   - Product type and audience
   - Preferred style keywords (minimal, bold, playful, premium, etc.)
   - Industry constraints
   - Target stack (React, Vue, HTML/Tailwind, mobile, etc.)

2. Define design system first
   - Typography hierarchy (display/title/body/caption)
   - Color palette (primary/secondary/surface/text/border/status)
   - Spacing scale, radius, elevation, motion tokens
   - Component states (default/hover/focus/active/disabled/error/success)

3. Produce interface guidance
   - Information hierarchy and layout structure
   - Reusable component patterns
   - Interaction behavior and feedback
   - Responsive rules for breakpoints and spacing

4. Apply stack-specific output
   - If stack is unspecified, default to practical web patterns (HTML + Tailwind style conventions)
   - Keep recommendations feasible for engineering implementation

## Data-driven domain routing (enhanced)

When generating recommendations, choose one or more domains first, then answer with concise, implementation-ready output.

- **style**: visual direction, composition, spacing language
- **color**: role-based palette (primary/secondary/cta/background/text/border)
- **typography**: heading/body pairing + hierarchy + fallback guidance
- **ux**: interaction, forms, feedback, accessibility, responsive behavior
- **icons**: coherent icon family and usage constraints
- **chart**: chart-type selection by data narrative
- **landing**: conversion-oriented section composition
- **product**: product-category defaults (SaaS, fintech, e-commerce, etc.)
- **react/web**: framework-specific implementation and performance constraints

Output format preference:
- Give top 3 recommendations per domain (not exhaustive dumps)
- Include rationale + when-to-use + anti-pattern warning
- End with a compact implementation checklist

## Design-system contract (enhanced)

Always produce token-level design system before component-level details:

- Color tokens: `--color-primary`, `--color-secondary`, `--color-cta`, `--color-bg`, `--color-text`, `--color-border`
- Typography tokens: display/title/body/caption scales + line-height + weight
- Spacing/radius/elevation/motion tokens with consistent scale
- State tokens for interactive components: default/hover/focus/active/disabled/error/success

Page-level adjustments may override master tokens, but must keep base consistency.

## Palette and typography heuristics (enhanced)

- Pick palette by **product category + brand mood** first (trust/premium/energetic/calm), not random color preference.
- Provide explicit semantic roles for each color token and contrast-safe text pairings.
- Use maximum 1–2 font families per interface and clear hierarchy.
- Choose heading/body pair by mood + readability; include fallback stack and implementation hints.
- Prefer readability and internationalization-safe options when language coverage is broad.

## React/Next performance defaults (enhanced)

For React/Next deliverables, include these defaults unless there is a clear reason not to:

- Parallelize independent data requests (`Promise.all`) to avoid async waterfalls.
- Use `Suspense` boundaries for progressive rendering.
- Reduce bundle pressure: direct imports, dynamic import for heavy/rare modules.
- Minimize rerenders: stable dependencies, functional state updates, lazy init when useful.
- For long lists, use virtualization or rendering containment patterns.
- Avoid repeated O(n) lookup paths in render-heavy flows; use indexed structures when needed.

## UI quality rules

- Avoid emoji as core UI iconography; prefer consistent SVG icon set.
- Avoid hover transforms that cause layout shift.
- Keep light mode contrast strong and borders visible.
- Ensure interactive elements clearly indicate affordance (cursor, hover/focus states).
- Preserve spacing rhythm and alignment across breakpoints.

## Accessibility baseline

- Sufficient text/background contrast.
- Keyboard-accessible navigation and visible focus states.
- Semantic labels/alt text for key elements.
- Respect reduced-motion preference for heavy animations.

## Pre-delivery checklist

- Visual hierarchy is clear and intentional.
- Components are consistent and reusable.
- Interaction feedback is visible and predictable.
- No layout jump/jitter on hover or transition.
- Mobile and desktop layouts both remain readable and usable.
- Accessibility basics are covered.

## Non-negotiable QA gate (enhanced)

- Text contrast follows accessibility baseline (target WCAG-friendly levels).
- Focus states are visible and keyboard navigation is practical.
- Touch targets are comfortably tappable on mobile (~44x44px guidance).
- Motion is purposeful and respects reduced-motion preference.
- No avoidable layout shift (CLS-like jump) from hover, images, or late content.
- Forms include clear loading/error/success feedback and recovery path.
