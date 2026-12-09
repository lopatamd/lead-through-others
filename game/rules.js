// Built
(() => {
  const config = {"restriction":"ND","browserTier":0,"returnTrust":5,"rushMax":2,"energyBudget":20,"deliveryTarget":14,"tiers":[{"minutes":22,"target":13,"standby":true},{"minutes":20,"target":15,"standby":false},{"minutes":18,"target":17,"standby":false}]};

  const moves = [
    { id: 'left', type: 'left' },
    { id: 'center', type: 'center' },
    { id: 'right', type: 'right' },
    { id: 'wait', type: 'wait', idle: true },
  ];
  const chapters = ['intake', 'proof', 'release'];
  const beats = [
    'packet', 'license', 'promise', 'golive', 'call', 'copy', 'file', 'carry',
    'shape', 'worry', 'terms', 'audience', 'proof', 'return', 'repair',
    'mount', 'crew', 'confirm', 'sign', 'delivery', 'release',
  ];
  const dateBeats = new Set(['promise', 'golive', 'confirm', 'sign']);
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
    const load = S.stress / 24;
    return Math.min(1, Math.max(0, (3 + spent + rush / config.rushMax + load) / 8));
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
      trust: 11, capability: 11, stress: 6, standby,
      material: 'none', promise: 'none', room: 'front-desk', ending: 'none',
      edited: false, credit: false, open: false, commercial: false, permission: false,
      proofed: false, volunteer: false, reserved: false, delivered: false,
      rush: -1, _rush: rush, _surprise: surprise, notice: 'opening', last: '', events: [],
      ok: true, history: [], pending: [],
      dateOwner: 'none', dateCommits: 0, delegatedDate: false, checkIn: false, pmRelief: 0,
      habits: {
        delegate: 0, coach: 0, rescue: 0, redirect: 0, hero: 0, direction: 0,
        softown: 0, anxious: 0,
      },
      tl: { nina: 4, omar: 3, priya: 2, dex: 1 }, pressure: 1 / 8,
    };
  }

  function queue(S, kind, turns, meta = {}) {
    S.pending.push({ kind, turns, ...meta });
  }

  function settlePending(S) {
    const due = [];
    S.pending = (S.pending || []).filter((p) => {
      p.turns -= 1;
      if (p.turns <= 0) { due.push(p); return false; }
      return true;
    });
    for (const p of due) {
      if (p.kind === 'commit') {
        meter(S, { delivery: -2, ownership: -2, capability: -1, stress: 4 });
        grow(S, p.tl || 'omar', -1);
        S.pmRelief = Math.max(0, S.pmRelief - 1);
      } else if (p.kind === 'soft') {
        meter(S, { delivery: -1, ownership: -2, stress: 3 });
        grow(S, p.tl || 'omar', -1);
      } else if (p.kind === 'worry') {
        meter(S, { stress: 4, ownership: -1 });
      } else if (p.kind === 'slip') {
        if (S.checkIn) {
          meter(S, { delivery: -1, ownership: 2, capability: 2, stress: -2 });
          grow(S, p.tl || 'omar', 1);
          habit(S, 'coach');
        } else {
          meter(S, { delivery: -4, ownership: -3, stress: 5 });
          grow(S, p.tl || 'omar', -1);
        }
      } else if (p.kind === 'anxious') {
        meter(S, { delivery: 1, ownership: -3, capability: -2, stress: 4, energy: -2 });
        grow(S, p.tl || 'omar', -1);
      }
    }
  }

  function actions(S) {
    const beat = decision(S);
    if (beat === 'packet') return [{ id: 'open', type: 'open' }, moves[3]];
    if (beat === 'license') return [{ id: 'read', type: 'read' }, moves[3]];
    if (dateBeats.has(beat) || beat === 'worry') return [moves[0], moves[1], moves[2], moves[3]];
    return [moves[0], moves[2], moves[3]];
  }

  function tags(S, { id }) {
    if (id === 'wait') return [];
    const beat = decision(S);
    const left = id === 'left' || id === 'open' || id === 'read';
    const center = id === 'center';
    const right = id === 'right';
    if (right) return ['K4:violate', 'K1:violate', 'K5:violate', 'K2:violate', 'K3:violate'];
    if (center && dateBeats.has(beat)) return ['K4:violate', 'K5:violate'];
    const map = {
      promise: left ? ['K5:follow', 'K2:follow'] : [],
      golive: left ? ['K2:follow', 'K5:follow'] : [],
      call: left ? ['K1:follow', 'K2:follow'] : ['K4:violate'],
      copy: left ? ['K3:follow'] : ['K4:violate'],
      file: left ? ['K5:follow'] : ['K5:violate'],
      carry: left ? ['K2:follow'] : ['K4:violate'],
      shape: left ? ['K2:follow', 'K1:follow'] : ['K4:violate'],
      worry: left ? ['K2:follow', 'K1:follow'] : center ? ['K2:follow'] : ['K4:violate', 'K1:violate'],
      terms: left ? ['K2:follow'] : ['K2:violate'],
      audience: left ? ['K5:follow'] : ['K5:violate'],
      proof: left ? ['K1:follow'] : ['K4:violate'],
      repair: left ? ['K2:follow'] : ['K4:violate'],
      confirm: left ? ['K5:follow', 'K2:follow'] : [],
      crew: left ? ['K4:violate', 'K2:violate'] : ['K2:follow', 'K3:follow'],
      sign: left ? ['K3:follow', 'K2:follow'] : [],
    };
    const base = map[beat] || (left ? ['K3:follow'] : []);
    if (left && id === 'left') return [...base, 'K4:follow'];
    if (center && beat === 'worry') return ['K4:violate'];
    return base;
  }

  function finish(S, id) {
    if (S.time <= 0) return 'late';
    if (S.stress >= 22) return 'late';
    const own = S.trust;
    const del = S.reach;
    const tgt = S.target;
    const led = S.habits.delegate + S.habits.coach + S.habits.redirect + S.habits.direction;
    const trap = S.habits.hero + S.habits.rescue + S.habits.softown + S.habits.anxious;
    if (S.dateCommits >= 2 && own < 11) return 'attribution';
    if (S.habits.hero >= 3 && own < 10) return 'attribution';
    if (del >= tgt && own >= 10 && S.capability >= 9 && led >= 12 && trap <= 5
      && S.stress <= 14 && S.habits.hero === 0 && S.habits.rescue <= 2 && S.dateCommits === 0) {
      return led >= 15 ? 'feature' : 'house';
    }
    if (del >= tgt && (S.habits.hero >= 2 || S.dateCommits >= 1 || S.habits.softown >= 2)) return 'alternate';
    if (del >= tgt && own < 8) return 'attribution';
    if (S.habits.hero >= 4 && S.energy <= 2) return 'late';
    if (del < Math.max(5, tgt - 2)) return 'quiet';
    if (S.habits.rescue >= 3 && own < 8) return 'rights';
    if (id === 'wait') {
      S.reach = Math.min(S.reach, tgt - 1);
      return 'hold';
    }
    return 'quiet';
  }

  function meter(S, { delivery = 0, ownership = 0, capability = 0, energy = 0, stress = 0 }) {
    S.reach = clamp(S.reach + delivery, 0, 28);
    S.trust = clamp(S.trust + ownership, 0, 24);
    S.capability = clamp(S.capability + capability, 0, 24);
    S.stress = clamp(S.stress + stress, 0, 24);
    if (energy < 0) spend(S, -energy);
    else if (energy > 0) S.time += energy;
    S.energy = S.time;
  }

  function ownDate(S, tl, id, beat) {
    S.dateOwner = 'vasile';
    S.dateCommits += 1;
    meter(S, { delivery: 4, ownership: -2, stress: 4, capability: -1 });
    habit(S, 'hero');
    S.pmRelief += 1;
    S.promise = 'editor';
    queue(S, 'commit', 2, { tl });
    if (beat === 'golive') queue(S, 'slip', 3, { tl });
  }

  function softDate(S, tl) {
    S.dateOwner = 'vasile';
    meter(S, { delivery: 3, ownership: -1, stress: 3 });
    habit(S, 'softown');
    S.pmRelief += 1;
    queue(S, 'soft', 1, { tl });
    queue(S, 'worry', 2, { tl });
  }

  function redirectDate(S, tl) {
    S.dateOwner = tl;
    S.delegatedDate = true;
    meter(S, { delivery: 1, ownership: 2, capability: 1, stress: -2 });
    habit(S, 'redirect');
    habit(S, 'delegate');
    S.promise = 'creator';
    grow(S, tl, 1);
  }

  function applyChoice(S, left, center, right, id) {
    const beat = decision(S);
    const picked = id === 'wait' ? 'wait' : left ? 'left' : center ? 'center' : right ? 'right' : id;
  const tl = beat === 'golive' || beat === 'confirm' ? 'priya' : beat === 'sign' ? 'nina' : 'omar';
    switch (beat) {
      case 'promise':
        if (left) { habit(S, 'coach'); meter(S, { ownership: 2, capability: 1, stress: -1 }); redirectDate(S, 'omar'); }
        if (center) softDate(S, 'omar');
        if (right) ownDate(S, 'omar', id, beat);
        break;
      case 'golive':
        if (left) redirectDate(S, 'priya');
        if (center) softDate(S, 'priya');
        if (right) ownDate(S, 'priya', id, beat);
        break;
      case 'confirm':
        if (left) redirectDate(S, 'priya');
        if (center) softDate(S, 'priya');
        if (right) { ownDate(S, 'priya', id, beat); meter(S, { delivery: 1 }); }
        break;
      case 'call':
        if (left) { meter(S, { delivery: 2, ownership: 2, capability: 2, energy: -1 }); habit(S, 'delegate'); grow(S, 'omar', 1); }
        if (right) { meter(S, { delivery: 4, ownership: -3, capability: -2, energy: -3, stress: 3 }); habit(S, 'rescue'); grow(S, 'omar', -1); }
        break;
      case 'copy':
        if (left) { meter(S, { capability: 2, ownership: 1, delivery: -1 }); habit(S, 'direction'); S.open = true; }
        if (right) { meter(S, { delivery: 3, ownership: -2, capability: -1, energy: -2, stress: 2 }); habit(S, 'hero'); S.edited = true; }
        break;
      case 'file':
        if (left) { meter(S, { ownership: 2 }); habit(S, 'redirect'); }
        if (right) { meter(S, { delivery: 3, ownership: -2, energy: -2, stress: 2 }); habit(S, 'hero'); S.commercial = true; }
        break;
      case 'carry':
        if (left) { meter(S, { ownership: 1, capability: 1, energy: -1, stress: -1 }); habit(S, 'coach'); grow(S, 'priya', 1); }
        if (right) { meter(S, { delivery: 3, ownership: -2, energy: -2, stress: 2 }); habit(S, 'rescue'); }
        break;
      case 'shape':
        if (left) { meter(S, { delivery: 2, ownership: 2, capability: 2, energy: -1, stress: -1 }); habit(S, 'delegate'); grow(S, 'priya', 1); S.permission = true; }
        if (right) { meter(S, { delivery: 4, ownership: -3, capability: -2, energy: -4, stress: 4 }); habit(S, 'hero'); }
        break;
      case 'worry':
        if (left) {
          S.checkIn = true;
          meter(S, { stress: -4, ownership: 2, capability: 1 });
          habit(S, 'coach');
        }
        if (center) {
          meter(S, { stress: -2, capability: 1 });
          habit(S, 'coach');
        }
        if (right) {
          meter(S, { stress: 5, ownership: -2, energy: -2 });
          habit(S, 'anxious');
          habit(S, 'hero');
          queue(S, 'anxious', 1, { tl: S.dateOwner === 'none' ? 'omar' : S.dateOwner });
        }
        break;
      case 'terms':
        if (left) { meter(S, { ownership: 2, capability: 2, delivery: -1 }); habit(S, 'delegate'); grow(S, 'dex', 1); }
        if (right) { meter(S, { delivery: 2, ownership: -1, stress: 1 }); habit(S, 'hero'); }
        break;
      case 'audience':
        if (left) { meter(S, { ownership: 2 }); habit(S, 'redirect'); grow(S, 'nina', 1); }
        if (right) { meter(S, { delivery: 3, ownership: -2, energy: -2, stress: 2 }); habit(S, 'hero'); }
        break;
      case 'proof':
        if (left) { meter(S, { capability: 2, ownership: 1, delivery: 1 }); habit(S, 'coach'); S.proofed = true; }
        if (right) { meter(S, { delivery: 3, ownership: -2, stress: 2 }); habit(S, 'rescue'); }
        S.room = left && S.promise === 'creator' && S.trust >= config.returnTrust + S._surprise
          ? 'side-room' : 'front-desk';
        break;
      case 'return':
        if (left) { spend(S, 2); meter(S, { capability: 2, ownership: 1, stress: -1 }); S.permission = true; habit(S, 'coach'); }
        if (right) { meter(S, { delivery: 2, ownership: -1, stress: 2 }); habit(S, 'rescue'); S.volunteer = true; }
        break;
      case 'repair':
        if (left) { meter(S, { delivery: 2, ownership: 2, capability: 1, energy: -1 }); habit(S, 'delegate'); S.reserved = true; grow(S, 'dex', 1); }
        if (right) { meter(S, { delivery: 4, ownership: -2, capability: -2, energy: -3, stress: 3 }); habit(S, 'rescue'); }
        break;
      case 'mount':
        if (left) { meter(S, { delivery: 2, ownership: 2, capability: 2, stress: -1 }); habit(S, 'delegate'); S.delivered = true; grow(S, 'omar', 1); }
        if (right) { meter(S, { delivery: 4, ownership: -2, energy: -2, stress: 3 }); habit(S, 'hero'); S.delivered = true; }
        break;
      case 'crew':
        if (left) { meter(S, { delivery: -3, ownership: -3, capability: -3, energy: -5, stress: 6 }); habit(S, 'hero'); S.edited = true; }
        if (right) { meter(S, { delivery: -2, ownership: 2, capability: 2, energy: 2, stress: -3 }); habit(S, 'delegate'); habit(S, 'direction'); }
        break;
      case 'sign':
        if (left) { meter(S, { ownership: 3, capability: 1, delivery: 2, stress: -2 }); habit(S, 'direction'); S.proofed = true; S.dateOwner = 'nina'; }
        if (center) softDate(S, 'nina');
        if (right) ownDate(S, 'nina', id, beat);
        break;
      case 'delivery':
        if (left) { meter(S, { delivery: 3, ownership: 1, energy: -1 }); S.delivered = true; }
        if (right) { meter(S, { delivery: 1, ownership: -2, energy: -2, stress: 2 }); S.delivered = true; }
        break;
      case 'release':
        if (S.stress >= 20) meter(S, { stress: 2 });
        if (id === 'wait') S.reach = Math.min(S.reach, S.target - 1);
        S.ending = finish(S, picked) || 'quiet';
        break;
      default:
        break;
    }
  }

  function apply(S, { id }) {
    settlePending(S);
    const beat = decision(S);
    const left = id === 'left' || id === 'open' || id === 'read';
    const center = id === 'center';
    const right = id === 'right';
    const acted = left || center || right;
    S.last = left ? 'left' : center ? 'center' : id;
    S.notice = id === 'wait' ? 'wait' : beat + '-' + (left ? 'left' : center ? 'center' : id);
    S.ok = acted || id === 'wait';

    if (beat === 'packet' && id === 'open') { S.reach++; S.index++; S.history.push({ beat, id }); settlePending(S); S.pressure = pressure(S); return; }
    if (beat === 'license' && id === 'read') { S.trust++; S.capability++; S.stress = clamp(S.stress - 1, 0, 24); S.index++; S.history.push({ beat, id }); settlePending(S); S.pressure = pressure(S); return; }
    if (id === 'wait' && beat !== 'release') {
      spend(S);
      if (S.stress >= 21) S.stress = clamp(S.stress + 1, 0, 24);
      S.stress = clamp(S.stress + 2, 0, 24);
      S.index++; S.history.push({ beat, id }); S.events = [S.notice]; settlePending(S); S.pressure = pressure(S); return;
    }

    applyChoice(S, left, center, right, id);
    if (beat === 'release') {
      S.ok = status(S) === 'won';
      S.notice = S.ending;
    } else if (!acted && beat !== 'release') spend(S);

    S.index++;
    if (S.index === 14) S.rush = S._rush;
    settlePending(S);
    S.pressure = pressure(S);
    S.history.push({ beat, id });
    S.events = [S.notice];
  }

  function observe(S) {
    return {
      index: S.index, time: S.time, energy: S.energy, reach: S.reach, target: S.target, trust: S.trust,
      capability: S.capability, stress: S.stress, rush: S.rush, edited: S.edited, credit: S.credit, open: S.open,
      commercial: S.commercial, permission: S.permission, proofed: S.proofed, volunteer: S.volunteer,
      reserved: S.reserved, delivered: S.delivered, standby: S.standby,
      material: S.material, promise: S.promise, room: S.room, dateOwner: S.dateOwner,
      restriction: config.restriction, pressure: S.pressure,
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
  };
})();
