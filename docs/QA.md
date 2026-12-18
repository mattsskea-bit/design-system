# Alpha QA checklist

## Cypress browser coverage

Run `npm run cypress:run` against local Storybook as described in README.md. Each story has a named smoke test. Keep IDs in sync when renaming stories.

- Foundations and navigation cover reflow, mobile navigation, focus restoration and the global theme toolbar.
- Forms exercise native field types, selections, validation and reset, progress and in-memory file fixtures.
- Content covers four cards, five hero layouts and local sandboxed iframe loading.
- Data checks page sizes, search, empty results, recovery and pagination focus.
- Feedback covers dialog dismissal, alerts, keyboard tabs, accordion and loading status.

Manual release checks remain for screen reader announcements, keyboard focus visibility, browser-specific native pickers, physical touch devices, 200% zoom, both themes and reduced motion. Automated smoke tests do not certify accessibility.

## Historical preparation notes
- JavaScript unit tests: pagination, theme scopes, file limits, iframe URL allowlist, essential text/button/control/focus colour contrast pairs in both themes.
- SCSS compiled using a locally available Sass installation.
- Source/compiled ES modules can be syntax-checked; local gallery server responds.
- Storybook dependencies and executable browser unavailable during preparation: interactive rendering, Storybook build, lint and manual WCAG checks remain to be run locally.
- No npm release, GitHub setup or live service.

## DS-08.1 owner review

- [ ] Compare the light manager, independent component themes, live controls and HTML snippets. Check multiple previews for repeated IDs or stale listeners after editing args.
- [ ] Review the Modular logo, static favicon, transitions, long content, keyboard and reduced motion in Chrome, Safari and Firefox.
- [ ] Verify menu controls and active links, backdrop versus inside clicks, validation announcements, multiple-file errors and clearing search on a later page. Use synthetic data only.

## Local review before release

- [ ] Run npm install, npm run check and npm run build:storybook.
- [ ] Open Storybook, choose the phone, tablet and desktop viewports; also test 320px width and 200% zoom.
- [ ] Confirm no page-level horizontal overflow; table is an independently scrollable labelled region.
- [ ] Toggle each component dark/light; review nested dark scope on a light page. Test system theme explicitly.
- [ ] Verify keyboard sequence and visible focus using Tab/Shift+Tab; no positive tabindex. Open/close mobile menu with Enter/Escape. Test tabs with arrow keys/Home/End.
- [ ] Open modal, test native focus containment, Escape and focus restoration.
- [ ] DS-08 — With NVDA or VoiceOver, verify the dialog name and description, long-content reading order, return focus and inactive background. Confirm each alert severity and dismissal label is clear, status updates are announced once and the spinner has one loading message.
- [ ] In Safari and Firefox and on physical touch devices, check dialog scrolling without background movement, scroll restoration, visible focus, alert dismissal, tabs and accordion at 200% zoom. Review forced colours and reduced motion.
- [ ] Try invalid email, missing required field, short text, then correction and reset. Verify accessible labels, error descriptions and announcements.
  - [ ] DS-04.1 final release check with NVDA or VoiceOver. Confirm labels, hints and errors are announced and stale errors disappear after correction or reset.
  - [ ] In Safari and Firefox, verify native input constraints, invalid submission, correction, reset and the textarea limit and counter.
  - [ ] On a physical phone or tablet, check touch targets, native pickers and field visibility with the on-screen keyboard open in both themes.
- [ ] Table: page 1 shows rows 1–10, last shows 91–100; change page size to 20, test ellipses, previous/next and focus retention.
- [ ] DS-07 — With NVDA or VoiceOver, confirm the table caption, column headers, range updates, current page and breadcrumb location are announced. Check focus at both pagination boundaries, forced-colour visibility and touch scrolling within the table on a narrow device.
- [ ] File picker: clear selection, oversized and unsupported type; never submits or uploads.
- [ ] Check iframe title, sandbox, local destination, and failure behaviour.
- [ ] Review all hero/card layouts at all widths; test prefers-reduced-motion and contrast of actual rendered state.
- [ ] Enable Storybook accessibility addon for each theme/viewport. Resolve or document issues; test at least NVDA or VoiceOver manually.
- [ ] Inspect with Windows high-contrast/forced-colors and touch input.
- [ ] DS-04.2 — With NVDA or VoiceOver, verify icon and loading button names, selection states, switch announcements and labelled progress (72% versus unknown).
- [ ] Check the controls in Safari and Firefox and on physical touch devices in both themes. Verify label hit areas, picker operation, disabled states, focus rings and progress visibility with reduced motion and forced colours.
- [ ] Pack npm tarball, install into a fresh vanilla, Vue and React sample; confirm CSS and JS imports and behaviour teardown.
- [ ] Commit lockfile, review GitHub CI and release notes; agree npm scope/license before publication.

Automated colour calculations and unit tests are limited evidence, not proof of standards compliance.
