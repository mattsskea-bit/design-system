# MSS Design System

MSS Design System is a private, framework-independent library of responsive UI components. It uses semantic HTML, vanilla JavaScript ES modules, SCSS, BEM and scoped CSS custom properties. Storybook HTML with Vite provides live examples, HTML snippets and accessibility tools.

- **Foundations and navigation** include a 12-column grid, typography, themes, headers, burger menus, footers and breadcrumbs.
- **Forms and feedback** include native fields, validation, local file selection, progress, alerts, dialogs, tabs and accordions.
- **Content and data** include four card layouts, five hero layouts, restricted iframes and searchable, paginated tables.

## Get started

Use Node.js 24 LTS with npm. The package also accepts Node 22.12 or later within 22.x and Node 24 or newer.

```sh
git clone https://github.com/mattsskea-bit/design-system.git
cd design-system
npm ci
npm run storybook
```

Open [Storybook](http://localhost:6006). Choose an individual story to edit Controls and inspect HTML in Code. The toolbar switches the manager, Docs and preview theme together.

## Cypress story tests

Use Node 24 and run `npm ci` to install the locked development dependencies and Cypress binary. If the binary cache is missing, run `npx cypress install`. Keep Storybook running on port 6006 and use a second terminal for either command.

- `npm run cypress:open` opens the interactive E2E runner.
- `npm run cypress:run` runs all specs headlessly. Append `-- --spec cypress/e2e/data.cy.js` to target one spec.

Tests use `http://127.0.0.1:6006` by default. Set `CYPRESS_BASE_URL` to target another local Storybook port. CI serves the static build and waits for the story iframe before testing.

For the standalone gallery, run `npm run build` then `npm run demo` and open [the local demo](http://127.0.0.1:4173/demo/index.html). Rebuild after SCSS changes.

| Command | Purpose |
| --- | --- |
| `npm test` | Node behaviour and contrast tests |
| `npm run lint` | ESLint |
| `npm run check` | Lint, test and build the package |
| `npm run build` | Generate `dist/styles.css` and `dist/index.js` |
| `npm run build:storybook` | Generate static documentation in `storybook-static/` |
| `npm run format` | Rewrite source files with Prettier |

## Use in a project

The package is private. For a local consumer, run `npm pack` in this repository to rebuild and create a tarball. From the consumer directory, run `npm install ../design-system/mss-design-system-0.1.0-alpha.0.tgz` with the actual path and filename printed by npm. No registry installation or publishing is required.

For plain HTML, copy both files from `dist/` into the served directory. With a bundler, import `@mss/design-system/styles.css` and import behaviours from `@mss/design-system`. SCSS consumers can use `@mss/design-system/scss`.

```html
<link rel="stylesheet" href="./styles.css">
<section class="ds-root" data-theme="light">
  <label for="theme">Dark theme</label>
  <input id="theme" type="checkbox" role="switch">
  <button type="button" class="ds-button ds-button--primary">Continue</button>
</section>
<script type="module">
  import { enhanceThemeToggle } from './index.js';
  const input = document.querySelector('#theme');
  const dispose = enhanceThemeToggle(input.closest('.ds-root'), input);
  // Call dispose() before removing this instance.
</script>
```

Use `data-theme="light"` for Nordic Teal, `dark` for Midnight Teal or `system` for the OS preference. Roots can be nested. Override semantic properties locally, for example `.ds-root.compact { --ds-space: .75rem; }`. Initialise behaviours after mounting and call their cleanup functions on unmount. Field enhancement returns an object with `validate()` and `destroy()`.

## Accessibility and safety

Target WCAG 2.2 AA. Preserve labels, unique IDs, keyboard focus and reduced-motion preferences when adapting examples. Verify contrast after overriding tokens. Automated tests cover selected behaviours and colours. Complete the [manual QA checklist](docs/QA.md) before release.

Use synthetic data in demos. File selection stays local. Validate any submitted data on the server. Review [the specification](docs/SPEC.md) for iframe origin, HTTPS and CSP requirements.
