import '../src/styles/index.scss';
import '../demo/demo.css';
export default {
  initialGlobals: { theme: 'light' },
  globalTypes: {
    theme: { description: 'Default preview theme', toolbar: { title: 'Theme', icon: 'paintbrush', items: [{ value: 'light', title: 'Nordic Teal — light' }, { value: 'dark', title: 'Midnight Teal — dark' }], dynamicTitle: true } }
  },
  parameters: {
    layout: 'fullscreen',
    a11y: { context: '#storybook-root', test: 'error' },
    viewport: { options: {
      phone: { name: 'Phone · 375px', styles: { width: '375px', height: '812px' } },
      tablet: { name: 'Tablet · 768px', styles: { width: '768px', height: '1024px' } },
      desktop: { name: 'Desktop · 1440px', styles: { width: '1440px', height: '900px' } }
    } }
  }
};
