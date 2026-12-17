# Project 1 — Design System specification (alpha)

## Goal
Reusable, standalone vanilla HTML, JavaScript ES modules, SCSS and BEM design system, independently installable in a Vue 3 CMS, Vue 3 portfolio or future React app. Storybook is a separate development and documentation environment; no CMS, authentication, deployment or AI provider integration in this project.

## Approved themes and recent amendments
- Nordic Teal light **default**; Midnight Teal dark uses near-black page background, charcoal/navy surfaces and teal accent.
- The global Storybook toolbar chooses the initial preview theme; every isolated component story has a local dark-mode switch. The standalone gallery supports global and per-preview toggles. Nested scopes enable dark components on a light page. Optional system mode supports OS preference.
- Design tokens: background, cards/surfaces, raised surface, text, muted, primary/on-primary, secondary, border/control boundary, focus, danger, success, warning, motion, spacing, radius and font.
- Control-border in light theme is slightly darker than original planning palette, to support contrast on all surfaces. No decorative colours are used for essential text except when contrast is tested.
- All components responsive: phone, tablet, desktop. Native semantics, keyboard interaction, reduced-motion and WCAG 2.2 AA target.

## Component contracts
| Group | Included |
|---|---|
| Foundations | Body, typography, tokens, responsive 12-column grid, container, stack and cluster |
| Navigation | Header with mobile disclosure, footer, breadcrumbs |
| Forms | Input types, text area, count, label/hint/error, select, radio, checkbox, switch dial, progress, submit/cancel/neutral/primary/secondary/destructive/text/icon/disabled/loading buttons |
| Content | Four card layouts; five hero layouts with optional entrance animation; file selection; safe iframe |
| Data | Semantic table, pagination, 100 synthetic rows; page sizes 5/10/20 |
| Feedback | Alerts, modal dialog, tabs, accordion, loading spinner |

## Implementation decisions
Use scoped CSS custom properties with native markup; no mandatory web-component framework, runtime Vue/React dependency, or global DOM scan. Behaviour functions work on caller-provided elements and expose teardown where applicable. Form validation uses browser constraint API; app handles submission and translated/business-specific validation. Data rendering uses textContent. File selection never uploads; iframe allowlist denies by default and enforces a sandbox; host app must provide additional server protections. Storybook demos use trusted templates only. Keep the delivery private until the user approves npm identity and license.

## Release gate
Check both themes and all viewport widths; keyboard and screen-reader smoke tests; axe findings addressed; colour pairs meet applicable contrast thresholds; reduced motion; no horizontal page overflow except deliberate scroll regions; validation and navigation states; install tarball into minimal Vue and React apps; CI pass; locked dependencies; review npm identity/license. This alpha has source and compiled bundle, not a signed-off production release.
