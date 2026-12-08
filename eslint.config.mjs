/* The lint gate for src/ (1.13.1, ICOR-82). The split into modules is only safe while every name a module uses is
 * declared there or imported: a name that is neither would still run in the bundle (esbuild puts every module in one
 * scope) until the day it is renamed or moved. So no-undef and no-unused-vars carry the weight here; the globals are
 * the browser's, Obsidian's own (activeWindow, createDiv, ...) and the ICOR kit's IcorKit, which esbuild.config.mjs
 * puts at the top of main.js. */
import globals from 'globals';

export default [
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        /* Node's, on the desktop app (web pages fall back on it when there is no btoa) */
        Buffer: 'readonly',
        /* the ICOR kit, from src/icor-kit.js through the build's banner */
        IcorKit: 'readonly',
        /* the browser's own Plugin (navigator.plugins) is not Obsidian's: a module that forgets to import Plugin from
           ./obsidian.js must fail here, not pass on the DOM's name */
        Plugin: 'off',
        /* Obsidian's own globals */
        activeWindow: 'readonly', activeDocument: 'readonly', createDiv: 'readonly', createEl: 'readonly',
        createSpan: 'readonly', createFragment: 'readonly', createSvg: 'readonly', sleep: 'readonly', nextFrame: 'readonly',
      },
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': ['error', { vars: 'all', args: 'none', caughtErrors: 'none' }],
      'no-debugger': 'error',
      'no-console': ['error', { allow: ['info', 'warn', 'error'] }],
      'no-dupe-keys': 'error',
      'no-redeclare': 'error',
      'no-import-assign': 'error',
    },
  },
  /* CommonJS only where the single file had it: the require('obsidian') (obsidian.js) and the exports (the entry) */
  {
    files: ['src/obsidian.js'],
    languageOptions: { globals: { require: 'readonly' } },
  },
  {
    files: ['src/main.js'],
    languageOptions: { globals: { module: 'writable' } },
  },
  {
    files: ['src/icor-kit.js'],
    languageOptions: { sourceType: 'script' },
    /* kit 1.12.3: kitQuiet's console.debug line, off unless a plugin calls kitDebug(true) */
    rules: { 'no-unused-vars': 'off', 'no-redeclare': 'off', 'no-console': ['error', { allow: ['info', 'warn', 'error', 'debug'] }] },
  },
  {
    files: ['*.config.mjs'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.node } },
    rules: { 'no-undef': 'error', 'no-unused-vars': 'error' },
  },
  {
    ignores: ['main.js', 'node_modules/**', 'test/**'],
  },
];
