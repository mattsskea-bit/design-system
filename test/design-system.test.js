import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalog } from '../demo/catalog.js';
import { enhanceDialog, enhanceField, enhanceFileInput, enhanceHeader, mountPagination, paginate, paginationTokens, setTheme, validateFiles, approvedFrameUrl, createSafeFrame } from '../src/index.js';

test('dialog remembers its trigger, starts long content at the top and removes listeners', () => {
  const doc = { activeElement: null };
  const opener = Object.assign(new EventTarget(), { focus() { doc.activeElement = this; } });
  const dialog = Object.assign(new EventTarget(), {
    ownerDocument: doc, scrollTop: 300, scrollHeight: 600, clientHeight: 300,
    showModal() { this.returnFocus = doc.activeElement; this.open = true; },
    focus() { doc.activeElement = this; },
    close() { this.open = false; doc.activeElement = this.returnFocus; }
  });
  const destroy = enhanceDialog(opener, dialog);
  opener.dispatchEvent(new Event('click'));
  assert.equal(dialog.returnFocus, opener);
  assert.equal(dialog.scrollTop, 0);
  assert.equal(doc.activeElement, dialog);
  dialog.scrollTop = 100;
  opener.dispatchEvent(new Event('click'));
  assert.equal(dialog.scrollTop, 100);
  destroy();
  assert.equal(dialog.open, false);
  assert.equal(doc.activeElement, opener);
  opener.dispatchEvent(new Event('click'));
  assert.equal(dialog.open, false);
});

