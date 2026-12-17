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

1. Confirm the repository, branch and working-tree status.
2. Inspect only files relevant to the requested task.
3. Choose the smallest implementation that satisfies the
   acceptance criteria.
4. Implement using existing patterns and dependencies.
5. Perform relevant verification as defined in Quality gates.
6. Stop when the acceptance criteria are satisfied.

Ask questions only when ambiguity materially affects the
implementation. Never claim verification that was not performed.

## Quality gates

## Quality gates

Match verification effort to the complexity and risk of
the change.

- Documentation: review accuracy and formatting.
- Cosmetic changes: lint or build affected assets as needed.
  Owner performs visual verification.
- Storybook changes: run npm run build:storybook.
- Component functionality: run npm run check.
- Accessibility changes: perform targeted accessibility checks.
- Security changes: perform comprehensive relevant testing.
- Release preparation: perform full QA and compatibility checks.

npm run check includes lint, tests and the production build.
Do not run these commands separately when check has already
passed, unless investigating a specific failure.

- Rebuild dist when production source changes.
- Review relevant diffs without repeatedly inspecting files.
- Preserve unrelated changes and lockfile integrity.
- Report verification that was not performed.
- GitHub CI provides the full automated regression gate.
- For release, smoke-test npm pack in vanilla, Vue and React
  projects.
- Never bypass or weaken quality or security checks.
- No publishing without explicit owner approval.

## Resource efficiency and Git ownership

- Minimise token consumption and tool calls.
- Inspect only files relevant to the requested task.
- Avoid repeatedly reading unchanged files.
- Prefer small, targeted changes.
- Do not refactor unrelated code.
- Do not run redundant quality checks.
- npm run check already includes npm test.
- Match verification effort to the complexity and risk
  of the change.
- Cosmetic changes require owner visual review, not
  exhaustive automated browser testing.
- Keep completion reports concise.
- Stop once the acceptance criteria are satisfied.

## Git restrictions

Matthew owns all Git operations.

- Git inspection is permitted when necessary.
- Never stage, commit, push or merge changes.
- Never create or switch branches.
- Never restore, reset or stash files through Git.
- Leave implementation changes unstaged.
- Report the suggested conventional commit message.
