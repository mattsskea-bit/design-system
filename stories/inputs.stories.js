import { inputs } from '../demo/catalog.js';
import { example, option, disabled } from './example.js';

export default { title: 'Forms/Inputs', tags: ['autodocs'] };

function input(type, label, value = '', placeholder = '') {
  const textual = ['text', 'tel', 'email', 'password', 'url', 'search', 'number'].includes(type);
  const optional = !['range', 'color'].includes(type);
  return example(label, 'Native ' + type + ' input. Use synthetic values. Leaving the field checks browser constraints.', {
    label: option(label, 'Visible accessible label.'),
    ...(textual && { placeholder: option(placeholder, 'Example shown while empty.') }),
    value: option(value, 'Initial value in the native input format.'),
    ...(optional && {
      required: option(['text', 'email', 'password'].includes(type), 'Require a non-empty value.'),
      readOnly: option(false, 'Allow focus without editing.'),
      invalid: option(false, 'Show a validation example until the next edit.')
    }),
    disabled
  }, (root, args) => {
    const field = root.querySelector('input');
    root.querySelector('label').textContent = args.label || label;
    if (textual) field.placeholder = args.placeholder;
    field.defaultValue = args.value;
    field.disabled = args.disabled;
    field.required = !!args.required && !args.readOnly;
    field.readOnly = !!args.readOnly;
    const hint = root.querySelector('.ds-field__hint');
    if (type === 'text') hint.textContent = field.required ? 'Required' : 'Optional';
    if (args.invalid && field.willValidate) {
      field.setCustomValidity('Check this value and try again.');
      field.addEventListener('input', () => field.setCustomValidity(''), { once: true, capture: true });
      field.checkValidity();
    }
  }, () => inputs(type));
}

export const Text = input('text', 'Full name', '', 'Example name');
export const Email = input('email', 'Email address', '', 'name@example.com');
export const Password = input('password', 'Password');
export const Telephone = input('tel', 'Telephone', '', '+45 12 34 56 78');
export const Website = input('url', 'Website', '', 'https://example.com');
export const Search = input('search', 'Search', '', 'Find a component');
export const NumberInput = input('number', 'Number', '10');
export const DateInput = input('date', 'Date');
export const Time = input('time', 'Time');
export const DateTime = input('datetime-local', 'Date and time');
export const Month = input('month', 'Month');
export const Week = input('week', 'Week');
export const Colour = input('color', 'Colour', '#087e68');
export const Range = input('range', 'Range', '50');
