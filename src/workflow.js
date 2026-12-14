import { Modal, Notice } from './obsidian.js';

// Only public course slugs leave the vault, when the reader follows a link.
const lessons = {
  capture: ['The Capturing Beast', 'pkm/the-capturing-beast-18'],
  quick: ['Catch it in seconds', 'digital-note-taking-like-a-pro/catch-it-in-seconds-i-nt-1'],
  process: ['Workflow 3 · Process', 'pkm/workflow-3-process-21'],
  think: ['Shallow Thinking vs. Deep Thinking', 'pkm/shallow-thinking-vs-deep-thinking-14'],
  plan: ['Weekly Goals and Highlight of the Day', 'task-management/weekly-goals-and-highlight-of-the-day-29'],
  reflect: ['What is Journaling?', 'digital-note-taking-like-a-pro/what-is-journaling-2505'],
  refine: ['What Does Optimization Really Mean?', 'automation/what-does-optimization-really-mean-48'],
  share: ['Workflow 5 · Share', 'pkm/workflow-5-share-23'],
};
const actions = {
  line: ['Quick capture', 'scratchpad:quick-capture'], write: ['Focus this note', 'interface:write-this'],
  inbox: ['Review the Inbox', 'focus:open-inbox'], today: ['Open Today', 'focus:open-focus-today'],
  task: ['Add a task', 'planner:add-manual-task'], week: ['Plan this week', 'planner:open-week'],
  habit: ['Open the Agenda', 'planner:open-tray'], board: ['Open the board', 'planner:open-board'],
  connect: ['Link this note', 'objects:add-link'], journal: ['Write a journal entry', 'journal:new-entry'],
  note: ['New object', 'objects:new-object'], map: ['Review the Map', 'focus:open-focus-map'],
};
const routes = {
  daily: ['Input', 'Catch one thought', 'Type @ to link people and companies. End a promise with a space and #task. Keep writing on the next line. Use #review for a loose end.', 'quick', ['line', 'write', 'inbox']],
  today: ['Output', 'What matters today?', 'Today shows your plan. Daily notes hold your words. Use #review for a loose end. Plan a Weekly Goal on today to see your Highlight here.', 'plan', ['board', 'line', 'inbox']],
  clip: ['Input', 'Will this help me now?', 'Use the Capturing Beast before saving. Which current project, Key Element or topic in focus will this help? If nothing fits, let it pass. For web clips, set the Web Clipper template folder to 06 Sources and type to source.', 'capture', ['inbox', 'note']],
  ink: ['Input', 'Keep the page or use part of it?', 'Lasso only what you want to send for transcription. Review the text, then connect it to the project or person it serves.', 'quick', ['inbox']],
  inbox: ['Control', 'What deserves a next step?', 'Choose a line and open it in context. Keep your own idea as a note, someone else’s work as a source, or a commitment as a task. Nothing to do sets it aside.', 'process', ['inbox', 'write']],
  source: ['Control', 'What changed after reading?', 'This source belongs to your Outer World. Mark it read when finished. Keep your own response separately and link it back to the source and what it helps.', 'process', ['connect', 'note', 'task']],
  note: ['Control', 'Where will you need this again?', 'Connect this thought to a project, topic, person or Key Element. If it needs more thought, set aside time for Deep Thinking.', 'think', ['connect', 'task', 'write']],
  project: ['Control', 'What moves this project forward?', 'Identify the next visible result. Add one task and choose this project in the link field. Star it only if it belongs among this week’s goals.', 'plan', ['task', 'week']],
  habit: ['Control', 'When will you practise?', 'Open Agenda → Habits. Choose Weekly and select each weekday you want. A flexible number of times per week has no automatic target. Record check-ins on the days you practise.', 'plan', ['board', 'habit']],
  week: ['Output', 'Choose the week’s priorities', 'Star up to five Weekly Goals as a guide. Link each to a project or habit. The first goal in board order on each day becomes its Highlight. Move a card to change it.', 'plan', ['board', 'today', 'task']],
  work: ['Output', 'What will you finish?', 'Keep the draft with the work. When it is useful to someone else, decide who needs it and what you want them to take away.', 'share', ['task', 'week']],
  journal: ['Refine', 'What did you learn?', 'Capture what happened in your own words. Connect the entry to the people or projects involved. Decide what to change next time.', 'reflect', ['journal', 'map']],
  review: ['Refine', 'What would you change next week?', 'Compare activity with your priorities. Opens and mentions show activity. They cannot tell you how much time you spent or whether a goal advanced.', 'refine', ['journal', 'week']],
  agents: ['Refine', 'Which decision needs your judgment?', 'Name the outcome and the files the bot may use. Check the session, provider and permissions before sending. Review the result before filing it.', 'refine', ['journal', 'week']],
  start: ['Input', 'Where do I start?', 'Use Today in ICOR Focus for your overview. Daily notes are where you write. If Today is missing, check that Focus is enabled and that your vault matches the course version. Migrating? Try one small set of notes first.', 'quick', ['today', 'line', 'write', 'inbox']],
};

