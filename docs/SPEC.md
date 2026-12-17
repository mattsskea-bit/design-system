# Project 1 — Design System specification (alpha)

## Goal
Reusable, standalone vanilla HTML, JavaScript ES modules, SCSS and BEM design system, independently installable in a Vue 3 CMS, Vue 3 portfolio or future React app. Storybook is a separate development and documentation environment; no CMS, authentication, deployment or AI provider integration in this project.

## Approved themes and recent amendments
- Nordic Teal light **default**; Midnight Teal dark uses near-black page background, charcoal/navy surfaces and teal accent.
- The global Storybook toolbar chooses the initial preview theme; every isolated component story has a local dark-mode switch. The standalone gallery supports global and per-preview toggles. Nested scopes enable dark components on a light page. Optional system mode supports OS preference.
- Design tokens: background, cards/surfaces, raised surface, text, muted, primary/on-primary, secondary, border/control boundary, focus, danger, success, warning, motion, spacing, radius and font.
- Control-border in light theme is slightly darker than original planning palette, to support contrast on all surfaces. No decorative colours are used for essential text except when contrast is tested.
- All components responsive: phone, tablet, desktop. Native semantics, keyboard interaction, reduced-motion and WCAG 2.2 AA target.

## Reusable token scales

Both themes share these defaults on each `.ds-root`. The table lists names after the `--ds-` prefix.

| Scale | Tokens and defaults |
| --- | --- |
| Spacing | `space-compact` .35rem, `space-tight` .4rem, `space-xs` .5rem, `space-control` .65rem, `space-sm` .75rem, `space-inset` .8rem, `space` 1rem, `space-lg` 1.5rem, `space-xl` 2rem |
| Font size | `font-size-small` .875rem, `font-size-body` 1rem, `font-size-heading` 1.4–2rem at 2.5vw, `font-size-display` 2–3.25rem at 4vw |
| Weight | `weight-regular` 400, `weight-emphasis` 650, `weight-bold` 700 |
| Line height | `leading-heading` 1.2, `leading-control` 1.3, `leading-body` 1.6 |
| Letter spacing | `tracking-heading` -.025em, `tracking-display` -.04em |
| Radius | `radius-sm` .5rem, `radius` .75rem, `radius-round` 50% |
| Duration | `motion` 160ms, `motion-enter` 350ms, `motion-spin` .85s |
| Easing | `ease` cubic-bezier(.2,.8,.2,1), `ease-linear` linear |

Use `gap: var(--ds-space-sm)` for a cluster and `padding: var(--ds-space)` for a standard inset. Override individual properties on the relevant root. Existing `--ds-space`, `--ds-radius` and `--ds-motion` remain independent defaults. Changing `--ds-space` now affects all standard insets and gaps.

Pair `var(--ds-motion)` with `var(--ds-ease)` for transitions. Reduced motion sets all three durations to zero and disables hero and spinner animations.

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

## File selection and iframe deployment

The demo accepts PDF, PNG and JPEG files up to 5 MiB (5,242,880 bytes) each. Selection stays in memory. The picker displays names as text and does not upload or persist files. MIME metadata can be missing or misleading. A host that later accepts uploads must independently validate file contents and size on the server.

Serve the host and embedded content over HTTPS in production. Pass a non-empty title and an array of trusted, canonical origins (scheme, hostname and non-default port, without paths or trailing slashes) to `createSafeFrame`. The default list denies all frames. Relative URLs resolve against the document base. Only explicitly listed `localhost`, `127.0.0.1` and `[::1]` origins may use HTTP for local development.

The host must enforce a Content-Security-Policy response header. Set [frame-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-src) to the approved HTTPS origins, or use `frame-src 'self'` for same-origin content only. Use `frame-src 'none'` when no embeds are needed. Avoid wildcard origins. Keep the empty sandbox and `no-referrer` policy. The helper checks the initial URL only. Review redirects and all content on each trusted origin, and restrict the embedded document's own resource loads with its own CSP.

## Storybook and interactive examples

The MSS Design System manager uses a light theme. Each preview retains an independent theme. Docs show one canvas per story with static API tables, defaults and HTML from the rendered example. Live Controls are available in individual stories. Saving arguments to source from the UI is disabled for factory-generated stories. Initialise the corresponding behaviour after inserting markup. When replacing a preview, dispose listeners and close its dialog. Use bundled images and in-page fragment links in controls.

- Use `enhanceBurger(root)` on a .ds-menu containing a .ds-burger button and nav with matching aria-controls and id. Below 48rem the disclosure starts closed. Escape restores focus. Header enhancement uses the same behaviour. Current links use aria-current="page".
- Table search matches any field in the 100 synthetic rows before pagination. Changing the query or page size resets to page one. Single and multiple local file examples share the 5 MiB limit per file.
- Dialog dismissal requires a close action, Escape or an outside press and release. Keep a labelled dialog, description, initial focus and native modal isolation. Feedback messages persist until dismissed.
- Optional hero entrances follow placement. Dialog and accordion transitions progressively enhance native behaviour. Validation state changes immediately. Reduced motion removes movement. The Modular logo uses the static SVG as favicon and the animated fragment for branding.

## Release gate
Check both themes and all viewport widths; keyboard and screen-reader smoke tests; axe findings addressed; colour pairs meet applicable contrast thresholds; reduced motion; no horizontal page overflow except deliberate scroll regions; validation and navigation states; install tarball into minimal Vue and React apps; CI pass; locked dependencies; review npm identity/license. This alpha has source and compiled bundle, not a signed-off production release.
