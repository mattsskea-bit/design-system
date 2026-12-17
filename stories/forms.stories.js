import { configureProgress } from '../demo/catalog.js';
import { example, option, options, text, disabled } from './example.js';

export default { title: 'Forms/Controls', tags: ['autodocs'] };

const colours = ['primary', 'secondary', 'submit', 'cancel', 'neutral', 'danger', 'text', 'icon'];
export const Button = example('Buttons', 'Submit uses native submit semantics. Icon buttons use the label as their accessible name.', {
  colour: option('primary', 'Existing visual variant. Danger is destructive.', colours),
  label: option('Continue', 'Button text or accessible icon name.'),
  size: option('medium', 'Control padding and type size.', ['small', 'medium', 'large']),
  disabled, loading: option(false, 'Show a spinner and prevent repeat activation.')
}, (root, args) => {
  const variant = colours.includes(args.colour) ? args.colour : 'primary';
  const button = root.querySelector('.ds-button--' + variant);
  root.querySelector('.ds-cluster').replaceChildren(button);
  const label = args.label || 'Continue';
  if (variant === 'icon') button.setAttribute('aria-label', label);
  else button.textContent = label;
  if (['small', 'large'].includes(args.size)) button.classList.add('ds-button--' + args.size);
  button.disabled = args.disabled || args.loading;
  if (args.loading) {
    button.setAttribute('aria-busy', 'true');
    const spinner = document.createElement('span');
    spinner.className = 'ds-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    if (variant === 'icon') button.replaceChildren(spinner);
    else button.prepend(spinner);
  }
});

export const Textarea = example('Textarea', 'Multiline input with native 200-character limit and live counter.', {
  label: option('Project description', 'Visible field label.'),
  placeholder: option('Describe the project', 'Hint while empty.'),
  content: option('', 'Initial text, limited to 200 characters.'),
  required: option(true, 'Require a description.'), disabled,
  readOnly: option(false, 'Prevent editing.')
}, (root, args) => {
  text(root, 'label', args.label);
  const area = root.querySelector('textarea');
  area.placeholder = args.placeholder;
  area.defaultValue = args.content.slice(0, area.maxLength);
  area.required = args.required && !args.readOnly;
  area.disabled = args.disabled;
  area.readOnly = args.readOnly;
  area.dispatchEvent(new Event('input'));
});

export const Select = example('Select', 'Choose one option using the native picker.', {
  label: option('Project type', 'Visible field label.'),
  options: option('Website, CMS, Application', 'Comma-separated option names.'),
  selection: option('Website', 'Initial option name. Falls back to the first option.'), disabled
}, (root, args) => {
  text(root, 'label', args.label);
  const select = root.querySelector('select');
  const names = options(args.options);
  const index = Math.max(0, names.indexOf(args.selection));
  select.replaceChildren(...names.map((name, i) => new Option(name, name, i === index, i === index)));
  select.disabled = args.disabled;
});

function choices(radio) {
  return example('Checkbox & radio', radio ? 'One choice per named radio group.' : 'Independent checkboxes with a shared legend.', {
    label: option(radio ? 'Delivery' : 'Notifications', 'Group legend.'),
    options: option(radio ? 'Email, In-app' : 'Product updates, Weekly digest', 'Comma-separated option names.'),
    selection: option(radio ? 'Email' : 'Product updates', 'Initial option name(s), separated by commas. Radios use the first.'),
    disabled
  }, (root, args) => {
    const group = root.querySelectorAll('fieldset')[radio ? 1 : 0];
    const sample = group.querySelector('label');
    const legend = group.querySelector('legend');
    legend.textContent = args.label || legend.textContent;
    const selected = options(args.selection);
    const names = options(args.options);
    group.replaceChildren(legend, ...names.map((name, i) => {
      const label = sample.cloneNode(true);
      const input = label.querySelector('input');
      input.value = name;
      input.defaultChecked = radio ? i === names.indexOf(selected[0]) : selected.includes(name);
      input.disabled = args.disabled;
      label.replaceChildren(input, ' ' + name);
      return label;
    }));
    root.firstElementChild.replaceChildren(group);
  });
}
export const Checkboxes = choices(false);
export const Radios = choices(true);
export const Switch = example('Switch dial', 'Native checkbox with switch semantics. Press Space to toggle.', {
  label: option('Notifications', 'Visible switch name.'), checked: option(true, 'Initial on/off state.'), disabled
}, (root, args) => {
  const label = root.querySelector('label');
  const input = label.querySelector('input');
  input.defaultChecked = args.checked;
  input.disabled = args.disabled;
  label.replaceChildren(input, ' ' + (args.label || 'Notifications'));
  root.replaceChildren(label);
});

export const Progress = example('Progress bar', 'Indeterminate progress omits the native value attribute.', {
  label: option('Project completion', 'Accessible progress label.'),
  state: option('determinate', 'Whether completion is known.', ['determinate', 'indeterminate']),
  value: option(72, 'Percentage between 0 and 100. Ignored for unknown progress.')
}, (root, args) => {
  const bar = root.querySelector('progress');
  const caption = root.querySelector('label');
  root.firstElementChild.replaceChildren(caption, bar);
  configureProgress(bar, caption, args.label || 'Progress', args.value, args.state === 'indeterminate');
});

export const Validation = example('Validation form', 'Checks required email and project name locally. No submission leaves the page.', {
  submitLabel: option('Submit', 'Submit action text.'), resetLabel: option('Reset', 'Reset action text.')
}, (root, args) => {
  text(root, '[type=submit]', args.submitLabel);
  text(root, '[type=reset]', args.resetLabel);
});

function files(multiple) {
  const label = multiple ? 'Choose documents' : 'Choose a document';
  return example(multiple ? 'Multiple files' : 'File upload', 'Local selection only. PDF, PNG or JPEG up to 5 MiB per file. No uploads or storage.', {
    label: option(label, 'File picker label.'), clearLabel: option('Clear selection', 'Clear all selected files.'), disabled
  }, (root, args) => {
    text(root, 'label', args.label);
    text(root, 'button', args.clearLabel);
    root.querySelector('input').disabled = args.disabled;
    root.querySelector('button').disabled = args.disabled;
  });
}
export const SingleFile = files(false);
export const MultipleFiles = files(true);
