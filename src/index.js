/** Framework-independent, opt-in behaviours. No DOM access on import. */
export function setTheme(root, theme = 'light') {
  if (!['light', 'dark', 'system'].includes(theme)) throw new TypeError('Unknown theme');
  root.classList.add('ds-root');
  root.dataset.theme = theme;
}

export function enhanceThemeToggle(root, input) {
  input.checked = root.dataset.theme === 'dark';
  const handler = () => setTheme(root, input.checked ? 'dark' : 'light');
  input.addEventListener('change', handler);
  return () => input.removeEventListener('change', handler);
}

/** Opt in to one viewport entrance per mounted hero. */
export function enhanceHero(hero) {
  const view = hero.ownerDocument.defaultView;
  if (!view?.IntersectionObserver || !hero.classList.contains('ds-hero--animate')) return () => {};
  const finish = () => {
    delete hero.dataset.entering;
    hero.removeEventListener('animationend', finish);
    hero.removeEventListener('animationcancel', finish);
  };
  let pending = true;
  const observer = new view.IntersectionObserver(entries => {
    if (!pending || !entries.some(entry => entry.isIntersecting)) return;
    pending = false;
    observer.disconnect();
    if (view.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    hero.addEventListener('animationend', finish);
    hero.addEventListener('animationcancel', finish);
    hero.dataset.entering = '';
  });
  observer.observe(hero);
  return () => { pending = false; observer.disconnect(); finish(); };
}

export function enhanceHeader(header) {
  const button = header.querySelector('.ds-header__toggle');
  const nav = header.querySelector('.ds-header__nav');
  if (!button || !nav) throw new TypeError('Header requires toggle and navigation');
  return enhanceBurger(header, button, nav);
}

export function enhanceBurger(root, button = root.querySelector('.ds-burger'), nav = root.querySelector('nav')) {
  if (!button || !nav) throw new TypeError('Burger requires a toggle and navigation');
  const media = root.ownerDocument.defaultView.matchMedia('(min-width: 48rem)');
  let expanded = false;
  function sync() {
    nav.hidden = !media.matches && !expanded;
    button.setAttribute('aria-expanded', String(!nav.hidden));
  }
  function toggle() { expanded = !expanded; sync(); }
  function resize() {
    const active = root.ownerDocument.activeElement;
    expanded = false;
    sync();
    if (!media.matches && nav.contains(active)) button.focus();
    if (media.matches && active === button) nav.querySelector('a[href]')?.focus();
  }
  function escape(event) {
    if (event.key === 'Escape' && !media.matches && expanded) {
      expanded = false;
      sync();
      button.focus();
    }
  }
  root.dataset.enhanced = '';
  button.addEventListener('click', toggle);
  root.addEventListener('keydown', escape);
  media.addEventListener('change', resize);
  sync();
  return () => {
    button.removeEventListener('click', toggle);
    root.removeEventListener('keydown', escape);
    media.removeEventListener('change', resize);
    delete root.dataset.enhanced;
    nav.hidden = false;
    button.setAttribute('aria-expanded', 'true');
  };
}

/** Uses native constraints. Server validation is still required for submitted data. */
export function enhanceField(control, error) {
  const previous = control.getAttribute('aria-describedby');
  const previousInvalid = control.getAttribute('aria-invalid');
  if (!error.id) throw new TypeError('Error element requires a unique id');
  control.setAttribute('aria-describedby', [...new Set([...(previous || '').split(/\s+/).filter(Boolean), error.id])].join(' '));
  let touched = false;
  let destroyed = false;
  let fading;
  function clearError() {
    if (!error.hidden && error.textContent && error.animate && control.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      fading?.remove();
      const copy = error.cloneNode(true);
      copy.removeAttribute('id');
      copy.removeAttribute('aria-live');
      copy.setAttribute('aria-hidden', 'true');
      copy.classList.add('ds-field__error--leaving');
      error.after(copy);
      fading = copy;
      Promise.allSettled(copy.getAnimations().map(animation => animation.finished)).then(() => copy.remove());
    }
    error.hidden = true;
    error.textContent = '';
  }
  function validate() {
    touched = true;
    const invalid = control.willValidate && !control.validity.valid;
    control.setAttribute('aria-invalid', String(invalid));
    if (invalid) {
      fading?.remove();
      error.hidden = false;
      if (error.textContent !== control.validationMessage) error.textContent = control.validationMessage;
    } else clearError();
    return !invalid;
  }
  function onInput() { if (touched) validate(); }
  function reset(event) {
    // Native clicks can run microtasks between listeners. Wait for cancellation.
    setTimeout(() => {
      if (event.defaultPrevented || destroyed) return;
      touched = false;
      fading?.remove();
      control.removeAttribute('aria-invalid');
      error.hidden = true;
      error.textContent = '';
    });
  }
  control.addEventListener('blur', validate);
  control.addEventListener('input', onInput);
  control.addEventListener('invalid', validate);
  const form = control.form;
  form?.addEventListener('reset', reset);
  return { validate, destroy() {
    destroyed = true;
    fading?.remove();
    control.removeEventListener('blur', validate);
    control.removeEventListener('input', onInput);
    control.removeEventListener('invalid', validate);
    form?.removeEventListener('reset', reset);
    if (previous === null) control.removeAttribute('aria-describedby');
    else control.setAttribute('aria-describedby', previous);
    if (previousInvalid === null) control.removeAttribute('aria-invalid');
    else control.setAttribute('aria-invalid', previousInvalid);
  } };
}

export function enhanceTabs(root) {
  const tablist = root.querySelector('[role="tablist"]');
  if (!tablist) throw new TypeError('Tablist required');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => Array.from(root.querySelectorAll('[role="tabpanel"]')).find(panel => panel.id === tab.getAttribute('aria-controls')));
  if (!tabs.length || panels.some(panel => !panel)) throw new TypeError('Tabs must reference their panels');
  const controller = new AbortController();
  const options = { signal: controller.signal };
  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i), options);
    tab.addEventListener('keydown', event => {
      const rtl = root.ownerDocument.defaultView.getComputedStyle(tablist).direction === 'rtl';
      const next = { ArrowRight: (i + (rtl ? -1 : 1) + tabs.length) % tabs.length, ArrowLeft: (i + (rtl ? 1 : -1) + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
      if (next !== undefined) { event.preventDefault(); select(next, true); }
    }, options);
  });
  select(Math.max(0, tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true')));
  return () => controller.abort();
}

export function enhanceDialog(opener, dialog) {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let backdropPress = false;
  opener.addEventListener('click', () => {
    backdropPress = false;
    if (dialog.open) return;
    // Let the native dialog restore focus even when a pointer click didn't focus the trigger.
    opener.focus({ preventScroll: true });
    dialog.showModal();
    if (dialog.scrollHeight > dialog.clientHeight) {
      dialog.focus();
      dialog.scrollTop = 0;
    }
  }, options);
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab' || event.defaultPrevented || !dialog.matches(':modal')) return;
    const stops = Array.from(dialog.querySelectorAll('button, input, select, textarea, a[href], summary, [tabindex], [contenteditable]'))
      .filter(el => el.tabIndex >= 0 && !el.matches(':disabled') && !el.closest('[inert]') &&
        el.getClientRects().length && dialog.ownerDocument.defaultView.getComputedStyle(el).visibility === 'visible');
    const first = stops[0];
    const last = stops.at(-1);
    if (!first || event.target === dialog || event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  }, options);
  function outside(event) {
    if (event.target !== dialog) return false;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
  }
  dialog.addEventListener('pointerdown', event => { backdropPress = outside(event); }, options);
  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-ds-close]') || (backdropPress && outside(event))) dialog.close();
    backdropPress = false;
  }, options);
  return () => { if (dialog.open) dialog.close(); controller.abort(); };
}

