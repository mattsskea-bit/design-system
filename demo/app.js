import { catalog, preview } from './catalog.js';
import { enhanceThemeToggle, setTheme } from '../src/index.js';
const container = document.getElementById('catalog');
const names = { foundations: 'Foundations', navigation: 'Navigation', forms: 'Forms & inputs', content: 'Content blocks', data: 'Data display', feedback: 'Feedback & interaction' };
const groups = {};
for (const [group, title, render] of catalog) {
  if (!groups[group]) {
    const section = document.createElement('section');
    section.className = 'demo-group';
    section.id = group;
    const h = document.createElement('h2');
    h.className = 'demo-group__title';
    h.textContent = names[group];
    section.append(h);
    container.append(section);
    groups[group] = section;
  }
  const component = preview(title, render);
  component.querySelector('.demo-preview__head h2').outerHTML = '<h3></h3>';
  component.querySelector('.demo-preview__head h3').textContent = title;
  groups[group].append(component);
}
const toggle = document.getElementById('global-theme');
enhanceThemeToggle(document.documentElement, toggle);
toggle.addEventListener('change', () => {
  for (const scope of container.querySelectorAll('.demo-preview')) {
    setTheme(scope, toggle.checked ? 'dark' : 'light');
    scope.querySelector('.demo-preview__head input').checked = toggle.checked;
  }
});
