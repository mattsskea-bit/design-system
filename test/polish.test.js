import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enhanceBurger, enhanceDialog, validateFiles } from '../src/index.js';
import { configureProgress, projectPage } from '../demo/catalog.js';

test('burger keeps expanded state, Escape focus and cleanup local', () => {
  const media = Object.assign(new EventTarget(), { matches: false });
  const button = Object.assign(new EventTarget(), {
    setAttribute(key, value) { this[key] = value; },
    focus() { this.focused = true; }
  });
  const nav = {};
  const root = Object.assign(new EventTarget(), {
    dataset: {}, ownerDocument: { defaultView: { matchMedia: () => media } },
    querySelector: selector => selector === 'nav' ? nav : button
  });
  const cleanup = enhanceBurger(root);
  assert.equal(nav.hidden, true);
  button.dispatchEvent(new Event('click'));
  assert.equal(button['aria-expanded'], 'true');
  root.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' }));
  assert.equal(button.focused, true);
  assert.equal(button['aria-expanded'], 'false');
  cleanup();
  button.dispatchEvent(new Event('click'));
  assert.equal(nav.hidden, false);
  assert.equal(root.dataset.enhanced, undefined);
});

test('project search filters all rows before slicing and handles clearing and no matches', () => {
  const records = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1, title: 'Project ' + (i + 1), status: i % 4 ? 'Published' : 'Draft'
  }));
  const result = projectPage(records, ' DRAFT ', 3, 10);
  assert.deepEqual(result.items.map(item => item.id), [81, 85, 89, 93, 97]);
  assert.equal(result.total, 25);
  assert.equal(projectPage(records, 'Project 100', 1, 5).items[0].id, 100);
  assert.equal(projectPage(records, 'missing', 1, 20).total, 0);
  assert.equal(projectPage(records, '', 1, 20).total, 100);
});

test('multiple selection checks each MIME type and size independently', () => {
  const limit = 5 * 1024 * 1024;
  const good = { name: 'first.pdf', type: 'application/pdf', size: limit };
  const options = { types: ['application/pdf', 'image/png', 'image/jpeg'] };
  assert.deepEqual(validateFiles([good, { ...good, name: 'second.png', type: 'image/png' }], options), []);
  const errors = validateFiles([good, { ...good, name: 'large.pdf', size: limit + 1 },
    { ...good, name: 'wrong.txt', type: 'text/plain' }], options);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /large.pdf/);
  assert.match(errors[1], /wrong.txt/);
});

test('progress removes value for indeterminate mode and bounds known values', () => {
  const bar = { removeAttribute(name) { delete this[name]; } };
  const caption = {};
  configureProgress(bar, caption, 'Example', 130, false);
  assert.equal(bar.value, 100);
  configureProgress(bar, caption, 'Processing', 72, true);
  assert.equal('value' in bar, false);
  assert.equal(caption.textContent, 'Processing');
  configureProgress(bar, caption, 'Example', 0, false);
  assert.equal(bar.value, 0);
});

test('dialog dismisses only a backdrop press and release and detaches listeners', () => {
  const trigger = Object.assign(new EventTarget(), { focus() {} });
  const dialog = Object.assign(new EventTarget(), {
    showModal() { this.open = true; },
    close() { this.open = false; },
    closest: () => null,
    getBoundingClientRect: () => ({ top: 10, left: 10, bottom: 90, right: 90 })
  });
  const cleanup = enhanceDialog(trigger, dialog);
  function press(start, end) {
    for (const [type, x] of [['pointerdown', start], ['click', end]]) {
      dialog.dispatchEvent(Object.assign(new Event(type), { clientX: x, clientY: 50 }));
    }
  }
  trigger.dispatchEvent(new Event('click'));
  press(50, 50);
  press(50, 2);
  assert.equal(dialog.open, true);
  press(2, 2);
  assert.equal(dialog.open, false);
  trigger.dispatchEvent(new Event('click'));
  cleanup();
  trigger.dispatchEvent(new Event('click'));
  assert.equal(dialog.open, false);
  dialog.showModal();
  press(2, 2);
  assert.equal(dialog.open, true);
});
