import globals from 'globals';

const commonRules = {
  'no-undef': 'error',
  'no-unused-vars': ['error', { args: 'after-used', caughtErrors: 'all' }]
};

export default [
  {
    ignores: ['node_modules/**', 'dist/**', 'storybook-static/**']
  },
  {
    files: ['src/**/*.js', 'demo/**/*.js', 'stories/**/*.js', '.storybook/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser
    },
    rules: commonRules
  },
  {
    files: ['scripts/**/*.mjs', 'test/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node
    },
    rules: commonRules
  }
];
