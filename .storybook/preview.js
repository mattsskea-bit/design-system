import { createElement, Fragment, useContext, useEffect, useState } from 'react';
import { DocsContainer, DocsContext, Story, Title, Unstyled } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { storybookTheme } from './theme.js';
import '../src/styles/index.scss';
import '../demo/demo.css';

function ThemedDocs({ context, children }) {
  const [name, setName] = useState(() => context.getStoryContext(context.componentStories()[0]).globals.theme);
  useEffect(() => {
    const sync = ({ globals }) => setName(globals.theme);
    context.channel.on(GLOBALS_UPDATED, sync);
    return () => context.channel.off(GLOBALS_UPDATED, sync);
  }, [context]);
  return createElement(DocsContainer, { context, theme: storybookTheme(name) }, children);
}

function DocsPage() {
  const stories = useContext(DocsContext).componentStories();
  const sections = stories.map(({ id, name, moduleExport: of }) =>
    createElement('section', { key: id },
      createElement('h2', null, name),
      createElement(Unstyled, null, createElement(Story, { of }))
    )
  );
  return createElement(Fragment, null,
    createElement(Title),
    sections
  );
}

// The HTML renderer supplies the configured DOM. Exclude the preview toolbar.
function markup(source) {
  const template = document.createElement('template');
  template.innerHTML = source;
  const content = template.content.querySelector('.demo-preview__content');
  if (!content) return source;
  const theme = content.closest('.ds-root').dataset.theme;
  return '<div class="ds-root" data-theme="' + theme + '">\n' + content.firstElementChild.innerHTML + '\n</div>';
}

export default {
  initialGlobals: { theme: 'light' },
  globalTypes: {
    theme: { description: 'Default preview theme', toolbar: { title: 'Theme', icon: 'paintbrush', items: [{ value: 'light', title: 'Nordic Teal — light' }, { value: 'dark', title: 'Midnight Teal — dark' }], dynamicTitle: true } }
  },
  parameters: {
    // The source writer cannot update factory calls. Keep edits in the live preview.
    controls: { disableSaveFromUI: true, expanded: true },
    options: { storySort: { order: ['Foundations', 'Navigation', 'Forms', 'Content', 'Data', 'Feedback'] } },
    docs: { container: ThemedDocs, page: DocsPage, codePanel: true, source: { type: 'dynamic', language: 'html', transform: markup } },
    layout: 'fullscreen',
    a11y: { context: '#storybook-root', test: 'error' },
    viewport: { options: {
      phone: { name: 'Phone · 375px', styles: { width: '375px', height: '812px' } },
      tablet: { name: 'Tablet · 768px', styles: { width: '768px', height: '1024px' } },
      desktop: { name: 'Desktop · 1440px', styles: { width: '1440px', height: '900px' } }
    } }
  }
};
