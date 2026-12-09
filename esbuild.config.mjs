/* Build ICOR Interface into one CommonJS main.js for Obsidian (1.13.1, ICOR-82).
 *
 *   npm run build         node esbuild.config.mjs: writes main.js once
 *   npm run check-build   node esbuild.config.mjs --check: writes nothing; fails when main.js is not what src/ builds
 *   npm run dev           node esbuild.config.mjs --watch: writes main.js on every change in src/ (inline source map)
 *
 * src/ is ES modules, one per section of what was one hand-written main.js up to 1.13.0; src/main.js is the entry, and
 * it ends with the plugin's exports (module.exports, which esbuild keeps as the file's own). esbuild puts every module
 * in one scope, in the order the entry imports them. main.js is build output, committed as Planner, SQLite Viewer and
 * Connect do (the release script and the Demo installs read it): npm test first checks it is what src/ builds, and the
 * directory's build verification runs `npm run build` with package-lock.json and compares the same way.
 *
 * THE ICOR KIT. src/icor-kit.js holds the kit exactly as ICOR Objects' kit/sync.mjs writes it, between the lines
 * "ICOR kit: BEGIN" and "ICOR kit: END" (the plain-JavaScript kit, `var IcorKit`). The build puts that block, as it
 * is, at the top of main.js right after 'use strict' (the banner), where the single file had it, so every module uses
 * `IcorKit` as before and test/icor-kit.verify.mjs checks the very bytes the plugin ships. The build never makes or
 * edits the kit.
 *
 * Nothing here depends on the clock, the machine or the path: the same src/ and lockfile build the same main.js. */
import esbuild from 'esbuild';
import process from 'node:process';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const KIT_BLOCK = /\/\* ICOR kit: BEGIN[^\n]*\*\/\n[\s\S]*?\/\* ICOR kit: END \*\//;
const kitVersionOf = (block) => (/ICOR kit (\d+)\.(\d+)\.(\d+),/.exec(block) || []).slice(1).map(Number);
const newer = (a, b) => { for (let i = 0; i < 3; i += 1) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0); } return false; };
/* main.js as the last commit has it, or null (not a git checkout, or main.js not tracked) */
const committedMain = () => { try { return execFileSync('git', ['show', 'HEAD:main.js'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 }); } catch { return null; } };

function kitBlock() {
  const m = KIT_BLOCK.exec(readFileSync('src/icor-kit.js', 'utf8'));
  if (!m) throw new Error('src/icor-kit.js has no ICOR kit block: run ICOR Objects\' kit/sync.mjs for this repository');
  /* kit/sync.mjs before it knew src/icor-kit.js wrote into main.js, which this build overwrites: say so instead of dropping
     the newer kit without a word. Only a main.js changed since the last commit counts (a sync writes into the worktree);
     a committed or untracked main.js, or one with an older kit, never stops the build, so any checkout builds. */
  if (existsSync('main.js')) {
    const now = readFileSync('main.js', 'utf8');
    const head = committedMain();
    const built = head !== null && now !== head ? KIT_BLOCK.exec(now) : null;
    if (built && newer(kitVersionOf(built[0]), kitVersionOf(m[0]))) {
      throw new Error(`main.js carries a newer ICOR kit than src/icor-kit.js (${kitVersionOf(built[0]).join('.')} > ${kitVersionOf(m[0]).join('.')}): the kit belongs in src/icor-kit.js. Sync it there (kit/sync.mjs), then build`);
    }
  }
  return m[0];
}

let kit;
try { kit = kitBlock(); } catch (e) { console.error(`FAIL ${e.message}`); process.exit(1); }
const banner = [
  '/* ICOR Interface. Built from src/ by esbuild.config.mjs: edit src/, then run `npm run build`. Not hand-edited. */',
  "'use strict';",
  '',
  kit,
].join('\n');

const watch = process.argv.includes('--watch');
const check = process.argv.includes('--check');
const options = {
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: 'main.js',
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  charset: 'utf8',
  logLevel: watch ? 'info' : 'warning',
  /* Every statement of the single file stays, used or not: the bundle is the old main.js in modules, nothing dropped. */
  treeShaking: false,
  legalComments: 'none',
  sourcemap: watch ? 'inline' : false,
  minify: false,
  banner: { js: banner },
  external: ['obsidian', 'electron', '@codemirror/*', '@lezer/*'],
  /* 2.1.0: a dynamic import() becomes a require() inside the promise that asks (as ICOR Agents builds it): the editor's
     CodeMirror is Obsidian's own module, which only require() reaches, and the directory's rules accept import(). */
  supported: { 'dynamic-import': false },
  /* The entry ends with module.exports = IcorInterfacePlugin and its helpers, as the single file did; in a CommonJS
     bundle that is main.js's own module. */
  logOverride: { 'commonjs-variable-in-esm': 'silent' },
};

if (watch) {
  const context = await esbuild.context(options);
  await context.watch();
} else {
  const result = await esbuild.build({ ...options, write: false });
  if (result.warnings.length) {
    console.error(`FAIL the build has ${result.warnings.length} warning(s); a warning here is a bug to fix, not to silence`);
    process.exit(1);
  }
  const js = result.outputFiles[0].text;
  if (check) {
    if (!existsSync('main.js') || readFileSync('main.js', 'utf8') !== js) {
      console.error('FAIL main.js is not what the build makes from src/: run npm run build, then commit');
      process.exit(1);
    }
    console.log(`OK main.js (${js.length} bytes) is what the build makes from src/`);
  } else {
    writeFileSync('main.js', js);
    console.log(`OK main.js (${js.length} bytes) from src/main.js`);
  }
}
