/* ICOR Interface: The counts on the App navigation's rows and the type index behind them (1.11.0): the pure parts, then
   the plugin's methods that read them (COUNT_METHODS).
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { navLinkTarget } from './app-nav.js';
import { navWorkFolders } from './workbench.js';

/* Files waiting in the Inbox (and its Scanner Inbox): not a README, a Base or a hidden file, not marked processed. */
function navInboxCount(entries) {
  let n = 0;
  for (const e of Array.isArray(entries) ? entries : []) {
    const name = String((e && e.path) || '').split('/').pop();
    if (!name || name.startsWith('.') || /^readme\.md$/i.test(name) || /\.base$/i.test(name)) continue;
    if (e.processed === true || e.processed === 'true') continue;
    n += 1;
  }
  return n;
}

/* A count as quiet meta: nothing for 0 (an empty place says nothing), the number otherwise. */
const navCount = (n) => (Number.isFinite(n) && n > 0 ? String(n) : '');
/* 1.11.0 (the quick look, 6 Dec, point 5): an object row's count, 0 included (a row says how many of its objects
   there are, none too); the Inbox and the Planner keep navCount, quiet when nothing waits. Pure. */
/* What each object row counts, in the words its tooltip says (1.11.0). */
const NAV_COUNT_WORDS = {
  goals: ['goal', 'goals'], projects: ['project', 'projects'], topics: ['topic', 'topics'], habits: ['habit', 'habits'],
  keyElements: ['Key Element', 'Key Elements'], notes: ['note', 'notes'], documents: ['document', 'documents'],
  meetings: ['meeting', 'meetings'], highlights: ['PDF highlight', 'PDF highlights'], videos: ['video', 'videos'],
  contacts: ['person or company', 'people and companies'], sources: ['source', 'sources'], journal: ['journal entry', 'journal entries'],
  handwriting: ['handwritten note', 'handwritten notes'], workbench: ['work folder', 'work folders'], docFiles: ['kept file', 'kept files'],
  scans: ['scan waiting', 'scans waiting'],
};
/* The counts on the rows (and their children): an object row's number and its words; with the counts off, no row shows a
   number, a plugin's own (Focus's Inbox, the Planner's tasks) neither. Today's day is not a count and stays. Pure. */
/* "6 handwritten notes, 1 ink file with no note, 6 to process". Pure. */
function navHandwritingWords(c) {
  const ink = c.handwritingInk || 0;
  const notes = (c.handwriting || 0) - ink;
  const parts = [`${notes} handwritten ${notes === 1 ? 'note' : 'notes'}`];
  if (ink) parts.push(`${ink} ink ${ink === 1 ? 'file' : 'files'} with no note`);
  if (c.handwritingToProcess) parts.push(`${c.handwritingToProcess} to process`);
  return parts.join(', ');
}
function navApplyCounts(groups, counts, on) {
  const c = counts || {};
  const each = (rows) => {
    for (const r of rows || []) {
      if (!r) continue;
      if (Array.isArray(r.children)) each(r.children);
      if (!on) { if (r.key !== 'today') { r.meta = ''; r.metaLabel = ''; } continue; }
      const w = NAV_COUNT_WORDS[r.key];
      if (!w || !Number.isFinite(c[r.key])) continue;
      const n = c[r.key];
      r.meta = navTotal(n);
      r.metaLabel = r.key === 'handwriting' ? navHandwritingWords(c) : `${n} ${n === 1 ? w[0] : w[1]}`;
    }
  };
  for (const g of groups || []) each(g);
}
const navTotal = (n) => (Number.isFinite(n) && n >= 0 ? String(n) : '');
/* The type index's store: path → { type, processed }, and how many notes each type has, changed one path at a time.
   set() says whether a count moved (a new type, a note's type changed, or a handwritten note's processed changed).
   1.14.0 (ICOR-83): the paths of each type are kept too (pathsOf reads its own set, never every note), `version` moves
   whenever a count or a note of a type moved, and rev(type) whenever that type's notes did (a path, processed), so what
   is worked out from the store is kept until its number moves. Pure. */
