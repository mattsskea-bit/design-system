import { example, option, text } from './example.js';

export default { title: 'Feedback/Components', tags: ['autodocs'] };

export const Alerts = example('Alerts', 'Persistent messages with visible severity labels and keyboard dismissal.', {
  severity: option('All', 'Show every example or one severity.', ['All', 'Information', 'Success', 'Warning', 'Error']),
  message: option('', 'Override message text. Leave empty for severity-specific examples.')
}, (root, args) => {
  root.querySelectorAll('.ds-alert').forEach(item => {
    const label = item.querySelector('strong');
    if (args.severity !== 'All' && !label.textContent.startsWith(args.severity)) item.remove();
    else if (args.message) label.parentElement.replaceChildren(label, args.message);
  });
});

export const Dialog = example('Modal dialog', 'Escape, the backdrop and the close button dismiss the modal. Cancel is the default focus for short content.', {
  trigger: option('Open dialog', 'Trigger label.'),
  title: option('Confirm changes', 'Dialog heading and accessible name.'),
  description: option('This is a native modal; Escape closes it and focus returns.', 'Dialog description.'),
  cancel: option('Cancel', 'Cancel label.'), confirm: option('Confirm', 'Confirm label.')
}, (root, args) => {
  text(root, '[aria-haspopup]', args.trigger);
  text(root, 'h2', args.title);
  text(root, 'p', args.description);
  text(root, '.ds-button--cancel', args.cancel);
  text(root, 'dialog .ds-button--primary', args.confirm);
});

export const Tabs = example('Tabs', 'Select with arrow keys, Home and End. Tab moves to the panel.', {
  active: option(1, 'Initially selected tab.', [1, 2, 3]),
  label: option('Overview', 'First tab label.'),
  panel: option('Project overview and summary.', 'First panel content.')
}, (root, args) => {
  text(root, '[role=tab]', args.label);
  text(root, '[role=tabpanel]', args.panel);
  root.querySelectorAll('[role=tab]')[args.active - 1]?.click();
});

export const Accordion = example('Accordion', 'Native details and summary. Enter and Space toggle each section.', {
  title: option('What is included?', 'First summary.'),
  answer: option('Accessible native components and shared theme tokens.', 'First section content.'),
  open: option(true, 'Initially expand the first section.')
}, (root, args) => {
  text(root, 'summary', args.title);
  text(root, 'p', args.answer);
  root.querySelector('details').open = args.open;
});
export const Spinner = example('Loading spinner', 'The text carries the loading status even with motion disabled.', {
  label: option('Loading example…', 'Live status message.')
}, (root, args) => {
  root.querySelector('[role=status]').lastChild.textContent = ' ' + (args.label || 'Loading');
});