export function paginate(items, page = 1, pageSize = 10) {
  if (!Array.isArray(items) || !Number.isSafeInteger(pageSize) || pageSize < 1) throw new TypeError('Items array and positive integer page size required');
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.max(1, Math.min(pageCount, Number.isFinite(page) ? Math.trunc(page) : 1));
  const start = (currentPage - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), page: currentPage, pageSize, pageCount, total, start: total ? start + 1 : 0, end: Math.min(start + pageSize, total) };
}

function boundedPage(page, pageCount) {
  if (!Number.isSafeInteger(pageCount) || pageCount < 1 || !Number.isSafeInteger(page)) throw new TypeError('Invalid pagination values');
  return Math.min(pageCount, Math.max(1, page));
}

export function paginationTokens(page, pageCount) {
  return pageTokens(boundedPage(page, pageCount), pageCount);
}

function pageTokens(page, pageCount) {
  const pages = Array.from({ length: Math.min(pageCount, 7) }, (_, i) => i + 1);
  if (pageCount <= 7) return pages;
  if (page <= 4) return [1, 2, 3, 4, 5, 'end-gap', pageCount];
  if (page >= pageCount - 3) return [1, 'start-gap', pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount];
  return [1, 'start-gap', page - 1, page, page + 1, 'end-gap', pageCount];
}