function navTypeStore() {
  const byPath = new Map();
  const counts = new Map();
  const sets = new Map();
  const revs = new Map();
  let version = 0;
  const norm = (t) => (typeof t === 'string' && t.trim() ? t.trim().toLowerCase() : '');
  const touch = (t) => { revs.set(t, (revs.get(t) || 0) + 1); version += 1; };
  const add = (t, path) => { let s = sets.get(t); if (!s) sets.set(t, s = new Set()); s.add(path); counts.set(t, s.size); touch(t); };
  const del = (t, path) => {
    const s = sets.get(t);
    if (!s || !s.delete(path)) return;
    if (s.size) counts.set(t, s.size); else { sets.delete(t); counts.delete(t); }
    touch(t);
  };
  /* a note at a new path: the same note of the same type, so no count moves, but its type's list did */
  const repath = (from, to, h) => {
    byPath.delete(from);
    const s = sets.get(h.type);
    if (s) s.delete(from);
    /* a note already at the new path (an event out of order) gives way first, so no count is ever counted twice */
    const there = byPath.get(to);
    if (there) { byPath.delete(to); del(there.type, to); }
    byPath.set(to, h);
    add(h.type, to);
  };
  const store = {
    counts,
    get version() { return version; },
    get size() { return byPath.size; },
    rev(type) { return revs.get(norm(type)) || 0; },
    set(path, type, processed) {
      if (!path || !/\.md$/i.test(path)) return false;
      const t = norm(type);
      const done = processed === true || processed === 'true';
      const had = byPath.get(path);
      if (had && had.type === t && had.done === done) return false;
      if (!had && !t) return false;
      if (had && had.type === t) { had.done = done; touch(t); return t === 'handwriting'; }
      if (had) { byPath.delete(path); del(had.type, path); }
      if (t) { byPath.set(path, { type: t, done }); add(t, path); }
      return true;
    },
    /* a folder's path drops or moves every note under it (Obsidian may send only the folder's event) */
    drop(path, isFolder) {
      if (!path) return false;
      const had = byPath.get(path);
      if (had) { byPath.delete(path); del(had.type, path); return true; }
      if (!isFolder) return false;
      let n = 0;
      for (const [p, h] of [...byPath]) if (p.startsWith(`${path}/`)) { byPath.delete(p); del(h.type, p); n += 1; }
      return n > 0;
    },
    move(from, to, isFolder) {
      if (!from) return false;
      const had = byPath.get(from);
      if (had) {
        if (to && /\.md$/i.test(to)) { if (to !== from) repath(from, to, had); }
        else { byPath.delete(from); del(had.type, from); }
        return true;
      }
      if (!isFolder) return false;
      let n = 0;
      if (to && to !== from) for (const [p, h] of [...byPath]) if (p.startsWith(`${from}/`)) { repath(p, `${to}${p.slice(from.length)}`, h); n += 1; }
      return n > 0;
    },
    typeOf(path) { const h = byPath.get(path); return h ? h.type : ''; },
    doneOf(path) { const h = byPath.get(path); return !!(h && h.done); },
    pathsOf(type) { const s = sets.get(norm(type)); return s ? [...s] : []; },
    paths() { return [...byPath.keys()]; },
  };
  return store;
}
/* The notes of the types asked for, with the types that extend them in the schema (`extends`, any depth). Pure. */
function navTypeTotal(counts, types, schema) {
  const all = {};
  for (const [k, v] of Object.entries((schema && schema.types) || {})) all[k.toLowerCase()] = v;
  const want = new Set(types.map((t) => String(t).toLowerCase()));
  const isA = (t, seen = new Set()) => {
    if (want.has(t)) return true;
    const def = all[t];
    const up = def && typeof def.extends === 'string' ? def.extends.toLowerCase() : '';
    if (!up || seen.has(up)) return false;
    seen.add(up);
    return isA(up, seen);
  };
  let n = 0;
  for (const [t, c] of counts || []) if (isA(t)) n += c;
  return n;
}
/* Every file in a folder and its folders, none whose name (or a folder's above it) starts with a dot. Pure. */
function navFilesIn(folder) {
  const out = [];
  const walk = (f) => { for (const c of (f && f.children) || []) { if (!c || !c.name || c.name.startsWith('.')) continue; if (Array.isArray(c.children)) walk(c); else out.push(c); } };
  walk(folder);
  return out;
}
/* Focus's Inbox count (navItem('inbox').meta, a string of digits) wins over Interface's own folder count, so the row
   says what Focus's Inbox view shows; null when Focus sends none. Pure. */
function navFocusCount(ni) {
  if (!ni || typeof ni.meta !== 'string') return null;
  const s = ni.meta.trim();
  if (!/^\d*$/.test(s)) return null;
  return s ? Number(s) : 0;
}


/* The folders counted by what is in them (not by type): the part of the counts each is, kept until a file comes, goes
   or moves in it. */
const NAV_FOLDER_COUNTS = ['inbox', 'workbench', 'docFiles', 'scans'];
/* The type index is read in slices, so a vault of 20,000 notes never holds up a frame (1.14.0, ICOR-83): the first
   slice at once (a vault of a few thousand notes is done in it, so its counts are in the first paint), the rest while
   the window is idle. */
