# AGENTS.md — Nordic UI engineering agreement

## Roles and workflow
- Matthew Skea is product owner and developer: approves scope, changes, dependencies, releases and architectural decisions.
- ChatGPT is product architect and technical partner: defines user stories, specifications, trade-offs and acceptance criteria; reviews significant changes.
- Codex is the implementation engineer: inspect the local repository, implement approved stories, test, and explain results. Challenge overengineering and flag risks instead of silently expanding scope.
- Git is the source of truth. Preserve existing work. Work on one small story or bug at a time; make targeted changes, not whole-project rewrites. Ask before changing architecture or scope. Do not autonomously commit, push, publish or deploy.
- Keep output concise: changed files, tests/results, limitations, and next step. Do not repeatedly paste entire files. Prefer automation and small diffs.

## Project scope
Project 1: stand-alone design system. Read README.md, docs/SPEC.md, docs/SPRINT-01.md and docs/QA.md as needed. Latest explicit owner decisions take precedence over older planning documents.
Project 2: separate MEVN CMS and Cypress E2E; Project 3: separate Vue 3 portfolio consuming approved blocks. Do not implement either in this repo. AI generation is later scoped work, not part of this design-system MVP.

## Architecture and coding standards
- Native semantic HTML, vanilla JavaScript ES modules, SCSS and BEM (ds-* namespace), Storybook HTML + Vite. Node 24 LTS preferred. No runtime framework dependencies; support vanilla, Vue 3 and React consumption. Adapters only when genuinely needed.
- Reuse existing code and public exports. Keep DOM behaviours opt-in, scoped to their instance, safe to import without a browser, and provide cleanup for registered listeners. Preserve independent component state.
- Source: src/index.js and src/styles/. Examples: demo/ and stories/. Tests: test/. Build: scripts/build.mjs. Dist is generated; change source then rebuild, never hand-edit dist.
- Use semantic CSS custom properties, scoped .ds-root; Nordic Teal light default, Midnight Teal dark, optional system mode. Every preview supports independent theme switching. Avoid hardcoded component colours. Support extensible future brand themes.
- Mobile-first, responsive phone/tablet/desktop, 320px minimum reflow check; preserve grid breakpoints (576/768/992/1200px) and isolated table scrolling.
- Accessibility target WCAG 2.2 AA: native controls, explicit labels and errors, keyboard support, appropriate focus order/restore, visible focus, sufficient contrast, natural headings, reduced-motion support. No positive tabindex or mouse-only interaction. Automated tests are evidence, not certification.
- Use purposeful subtle hover/focus/entrance transitions. Keep motion optional, never obscure focus or essential content.
- Preserve approved components and variants, including table/pagination (100 synthetic entries, 5/10/20 page sizes), breadcrumbs, forms/validation, four cards and five hero layouts. Ensure interactive stories work in both themes.

## Security and privacy
- Apply secure-by-design principles and relevant OWASP guidance. Prefer textContent and native safe APIs for untrusted data; do not inject arbitrary HTML or execute user-provided code.
- Client validation is for UX, not a server security boundary. File picker is local only; validate type/size, no upload. Iframes deny by default, require approved exact origins/title, sandbox and restricted referrer policy.
- Never put credentials, tokens, personal data or production endpoints in code, fixtures, logs or Git. Do not add analytics, external tracking or services without approval. Use synthetic data for demos.
- Preserve package privacy; npm name/scope, license, public release and publishing authentication require Matthew's approval. Never weaken security settings, approve dependency install scripts blindly or bypass checks to make builds pass.
- CMS-specific authentication/roles, encryption, server validation, OWASP threat modelling and GDPR controls are future project requirements; do not claim this library is GDPR compliant.

## Before every task
1. Inspect relevant files, docs, git status and any user changes. Identify exact acceptance criteria and relevant tests. Ask concise questions only for material ambiguity.
2. Plan the smallest change that satisfies the story. Reuse existing patterns. Avoid new dependencies unless justified and approved.
3. Implement, update or add stories/tests where applicable, and use existing scripts.
4. Report concrete test evidence and remaining manual verification. Do not claim passing checks that were not run. Update the lightweight backlog status only based on evidence; no task is Done without owner review.

## Quality gates
- Run npm test for behavioural/contrast checks; npm run check (lint + test + bundle build); npm run build:storybook for static Storybook; inspect actual errors, do not disable checks.
- Review affected stories in light/dark, phone/tablet/desktop and keyboard/reduced motion when available. Follow docs/QA.md; log unavailable manual checks explicitly.
- Review git diff; do not change unrelated code, lockfile, generated output or configuration accidentally. Rebuild dist when source changes. Keep package-lock.json committed once generated and use npm ci for reproducible installs after the lock exists.
- For release, smoke-test npm pack in vanilla, Vue and React projects; no publishing without explicit approval.

## Initial Codex task — baseline verification only
The alpha currently runs locally according to Matthew. Before implementing new features, inspect the repository against docs/SPEC.md and docs/QA.md. Check Git status and package-lock.json, run npm run check and npm run build:storybook, report results/failures and list the smallest next steps for review. Do not regenerate the project, add features, install new dependencies, or commit/push/publish. Build scripts may update generated files; report their changes. Ask before applying fixes. Mark manual browser and accessibility checks as pending unless actually performed.
