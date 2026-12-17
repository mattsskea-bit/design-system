import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'MSS Design System',
    brandImage: './media/modular.svg#animate',
    brandUrl: './',
    brandTarget: '_self'
  })
});
