/* INKLINER (0.15.0): Interface's stylesheet keeps the rules of INKLINE's plugin
 * kit. Fails on a raw colour outside a token's fallback, mono type, the marker
 * on anything but the keyboard ring, or the marker offered as a folder colour. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const js = readFileSync(new URL('../main.js', import.meta.url), 'utf8');

test('no raw colour: a hex only as a token\'s fallback', () => {
  const bare = css.replace(/var\(--[a-z0-9-]+,\s*#[0-9a-fA-F]{3,8}\)/g, '').match(/#[0-9a-fA-F]{3,8}\b/g) ?? [];
  assert.deepEqual(bare, []);
});

test('no mono type', () => {
  assert.doesNotMatch(css, /font-mono|monospace/);
});

test('the marker marks the keyboard ring and nothing else', () => {
  const users = [...css.matchAll(/([^{}]+)\{[^{}]*(--ik-marker|--ink-marker|--interactive-accent)[^{}]*\}/g)].map((m) => m[1].trim());
  assert.deepEqual(users.filter((s) => !/:focus-visible$/.test(s)), []);
});

test('the folder palette does not offer the marker', () => {
  const palette = js.slice(js.indexOf('const PALETTE = ['), js.indexOf('];', js.indexOf('const PALETTE = [')));
  assert.doesNotMatch(palette, /#ff5a2d|key: 'marker'/i);
});
