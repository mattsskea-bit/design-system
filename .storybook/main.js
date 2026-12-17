export default {
  stories: ['../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/html-vite', options: {} },
  staticDirs: [{ from: '../demo/media', to: '/media' }],
  docs: { autodocs: 'tag' }
};