const NAV_INDEX_FIRST_MS = 4;
const NAV_INDEX_SLICE_MS = 6;
/* A window nobody sees paints no frame, and its timers come once a second: bigger slices there, still no long task. */
const NAV_INDEX_HIDDEN_MS = 24;
/* The safety net (1.14.0): every so many minutes, while the window is idle, the index and every kept count are checked
   against the vault and put right (navReconcile). */
const NAV_RECONCILE_MINUTES = 5;
/* More notes waiting to be read again than this (a sync that made thousands of files): one idle pass reads them all. */
const NAV_PENDING_MAX = 2000;
const navNow = () => (typeof performance !== 'undefined' && performance && typeof performance.now === 'function' ? performance.now() : Date.now());

/* The plugin's side of the counts (1.11.0): the counts on the rows, the type index behind them, Handwriting's notes and
   ink, the Planner's tasks for today. Mixed into IcorInterfacePlugin.prototype by main.js. */
const COUNT_METHODS = {
  /* The counts (decision A12; 1.11.0, the quick look, 6 Dec, point 5: "show the numbers on all of them with the option
     in the settings to hide the count"). Every object row counts the notes of its type wherever they are (a type that
     extends it counts too: a restaurant is a company); Contacts counts people and companies; Workbench its work
     folders; a folder place its files; the Inbox what waits in it.
     1.14.0 (ICOR-83): put together from parts, each kept until what it counts moved: the types until the type index's
     version moves (or the schema is another), Handwriting until a handwritten note or an ink file does, a folder until
     a file comes, goes or moves in it (navPathMoved). Never a scan of the vault per draw or per event. The type rows
     say nothing until the index has read the vault once (navTypesReady). */
  navCounts(folders) {
    if (this.settings.appNavCounts === false) return {};
    /* the index first: when its first pass ends here (a small vault) it lets every kept count go once */
    const types = this.navTypeIndex();
    const parts = this.navCountParts || (this.navCountParts = {});
    this.navCountFolders = folders;
    const out = {};
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const inFolder = (key, count) => {
      const folder = (folders && folders[key]) || null;
      let k = parts[key];
      if (!k || k.folder !== folder) {
        const f = folder ? vault.getAbstractFileByPath(folder) : null;
        k = parts[key] = { folder, n: f ? count(f) : undefined };
      }
      if (k.n !== undefined) out[key] = k.n;
    };
    /* a note the metadata cache has not read (at this path) counts as it looks now, and is read again when the cache has it */
    const fm = (f) => { const c = idx && idx.getFileCache ? idx.getFileCache(f) : null; if (!c) this.navReadLater(f.path); return (c && c.frontmatter) || {}; };
    inFolder('inbox', (f) => navInboxCount(navFilesIn(f).map((x) => ({ path: x.path, processed: x.extension === 'md' ? fm(x).processed : undefined }))));
    if (this.navTypesReady) {
      const schema = this.kit && typeof this.kit.schema === 'function' ? this.kit.schema() : null;
      let k = parts.types;
      if (!k || k.store !== types || k.version !== types.version || k.schema !== schema) {
        const of = (...ts) => navTypeTotal(types.counts, ts, schema);
        k = parts.types = { store: types, version: types.version, schema, values: {
          goals: of('goal'), projects: of('project'), topics: of('topic'), habits: of('habit'), keyElements: of('key-element'),
          notes: of('note'), documents: of('document'), meetings: of('meeting'), highlights: of('pdf-highlight', 'highlight'),
          videos: of('video'), contacts: of('person', 'company'), sources: of('source'), journal: of('journal'),
        } };
      }
      Object.assign(out, k.values);
      const hw = this.navHandwriting();
      let h = parts.hw;
      if (!h || h.of !== hw) {
        h = parts.hw = { of: hw, values: {
          handwriting: hw.items.length,
          handwritingToProcess: hw.items.filter((x) => x.toProcess).length,
          handwritingInk: hw.items.filter((x) => x.kind === 'ink').length,
        } };
      }
      Object.assign(out, h.values);
    }
    inFolder('workbench', (f) => navWorkFolders(f.children).length);
    inFolder('docFiles', (f) => navFilesIn(f).length);
    inFolder('scans', (f) => navFilesIn(f).length);
    return out;
  },
  /* A file or folder came, went or moved (path: where it is, or was): the folder counts it is in, or above, are counted
     again at the next draw. Says whether one was. A few string compares per event, whatever the vault's size. */
  navPathMoved(path) {
    const parts = this.navCountParts;
    const p = String(path || '');
    if (!parts || !p) return false;
    let hit = false;
    for (const key of NAV_FOLDER_COUNTS) {
      const k = parts[key];
      if (!k) continue;
      /* a folder that was not there (no count yet) may be the one that just came */
      if (!k.folder) { delete parts[key]; continue; }
      if (p === k.folder || p.startsWith(`${k.folder}/`) || k.folder.startsWith(`${p}/`)) { delete parts[key]; hit = true; }
    }
    return hit;
  },
  /* A note in the Inbox changed (its `processed` is what the Inbox count reads). */
  navInboxChanged(path) {
    const k = this.navCountParts && this.navCountParts.inbox;
    if (!k || !k.folder || !String(path || '').startsWith(`${k.folder}/`)) return false;
    delete this.navCountParts.inbox;
    return true;
  },
  /* Every count worked out again at the next draw (the settings, the schema). */
  navCountsReset() { this.navCountParts = {}; this.navHwKept = null; },

  /* The type index: every markdown note's `type` (and `processed`), read once from the metadata cache, then kept by
     the vault's and the cache's events one file at a time (startAppNav).
     1.14.0 (ICOR-83): read in slices (navIndexBuild). The store is there at once and the events write to it from the
     first moment, so nothing that happens while it fills is lost; navTypesReady says when every note has been read. */
  navTypeIndex() {
    if (!this.navTypes) { this.navTypes = navTypeStore(); this.navIndexBuild(); }
    return this.navTypes;
  },
  /* A note's type, also while the index still fills (then from the note's own properties). */
  navTypeOf(path) {
    const t = this.navTypeIndex();
    const got = t.typeOf(path);
    if (got || this.navTypesReady) return got;
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    const idx = this.app.metadataCache;
    const c = f && idx && idx.getFileCache ? idx.getFileCache(f) : null;
    const type = c && c.frontmatter ? c.frontmatter.type : '';
    return typeof type === 'string' && type.trim() && !this.navIsTemplate(path) ? type.trim().toLowerCase() : '';
  },
  /* The stores an event writes to: the index, and while a check runs the one the check fills (navReconcile), so
     nothing that happens during a check is missing from what may replace the index. */
  navStores() {
    const live = this.navTypes;
    if (!live) return [];
    const job = this.navIndexJob;
    return job && job.again && job.store && job.store !== live ? [live, job.store] : [live];
  },
  /* Read every note into a store, a slice at a time. The first time into the index itself: each note is read at the
     path it has when its turn comes (Obsidian moves a file's path in place), and one that is gone by then is left out,
     so a rename or a delete in the middle of a pass is never undone by it.
     `again` (the safety net, navReconcile): an index in use is not touched. A second store is filled from the metadata
     cache the same way (the events write to both meanwhile), then compared with the index note by note; only when they
     differ does it take the index's place, all at once, so a row never shows a number between the old and the right one. */
  navIndexBuild(again) {
    if (!this.navTypes) this.navTypes = navTypeStore();
    const check = !!again && !!this.navTypesReady;
    const job = this.navIndexJob = { files: null, at: 0, again: check, store: check ? navTypeStore() : this.navTypes, held: null, hat: 0, off: 0, slices: 0, ms: 0, max: 0, started: navNow() };
    if (!check) this.navTypesReady = false;
    this.navTemplateWas = undefined;
    this.navTemplateWas = this.navTemplateFolder();
    this.navTemplateMoved = false;
    this.navIndexStats = { done: false, files: 0, slices: 0, ms: 0, maxSlice: 0, pass: ((this.navIndexStats && this.navIndexStats.pass) || 0) + 1 };
    /* a check waits for idle time from its first note on */
    if (!check) this.navIndexStep(job, NAV_INDEX_FIRST_MS);
    if (this.navIndexJob === job) this.navIndexLater(job);
  },
  /* One slice, and whatever it throws caught (a note Obsidian cannot answer for, another plugin's patched cache): a
     check is let go (the next one starts fresh), a first pass leaves that one note out and goes on, so the index is
     never left half read with a pass that looks under way for the rest of the session. */
  navIndexStep(job, budget) {
    try { return this.navIndexSlice(job, budget); } catch (e) {
      console.error('ICOR Interface: the App navigation could not read a note for its counts', e);
      job.errors = (job.errors || 0) + 1;
      if (job.again || job.errors > 20) {
        if (this.navIndexJob === job) this.navIndexJob = null;
        if (!job.again) { this.navTypesReady = true; if (this.navSoon && this.navViews && this.navViews.size) this.navSoon(); }
        return true;
      }
      job.at = (typeof job.cur === 'number' ? job.cur : job.at) + 1;
      return false;
    }
  },
  navIndexLater(job) {
    const w = typeof window !== 'undefined' ? window : null;
    const run = (deadline) => {
      if (this.navIndexJob !== job || this.navUnloading) return;
      /* what is left of the idle time, a slice at most; a callback that only came because it had waited too long (a
         busy window, a window behind others) gets a whole slice, so the index never crawls */
      const waited = !deadline || deadline.didTimeout === true || typeof deadline.timeRemaining !== 'function';
      this.navIndexStep(job, waited ? NAV_INDEX_SLICE_MS : Math.max(2, Math.min(NAV_INDEX_SLICE_MS, deadline.timeRemaining())));
      if (this.navIndexJob === job) this.navIndexLater(job);
    };
    /* a window nobody sees (behind others, minimised) paints no frame that could be held up, and gets idle time only
       every few seconds: there the rest is read on a timer in bigger slices (20,000 notes in one or two), so the
       numbers are on the rows when it is looked at */
    const hidden = typeof document !== 'undefined' && document && document.hidden === true;
    if (hidden && w && typeof w.setTimeout === 'function') {
      w.setTimeout(() => {
        if (this.navIndexJob !== job || this.navUnloading) return;
        this.navIndexStep(job, document.hidden === true ? NAV_INDEX_HIDDEN_MS : NAV_INDEX_SLICE_MS);
        if (this.navIndexJob === job) this.navIndexLater(job);
      }, 0);
      return;
    }
    if (w && typeof w.requestIdleCallback === 'function') w.requestIdleCallback(run, { timeout: 250 });
    else if (w && typeof w.setTimeout === 'function') w.setTimeout(run, 1);
    else if (typeof setTimeout === 'function') setTimeout(run, 1);
    else this.navIndexStep(job, 0);
  },
  /* One slice: notes until `budget` ms are used (all that are left with no budget). A check has a second part after
     the notes: its store against the index, note by note. */
  navIndexSlice(job, budget) {
    const t0 = navNow();
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const live = this.navTypes;
    const t = job.store;
    if (!job.files) {
      job.files = typeof vault.getMarkdownFiles === 'function' ? vault.getMarkdownFiles()
        : (typeof vault.getFiles === 'function' ? vault.getFiles().filter((f) => f.extension === 'md') : []);
    }
    const files = job.files;
    const folder = this.navTemplateFolder();
    const isTemplate = (path) => { try { return IcorKit.isTemplatePath(path, folder); } catch (e) { return path.startsWith('_System/'); } };
    const there = typeof vault.getAbstractFileByPath === 'function';
    let i = job.at;
    for (; i < files.length; i++) {
      /* the clock every 64 notes: reading it costs more than a note does */
      if (budget && (i & 63) === 0 && i > job.at && navNow() - t0 >= budget) break;
      job.cur = i;
      const path = files[i] && files[i].path;
      if (!path) continue;
      /* the note that is at this path now (the one listed may be gone, another made in its place) */
      const f = there ? vault.getAbstractFileByPath(path) : files[i];
      if (!f || f.children) continue;
      const c = idx && idx.getFileCache ? idx.getFileCache(f) : null;
      /* a note the metadata cache has not read (yet, or at this path: it follows a rename a moment later) says
         nothing now: it is read once the cache is done (its own `changed` comes only if it is read for the first time,
         never after a rename). Until then a check keeps what the index knows of it */
      if (!c) {
        if (t !== live) { const had = isTemplate(path) ? '' : live.typeOf(path); if (had) t.set(path, had, live.doneOf(path)); }
        this.navReadLater(path, t !== live);
        continue;
      }
      const fm = c.frontmatter || {};
      t.set(path, isTemplate(path) ? '' : fm.type, fm.processed);
    }
    job.at = i;
    let done = i >= files.length;
    if (done && job.again) {
      if (!job.held) { job.held = t.paths(); job.hat = 0; }
      const held = job.held;
      let k = job.hat;
      for (; k < held.length; k++) {
        if (budget && (k & 63) === 0 && navNow() - t0 >= budget) break;
        if (live.typeOf(held[k]) !== t.typeOf(held[k]) || live.doneOf(held[k]) !== t.doneOf(held[k])) job.off += 1;
      }
      job.hat = k;
      done = k >= held.length;
    }
    const ms = navNow() - t0;
    job.slices += 1; job.ms += ms; job.max = Math.max(job.max, ms);
    if (!done) return false;
    this.navIndexJob = null;
    this.navIndexStats = { done: true, files: files.length, slices: job.slices, ms: Math.round(job.ms * 100) / 100, maxSlice: Math.round(job.max * 100) / 100,
      wall: Math.round(navNow() - job.started), pass: this.navIndexStats ? this.navIndexStats.pass : 1 };
    job.files = null; job.held = null;
    const first = !this.navTypesReady;
    this.navTypesReady = true;
    let drift = 0;
    if (job.again) {
      /* a path the index holds and the check does not (a delete or a rename nobody told of) shows in the sizes */
      const off = job.off + Math.abs(live.size - t.size);
      if (off) this.navTypes = t;
      drift = this.navReconciled(off);
    }
    /* the whole index read for the first time: every kept count from nothing once (a count made at the first draw may
       have read properties the metadata cache had not got to) */
    else this.navCountsReset();
    /* the rows get their numbers (the first pass done), or the ones a check put right */
    if ((first || drift) && this.navSoon && this.navViews && this.navViews.size) this.navSoon();
    return true;
  },
  /* The safety net (1.14.0, ICOR-83): the index and the kept counts are held right by Obsidian's events, and an event
     that never came, or came in an order nobody thought of, would leave a number wrong until the next start. So every
     few minutes, and once when the metadata cache has read the whole vault, in idle time and in slices: the index is
     built again from the metadata cache beside the one in use and the two compared (navIndexBuild with `again`), then
     every kept count (the folders, Handwriting's list) is counted from nothing and each plugin's nav item asked again;
     what differs replaces what was kept, silently. `navDrift` counts what was put right (for debugging: zero means
     the events told everything). false when a pass is under way or the index is not there yet. */
  navReconcile() {
    if (!this.navTypes || !this.navTypesReady || this.navIndexJob || this.navUnloading) return false;
    this.navIndexBuild(true);
    return true;
  },
  /* A check's end: the kept counts against a count from nothing, the plugins' answers against fresh ones. Returns how
     many things were put right in all (`off`: the notes the index had wrong). */
  navReconciled(off) {
    let drift = off || 0;
    const folders = this.navCountFolders;
    if (folders && this.settings.appNavCounts !== false) {
      const said = (c) => JSON.stringify([c, this.navHwKept && this.navHwKept.value ? this.navHwKept.value.items.map((x) => [x.path, x.kind, x.toProcess, x.name]) : null]);
      let before = '', after = '';
      try { before = said(this.navCounts(folders)); this.navCountsReset(); after = said(this.navCounts(folders)); } catch (e) { this.navCountsReset(); }
      /* the type rows moved with the index (counted above); what differs here is a folder's count or Handwriting's list */
      if (before !== after && !off) drift += 1;
    }
    if (this.navItems && typeof this.navItems.check === 'function') drift += this.navItems.check();
    this.navReconciles = (this.navReconciles || 0) + 1;
    this.navCheckedAt = Date.now();
    /* no word of it anywhere: read it in the console, app.plugins.plugins['icor-for-life-interface'].navDrift */
    this.navDrift = (this.navDrift || 0) + drift;
    this.navDriftLast = drift;
    return drift;
  },
  /* A note whose properties could not be read when its event came (made a moment ago, or moved before the metadata
     cache followed): read once the cache says it is done (`resolved`), or a moment later. Most of the time its own
     `changed` has told by then and this finds nothing to do. */
  navReadLater(path, fromCheck) {
    if (!path || !/\.md$/i.test(path) || this.navReadAll) return;
    const list = this.navPending || (this.navPending = new Set());
    /* a check that meets more unread notes than is worth a list leaves the rest to their own `changed` (it must never
       ask for the next check itself: Obsidian says `resolved` after every save) */
    if (fromCheck && list.size >= NAV_PENDING_MAX) return;
    list.add(path);
    /* more of them than is worth a list (Obsidian reads a vault for the first time, a sync made thousands of files):
       the whole index is checked once the cache says it is done, or at the next minute */
    if (list.size > NAV_PENDING_MAX) {
      this.navPending = null; this.navReadAll = true;
      if (this.navPendingTimer) { window.clearTimeout(this.navPendingTimer); this.navPendingTimer = null; }
      return;
    }
    if (!this.navPendingTimer && typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
      this.navPendingTimer = window.setTimeout(() => { this.navPendingTimer = null; this.navReadPending(); }, 1500);
    }
  },
  /* Too many notes waited to be read one by one: one check of the whole index instead, when it can start. */
  navReadAllNow(fromTick) {
    if (!this.navReadAll) return false;
    /* not right after a check (ten seconds), unless it is the minute's tick asking */
    if (!fromTick && this.navCheckedAt && Date.now() - this.navCheckedAt < 10000) return false;
    if (!this.navReconcile()) return false;
    this.navReadAll = false;
    return true;
  },
  /* During a check's compare, an event that the index and the check's store answer differently (one knew the note,
     the other did not) is a difference the compare may already have passed: counted, so the check's store takes over. */
  navBoth(fn) {
    const stores = this.navStores();
    let first;
    stores.forEach((t, i) => {
      const r = fn(t, i);
      if (i === 0) first = r;
      else if (r !== first && this.navIndexJob && this.navIndexJob.held) this.navIndexJob.off += 1;
    });
    return first;
  },
  /* A note waiting to be read was renamed (or its folder was): it waits at its new path. */
  navPendingMoved(old, to, isFolder) {
    const list = this.navPending;
    if (!list || !list.size || !old || !to) return;
    if (list.delete(old)) { list.add(to); return; }
    if (!isFolder) return;
    for (const p of [...list]) if (p.startsWith(`${old}/`)) { list.delete(p); list.add(`${to}${p.slice(old.length)}`); }
  },
  navReadPending() {
    const list = this.navPending;
    if (!list || !list.size || this.navUnloading) return 0;
    this.navPending = null;
    if (this.navPendingTimer) { window.clearTimeout(this.navPendingTimer); this.navPendingTimer = null; }
    const t = this.navTypes;
    if (!t) return 0;
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const stores = this.navStores();
    let moved = 0;
    for (const path of list) {
      const f = vault.getAbstractFileByPath(path);
      if (!f || f.children) continue;
      const c = idx && idx.getFileCache ? idx.getFileCache(f) : null;
      /* still not read: it waits for the cache's next `resolved` (no timer: its own `changed` may come first) */
      if (!c) { (this.navPending || (this.navPending = new Set())).add(path); continue; }
      const fm = c.frontmatter || {};
      const type = this.navIsTemplate(path) ? '' : fm.type;
      stores.forEach((st, i) => { if (st.set(path, type, fm.processed) && i === 0) moved += 1; });
      if (typeof fm.type === 'string' && fm.type.trim().toLowerCase() === 'handwriting') { this.navHwStamp = (this.navHwStamp || 0) + 1; moved += 1; }
      if (this.navInboxChanged(path)) moved += 1;
    }
    if (moved && this.navSoon && this.navViews && this.navViews.size) this.navSoon();
    return moved;
  },
  /* The rest of the index now, in one go: asked for by what cannot do with a part of it (Handwriting's list). */
  navIndexFinish() {
    this.navTypeIndex();
    const job = this.navIndexJob;
    for (let n = 0; job && !job.again && this.navIndexJob === job && n < 64; n++) if (this.navIndexStep(job, 0)) break;
    return this.navTypes;
  },
  /* The core Templates plugin's folder ('' when it has none). It is a setting with no event: whoever reads it and
     finds another folder than the index was read with leaves word (navTemplateMoved), and the minute's tick reads the
     index again, so nothing decided by the one folder stays beside what was decided by the other. */
  navTemplateFolder() {
    const ip = this.app.internalPlugins;
    const tp = ip && typeof ip.getPluginById === 'function' ? ip.getPluginById('templates') : null;
    const folder = (tp && tp.instance && tp.instance.options ? tp.instance.options.folder : '') || '';
    if (this.navTemplateWas !== undefined && folder !== this.navTemplateWas) this.navTemplateMoved = true;
    return folder;
  },
  /* A template (the core Templates folder, _System) is no object: it is never counted nor listed. */
  navIsTemplate(path) {
    try { return IcorKit.isTemplatePath(String(path || ''), this.navTemplateFolder()); } catch (e) { return String(path || '').startsWith('_System/'); }
  },
  /* 1.11.0 (the quick look, 6 Dec, point 8: "it shows 0 items in Handwriting no matter if I create new handwritings"):
     every handwritten note by its type, wherever it waits (the Inbox too), newest first, each with whether it is still
     to process; then the ink files ICOR Handwriting made that no note points at yet (an SVG in its ink folder).
     1.14.0 (ICOR-83): from the type's own set of paths (never every note), and kept: the same list is given back until
     a handwritten note came, went, moved or was processed (the store's rev), an ink file or a folder did, or a
     handwritten note's properties changed (navHwStamp), or the ink folder is another. */
  navHandwriting() {
    /* the whole index is needed: the rest of a first pass is read now (a second pass only checks, and goes on idle) */
    const t = this.navTypesReady && this.navTypes ? this.navTypes : this.navIndexFinish();
    const inkDir = this.navInkFolder();
    const rev = t.rev('handwriting');
    const stamp = this.navHwStamp || 0;
    const kept = this.navHwKept;
    if (kept && kept.store === t && kept.rev === rev && kept.stamp === stamp && kept.inkDir === inkDir) return kept.value;
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const notes = [];
    const inked = new Set();
    let whole = true;
    for (const path of t.pathsOf('handwriting')) {
      const f = vault.getAbstractFileByPath(path);
      /* not at its path right now (its folder was renamed and its own event is still to come): this list is not kept */
      if (!f || f.children) { whole = false; continue; }
      const c = idx && idx.getFileCache ? idx.getFileCache(f) : null;
      /* not read by the metadata cache at this path yet (renamed a moment ago): listed as it looks now, and the list
         is made again once the cache has it (its ink_file, its processed) */
      if (!c) this.navReadLater(f.path);
      const fm = (c && c.frontmatter) || {};
      const target = navLinkTarget(fm.ink_file);
      if (target) {
        const dest = idx && typeof idx.getFirstLinkpathDest === 'function' ? idx.getFirstLinkpathDest(target, f.path) : null;
        inked.add(dest ? dest.path : target);
        inked.add(target.split('/').pop());
      }
      notes.push({ kind: 'note', path: f.path, name: f.basename || f.name, folder: f.parent ? f.parent.path : '', time: (f.stat && (f.stat.ctime || f.stat.mtime)) || 0, toProcess: !(fm.processed === true || fm.processed === 'true') });
    }
    const raw = [];
    const dir = inkDir ? vault.getAbstractFileByPath(inkDir) : null;
    if (dir && dir.children) for (const f of navFilesIn(dir)) {
      if (String(f.extension || '').toLowerCase() !== 'svg' || inked.has(f.path) || inked.has(f.name)) continue;
      raw.push({ kind: 'ink', path: f.path, name: f.basename || f.name, folder: f.parent ? f.parent.path : '', time: (f.stat && (f.stat.ctime || f.stat.mtime)) || 0, toProcess: true });
    }
    const items = notes.concat(raw).sort((a, b) => (b.time - a.time) || a.name.localeCompare(b.name));
    const value = { items, inkFolder: inkDir };
    this.navHwKept = whole ? { store: t, rev, stamp, inkDir, value } : null;
    return value;
  },
  /* Where ICOR Handwriting keeps its ink: its own folders() when it is on, else <Files>/Images/Handwriting. */
  navInkFolder() {
    const ink = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins['icor-for-life-ink'];
    try { const f = ink && typeof ink.folders === 'function' ? ink.folders() : null; if (f && typeof f.ink === 'string' && f.ink) return f.ink; } catch (e) { /* an older Handwriting */ }
    const tops = (this.app.vault.getRoot().children || []).filter((c) => c.children).map((c) => c.name);
    const files = tops.find((n) => /(^|\s)Files$/.test(n));
    return files ? `${files}/Images/Handwriting` : null;
  },
  /* Today's open tasks, from a Planner that has no nav item of its own (before its 1.16.0; api.today() is a promise:
     the number shows on the next draw). 1.14.0 (ICOR-83): a Planner with a nav item is never asked this; its own
     number is the row's. */
  plannerTodayCount() {
    if (typeof this.navPlannerToday === 'number') return this.navPlannerToday;
    /* while it is asked again (every minute, and when the Planner says its tasks changed) the row keeps the number it
       had: up to 1.13 it went blank and came back */
    const last = typeof this.navPlannerLast === 'number' ? this.navPlannerLast : null;
    const api = this.pluginApi('icor-for-life-planner');
    if (!api || typeof api.today !== 'function') return null;
    if (this.navPlannerAsking) return last;
    this.navPlannerAsking = true;
    Promise.resolve().then(() => api.today()).then((t) => {
      const tasks = t && Array.isArray(t.tasks) ? t.tasks : null;
      this.navPlannerToday = tasks ? tasks.filter((x) => x && !x.done).length : 0;
    }).catch(() => { this.navPlannerToday = 0; }).finally(() => {
      this.navPlannerAsking = false;
      this.navPlannerLast = this.navPlannerToday;
      if (this.navSoon) this.navSoon(0); else for (const v of this.navViews || []) v.render();
    });
    return last;
  },
};

export { navInboxCount, navCount, navApplyCounts, navTotal, navTypeStore, navTypeTotal, navFilesIn, navFocusCount, NAV_RECONCILE_MINUTES, COUNT_METHODS };
