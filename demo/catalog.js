import { setTheme, enhanceThemeToggle, enhanceHeader, enhanceField, enhanceTabs, enhanceDialog, paginate, mountPagination, enhanceFileInput, createSafeFrame } from '../src/index.js';

let sequence = 0;
const unique = () => 'ds-example-' + (++sequence);
const make = (markup) => {
  const root = document.createElement('div');
  root.innerHTML = markup; // Static developer-authored templates only, never CMS content.
  return root;
};
const btn = (label, variant = 'neutral', extra = '') => {
  const type = variant === 'submit' ? 'submit' : 'button';
  return '<button class="ds-button ds-button--' + variant + '" type="' + type + '" ' + extra + '>' + label + '</button>';
};
const imageUrl = './media/landscape.png';
const field = (label, type = 'text', attrs = '', hint = '') => {
  const id = unique();
  return '<div class="ds-field"><label class="ds-field__label" for="' + id + '">' + label + '</label><input id="' + id + '" class="ds-field__control" type="' + type + '" aria-describedby="' + id + '-hint" ' + attrs + '><p class="ds-field__hint" id="' + id + '-hint">' + hint + '</p><p class="ds-field__error" id="' + id + '-error" hidden aria-live="polite"></p></div>';
};
function bindFields(root) {
  root.querySelectorAll('.ds-field__control').forEach(input => {
    const error = input.closest('.ds-field')?.querySelector('.ds-field__error');
    if (error) enhanceField(input, error);
  });
}
function header() {
  const id = unique();
  const root = make('<header class="ds-header"><div class="ds-container ds-header__inner"><a href="#overview" class="ds-header__brand">Nordic UI</a><button type="button" class="ds-button ds-button--neutral ds-header__toggle" aria-expanded="true" aria-controls="' + id + '">Menu</button><nav class="ds-header__nav" id="' + id + '" aria-label="Example main navigation"><a href="#foundations">Foundations</a><a href="#forms">Forms</a><a href="#content">Content</a></nav></div></header>');
  enhanceHeader(root.firstElementChild);
  return root;
}
function footer() {
  return make('<footer class="ds-footer"><div class="ds-container ds-grid"><div class="ds-col ds-col--md-6"><strong>Nordic UI</strong><p class="ds-muted">Shared foundations for your next project.</p></div><nav class="ds-col ds-col--md-6 ds-cluster" aria-label="Example footer"><a href="#overview">Overview</a><a href="#forms">Forms</a><a href="#content">Components</a></nav></div></footer>');
}
function grid() {
  return make('<div class="ds-grid demo-grid">' + [12, 6, 6, 4, 4, 4, 3, 3, 3, 3].map(n => '<div class="ds-col ' + (n === 12 ? '' : 'ds-col--sm-6 ') + 'ds-col--lg-' + n + '">' + n + ' / 12</div>').join('') + '</div>');
}
function buttons() {
  const root = make('<div class="ds-cluster">' + btn('Primary', 'primary') + btn('Submit', 'submit') + btn('Cancel', 'cancel') + btn('Neutral', 'neutral') + btn('Secondary', 'secondary') + btn('Delete', 'danger') + btn('Text action', 'text') + btn('＋', 'icon', 'aria-label="Add item"') + btn('Unavailable', 'neutral', 'disabled') + btn('<span class="ds-spinner" aria-hidden="true"></span> Saving…', 'primary', 'disabled aria-busy="true"') + '</div><p class="ds-status" role="status">Choose an action to preview its state.</p>');
  root.querySelectorAll('button:not(:disabled)').forEach(button => button.addEventListener('click', () => { root.querySelector('[role="status"]').textContent = 'Selected: ' + (button.getAttribute('aria-label') || button.textContent); }));
  return root;
}
function inputs() {
  const root = make('<div class="ds-grid">' + [
    field('Full name', 'text', 'required autocomplete="name" placeholder="Matthew Skea"', 'Required'),
    field('Email address', 'email', 'required autocomplete="email" placeholder="name@example.com"', 'Enter a valid email address.'),
    field('Password', 'password', 'required minlength="8" autocomplete="new-password"', 'At least 8 characters. Demo only.'),
    field('Telephone', 'tel', 'autocomplete="tel" placeholder="+45 12 34 56 78"', 'Optional international number'),
    field('Website', 'url', 'placeholder="https://example.com"', 'Optional absolute URL'),
    field('Search', 'search', 'placeholder="Find a component"'),
    field('Number', 'number', 'min="1" max="100" value="10"', '1–100'),
    field('Date', 'date'),
    field('Time', 'time'),
    field('Date and time', 'datetime-local'),
    field('Month', 'month'),
    field('Week', 'week'),
    field('Colour', 'color', 'value="#087e68"'),
    field('Range', 'range', 'min="0" max="100" value="50"'),
    field('Read-only', 'text', 'readonly value="Reference"'),
    field('Disabled', 'text', 'disabled value="Disabled"')
  ].map(html => '<div class="ds-col ds-col--md-6 ds-col--xl-4">' + html + '</div>').join('') + '</div>');
  bindFields(root);
  return root;
}
function textarea() {
  const id = unique();
  const root = make('<div class="ds-field"><label class="ds-field__label" for="' + id + '">Project description</label><textarea class="ds-field__control" id="' + id + '" maxlength="200" required aria-describedby="' + id + '-hint" placeholder="Describe the project"></textarea><p class="ds-field__hint" id="' + id + '-hint">0 / 200 characters</p><p class="ds-field__error" id="' + id + '-error" hidden aria-live="polite"></p></div>');
  const input = root.querySelector('textarea');
  input.addEventListener('input', () => { root.querySelector('.ds-field__hint').textContent = input.value.length + ' / ' + input.maxLength + ' characters'; });
  bindFields(root);
  return root;
}
function select() {
  const id = unique();
  return make('<div class="ds-field"><label class="ds-field__label" for="' + id + '">Project type</label><select class="ds-field__control" id="' + id + '"><option>Website</option><option>CMS</option><option>Application</option></select></div>');
}
function choices() {
  const id = unique();
  return make('<div class="ds-grid"><fieldset class="ds-col ds-col--md-6 demo-fieldset"><legend>Notifications</legend><label class="ds-choice"><input type="checkbox" checked> Product updates</label><label class="ds-choice"><input type="checkbox"> Weekly digest</label><label class="ds-choice"><input type="checkbox" disabled> Disabled option</label></fieldset><fieldset class="ds-col ds-col--md-6 demo-fieldset"><legend>Delivery</legend><label class="ds-choice"><input type="radio" name="' + id + '" checked> Email</label><label class="ds-choice"><input type="radio" name="' + id + '"> In-app</label></fieldset></div>');
}
function switchDemo() {
  return make('<div class="ds-stack"><label class="ds-switch"><input class="ds-switch__input" type="checkbox" role="switch" checked> Notifications</label><label class="ds-switch"><input class="ds-switch__input" type="checkbox" role="switch"> Compact layout</label><label class="ds-switch"><input class="ds-switch__input" type="checkbox" role="switch" disabled> Disabled</label></div>');
}
function progress() {
  const id = unique();
  return make('<div class="ds-stack"><label for="' + id + '">Project completion — 72%</label><progress class="ds-progress" id="' + id + '" max="100" value="72">72%</progress><label for="' + id + '-indeterminate">Processing</label><progress class="ds-progress" id="' + id + '-indeterminate"></progress></div>');
}
function validation() {
  const root = make('<form class="ds-stack">' + field('Email', 'email', 'required autocomplete="email"', 'Required, e.g. name@example.com') + field('Project name', 'text', 'required minlength="3"', 'At least 3 characters') + '<div class="ds-cluster"><button class="ds-button ds-button--submit" type="submit">Submit</button><button class="ds-button ds-button--cancel" type="reset">Reset</button></div><p role="status" class="ds-status"></p></form>');
  bindFields(root);
  const form = root.querySelector('form');
  const status = form.querySelector('[role="status"]');
  function clearStatus() { status.textContent = ''; }
  form.addEventListener('submit', event => { event.preventDefault(); status.textContent = 'Valid! No data was sent.'; });
  form.addEventListener('input', clearStatus);
  form.addEventListener('invalid', clearStatus, true);
  form.addEventListener('reset', event => setTimeout(() => {
    if (!event.defaultPrevented) clearStatus();
  }));
  return root;
}
const cardVariants = ['content', 'media', 'stat', 'action'];
function cards() {
  const content = {
    content: '<h3>Design foundations</h3><p class="ds-muted">Shared typography, spacing and semantic colour.</p>',
    media: '<img class="ds-card__image" src="' + imageUrl + '" alt="Illustration of Nordic mountains and water"><h3>Nordic landscapes</h3><p class="ds-muted">A visual card with an image.</p>',
    stat: '<h3>Published pages</h3><div class="ds-card__stat">24</div><p class="ds-muted">Across active projects</p>',
    action: '<h3>Start a new project</h3><p class="ds-muted">Create a new page from approved building blocks.</p><div class="ds-card__actions">' + btn('Open example', 'primary') + '</div><p class="ds-status" role="status"></p>'
  };
  const root = make('<div class="ds-grid">' + cardVariants.map(variant => '<article class="ds-col ds-col--md-6 ds-col--xl-3 ds-card ds-card--' + variant + '">' + content[variant] + '</article>').join('') + '</div>');
  root.querySelector('button').addEventListener('click', () => { root.querySelector('[role="status"]').textContent = 'Action activated.'; });
  return root;
}
const heroLabels = { 'image-left': 'Image left', 'image-right': 'Image right', 'text-top': 'Text above image', 'text-bottom': 'Text below image', overlay: 'Text over image' };
function hero(variant) {
  const media = '<img class="ds-hero__image" src="' + imageUrl + '" alt="Illustration of Nordic mountains and water">';
  const copy = '<div class="ds-hero__content"><h2>' + heroLabels[variant] + '</h2><p>Reusable layouts for websites, applications and content-driven pages.</p>' + btn('Explore layout', 'primary') + '<p role="status" class="demo-action-status"></p></div>';
  const content = ['image-right', 'text-top', 'overlay'].includes(variant) ? copy + media : media + copy;
  const root = make('<section class="ds-hero ds-hero--' + variant + ' ds-hero--animate">' + content + '</section>');
  root.querySelector('button').addEventListener('click', () => { root.querySelector('[role="status"]').textContent = 'Example action activated.'; });
  return root;
}
function files() {
  const id = unique();
  const root = make('<div class="ds-field"><label class="ds-field__label" for="' + id + '">Choose a document</label><input class="ds-field__control" id="' + id + '" type="file" accept=".pdf,.png,.jpg,.jpeg" aria-describedby="' + id + '-hint ' + id + '-status"><p class="ds-field__hint" id="' + id + '-hint">PDF, PNG or JPEG up to 5 MiB. No files are uploaded.</p><p id="' + id + '-status" class="ds-status" role="status">No file selected.</p>' + btn('Clear selection', 'cancel') + '</div>');
  const input = root.querySelector('input');
  const status = root.querySelector('[role="status"]');
  enhanceFileInput(input, status, { maxBytes: 5 * 1024 * 1024, types: ['application/pdf', 'image/png', 'image/jpeg'] });
  root.querySelector('button').addEventListener('click', () => { input.value = ''; input.dispatchEvent(new Event('change')); });
  return root;
}
function frame() {
  const root = make('<div class="ds-stack"><p class="ds-muted">Local, sandboxed content; no scripts, cookies from external services or tracking required.</p></div>');
  root.firstElementChild.append(createSafeFrame(document, { src: './media/frame.html', title: 'Embedded layout example', allowedOrigins: [location.origin] }));
  return root;
}
function breadcrumbs() {
  return make('<nav aria-label="Example breadcrumb"><ol class="ds-breadcrumb"><li class="ds-breadcrumb__item"><a href="#overview">Home</a></li><li class="ds-breadcrumb__item"><a href="#content">Components</a></li><li class="ds-breadcrumb__item"><span aria-current="page">Breadcrumbs</span></li></ol></nav>');
}
function table() {
  const records = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, title: 'Project ' + String(i + 1).padStart(3, '0'), type: ['Website', 'Application', 'CMS'][i % 3], state: i % 4 === 0 ? 'Draft' : 'Published' }));
  const id = unique();
  const root = make('<div class="ds-stack"><div class="ds-cluster"><label for="' + id + '">Rows per page</label><select class="ds-field__control demo-page-size" id="' + id + '"><option value="5">5</option><option value="10" selected>10</option><option value="20">20</option></select><p class="ds-status" role="status"></p></div><div class="ds-table-wrap" role="region" aria-label="Scrollable project table" tabindex="0"><table class="ds-table"><caption>Sample projects</caption><thead><tr><th scope="col">ID</th><th scope="col">Project</th><th scope="col">Type</th><th scope="col">Status</th></tr></thead><tbody></tbody></table></div><nav class="ds-pagination" aria-label="Project pagination"></nav></div>');
  const select = root.querySelector('select');
  const tbody = root.querySelector('tbody');
  const status = root.querySelector('[role="status"]');
  const nav = root.querySelector('nav');
  const pagination = mountPagination(nav, { page: 1, pageCount: 10, onChange: render });
  function render(page) {
    const result = paginate(records, page, Number(select.value));
    tbody.replaceChildren(...result.items.map(record => {
      const row = document.createElement('tr');
      for (const value of Object.values(record)) {
        const cell = document.createElement('td');
        cell.textContent = String(value);
        row.append(cell);
      }
      return row;
    }));
    status.textContent = result.total
      ? 'Showing ' + result.start + '–' + result.end + ' of ' + result.total + ' projects'
      : 'No projects to display.';
    pagination.update({ page: result.page, pageCount: result.pageCount });
  }
  select.addEventListener('change', () => render(1));
  render(1);
  return root;
}
function dialog() {
  const id = unique();
  const root = make(btn('Open dialog', 'primary', 'aria-haspopup="dialog"') + '<dialog class="ds-dialog" aria-labelledby="' + id + '" aria-describedby="' + id + '-description"><h2 id="' + id + '">Confirm changes</h2><p id="' + id + '-description">This is a native modal; Escape closes it and focus returns.</p><div class="ds-cluster">' + btn('Cancel', 'cancel', 'data-ds-close autofocus') + btn('Confirm', 'primary', 'data-ds-close') + '</div></dialog>');
  enhanceDialog(root.querySelector('button'), root.querySelector('dialog'));
  return root;
}
function tabs() {
  const id = unique();
  const root = make('<div class="ds-tabs" role="tablist" aria-label="Project information">' + ['Overview', 'Details', 'Activity'].map((label, i) => '<button type="button" class="ds-button ds-button--text ds-tabs__tab" role="tab" id="' + id + '-tab-' + i + '" aria-controls="' + id + '-panel-' + i + '" aria-selected="' + (i === 0) + '">' + label + '</button>').join('') + '</div>' + ['Project overview and summary.', 'Project information and metadata.', 'Recent changes and activity.'].map((label,i) => '<div role="tabpanel" tabindex="0" id="' + id + '-panel-' + i + '" aria-labelledby="' + id + '-tab-' + i + '">' + label + '</div>').join(''));
  enhanceTabs(root);
  return root;
}
function accordion() {
  return make('<div class="ds-stack"><details class="ds-accordion" open><summary>What is included?</summary><p>Accessible native components and shared theme tokens.</p></details><details class="ds-accordion"><summary>Can I use a keyboard?</summary><p>Yes. Tab to the summary and press Enter or Space.</p></details></div>');
}
function alerts() {
  const root = make('<div class="ds-stack"></div>');
  const stack = root.firstElementChild;
  for (const [severity, message] of [
    ['Information', 'Unsaved changes stay in this preview.'],
    ['Success', 'The changes were saved.'],
    ['Warning', 'Review your selection.'],
    ['Error', 'Check the required fields.']
  ]) {
    const item = document.createElement('div');
    item.className = 'ds-alert ds-cluster';
    if (severity !== 'Information') item.classList.add('ds-alert--' + severity.toLowerCase());
    const text = document.createElement('div');
    text.setAttribute('role', severity === 'Error' ? 'alert' : 'status');
    const label = document.createElement('strong');
    label.textContent = severity + ': ';
    text.append(label, message);
    const dismiss = make(btn('Dismiss', 'text')).firstElementChild;
    dismiss.setAttribute('aria-label', 'Dismiss ' + severity.toLowerCase() + ' message');
    dismiss.addEventListener('click', () => {
      const sibling = item.nextElementSibling || item.previousElementSibling;
      item.remove();
      if (sibling) sibling.querySelector('button').focus();
      else {
        stack.textContent = 'All messages dismissed.';
        stack.tabIndex = -1;
        stack.focus();
      }
    }, { once: true });
    item.append(text, dismiss);
    stack.append(item);
  }
  return root;
}
function spinner() {
  return make('<div class="ds-cluster" role="status"><span class="ds-spinner" aria-hidden="true"></span> Loading example…</div>');
}
function body() {
  return make('<div class="ds-stack"><h1>Page heading</h1><h2>Section heading</h2><h3>Component heading</h3><p>Use semantic headings, natural spacing and readable text. <a href="#overview">Example link</a>.</p><div class="demo-swatches">' + ['bg','surface','raised','text','muted','primary','secondary','danger'].map(token => '<div class="demo-swatch demo-swatch--' + token + '"><span>' + token + '</span></div>').join('') + '</div></div>');
}

