/* ICOR Interface: Web pages (1.6.0): HTML files in a tab inside a sandboxed iframe, their assets inlined.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { setIcon, Platform } from './obsidian.js';

/* ------------------------------------------------------------- web pages --
   1.6.0 (2026-12-04: "by default, html files are not shown in Obsidian folders. how can we ensure those show up
   via our Theme/interface plugins maybe?"). Obsidian lists only the file types it knows or a plugin registers, so an
   artifact's index.html or a Workbench overview page was missing from the file tree, the quick switcher and search.
   Interface registers .html and .htm with a view of its own: the page shows in a tab, in an iframe sandboxed with
   `allow-scripts` and nothing else. Without allow-same-origin the page gets an opaque origin of its own: its scripts
   run, but it cannot read Obsidian's window (`parent.app` throws), its storage or cookies, cannot open pop-ups, submit
   forms or move the window it sits in. A theme cannot do this; it needs a plugin.

   The frame gets the page as srcdoc, with its own relative pieces carried inside it: each ./style.css as a <style>,
   each ./app.js as an inline script, each image beside index.html as a data: address (inlinePageAssets). That is
   because Obsidian serves the vault's files (app://) only to Obsidian itself: the sandboxed page, with an origin of
   its own, can fetch none of them, neither its own stylesheet nor any other file of the vault. So the page cannot
   read your notes, Obsidian or other files; it gets exactly the pieces it names. The costs: a module script that
   imports other files, a fetch() of a file beside it and a <base> do not reach the vault; anything on the web
   (https:) loads as it would in a browser.

   Turned off in the settings, Interface stops registering the two extensions from the next start: Obsidian has no
   way for a plugin to take a file type back while it runs. The setting reads "Open HTML in Obsidian": the settings
   page keeps a name to four words. Nothing here reaches Node at load: Open in browser and
   Reveal in folder are desktop only and say so by not being there on a phone. Pure parts first, for the tests. */
const VIEW_HTML = 'icor-html-view';
const HTML_EXTENSIONS = ['html', 'htm'];
/* The whole sandbox: scripts, nothing else. Never add allow-same-origin: with allow-scripts it lets the page lift the sandbox. */
const HTML_SANDBOX = 'allow-scripts';
const HTML_COPY = {
  open: 'Open in browser',
  reveal: 'Reveal in folder',
  reload: 'Reload',
  fallbackTitle: 'Web page',
  noFile: 'This page is no longer in the vault.',
  openFailed: 'The page could not open in your browser.',
  taken: (owner) => `Interface leaves .html files to ${owner}, which opens them already.`,
};

/* The folder a path is in ('' for the vault's top). */
function folderOfPath(p) {
  const s = String(p || '');
  const i = s.lastIndexOf('/');
  return i >= 0 ? s.slice(0, i) : '';
}

/* Whether a change to `changed` reloads the page at `page`: the page itself, or a file in its folder or below that
   is not a note (its stylesheet, script, images, data). A note changing beside a page leaves it alone, so a page in
   a busy notes folder does not flicker while you write. */
function htmlReloadsOn(page, changed) {
  if (typeof page !== 'string' || typeof changed !== 'string' || !page || !changed) return false;
  if (changed === page) return true;
  if (/\.md$/i.test(changed)) return false;
  const dir = folderOfPath(page);
  return dir ? changed.startsWith(`${dir}/`) : !changed.includes('/');
}

/* A page's relative piece (./style.css, img/logo.png, ../data.js) as a vault path, from the page's folder; null for
   anything that is not a file of the vault (https:, data:, //host, #anchor, an empty reference) or that would climb
   out of the vault. A leading / is the vault's top. The query and the fragment are dropped. */
