import { create } from 'storybook/theming';

export function storybookTheme(name) {
  const dark = name === 'dark';
  return create({
    base: dark ? 'dark' : 'light',
    brandTitle: 'MSS Design System',
    brandImage: './media/modular.svg#animate',
    brandUrl: './',
    brandTarget: '_self',
    appBg: dark ? '#0b111c' : '#f4f7fa',
    appContentBg: dark ? '#111b2a' : '#fff',
    colorSecondary: dark ? '#54ddba' : '#087e68'
  });
}