export const catalog = [
  ['foundations','Body & tokens',body], ['foundations','Responsive grid',grid],
  ['navigation','Header',header], ['navigation','Footer',footer], ['navigation','Breadcrumbs',breadcrumbs],
  ['forms','Buttons',buttons], ['forms','Inputs',inputs], ['forms','Textarea',textarea], ['forms','Select',select], ['forms','Checkbox & radio',choices], ['forms','Switch dial',switchDemo], ['forms','Progress bar',progress], ['forms','Validation form',validation], ['forms','File upload',files],
  ['content','Four card variants',cards], ...Object.keys(heroLabels).map(variant => ['content','Hero · ' + heroLabels[variant], () => hero(variant)]), ['content','Sandboxed iframe',frame],
  ['data','Table & pagination',table], ['feedback','Alerts',alerts], ['feedback','Modal dialog',dialog], ['feedback','Tabs',tabs], ['feedback','Accordion',accordion], ['feedback','Loading spinner',spinner]
];

export function preview(title, render, theme = 'light') {
  const scope = document.createElement('section');
  scope.className = 'ds-root demo-preview';
  setTheme(scope, theme);
  const heading = document.createElement('div');
  heading.className = 'demo-preview__head';
  const label = document.createElement('h2');
  label.textContent = title;
  const toggle = make('<label class="ds-switch"><input class="ds-switch__input" type="checkbox" role="switch" aria-label="Dark theme for ' + title + '"> Dark theme</label>').firstElementChild;
  heading.append(label, toggle);
  const content = document.createElement('div');
  content.className = 'demo-preview__content';
  content.append(render());
  scope.append(heading, content);
  enhanceThemeToggle(scope, toggle.querySelector('input'));
  return scope;
}
export function story(title) {
  const item = catalog.find(entry => entry[1] === title);
  if (!item) throw new Error('Unknown component: ' + title);
  return { render: (_args, context) => preview(item[1], item[2], context?.globals?.theme || 'light') };
}
