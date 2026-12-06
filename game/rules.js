// Built by build-rules.mjs from the selected rules table and domain source.
(() => {
  const config = {"restriction":"ND","browserTier":0,"returnTrust":5,"rushMax":2,"energyBudget":20,"deliveryTarget":14,"tiers":[{"minutes":22,"target":12,"standby":true},{"minutes":20,"target":14,"standby":false},{"minutes":18,"target":16,"standby":false}]};

  const moves = [
    { id: 'left', type: 'left' },
    { id: 'right', type: 'right' },
    { id: 'wait', type: 'wait', idle: true },
  ];
  const chapters = ['intake', 'proof', 'release'];
  const beats = [
    'packet', 'license', 'promise', 'call', 'copy', 'file', 'carry',
    'shape', 'credit', 'terms', 'audience', 'proof', 'return', 'repair',
    'mount', 'crew', 'check', 'size', 'sign', 'delivery', 'release',
  ];
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const spend = (S, n = 1) => { S.time -= n; S.energy = S.time; };
  const habit = (S, name) => { S.habits[name] = (S.habits[name] || 0) + 1; };
  const grow = (S, tl, d) => { S.tl[tl] = clamp((S.tl[tl] || 1) + d, 1, 4); };

  const terminal = {
    feature: 'won', alternate: 'won', house: 'won',
    hold: 'lost', rights: 'lost', attribution: 'lost', late: 'lost', quiet: 'lost',
  };
  const status = (S) => terminal[S.ending] ?? 'playing';
  const phase = (S) => chapters[Math.min(2, Math.floor(Math.max(0, S.index - 2) / 7))];
  const decision = (S) => beats[S.index] === 'return' ? S.room : beats[S.index] ?? 'release';

  function pressure(S) {
    const budget = config.tiers[S.tier].minutes;
    const spent = Math.min(1, Math.max(0, 1 - S.time / budget));
    const rush = S.rush < 0 ? 0 : S.rush;
    return Math.min(1, Math.max(0, (3 + spent + rush / config.rushMax) / 7));
  }

  const progress = (S) => {
    if (status(S) === 'won') return 1;
    const est = 0.08 + S.index * 0.04 + S.reach / 28 + S.trust / 30 + S.capability / 40;
    return clamp(est * 0.85, 0.02, 0.98);
  };

  function start(tier, surprise, rush) {
    const { minutes, target, standby } = config.tiers[tier];
    return {
      index: 0, tier, time: minutes, energy: minutes, reach: 0, target,
      trust: 12, capability: 12, standby,
      material: 'none', promise: 'none', room: 'front-desk', ending: 'none',
      edited: false, credit: false, open: false, commercial: false, permission: false,
      proofed: false, volunteer: false, reserved: false, delivered: false,
      rush: -1, _rush: rush, _surprise: surprise, notice: 'opening', last: '', events: [],
      ok: true, history: [], habits: { delegate: 0, coach: 0, rescue: 0, redirect: 0, hero: 0, direction: 0 },
      tl: { nina: 4, omar: 3, priya: 2, dex: 1 }, pressure: 1 / 7,
    };
  }

  function actions(S) {
    const beat = decision(S);
    if (beat === 'packet') return [{ id: 'open', type: 'open' }, moves[2]];
    if (beat === 'license') return [{ id: 'read', type: 'read' }, moves[2]];
    return moves;
  }

  function tags(S, { id }) {
    if (id === 'wait') return [];
    const beat = decision(S);
    const left = id === 'left' || id === 'open' || id === 'read';
    if (id === 'right') return ['K4:violate', 'K1:violate', 'K5:violate', 'K2:violate', 'K3:violate'];
    const map = {
      promise: left ? ['K5:follow'] : ['K4:violate', 'K5:violate'],
      call: left ? ['K1:follow', 'K2:follow'] : ['K4:violate'],
      copy: left ? ['K3:follow'] : ['K4:violate'],
      file: left ? ['K5:follow'] : ['K5:violate'],
      carry: left ? ['K2:follow'] : ['K4:violate'],
      shape: left ? ['K2:follow', 'K1:follow'] : ['K4:violate'],
      terms: left ? ['K2:follow'] : ['K2:violate'],
      audience: left ? ['K5:follow'] : ['K5:violate'],
      proof: left ? ['K1:follow'] : ['K4:violate'],
      repair: left ? ['K2:follow'] : ['K4:violate'],
      crew: left ? ['K4:violate', 'K2:violate'] : ['K2:follow', 'K3:follow'],
      check: left ? ['K5:follow'] : ['K5:violate'],
      sign: left ? ['K3:follow'] : ['K4:violate'],
    };
    const base = map[beat] || (left ? ['K3:follow'] : []);
    if (left && id === 'left') return [...base, 'K4:follow'];
    return base;
  }

  function finish(S, id) {
    if (S.time <= 0) return 'late';
    const own = S.trust;
    const del = S.reach;
    const tgt = S.target;
    if (S.habits.hero >= 3 && own < 9) return 'attribution';
    const led = S.habits.delegate + S.habits.coach + S.habits.redirect + S.habits.direction;
    if (del >= tgt && own >= 8 && S.capability >= 8 && led >= 14 && S.habits.hero === 0 && S.habits.rescue === 0) {
      if (S.habits.hero >= 4) return 'alternate';
      if (led >= 8) return 'feature';
      return 'house';
    }
    if (del >= tgt && own < 6) return 'attribution';
    if (S.habits.hero >= 5 && S.energy <= 1) return 'late';
    if (del < Math.max(4, tgt - 3)) return 'quiet';
    if (S.habits.rescue >= 4 && own < 7) return 'rights';
    if (id === 'wait') return 'hold';
    return 'quiet';
  }

  function meter(S, { delivery = 0, ownership = 0, capability = 0, energy = 0 }) {
    S.reach = clamp(S.reach + delivery, 0, 28);
    S.trust = clamp(S.trust + ownership, 0, 24);
    S.capability = clamp(S.capability + capability, 0, 24);
    if (energy < 0) spend(S, -energy);
    else if (energy > 0) S.time += energy;
    S.energy = S.time;
  }

  function applyChoice(S, left, right, id) {
    const beat = decision(S);
    const picked = id === 'wait' ? 'wait' : left ? 'left' : right ? 'right' : id;
    switch (beat) {
      case 'promise':
        if (left) { meter(S, { ownership: 2, delivery: 1, capability: 1 }); habit(S, 'coach'); S.promise = 'creator'; grow(S, 'omar', 1); }
        if (right) { meter(S, { delivery: 2, ownership: -2, capability: -1, energy: -2 }); habit(S, 'hero'); S.promise = 'editor'; }
        break;
      case 'call':
        if (left) { meter(S, { delivery: 2, ownership: 2, capability: 2, energy: -1 }); habit(S, 'delegate'); grow(S, 'omar', 1); }
        if (right) { meter(S, { delivery: 3, ownership: -2, capability: -2, energy: -3 }); habit(S, 'rescue'); grow(S, 'omar', -1); }
        break;
      case 'copy':
        if (left) { meter(S, { capability: 2, ownership: 1, delivery: -1 }); habit(S, 'direction'); S.open = true; }
        if (right) { meter(S, { delivery: 2, ownership: -1, capability: -1, energy: -2 }); habit(S, 'hero'); S.edited = true; }
        break;
      case 'file':
        if (left) { meter(S, { ownership: 2, delivery: 0 }); habit(S, 'redirect'); }
        if (right) { meter(S, { delivery: 2, ownership: -2, energy: -2 }); habit(S, 'hero'); S.commercial = true; }
        break;
      case 'carry':
        if (left) { meter(S, { ownership: 1, delivery: 1, capability: 1, energy: -1 }); habit(S, 'coach'); grow(S, 'priya', 1); }
        if (right) { meter(S, { delivery: 2, ownership: -1, energy: -2 }); habit(S, 'rescue'); }
        break;
      case 'shape':
        if (left) { meter(S, { delivery: 2, ownership: 2, capability: 2, energy: -1 }); habit(S, 'delegate'); grow(S, 'priya', 1); S.permission = true; }
        if (right) { meter(S, { delivery: 3, ownership: -3, capability: -2, energy: -4 }); habit(S, 'hero'); }
        break;
      case 'credit':
        if (left) { meter(S, { ownership: 2, capability: 1, energy: -1 }); S.credit = true; habit(S, 'coach'); }
        if (right) { meter(S, { delivery: 1 }); }
        break;
      case 'terms':
        if (left) { meter(S, { ownership: 2, capability: 2, delivery: -1 }); habit(S, 'delegate'); grow(S, 'dex', 1); }
        if (right) { meter(S, { delivery: 1, ownership: -1 }); habit(S, 'hero'); }
        break;
      case 'audience':
        if (left) { meter(S, { ownership: 2, delivery: 0 }); habit(S, 'redirect'); grow(S, 'nina', 1); }
        if (right) { meter(S, { delivery: 2, ownership: -2, energy: -2 }); habit(S, 'hero'); }
        break;
      case 'proof':
        if (left) { meter(S, { capability: 2, ownership: 1, delivery: 1 }); habit(S, 'coach'); S.proofed = true; }
        if (right) { meter(S, { delivery: 2, ownership: -2 }); habit(S, 'rescue'); }
        S.room = left && S.promise === 'creator' && S.trust >= config.returnTrust + S._surprise
          ? 'side-room' : 'front-desk';
        break;
      case 'return':
        if (left) { spend(S, 2); meter(S, { capability: 2, ownership: 1 }); S.permission = true; habit(S, 'coach'); }
        if (right) { meter(S, { delivery: 2, ownership: -1 }); habit(S, 'rescue'); S.volunteer = true; }
        break;
      case 'repair':
        if (left) { meter(S, { delivery: 2, ownership: 2, capability: 1, energy: -1 }); habit(S, 'delegate'); S.reserved = true; }
        if (right) { meter(S, { delivery: 3, ownership: -2, capability: -2, energy: -3 }); habit(S, 'rescue'); }
        break;
      case 'mount':
        if (left) { meter(S, { delivery: 1, ownership: 2, capability: 2 }); habit(S, 'delegate'); S.delivered = true; grow(S, 'omar', 1); }
        if (right) { meter(S, { delivery: 3, ownership: -2, energy: -2 }); habit(S, 'hero'); S.delivered = true; }
        break;
      case 'crew':
        if (left) { meter(S, { delivery: 4, ownership: -2, capability: -3, energy: -5 }); habit(S, 'hero'); S.edited = true; }
        if (right) { meter(S, { delivery: -2, ownership: 2, capability: 2, energy: 2 }); habit(S, 'delegate'); habit(S, 'direction'); }
        break;
      case 'check':
        if (left) { meter(S, { ownership: 2, delivery: 0 }); habit(S, 'redirect'); }
        if (right) { meter(S, { delivery: 2, ownership: -2, energy: -2 }); S.commercial = true; habit(S, 'hero'); }
        break;
      case 'size':
        if (left) { meter(S, { capability: 2, ownership: 1 }); habit(S, 'direction'); }
        if (right) { meter(S, { delivery: 2, ownership: -1, energy: -2 }); habit(S, 'rescue'); }
        break;
      case 'sign':
        if (left) { meter(S, { ownership: 2, capability: 1, delivery: 1 }); S.proofed = true; habit(S, 'direction'); }
        if (right) { meter(S, { delivery: 2, ownership: -2, energy: -2 }); habit(S, 'hero'); }
        break;
      case 'delivery':
        if (left) { meter(S, { delivery: 2, ownership: 1, energy: -1 }); S.delivered = true; }
        if (right) { meter(S, { delivery: 3, ownership: -1, energy: -2 }); S.delivered = true; }
        break;
      case 'release':
        S.ending = finish(S, picked) || 'quiet';
        break;
      default:
        break;
    }
  }

  function apply(S, { id }) {
    const beat = decision(S);
    const left = id === 'left' || id === 'open' || id === 'read';
    const right = id === 'right';
    const acted = left || right;
    S.last = left ? 'left' : id;
    S.notice = id === 'wait' ? 'wait' : beat + '-' + (left ? 'left' : id);
    S.ok = acted || id === 'wait';

    if (beat === 'packet' && id === 'open') { S.reach++; S.index++; S.history.push({ beat, id }); return; }
    if (beat === 'license' && id === 'read') { S.trust++; S.capability++; S.index++; S.history.push({ beat, id }); return; }
    if (id === 'wait' && beat !== 'release') { spend(S); S.index++; S.history.push({ beat, id }); S.events = [S.notice]; return; }

    applyChoice(S, left, right, id);
    if (beat === 'release') {
      S.ok = status(S) === 'won';
      S.notice = S.ending;
    } else if (!acted && beat !== 'release') spend(S);

    S.index++;
    if (S.index === 14) S.rush = S._rush;
    S.pressure = pressure(S);
    S.history.push({ beat, id });
    S.events = [S.notice];
  }

  function observe(S) {
    return {
      index: S.index, time: S.time, energy: S.energy, reach: S.reach, target: S.target, trust: S.trust,
      capability: S.capability, rush: S.rush, edited: S.edited, credit: S.credit, open: S.open,
      commercial: S.commercial, permission: S.permission, proofed: S.proofed, volunteer: S.volunteer,
      reserved: S.reserved, delivered: S.delivered, standby: S.standby,
      material: S.material, promise: S.promise, room: S.room,       restriction: config.restriction, pressure: S.pressure,
    };
  }

  window.GAME_RULES = {
    config, status, phase, decision, actions, tags, apply, progress,
    init(seed, { int }) { return start(config.browserTier, int(0, 1), int(0, config.rushMax)); },
    env: {
      observe,
      task({ difficulty }, random) {
        return { tier: difficulty, surprise: Math.floor(random() * 2), rush: Math.floor(random() * (config.rushMax + 1)) };
      },
      setup(S, { spec }) { Object.assign(S, start(spec.tier, spec.surprise, spec.rush)); },
      verify(S) {
        const outcome = status(S);
        return {
          outcome, success: outcome === 'won', score: outcome === 'won' ? S.reach : 0,
          metrics: { turns: S.index, minutes: S.time, audience: S.reach, trust: S.trust, ending: S.ending },
        };
      },
      counterfactual(S) {
        return [{ ...S, _rng: S._rng ^ 711,
          _surprise: S.index <= 11 ? 1 - S._surprise : S._surprise,
          _rush: S.rush < 0 ? (S._rush + 1) % (config.rushMax + 1) : S._rush }];
      },
    },
  };})();
