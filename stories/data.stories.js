import { example, option, text } from './example.js';
import { mountPagination } from '../src/index.js';

export default { title: 'Data/Table and pagination', tags: ['autodocs'] };

export const TablePagination = example('Table & pagination', 'Search all 100 synthetic rows by ID, project, type or status. Filtering and page-size changes return to page one.', {
  caption: option('Sample projects', 'Visible table caption.'),
  search: option('', 'Initial case-insensitive search. Clear to restore all projects.'),
  pageSize: option(10, 'Rows per page.', [5, 10, 20])
}, (root, args) => {
  text(root, 'caption', args.caption);
  const search = root.querySelector('input');
  search.defaultValue = args.search;
  const select = root.querySelector('select');
  for (const opt of select.options) opt.defaultSelected = Number(opt.value) === Number(args.pageSize);
  select.dispatchEvent(new Event('change'));
});

export const Pagination = example('Pagination', 'Use mountPagination with a page count and onChange callback. Call update after changing pages and destroy on removal.', {
  label: option('Project pagination', 'Navigation landmark name.'),
  page: option(1, 'Initial page, clamped to the available range.'),
  count: option(10, 'Total pages, at least one.')
}, (root, args) => {
  const nav = document.createElement('nav');
  nav.className = 'ds-pagination';
  nav.setAttribute('aria-label', args.label || 'Pagination');
  root.append(nav);
  const pageCount = Math.max(1, Math.trunc(args.count) || 1);
  const pager = mountPagination(nav, {
    page: Math.trunc(args.page) || 1, pageCount,
    onChange: page => pager.update({ page, pageCount })
  });
  return pager.destroy;
}, () => document.createElement('div'));