export function routeFor(plugin, view) {
  const name = view?.getViewType?.() || '';
  if (name === 'icor-focus-inbox') return 'inbox';
  if (name === 'icor-html-view') return 'work';
  if (name === 'icor-focus-view') return view.getState?.().tab === 'today' ? 'today' : 'review';
  if (name === 'icor-for-life-planner-tray' && view.activeTab === 'habits') return 'habit';
  if (name.includes('icor-for-life-planner')) return 'week';
  if (name.includes('icor-chat')) return 'agents';
  if (name.includes('icor-sqlite') || name === 'myicor-dashboard') return 'review';
  if (name.includes('icor-for-life-journal')) return 'journal';
  if (name === 'icor-for-life-ink') return 'ink';
  if (name === 'icor-for-life-terminal') return 'work';
  if (name === 'pdf') return 'clip';
  if (name === 'canvas' || name === 'icor-canvases') return 'note';
  const file = view?.file;
  if (!file) return 'start';
  const type = plugin.app.metadataCache.getFileCache(file)?.frontmatter?.type;
  if (['habit', 'source', 'project', 'journal'].includes(type)) return type;
  if (type === 'handwriting') return 'ink';
  const folder = file.path.split('/')[0];
  if (/Daily Notes$/i.test(folder)) return 'daily';
  if (/Inbox$/i.test(folder)) return 'inbox';
  if (/Clippings$/i.test(folder)) return 'clip';
  if (/Planner$/i.test(folder)) return 'week';
  const stage = plugin.stageMap?.byFolder.get(folder)?.key;
  return ({ input: 'daily', output: 'work', refine: 'agents' })[stage] || 'note';
}

function label(el, stage, plugin) {
  el.addClass('icor-step-label');
  el.setText(stage);
  if (plugin.settings.workflowColour) el.dataset.icorStep = stage;
}

function lesson(parent, key) {
  const [text, path] = lessons[key];
  parent.createEl('a', { text: 'ICOR Journey · ' + text + ' ↗', attr: {
    href: 'https://app.myicor.com/courses/' + path, target: '_blank', rel: 'noopener noreferrer',
  } });
}