/** Replaces only the pagination nav contents. The caller owns table rendering. */
export function mountPagination(nav, { page = 1, pageCount = 1, onChange = () => {} } = {}) {
  const doc = nav.ownerDocument;
  let state = { page, pageCount };
  function render(next = state, focusKey) {
    state = { page: boundedPage(next.page, next.pageCount), pageCount: next.pageCount };
    const tokens = pageTokens(state.page, state.pageCount);
    nav.replaceChildren();
    function button(label, destination, key, disabled = false, current = false) {
      const el = doc.createElement('button');
      el.type = 'button';
      el.className = 'ds-button ds-button--neutral ds-pagination__page';
      el.textContent = label;
      el.dataset.pageKey = String(key);
      el.disabled = disabled;
      if (typeof key === 'number') el.setAttribute('aria-label', 'Page ' + key);
      if (current) el.setAttribute('aria-current', 'page');
      el.addEventListener('click', () => onChange(destination));
      nav.append(el);
    }
    button('Previous', state.page - 1, 'prev', state.page <= 1);
    for (const token of tokens) {
      if (typeof token === 'number') button(String(token), token, token, false, token === state.page);
      else {
        const ellipsis = doc.createElement('span');
        ellipsis.textContent = '…';
        ellipsis.setAttribute('aria-hidden', 'true');
        nav.append(ellipsis);
      }
    }
    button('Next', state.page + 1, 'next', state.page >= state.pageCount);
    if (focusKey !== undefined) {
      const buttons = Array.from(nav.querySelectorAll('button'));
      (buttons.find(el => el.dataset.pageKey === focusKey && !el.disabled) || buttons.find(el => el.getAttribute('aria-current') === 'page'))?.focus();
    }
  }
  render();
  return {
    update(next) {
      const focused = nav.contains(doc.activeElement) ? doc.activeElement.dataset.pageKey : undefined;
      render(next, focused);
    },
    destroy() { nav.replaceChildren(); }
  };
}

export function validateFiles(files, { maxBytes = 5 * 1024 * 1024, types = [] } = {}) {
  const acceptedTypes = typeof types === 'string' ? [types] : types;
  return Array.from(files).flatMap(file => {
    const errors = [];
    if (file.size > maxBytes) errors.push(file.name + ': exceeds the file size limit.');
    if (acceptedTypes.length && (!file.type || !acceptedTypes.includes(file.type))) errors.push(file.name + ': file type is not accepted.');
    return errors;
  });
}
export function enhanceFileInput(input, status, options) {
  const previousInvalid = input.getAttribute('aria-invalid');
  let destroyed = false;
  function change() {
    const files = Array.from(input.files || []);
    const errors = validateFiles(files, options);
    input.setCustomValidity(errors.join(' '));
    input.setAttribute('aria-invalid', String(errors.length > 0));
    status.textContent = errors.length ? errors.join(' ') : files.length ? files.map(file => file.name).join(', ') : 'No file selected.';
  }
  function reset(event) {
    // Wait for native reset and any cancellation by later listeners.
    setTimeout(() => {
      if (destroyed || event.defaultPrevented || input.files.length) return;
      input.setCustomValidity('');
      input.removeAttribute('aria-invalid');
      status.textContent = 'No file selected.';
    });
  }
  input.addEventListener('change', change);
  const form = input.form;
  form?.addEventListener('reset', reset);
  return () => {
    destroyed = true;
    input.removeEventListener('change', change);
    form?.removeEventListener('reset', reset);
    input.setCustomValidity('');
    if (previousInvalid === null) input.removeAttribute('aria-invalid');
    else input.setAttribute('aria-invalid', previousInvalid);
  };
}

/** Deny by default. Allowlist exact trusted origins; do not enable scripts or same-origin privileges. */
export function approvedFrameUrl(src, allowedOrigins = [], base) {
  if (src instanceof URL) src = src.href;
  if (typeof src !== 'string' || !src.trim() || !Array.isArray(allowedOrigins)) throw new TypeError('Unapproved iframe URL');
  const url = new URL(src, base);
  const localHttp = url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if ((url.protocol !== 'https:' && !localHttp) || url.username || url.password || !allowedOrigins.includes(url.origin)) throw new TypeError('Unapproved iframe URL');
  return url.href;
}
export function createSafeFrame(doc, { src, title, allowedOrigins = [] }) {
  if (typeof title !== 'string' || !title.trim()) throw new TypeError('Iframe title required');
  const frame = doc.createElement('iframe');
  frame.title = title;
  frame.className = 'ds-frame';
  frame.setAttribute('sandbox', '');
  frame.referrerPolicy = 'no-referrer';
  frame.loading = 'lazy';
  frame.src = approvedFrameUrl(src, allowedOrigins, doc.baseURI);
  return frame;
}
