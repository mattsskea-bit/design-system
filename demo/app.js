import { catalog, preview } from './catalog.js';
import { enhanceThemeToggle, setTheme } from '../src/index.js';
const container = document.getElementById('catalog');
const names = { foundations: 'Foundations', navigation: 'Navigation', forms: 'Forms & inputs', content: 'Content blocks', data: 'Data display', feedback: 'Feedback & interaction' };
// Storybook has its own controls. In the gallery let readers select one example.
function buttonGallery(render) {
  const root = render();
  const buttons = [...root.querySelectorAll('button')];
  const label = document.createElement('label');
  label.className = 'ds-field';
  const select = document.createElement('select');
  select.className = 'ds-field__control';
  buttons.forEach(button => select.add(new Option(button.classList.contains('ds-button--icon') ? 'Icon' : button.textContent)));
  function selectExample() {
    buttons.forEach((button, index) => { button.hidden = index !== select.selectedIndex; });
    root.querySelector('[role=status]').textContent = 'Choose an action to preview its state.';
  }
  select.addEventListener('change', selectExample);
  label.append('Button variant', select);
  root.className = 'ds-stack';
  root.prepend(label);
  selectExample();
  return root;
}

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
  const component = preview(title, title === 'Buttons' ? () => buttonGallery(render) : render);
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