class Guide extends Modal {
  constructor(plugin, view) { super(plugin.app); this.plugin = plugin; this.view = view; }
  buttons(parent, ids) {
    const commands = this.app.commands;
    const row = parent.createDiv('icor-step-actions');
    for (const id of ids) {
      const [text, command] = actions[id];
      const key = 'icor-for-life-' + command;
      if (!commands?.commands?.[key]) continue;
      const button = row.createEl('button', { text, attr: { type: 'button' } });
      button.addEventListener('click', () => {
        this.close();
        if (!commands.executeCommandById(key)) new Notice('This action is unavailable in the current view.');
      });
    }
  }
  // Read only after the person opens this question. No vault titles in lesson URLs.
  captureFilter(root) {
    const filter = root.createEl('details');
    filter.createEl('summary', { text: 'Capturing Beast · What would this help?' });
    filter.addEventListener('toggle', () => {
      if (!filter.open || filter.querySelector('p')) return;
      filter.createEl('p', { text: 'Would you use this in your current work? If you cannot say why, leave it where you found it.' });
      const plugins = this.app.plugins?.plugins;
      const focus = plugins?.['icor-for-life-focus']?.api?.captureFocus?.();
      const projects = plugins?.['icor-for-life-planner']?.api?.projects?.({ status: 'active' });
      for (const [heading, rows] of [['Current projects', projects], ['Key Elements', focus?.areas], ['Topics in focus', focus?.topics], ['Goals this quarter', focus?.goals]]) {
        if (!Array.isArray(rows) || !rows.length) continue;
        const group = filter.createEl('details');
        group.createEl('summary', { text: heading + ' · ' + rows.length });
        const list = group.createDiv('icor-step-actions');
        for (const row of rows) {
          list.createEl('button', { text: row.name || row.title, attr: { type: 'button' } }).addEventListener('click', () => {
            this.close();
            this.app.workspace.openLinkText(row.path, '', true);
          });
        }
      }
      lesson(filter, 'capture');
    });
  }
  onOpen() {
    const route = routeFor(this.plugin, this.view);
    const [stage, title, copy, course, ids] = routes[route];
    const root = this.contentEl;
    root.addClass('icor-step-guide');
    label(this.titleEl.createSpan(), stage, this.plugin);
    root.createEl('h3', { text: title });
    root.createEl('p', { text: copy });
    const selected = route === 'inbox' && this.app.plugins?.plugins?.['icor-for-life-focus']?.api?.inboxSelection?.();
    if (selected) {
      root.createDiv({ cls: 'icor-step-selection', text: selected.title });
      const row = root.createDiv('icor-step-actions');
      for (const action of selected.actions) {
        const label = action.id.startsWith('carry-') ? 'Create ' + action.id.slice(6) + ' and link' : action.label;
        row.createEl('button', { text: label, attr: { type: 'button' } }).addEventListener('click', () => {
          this.close();
          action.run();
        });
      }
    } else this.buttons(root, ids);
    lesson(root, course);
    if (['source', 'inbox', 'daily', 'today', 'start'].includes(route)) this.captureFilter(root);
    if (route === 'review') {
      const planner = this.app.plugins?.plugins?.['icor-for-life-planner']?.api;
      if (planner?.week) {
        const summary = root.createEl('p');
        Promise.resolve(planner.week()).then((data) => {
          const goals = data?.weeklyGoals;
          if (!Array.isArray(goals) || !summary.isConnected) return;
          const done = goals.filter((g) => g.done).length;
          summary.setText('This week · ' + done + ' of ' + goals.length + ' Weekly Goals complete. What will you change?');
        }).catch(() => summary.remove());
      }
    }
    if (['source', 'note', 'inbox', 'clip'].includes(route)) {
      const lab = root.createEl('details', { cls: 'icor-step-lab' });
      lab.createEl('summary', { text: 'Thought Lab · Is this worth acting on?' });
      const questions = ['Does it significantly change what I know?', 'Is it worth exploring in depth?', 'Does it affect a current or upcoming project?', 'Is there an immediate next step?'];
      const result = root.createDiv('icor-step-result');
      const boxes = questions.map((text) => {
        const row = lab.createEl('label');
        const box = row.createEl('input', { attr: { type: 'checkbox' } });
        row.createSpan({ text });
        box.addEventListener('change', () => {
          result.empty();
          const yes = boxes.some((b) => b.checked);
          const act = boxes[3].checked;
          result.createEl('p', { text: act ? 'Name the next action. Link it to the work it serves.' : yes ? 'Schedule Deep Thinking. Write down the question you want to answer.' : 'Let it go or keep it with a link and a reason to return.' });
          this.buttons(result, yes ? ['task', 'write'] : ['connect', 'inbox']);
        });
        return box;
      });
      lab.append(result);
      result.createEl('p', { text: 'If all four answers are no, let it go or keep it with context.' });
      lesson(lab, course === 'think' ? 'process' : 'think');
    }
    const nav = root.createEl('details');
    nav.createEl('summary', { text: 'How the four stages fit together' });
    for (const [s, explanation, id] of [['Input','Catch a thought','line'], ['Control','Decide what to keep','inbox'], ['Output','Plan and do the work','week'], ['Refine','Review what changed','journal']]) {
      const row = nav.createDiv('icor-step-path');
      label(row.createSpan(), s, this.plugin);
      row.createSpan({ text: explanation });
      this.buttons(row, [id]);
    }
    if (!this.app.commands?.commands?.['icor-for-life-focus:open-focus-today']) nav.createEl('p', { text: routes.start[2] });
  }
  onClose() { this.contentEl.empty(); }
}

export function startGuide(plugin) {
  const ws = plugin.app.workspace;
  const open = () => new Guide(plugin, ws.activeLeaf?.view).open();
  plugin.addCommand({ id: 'workflow-guide', name: 'What next? Open the ICOR workflow guide', icon: 'compass', callback: open });
  let button, active;
  const refresh = () => {
    const view = ws.activeLeaf?.view;
    if (button && (active !== view || !button.isConnected || !plugin.settings.workflowBadge)) {
      button.remove();
      button = null;
    }
    if (!plugin.settings.workflowBadge || !view?.addAction) return;
    if (!button) {
      active = view;
      button = view.addAction('compass', 'What next?', open);
      if (!button) return;
      button.setAttribute('role', 'button');
      button.tabIndex = 0;
      button.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); open(); }
      });
    }
    const stage = routes[routeFor(plugin, view)][0];
    delete button.dataset.icorStep;
    label(button, stage, plugin);
    button.setAttribute('aria-label', stage + ' · What next?');
  };
  plugin.refreshGuide = refresh;
  for (const event of ['active-leaf-change', 'file-open', 'icor-focus-tab-change']) plugin.registerEvent(ws.on(event, refresh));
  ws.onLayoutReady(refresh);
  plugin.register?.(() => button?.remove());
}
