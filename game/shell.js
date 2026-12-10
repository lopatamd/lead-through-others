// Shared template shell structure, with chapter, handoff and licence feedback
// in place of the order quota and wall-clock delivery loop.
import * as scene from './scene.js';
import { playCue } from './sound.js';
import { createTutorial } from './tutorial.mjs';
import presentation from './presentation.js';

const $ = (selector) => document.querySelector(selector);
const ui = Object.fromEntries(['stage', 'objects', 'scenery', 'settings', 'stats', 'news', 'end', 'menu',
  'pause', 'resume', 'reset', 'restart', 'locale', 'sound'].map((id) => [id, $('#' + id)]));
const canvas = $('canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const kernel = window.GAKernel(window.GAME_RULES);
const G = kernel.api;
const query = new URLSearchParams(location.search);
const seed = (Number(query.get('seed')) >>> 0) || 1;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const dictionary = {};
const roles = ['sky', 'surface', 'ink', 'accent', 'on-accent', 'danger', 'success', 'mid', 'night', 'ground'];
const style = getComputedStyle(document.documentElement);
const palette = Object.fromEntries(roles.map((role) => [role, style.getPropertyValue('--ga-' + role).trim()]));

let lang = query.get('lang') === 'zh-CN' ? 'zh-CN' : 'en';
let sound = false;
let paused = false;
let startedAt = 0;
let stoppedAt = 0;
let actionAt = -10000;
let layout;
let dpr;
let tutorial;
let actors = [];
let bubble;
let spoken = '';
let portrait;
window.__GA__ = G;
window.__GA_READY__ = false;
window.__GA_LIFE__ = () => {
  if (!layout) return null;
  const x = layout.w * .5, y = layout.foot, unit = layout.size * .17;
  return { actors, depth: { mode: 'layered', origin: { x, y }, across: { x: x + unit, y },
    away: { x: x + unit * .24, y: y - unit * .65 }, raised: { x, y: y - unit } } };
};

window.__GA_ART_STAGE__ = () => ({
  scene: presentation.art.room,
  subjects: actors.map((a) => ({ id: a.id, kind: 'actor', layer: canvas,
    bounds: a.bounds, face: a.face, root: a.root, height: layout.size,
    contact: { point: a.root, surface: { x: a.root.x, y: layout.foot } } })),
});

const local = () => dictionary[lang];
const t = (key, values = {}) => (local()[key] ?? key).replace(/\{(\w+)\}/g, (_, id) => values[id] ?? '');
const text = (el, value) => { el.textContent = value; };
function item(parent, tag, label, attrs = {}) {
  const node = document.createElement(tag);
  if (label) node.textContent = label;
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  parent.append(node);
  return node;
}
function position(el, x, y) {
  el.style.left = x + 'px';
  el.style.top = y + 'px';
}
function button(id, label, slot, main) {
  const idle = id === 'wait';
  const el = item(ui.objects, 'button', '', {
    type: 'button', class: 'ga-button target ' + (idle ? 'idle' : 'docket'),
    'data-ga-action': id,
  });
  if (main) el.dataset.primary = '';
  if (!idle) {
    el.dataset.gaWorldObject = id;
    item(el, 'span', slot === 2 ? '▤' : '◆', { 'aria-hidden': 'true', class: 'symbol' });
  }
  item(el, 'span', label);
  const deferGap = layout.short ? 96 : layout.phone ? 92 : 56;
  const y = idle ? layout.actionY - deferGap : layout.actionY;
  const tri = layout.short && !layout.phone;
  const x = idle ? layout.w / 2
    : tri ? layout.w * [.17, .5, .83][slot]
      : slot === 1 ? layout.w / 2 : layout.docket[slot === 2 ? 1 : 0];
  position(el, x, y);
  el.onclick = () => {
    const focus = el.matches(':focus-visible');
    if (!paused && G.step(id) && focus) {
      (ui.objects.querySelector('[data-primary]') ?? ui.objects.querySelector('button') ?? ui.restart)
        .focus({ preventScroll: true });
    }
  };
}

function size() {
  const ratio = devicePixelRatio || 1;
  if (layout?.w === innerWidth && layout?.h === innerHeight && dpr === ratio) return false;
  dpr = ratio;
  layout = scene.composition(innerWidth, innerHeight);
  canvas.width = Math.round(layout.w * dpr);
  canvas.height = Math.round(layout.h * dpr);
  return true;
}

function renderDOM() {
  size();
  const S = kernel.S, C = local(), result = G.status();
  const step = kernel.def.decision(S);
  const chapter = Math.min(4, Math.max(0, Math.floor((Math.max(0, S.index - 2)) / 4)));
  const current = C.scenarios?.[step] || C.beats?.[step] || C.beats?.release || { cue: '', left: 'Continue', right: 'Continue' };
  document.title = C.title;
  document.documentElement.lang = lang;
  ui.stage.dataset.status = result;
  ui.stage.dataset.chapter = String(chapter);
  text($('#mast h1'), C.title);
  text($('#subtitle'), C.subtitle);
  text($('.goal'), C.goal);
  text(ui.pause, C.pause);
  text(ui.locale, C.language);
  text(ui.sound, C[sound ? 'mute' : 'sound']);
  ui.sound.setAttribute('aria-pressed', String(sound));
  text($('#menu h2'), C.paused);
  text(ui.resume, C.resume);
  text(ui.reset, C.restart);
  text(ui.restart, C.restart);

  const statsRoot = ui.stats;
  ui.stats.replaceChildren();
  const endStats = $('#end-stats');
  if (endStats) endStats.replaceChildren();
  const sprint = Math.min(5, Math.floor(S.index / 4) + 1);
  const measureInto = (label, meter) => {
    const props = { class: 'measure' };
    if (meter) Object.assign(props, {
      'data-ga-meter': meter.id, 'data-ga-meter-label': label,
      'data-ga-min': 0, 'data-ga-max': meter.max, 'data-ga-threshold': meter.threshold,
      'data-ga-fail': meter.fail ?? 'below', 'data-ga-level': meter.warning ? 'danger' : 'ok',
    });
    return item(statsRoot === ui.stats ? ui.stats : statsRoot, 'span', label, props);
  };
  measureInto(C.chapter[chapter] + ' · ' + t('part', { n: sprint, total: 5 }));
  measureInto(t('clock', S), { id: 'time', max: kernel.def.config.tiers[S.tier].minutes, threshold: 0, warning: S.time <= 4 });
  const reachWarn = S.reach < S.target || (S.index >= 15 && S.reach < S.target);
  measureInto(t('score', S), { id: 'reach', max: 28, threshold: S.target, warning: reachWarn });
  if (S.index > 1) {
    measureInto(t('stress', S), { id: 'stress', max: 24, threshold: 22, warning: S.stress >= 14, fail: 'above' });
    if (!layout?.phone) {
      measureInto(t('trust', S), { id: 'trust', max: 24, threshold: 12, warning: S.trust < 10 });
      measureInto(t('capability', S), { id: 'capability', max: 24, threshold: 11, warning: (S.capability ?? 12) < 9 });
    } else {
      measureInto(t('trust', S), { id: 'trust', max: 24, threshold: 12, warning: S.trust < 10 });
    }
  }
  ui.objects.replaceChildren();
  ui.scenery.replaceChildren();
  bubble = item(ui.scenery, 'div', '', { class: 'annotation speech', 'aria-hidden': 'true' });
  const portraitPixels = Math.ceil(23 * dpr);
  portrait = item(bubble, 'canvas', '', { width: portraitPixels, height: portraitPixels });
  item(bubble, 'span', '', { 'data-ga-life-line': '' });
  spoken = '';

  if (result === 'playing') {
    const legal = G.legalActions();
    const has = (id) => legal.some((action) => action.id === id);
    const pickLabel = (id) => {
      if (id === 'wait') return C.wait;
      if (id === 'center') return current.center ?? current.left;
      if (id === 'right') return current.right;
      return step === 'sign' && S.material !== 'feature' ? C.signFallback : current.left;
    };
    for (const { id } of legal) {
      const slot = id === 'right' ? 2 : id === 'center' ? 1 : 0;
      button(id, pickLabel(id), slot, ['open', 'read'].includes(id));
    }
    let cue = current.cue;
    if (step === 'side-room') cue = has('left') ? C.creatorReturns : C.creatorHelps;
    if (step === 'front-desk') cue = C.creatorGone;
    if (step === 'copy' && !has('right')) cue = C.mainOnly;
    if (step === 'mount' && !has('right')) cue = C.mountCurrent;
    const heading = item(ui.scenery, 'p', cue, { class: 'annotation scene-line' });
    const sceneY = S.index === 0 ? (layout.phone ? .52 : .42) : (layout.phone ? .40 : layout.short ? .28 : .26);
    position(heading, layout.w / 2, layout.h * sceneY);
    if (current.signal && !layout.phone) {
      const sig = item(ui.scenery, 'p', current.signal, { class: 'annotation readiness-line' });
      position(sig, layout.w / 2, layout.h * (layout.short ? .34 : .32));
    }
    if (S.index >= 2 && S.index <= 16) {
      const card = item(ui.scenery, 'p', C.licence, { class: 'annotation rights-slip' });
      position(card, layout.w / 2, layout.h * .842);
    } else if (S.rush >= 0) {
      const slip = item(ui.scenery, 'p', t('condition', S), { class: 'annotation travel-slip' });
      position(slip, layout.w / 2, layout.h * .842);
    }
  }

  ui.objects.inert = paused || result !== 'playing';
  ui.end.hidden = result === 'playing';
  if (ui.end) ui.end.dataset.result = result;
  ui.menu.hidden = !paused;
  ui.news.hidden = result !== 'playing' || S.index < 3;
  const promise = { creator: 'promiseKept', editor: 'promiseEditor', none: 'promiseNone' }[S.promise];
  const copies = { feature: 'featureCopy', alternate: 'alternateCopy', house: 'houseCopy' };
  const copy = copies[S.material] ? t('material', { copy: C[copies[S.material]] }) : C.noMaterial;
  text(ui.news, [C[promise], copy, S.material !== 'house' && S.index > 7 ? C[S.credit ? 'creditOk' : 'creditMissing'] : '']
    .filter(Boolean).join(' · '));
  if (result !== 'playing') {
    const mark = (id, bad) => {
      const node = ui.stats.querySelector(`[data-ga-meter="${id}"]`) || $('#tally [data-ga-meter="' + id + '"]');
      if (node && bad) node.dataset.gaLevel = 'danger';
    };
    if (S.ending === 'quiet' || S.ending === 'hold') mark('reach', S.reach < S.target);
    if (S.ending === 'late') mark('stress', S.stress >= 14);
    if (S.ending === 'attribution' || S.ending === 'rights') mark('trust', S.trust < 12);
  }
  if (result !== 'playing') {
    requestAnimationFrame(() => ui.end.scrollTo(0, 0));
    text($('#end h2'), C.reflectTitle || C[S.ending]);
    const causes = { feature: 'reasonFeature', alternate: 'reasonAlternate', house: 'reasonHouse',
      rights: 'reasonRights', attribution: 'reasonAttribution', late: 'reasonLate', quiet: 'reasonQuiet', hold: 'reasonHold' };
    const cause = $('#end [data-ga-cause]');
    cause.dataset.gaCause = S.ending === 'late' ? (S.stress >= 22 ? 'stress' : 'time')
      : ['quiet', 'hold'].includes(S.ending) ? 'reach'
        : S.ending === 'attribution' ? 'trust' : 'trust';
    if (['quiet', 'hold'].includes(S.ending)) cause.dataset.gaCause = 'reach';
    const reasonKey = S.ending === 'late' && S.stress >= 22 ? 'reasonLate' : (causes[S.ending] || 'reasonFeature');
    const causeText = ['quiet', 'hold'].includes(S.ending) ? t('reasonQuiet', S) : t(reasonKey, S);
    text(cause, causeText);
    if (result === 'lost') {
      cause.dataset.gaLossMeter = S.ending === 'late' && S.stress >= 22 ? 'stress'
        : ['quiet', 'hold'].includes(S.ending) ? 'reach' : 'trust';
    }
  text($('#end .recap'), C[S.ending] + ' — ' + C[promise]);
    const tally = $('#tally');
    tally.replaceChildren();
    const h = S.habits || {};
    item(tally, 'p', `${C.reflectHabits}: ` + [
      [C.habitDelegate, h.delegate], [C.habitCoach, h.coach], [C.habitRedirect, h.redirect],
      [C.habitDirection, h.direction], [C.habitRescue, h.rescue], [C.habitHero, h.hero],
      [C.habitSoftown, h.softown], [C.habitAnxious, h.anxious],
    ].filter(([, n]) => n).map(([l, n]) => `${l} ${n}`).join(' · ') || '—');
  const dateLine = S.dateCommits >= 2 ? t('dateOwnerVasile', { count: S.dateCommits })
      : S.dateCommits === 0 && S.dateOwner !== 'vasile' ? t('dateOwnerTL', { owners: 'Omar, Priya, Nina' })
        : t('dateOwnerMixed', { count: S.dateCommits });
    item(tally, 'p', t('reflectDates', { summary: dateLine }));
    const tl = S.tl || {};
    item(tally, 'p', `${C.reflectTL}: Nina ${tl.nina}/4 · Omar ${tl.omar}/4 · Priya ${tl.priya}/4 · Dex ${tl.dex}/4`);
    const lossReach = S.reach < S.target;
    const lossStress = S.stress >= 22;
    item(tally, 'p', t('score', S), { class: 'recap-stat' });
    item(tally, 'p', t('stress', S), { class: 'recap-stat' });
    item(tally, 'p', `Ownership ${S.trust} · Capability ${S.capability ?? 12} · Energy ${S.time}`);
    const patterns = [];
    if (h.rescue) patterns.push(`rescued ${h.rescue} time${h.rescue > 1 ? 's' : ''}`);
    if (h.hero) patterns.push(`hero mode ${h.hero}×`);
    if (h.redirect) patterns.push(`redirected the PM ${h.redirect} time${h.redirect > 1 ? 's' : ''}`);
    if (h.delegate) patterns.push(`delegated with outcome ${h.delegate}×`);
    if (h.coach) patterns.push(`coached ${h.coach}×`);
    if (S.dateCommits) patterns.push(`you owned ${S.dateCommits} date promise(s)`);
    item(tally, 'p', t('reflectPatterns', { patterns: patterns.join('; ') || 'steady defaults' }));
    const practice = S.dateCommits >= 2 ? 'Pick one Jordan ask this week and route it to the owning TL before you reply.'
      : h.rescue >= 2 ? 'When you feel the rescue urge, book a 15-minute coach slot instead of opening the repo.'
        : h.redirect >= 3 ? 'Keep redirecting: reply to PMs with “loop [TL] — they own the date.”'
          : 'In your next 1:1, ask each TL what decision they want back from you.';
    item(tally, 'p', t('practiceWeek', { practice }));
    for (const key of ['takeaway1', 'takeaway2', 'takeaway3']) item(tally, 'p', C[key]);
  }
  document.body.classList.toggle('past-tutorial', S.index >= 2);
}

function showLife(S, elapsed, age) {
  const opening = S.index === 0 && !layout.phone;
  const dialog = opening ? (reduced.matches ? 0 : Math.floor(elapsed / 1.8)) : -1;
  const bark = !opening && age >= 0 && age < 1200 && !reduced.matches;
  const actor = dialog >= 0 && dialog < 2 ? actors[dialog] : bark ? actors.at(-1) : null;
  bubble.hidden = !actor || G.status() !== 'playing';
  if (bubble.hidden) return;
  const message = local().life[opening ? dialog : 2];
  if (spoken !== message) {
    text(bubble.lastElementChild, message);
    const c = portrait.getContext('2d');
    c.setTransform(portrait.width / 28, 0, 0, portrait.height / 28, 0, 0);
    c.fillStyle = actor.id === 'creator' ? palette.accent : palette.success;
    c.fillRect(0, 0, 28, 28);
    c.fillStyle = palette.surface;
    c.beginPath();
    c.ellipse(14, 14, 8, 9, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = palette.ink;
    c.fillRect(11, 13, 2, 2);
    c.fillRect(17, 13, 2, 2);
    c.fillRect(12, 18, 5, 1);
    Object.assign(bubble.dataset, {
      gaLifeSpeech: opening ? 'arrival-' + dialog : 'reply-' + S.index,
      speaker: actor.id, recipient: opening ? actors[1 - dialog]?.id ?? '' : '',
      kind: opening ? 'exchange' : 'bark', exchange: 'packet',
    });
    spoken = message;
  }
  const half = bubble.offsetWidth / 2;
  const x = Math.max(half + 4, Math.min(layout.w - half - 4, actor.x));
  bubble.style.setProperty('--tail', Math.round(actor.x - x) + 'px');
  position(bubble, x, actor.y);
}
function draw(now) {
  if (size()) renderDOM();
  const frameTime = paused ? stoppedAt : now;
  const age = frameTime - actionAt;
  const elapsed = Math.max(0, (frameTime - startedAt) / 1000);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  actors = scene.paint(ctx, layout, palette, presentation.art.room, kernel.S, {
    motion: !reduced.matches, idle: reduced.matches ? 0 : elapsed, age, status: G.status(),
  });
  showLife(kernel.S, elapsed, age);
  requestAnimationFrame(draw);
}

kernel.on((event, action) => {
  if (event === 'reset' || event === 'restore') {
    startedAt = performance.now();
    actionAt = -10000;
  } else actionAt = performance.now();
  renderDOM();
  if (event === 'reset' || event === 'restore') {
    tutorial?.start();
    if (kernel.S.index === 1 && kernel.S.history[0]?.id === 'open') tutorial?.actionApplied('open');
    else if (kernel.S.index > 0) tutorial?.skip();
  }
  if (event === 'step') {
    if (!tutorial?.actionApplied(action.id) && kernel.S.index <= 2) tutorial?.skip();
    if (sound) playCue(G.status() === 'won' ? 'won' : kernel.S.ok ? 'good' : 'miss',
      presentation.art.room === 'cinema' ? 'square' : 'triangle');
  }
});

function togglePause(next) {
  if (G.status() !== 'playing') return;
  const now = performance.now();
  if (next) stoppedAt = now;
  else {
    startedAt += now - stoppedAt;
    actionAt += now - stoppedAt;
  }
  paused = next;
  renderDOM();
  (paused ? ui.resume : ui.pause).focus();
}
function restart() {
  paused = false;
  G.reset(seed);
  ui.objects.querySelector('[data-primary]')?.focus();
}
ui.pause.onclick = () => togglePause(true);
ui.resume.onclick = () => togglePause(false);
ui.restart.onclick = ui.reset.onclick = restart;
ui.sound.onclick = () => {
  sound = !sound;
  if (sound) playCue('good', 'triangle');
  renderDOM();
};
ui.locale.hidden = true;
document.addEventListener('keydown', (event) => {
  if (event.code === 'Escape' && !event.repeat) togglePause(!paused);
});

try {
  await Promise.all(['zh-CN', 'en'].map(async (locale) => {
    const response = await fetch('./i18n/' + locale + '.json');
    if (!response.ok) throw new Error('Locale unavailable: ' + locale);
    dictionary[locale] = await response.json();
  }));
  G.reset(seed);
  tutorial = createTutorial({ script: presentation.tutorial, strings: local(), onReplay: restart });
  requestAnimationFrame(draw);
  window.__GA_READY__ = true;
} catch (error) {
  text(ui.news, error.message);
  throw error;
}
