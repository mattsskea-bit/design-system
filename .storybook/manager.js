import { addons } from 'storybook/manager-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { storybookTheme } from './theme.js';

addons.setConfig({ theme: storybookTheme('light') });
addons.register('mss/theme', api => {
  const sync = ({ globals }) => api.setOptions({ theme: storybookTheme(globals.theme) });
  api.on(SET_GLOBALS, sync);
  api.on(GLOBALS_UPDATED, sync);
});