function htmlAssetPath(pageFolder, ref) {
  if (typeof ref !== 'string') return null;
  const r = ref.trim();
  if (!r || r.startsWith('#') || r.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(r)) return null;
  let clean = r.replace(/[?#].*$/, '');
  try { clean = decodeURI(clean); } catch (e) { /* keep it as written */ }
  const parts = clean.startsWith('/') ? [] : String(pageFolder || '').split('/').filter(Boolean);
  for (const seg of clean.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') { if (!parts.length) return null; parts.pop(); } else parts.push(seg);
  }
  return parts.length ? parts.join('/') : null;
}

const HTML_MIME = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', avif: 'image/avif',
  svg: 'image/svg+xml', ico: 'image/x-icon', bmp: 'image/bmp', woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf',
  otf: 'font/otf', mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg', mp4: 'video/mp4',
  webm: 'video/webm', json: 'application/json', css: 'text/css', js: 'text/javascript', txt: 'text/plain',
};
function htmlMimeOf(path) {
  const m = /\.([a-z0-9]+)$/i.exec(String(path || ''));
  return (m && HTML_MIME[m[1].toLowerCase()]) || 'application/octet-stream';
}

/* Bytes as base64, in chunks (a large image would overflow String.fromCharCode's arguments). */
function base64Of(buffer) {
  const bytes = new Uint8Array(buffer);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return typeof btoa === 'function' ? btoa(bin) : Buffer.from(bin, 'binary').toString('base64');
}

/* A stylesheet with each relative url(...) as a data: address, read through `io.dataUrl(path)` (null: left as it was). */
async function cssWithDataUrls(css, cssFolder, io) {
  const text = typeof css === 'string' ? css : '';
  const re = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
  const found = [];
  let m;
  while ((m = re.exec(text))) found.push({ at: m.index, len: m[0].length, ref: m[2] });
  let out = '';
  let last = 0;
  for (const f of found) {
    const path = htmlAssetPath(cssFolder, f.ref);
    const data = path ? await io.dataUrl(path) : null;
    out += text.slice(last, f.at) + (data ? `url("${data}")` : text.slice(f.at, f.at + f.len));
    last = f.at + f.len;
  }
  return out + text.slice(last);
}

/* The page with its own pieces inside it: each relative stylesheet as a <style> (its url()s as data: addresses),
   each relative classic script as an inline <script>, each relative image, audio, video or icon as a data: address.
   The sandboxed frame has an origin of its own and Obsidian serves the vault's files only to Obsidian, so a piece
   the page would fetch by itself never arrives; one carried inside it does. A module script with imports of its
   own, fetch() and a <base> stay as written (see the notes at VIEW_HTML). `io` reads the vault: text(path) and
   dataUrl(path), each null when there is no such file. Needs DOMParser (desktop and phone alike). */
async function inlinePageAssets(html, pageFolder, io, DOMParserImpl) {
  const Parser = DOMParserImpl || (typeof DOMParser === 'function' ? DOMParser : null);
  if (!Parser) return html;
  const doc = new Parser().parseFromString(String(html || ''), 'text/html');
  for (const link of Array.from(doc.querySelectorAll('link[href]'))) {
    const rel = (link.getAttribute('rel') || '').toLowerCase().split(/\s+/);
    const path = htmlAssetPath(pageFolder, link.getAttribute('href'));
    if (!path) continue;
    if (rel.includes('stylesheet')) {
      const css = await io.text(path);
      if (css === null) continue;
      const style = doc.createElement('style');
      if (link.getAttribute('media')) style.setAttribute('media', link.getAttribute('media'));
      style.textContent = await cssWithDataUrls(css, folderOfPath(path), io);
      link.replaceWith(style);
    } else if (rel.includes('icon')) {
      const data = await io.dataUrl(path);
      if (data) link.setAttribute('href', data);
    }
  }
  for (const script of Array.from(doc.querySelectorAll('script[src]'))) {
    const path = htmlAssetPath(pageFolder, script.getAttribute('src'));
    const code = path ? await io.text(path) : null;
    if (code === null) continue;
    script.removeAttribute('src');
    /* a </script> inside the code would end the element early */
    script.textContent = code.replace(/<\/script/gi, '<\\/script');
  }
  for (const el of Array.from(doc.querySelectorAll('img[src], audio[src], video[src], source[src], track[src], input[type="image"][src], video[poster]'))) {
    for (const attr of ['src', 'poster']) {
      const path = el.hasAttribute(attr) ? htmlAssetPath(pageFolder, el.getAttribute(attr)) : null;
      const data = path ? await io.dataUrl(path) : null;
      if (data) el.setAttribute(attr, data);
    }
  }
  for (const style of Array.from(doc.querySelectorAll('style'))) {
    if (/url\(/i.test(style.textContent || '')) style.textContent = await cssWithDataUrls(style.textContent, pageFolder, io);
  }
  const doctype = doc.doctype ? `<!DOCTYPE ${doc.doctype.name}>` : '';
  return doctype + doc.documentElement.outerHTML;
}

/* A file:// address for an absolute path on macOS, Linux or Windows, for the system's browser. */
function fileUrlOf(abs) {
  if (typeof abs !== 'string' || !abs) return '';
  const p = abs.replace(/\\/g, '/');
  const parts = (p.startsWith('/') ? p : `/${p}`).split('/');
  return `file://${parts.map((seg, i) => (i === 1 && /^[A-Za-z]:$/.test(seg) ? seg : encodeURIComponent(seg))).join('/')}`;
}

/* Electron's shell, on the desktop only; null on a phone or where it cannot be reached. Never at load. */
function electronShell() {
  if (!Platform || !Platform.isDesktopApp) return null;
  try {
    const req = typeof window !== 'undefined' && window.require;
    const el = typeof req === 'function' ? req('electron') : null;
    return (el && el.shell) || null;
  } catch (e) {
    return null;
  }
}

/* The view, built from Obsidian's FileView when the plugin loads (so this file loads where FileView is not there). */
function htmlViewClass(FileViewBase) {
  return class IcorHtmlView extends FileViewBase {
    constructor(leaf, plugin) {
      super(leaf);
      this.plugin = plugin;
      this.frame = null;
      this.nameEl = null;
      this.reloadTimer = null;
      this.loads = 0;
    }

    getViewType() { return VIEW_HTML; }
    getIcon() { return 'globe'; }
    getDisplayText() { return this.file ? this.file.basename : HTML_COPY.fallbackTitle; }
    canAcceptExtension(ext) { return HTML_EXTENSIONS.includes(String(ext || '').toLowerCase()); }

    async onOpen() {
      if (super.onOpen) await super.onOpen();
      this.contentEl.addClass('icor-html-view');
      /* The page again when it, or a file beside it, changes; and the header when it moves. */
      const changed = (f) => { if (f && this.file && htmlReloadsOn(this.file.path, f.path)) this.scheduleReload(); };
      this.registerEvent(this.app.vault.on('modify', changed));
      this.registerEvent(this.app.vault.on('create', changed));
      this.registerEvent(this.app.vault.on('delete', (f) => { if (f && this.file && f.path !== this.file.path) changed(f); }));
    }

    async onClose() {
      if (this.reloadTimer) window.clearTimeout(this.reloadTimer);
      this.reloadTimer = null;
      this.frame = null;
      this.body = null;
      if (super.onClose) await super.onClose();
    }

    async onLoadFile(file) {
      this.draw(file);
    }

    async onUnloadFile() {
      this.loads += 1;
      this.contentEl.empty();
      this.frame = null;
      this.body = null;
    }

    async onRename(file) {
      if (super.onRename) await super.onRename(file);
      if (this.nameEl) { this.nameEl.setText(file.name); this.nameEl.setAttribute('title', file.path); }
      if (this.frame) this.frame.setAttribute('title', file.name);
    }

    draw(file) {
      const el = this.contentEl;
      el.empty();
      const head = el.createDiv({ cls: 'icor-html-head' });
      this.nameEl = head.createDiv({ cls: 'icor-html-name', text: file.name, attr: { title: file.path } });
      const actions = head.createDiv({ cls: 'icor-html-actions' });
      const button = (icon, label, run) => {
        const b = actions.createEl('button', { cls: 'icor-html-btn', attr: { type: 'button', 'aria-label': label } });
        const ic = b.createSpan({ cls: 'icor-html-btn-icon' });
        if (typeof setIcon === 'function') setIcon(ic, icon);
        b.createSpan({ cls: 'icor-html-btn-label', text: label });
        b.addEventListener('click', () => { void run(); });
        return b;
      };
      button('rotate-cw', HTML_COPY.reload, () => this.reload()).addClass('icor-html-btn-icon-only');
      if (this.plugin.canOpenHtmlInBrowser()) button('globe', HTML_COPY.open, () => this.plugin.openHtmlInBrowser(this.file));
      if (this.plugin.canRevealHtml()) button('folder-open', HTML_COPY.reveal, () => this.plugin.revealHtml(this.file));
      this.body = el.createDiv({ cls: 'icor-html-body' });
      this.frame = null;
      this.mountFrame(0);
    }

    /* A new frame for every load, made once the view is in the window, with the page as its srcdoc and the page's
       own pieces inside it (inlinePageAssets). Not the file's app:// address as src: Obsidian serves the vault's
       files only to Obsidian's own origin, so a sandboxed frame with an origin of its own gets Chromium's error page
       instead (seen 2026-12-04, Obsidian 1.15, in the Demo vault), and its stylesheet and script would not arrive
       either. The sandbox goes on before the page, so it never runs outside it. */
    async mountFrame(tries) {
      const body = this.body;
      const file = this.file;
      if (!body || !file) return;
      if (body.isConnected === false) {
        if (tries < 50) window.setTimeout(() => { if (this.body === body) void this.mountFrame(tries + 1); }, 20);
        return;
      }
      const load = ++this.loads;
      let page;
      try {
        page = await inlinePageAssets(await this.app.vault.read(file), folderOfPath(file.path), this.assetReader());
      } catch (e) {
        page = `<p>${HTML_COPY.noFile}</p>`;
      }
      /* a newer load, a closed view or another file has taken over meanwhile */
      if (load !== this.loads || this.body !== body || this.file !== file) return;
      const frame = body.createEl('iframe', {
        cls: 'icor-html-frame',
        attr: { sandbox: HTML_SANDBOX, referrerpolicy: 'no-referrer', title: file.name },
      });
      if (!this.plugin.settings?.externalAssets) {
        const policy = "default-src 'none'; script-src 'unsafe-inline' data: blob:; style-src 'unsafe-inline' data:; img-src data: blob:; font-src data:; media-src data: blob:; base-uri 'none'; form-action 'none'";
        page = '<!doctype html><meta http-equiv="Content-Security-Policy" content="' + policy + '">' + page;
      }
      frame.setAttribute('srcdoc', page);
      const old = this.frame;
      this.frame = frame;
      if (old) old.remove();
    }

    /* Reads the page's pieces from the vault, through Obsidian (never Node), each at most once per load. */
    assetReader() {
      const vault = this.app.vault;
      const adapter = vault.adapter;
      const MAX = 20 * 1024 * 1024;
      return {
        text: async (path) => {
          try { return (await adapter.exists(path)) ? await adapter.read(path) : null; } catch (e) { return null; }
        },
        dataUrl: async (path) => {
          try {
            if (!(await adapter.exists(path))) return null;
            const bytes = await adapter.readBinary(path);
            if (!bytes || bytes.byteLength > MAX) return null;
            return `data:${htmlMimeOf(path)};base64,${base64Of(bytes)}`;
          } catch (e) {
            return null;
          }
        },
      };
    }

    scheduleReload() {
      if (this.reloadTimer) window.clearTimeout(this.reloadTimer);
      this.reloadTimer = window.setTimeout(() => { this.reloadTimer = null; this.reload(); }, 150);
    }

    reload() {
      if (this.file && this.body) void this.mountFrame(0);
    }
  };
}

export {
  VIEW_HTML, HTML_EXTENSIONS, HTML_SANDBOX, HTML_COPY, htmlReloadsOn, htmlAssetPath, htmlMimeOf, cssWithDataUrls,
  inlinePageAssets, fileUrlOf, electronShell, htmlViewClass
};