test('button and progress examples expose native actions and states', () => {
  // Capture the static markup before any browser interactions.
  const render = title => catalog.find(entry => entry[1] === title)[2]().innerHTML;
  const previous = globalThis.document;
  globalThis.document = { createElement: () => ({ querySelectorAll: () => [] }) };
  try {
    const buttons = render('Buttons');
    assert.match(buttons, /ds-button--submit" type="submit"/);
    assert.match(buttons, /ds-button--cancel" type="button"/);
    assert.match(buttons, /ds-button--icon"[^>]+aria-label="Add item"/);
    assert.match(buttons, /<button[^>]+disabled aria-busy="true"/);
    const bars = render('Progress bar').match(/<progress [^>]+>/g);
    assert.equal(bars.length, 2);
    assert.match(bars[0], /max="100" value="72"/);
    assert.doesNotMatch(bars[1], /\bvalue=/);
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

function requiredField() {
  const attributes = new Map([['aria-describedby', 'hint']]);
  const control = Object.assign(new EventTarget(), {
    form: new EventTarget(), willValidate: true,
    validity: { valid: false }, validationMessage: 'Required',
    getAttribute: name => attributes.get(name) ?? null,
    setAttribute: (name, value) => attributes.set(name, value),
    removeAttribute: name => attributes.delete(name)
  });
  const error = { id: 'error', hidden: true, textContent: '' };
  return { control, error, ...enhanceField(control, error) };
}

test('explicit validation tracks corrections and respects native validation eligibility', () => {
  const { control, error, validate, destroy } = requiredField();
  assert.equal(control.getAttribute('aria-describedby'), 'hint error');
  assert.equal(validate(), false);
  assert.equal(error.textContent, 'Required');
  control.validity.valid = true;
  control.dispatchEvent(new Event('input'));
  assert.equal(control.getAttribute('aria-invalid'), 'false');
  assert.equal(error.hidden, true);
  assert.equal(error.textContent, '');
  control.validity.valid = false;
  control.willValidate = false;
  assert.equal(validate(), true);
  destroy();
  assert.equal(control.getAttribute('aria-describedby'), 'hint');
  assert.equal(control.getAttribute('aria-invalid'), null);
});

test('cancelled reset preserves errors and completed reset returns to untouched state', async () => {
  const { control, error } = requiredField();
  control.dispatchEvent(new Event('invalid'));
  control.form.addEventListener('reset', event => event.preventDefault(), { once: true });
  control.form.dispatchEvent(new Event('reset', { cancelable: true }));
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(control.getAttribute('aria-invalid'), 'true');
  assert.equal(error.hidden, false);
  control.form.dispatchEvent(new Event('reset'));
  await new Promise(resolve => setTimeout(resolve, 0));
  control.dispatchEvent(new Event('input'));
  assert.equal(control.getAttribute('aria-invalid'), null);
  assert.equal(error.hidden, true);
  assert.equal(error.textContent, '');
});

test('header resets on breakpoint changes and keeps focus on visible controls', () => {
  const media = Object.assign(new EventTarget(), { matches: false });
  const ownerDocument = { defaultView: { matchMedia: () => media } };
  const button = Object.assign(new EventTarget(), {
    setAttribute(name, value) { this[name] = value; },
    focus() { ownerDocument.activeElement = this; }
  });
  const link = { focus() { ownerDocument.activeElement = this; } };
  const nav = { contains: node => node === link, querySelector: () => link };
  const header = Object.assign(new EventTarget(), {
    ownerDocument, dataset: {},
    querySelector: selector => selector === '.ds-header__toggle' ? button : nav
  });
  const cleanup = enhanceHeader(header);
  function resize(desktop) {
    media.matches = desktop;
    media.dispatchEvent(new Event('change'));
  }
  function check(open, focused) {
    assert.equal(nav.hidden, !open);
    assert.equal(button['aria-expanded'], String(open));
    assert.equal(ownerDocument.activeElement, focused);
  }
  button.focus();
  check(false, button);
  button.dispatchEvent(new Event('click'));
  check(true, button);
  resize(true);
  check(true, link);
  resize(false);
  check(false, button);
  button.dispatchEvent(new Event('click'));
  link.focus();
  header.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' }));
  check(false, button);
  resize(true);
  cleanup();
  resize(false);
  check(true, link);
});

const items = Array.from({ length: 100 }, (_, i) => i + 1);
test('100 rows, ten pages and correct first, middle and last slices', () => {
  assert.deepEqual(paginate(items, 1, 10).items, [1,2,3,4,5,6,7,8,9,10]);
  assert.equal(paginate(items, 5, 10).start, 41);
  assert.equal(paginate(items, 10, 10).end, 100);
  assert.equal(paginate(items, 3, 20).pageCount, 5);
  assert.equal(paginate(items, 7, 5).pageCount, 20);
});
test('pagination clamps page and handles empty data and invalid size', () => {
  assert.equal(paginate(items, 101).page, 10);
  assert.equal(paginate(items, -20).page, 1);
  assert.deepEqual(paginate([], 1), { items: [], page: 1, pageSize: 10, pageCount: 1, total: 0, start: 0, end: 0 });
  assert.throws(() => paginate(items, 1, 0), TypeError);
});
test('pagination tokens include current and boundary pages', () => {
  assert.deepEqual(paginationTokens(1, 10), [1, 2, 3, 4, 5, 'end-gap', 10]);
  assert.deepEqual(paginationTokens(6, 12), [1, 'start-gap', 5, 6, 7, 'end-gap', 12]);
  assert.deepEqual(paginationTokens(10, 10), [1, 'start-gap', 6, 7, 8, 9, 10]);
  assert.deepEqual(paginationTokens(3, 5), [1, 2, 3, 4, 5]);
});
test('pagination shows every page through seven and switches gaps at the boundaries', () => {
  assert.deepEqual(paginationTokens(4, 7), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(paginationTokens(4, 8), [1, 2, 3, 4, 5, 'end-gap', 8]);
  assert.deepEqual(paginationTokens(5, 8), [1, 'start-gap', 4, 5, 6, 7, 8]);
  assert.deepEqual(paginationTokens(5, 9), [1, 'start-gap', 4, 5, 6, 'end-gap', 9]);
  assert.throws(() => paginationTokens(1, 0), TypeError);
  assert.throws(() => paginationTokens(1.5, 10), TypeError);
});

test('page slices cover each record once, including a partial final page', () => {
  const records = items.slice(0, 97);
  for (const size of [5, 10, 20]) {
    const last = paginate(records, 100, size);
    assert.equal(last.start, 97 - (97 % size) + 1);
    assert.equal(last.end, 97);
    const pages = Array.from({ length: last.pageCount }, (_, i) => paginate(records, i + 1, size));
    assert.deepEqual(pages.flatMap(result => result.items), records);
  }
});

test('mounted controls use the clamped page for current, previous and next', () => {
  const children = [];
  const nav = {
    ownerDocument: { createElement: () => Object.assign(new EventTarget(), {
      dataset: {}, setAttribute(name, value) { this[name] = value; }
    }) },
    contains: () => false,
    append: child => children.push(child),
    replaceChildren: () => { children.length = 0; }
  };
  const current = () => children.filter(child => child['aria-current'] === 'page').map(child => child.textContent);
  const changes = [];
  const pager = mountPagination(nav, { page: 0, pageCount: 20, onChange: page => changes.push(page) });
  assert.deepEqual(current(), ['1']);
  assert.ok(children[0].disabled);
  children.at(-1).dispatchEvent(new Event('click'));
  pager.update({ page: 20, pageCount: 5 });
  assert.deepEqual(current(), ['5']);
  assert.ok(children.at(-1).disabled);
  children[0].dispatchEvent(new Event('click'));
  assert.deepEqual(changes, [2, 4]);
  pager.update(paginate([], 20, 10));
  assert.deepEqual(current(), ['1']);
  assert.ok(children[0].disabled && children.at(-1).disabled);
  pager.destroy();
  assert.equal(children.length, 0);
});

test('themes are scoped and the default is light', () => {
  const mock = () => ({ classList: new Set(), dataset: {} });
  const a = mock(), b = mock();
  setTheme(a);
  setTheme(b, 'dark');
  assert.equal(a.dataset.theme, 'light');
  assert.equal(b.dataset.theme, 'dark');
  assert.ok(a.classList.has('ds-root'));
  assert.throws(() => setTheme(a, '<script>'), TypeError);
});
test('file constraints reject oversized and unsupported selections', () => {
  assert.equal(validateFiles([{ name: 'good.png', type: 'image/png', size: 10 }], { maxBytes: 20, types: ['image/png'] }).length, 0);
  assert.equal(validateFiles([{ name: 'bad.exe', type: 'application/octet-stream', size: 99 }], { maxBytes: 20, types: ['image/png'] }).length, 2);
});
test('file size limit is inclusive and MIME types require exact matches', () => {
  const options = { types: 'image/png' };
  const file = { name: 'sample.png', type: 'image/png', size: 5 * 1024 * 1024 };
  assert.deepEqual(validateFiles([], options), []);
  assert.deepEqual(validateFiles([file], options), []);
  assert.equal(validateFiles([{ ...file, size: file.size + 1 }], options).length, 1);
  for (const type of ['', 'image', 'image/jpeg']) {
    assert.equal(validateFiles([{ ...file, type }], options).length, 1);
  }
});

test('file selection preserves errors on cancelled reset and clears them after reset', async () => {
  const input = Object.assign(new EventTarget(), {
    form: new EventTarget(), files: [{ name: '<sample>.txt', size: 1, type: 'text/plain' }],
    setCustomValidity(message) { this.message = message; },
    getAttribute(name) { return this[name] ?? null; },
    setAttribute(name, value) { this[name] = value; },
    removeAttribute(name) { delete this[name]; }
  });
  const status = {};
  const destroy = enhanceFileInput(input, status, { types: ['image/png'] });
  input.dispatchEvent(new Event('change'));
  input.form.addEventListener('reset', event => event.preventDefault(), { once: true });
  input.form.dispatchEvent(new Event('reset', { cancelable: true }));
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.match(status.textContent, /<sample>\.txt: file type/);
  assert.equal(input.message, status.textContent);
  assert.equal(input['aria-invalid'], 'true');
  input.form.dispatchEvent(new Event('reset'));
  input.files = [];
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(input.message, '');
  assert.equal(status.textContent, 'No file selected.');
  assert.equal(input.getAttribute('aria-invalid'), null);
  destroy();
});

test('iframe allowlist denies untrusted origins, credentials and active schemes', () => {
  const origins = ['https://example.test'];
  assert.equal(approvedFrameUrl('/safe', origins, 'https://example.test/'), 'https://example.test/safe');
  for (const url of ['https://evil.test/', 'https://example.test.evil.test/', 'javascript:alert(1)', 'data:text/html,hi', 'https://user:pass@example.test/']) assert.throws(() => approvedFrameUrl(url, origins, 'https://example.test/'), TypeError);
  assert.throws(() => approvedFrameUrl('https://example.test/', [], 'https://example.test/'), TypeError);
  assert.throws(() => approvedFrameUrl('https://example.test/', 'https://example.test.invalid'), TypeError);
  assert.throws(() => approvedFrameUrl('https://example.test/'), TypeError);
  for (const src of [undefined, null, '', '  ', '//other.test', 'https://example.test:444', 'https://example.test.', 'https://sub.example.test', 'blob:https://example.test/id']) {
    assert.throws(() => approvedFrameUrl(src, origins, 'https://example.test/'), TypeError);
  }
  assert.throws(() => approvedFrameUrl('http://example.test/', ['http://example.test']), TypeError);
});

test('local frame requires a title, an approved origin and a fully restricted sandbox', () => {
  const origin = 'http://127.0.0.1:4173';
  const doc = { baseURI: origin + '/demo/', createElement: () => ({ setAttribute(key, value) { this[key] = value; } }) };
  const options = { src: './media/frame.html', title: 'Local content', allowedOrigins: [origin] };
  assert.throws(() => createSafeFrame(doc, { ...options, title: ' ' }), TypeError);
  assert.throws(() => createSafeFrame(doc, { ...options, allowedOrigins: [] }), TypeError);
  const frame = createSafeFrame(doc, options);
  assert.equal(frame.src, origin + '/demo/media/frame.html');
  assert.equal(frame.title, options.title);
  assert.equal(frame.sandbox, '');
  assert.equal(frame.referrerPolicy, 'no-referrer');
});

function luminance(hex) {
  const value = hex.slice(1);
  const expanded = value.length === 3 ? value.split('').map(c => c+c).join('') : value;
  const [r,g,b] = expanded.match(/../g).map(c => {
    const n = parseInt(c, 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126*r + 0.7152*g + 0.0722*b;
}
function contrast(a,b) { const values = [luminance(a),luminance(b)].sort((x,y) => y-x); return (values[0]+0.05)/(values[1]+0.05); }
const source = readFileSync(new URL('../src/styles/_tokens.scss', import.meta.url), 'utf8');
test('hero text and focus contrast survive light and dark imagery', () => {
  const overlay = Object.fromEntries([...source.matchAll(/--ds-hero-overlay-(\w+):\s*(#[\da-f]+);/gi)]
    .map(match => [match[1], match[2]]));
  const [red, green, blue, alpha] = overlay.scrim.slice(1).match(/../g).map(hex => parseInt(hex, 16));
  for (const image of [0, 255]) {
    const background = '#' + [red, green, blue].map(channel =>
      Math.round(image + (channel - image) * alpha / 255).toString(16).padStart(2, '0')
    ).join('');
    assert.ok(contrast(overlay.text, background) >= 4.5);
    assert.ok(contrast(overlay.focus, background) >= 3);
  }
});

test('foundations and components use declared design tokens', () => {
  const declared = new Set([...source.matchAll(/(--ds-[\w-]+):/g)].map(match => match[1]));
  for (const file of ['tokens', 'foundations', 'components']) {
    const styles = readFileSync(new URL('../src/styles/_' + file + '.scss', import.meta.url), 'utf8');
    if (file !== 'tokens') assert.doesNotMatch(styles, /#[\da-f]{3,8}\b/i);
    for (const [, name] of styles.matchAll(/var\((--ds-[\w-]+)/g)) {
      assert.ok(declared.has(name), 'Missing token ' + name);
    }
  }
});
test('shared scales preserve public defaults and respect reduced motion', () => {
  const [defaults, reduced] = source.split('@media (prefers-reduced-motion: reduce)');
  for (const [name, value] of Object.entries({ space: '1rem', radius: '.75rem', motion: '160ms' })) {
    assert.ok(defaults.includes('--ds-' + name + ': ' + value + ';'));
  }
  for (const duration of ['motion', 'motion-enter', 'motion-spin']) {
    assert.ok(reduced.includes('--ds-' + duration + ': 0ms;'));
  }
});
for (const theme of ['light','dark']) {
  const body = source.match(new RegExp('@mixin ' + theme + ' \\{([\\s\\S]*?)\\n\\}'))[1];
  const tokens = Object.fromEntries([...body.matchAll(/--ds-([\w-]+):\s*(#[\da-f]{3,6});/gi)].map(m => [m[1], m[2]]));
  test(theme + ' theme essential WCAG contrast pairs', () => {
    for (const background of ['bg','surface','raised']) {
      for (const foreground of ['text','muted','secondary','danger','success','warning']) {
        assert.ok(contrast(tokens[foreground], tokens[background]) >= 4.5, foreground + ' on ' + background + ': ' + contrast(tokens[foreground], tokens[background]).toFixed(2));
      }
      for (const foreground of ['control-border','focus']) assert.ok(contrast(tokens[foreground],tokens[background]) >= 3, foreground + ' on ' + background);
    }
    assert.ok(contrast(tokens.primary,tokens['on-primary']) >= 4.5, 'Primary button');
    assert.ok(contrast(tokens.danger,tokens['on-danger']) >= 4.5, 'Destructive button');
    assert.ok(contrast(tokens.primary,tokens.bg) >= 4.5, 'Selected feedback tab');
  });
}
