#!/usr/bin/env node
/**
 * Generate game/data/scenarios.json — 30 scenario definitions for Lead Through Others.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outPath = path.join(root, 'game/data/scenarios.json');

/** @param {string[]} tags */
function violate(tags = ['K4:violate', 'K1:violate']) {
  return { tags, habit: null, m: {}, flags: [] };
}

/** Standard date / PM commitment card: redirect left, soft center, personal right */
function dateTriple(tl = 'omar', sets = []) {
  return {
    three: true,
    sets,
    options: {
      left: {
        tags: ['K5:follow', 'K2:follow', 'K4:follow'],
        habit: 'redirect',
        m: { d: 1, o: 2, c: 1, s: -2 },
        flags: [],
      },
      center: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'softown',
        m: { d: 3, o: -1, s: 3 },
        flags: [],
        queue: { kind: 'soft', turns: 1 },
      },
      right: {
        tags: ['K4:violate', 'K1:violate', 'K5:violate', 'K2:violate'],
        habit: 'hero',
        m: { d: 1, o: -3, c: -2, s: 5 },
        flags: ['dateCommit'],
        dateOwn: true,
        queue: { kind: 'commit', turns: 2 },
      },
    },
    _tl: tl,
  };
}

/** Delegate with outcome + context on left; hero rescue on right */
function delegatePair(sets = []) {
  return {
    three: false,
    sets,
    options: {
      left: {
        tags: ['K2:follow', 'K1:follow', 'K4:follow'],
        habit: 'delegate',
        m: { d: 2, o: 2, c: 2, e: -1 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K2:violate'],
        habit: 'rescue',
        m: { d: 1, o: -3, c: -2, e: -3, s: 4 },
        flags: [],
      },
    },
  };
}

const SCENARIOS = [
  // —— Date / commitment (6) ——
  {
    id: 'date-signup-eom',
    skills: ['redirect', 'coach', 'accountability'],
    weight: 8,
    tl: 'omar',
    ...dateTriple('omar'),
    sets: [],
  },
  {
    id: 'date-portal-sprint',
    skills: ['redirect', 'delegate'],
    weight: 7,
    tl: 'priya',
    ...dateTriple('priya'),
    sets: [],
  },
  {
    id: 'date-dm-2100',
    skills: ['redirect', 'accountability'],
    weight: 6,
    tl: 'omar',
    three: true,
    sets: [],
    options: {
      left: {
        tags: ['K5:follow', 'K4:follow'],
        habit: 'redirect',
        m: { d: 0, o: 2, s: -1 },
        flags: ['pmBypass'],
      },
      center: {
        tags: ['K5:violate', 'K4:violate'],
        habit: 'softown',
        m: { d: 2, o: -1, s: 2 },
        flags: ['dateCommit'],
        queue: { kind: 'soft', turns: 1 },
      },
      right: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'hero',
        m: { d: 3, o: -2, s: 3 },
        flags: ['dateCommit'],
        dateOwn: true,
        queue: { kind: 'commit', turns: 2 },
      },
    },
  },
  {
    id: 'date-director-live',
    skills: ['redirect', 'coach'],
    weight: 8,
    tl: 'multi',
    three: true,
    sets: [],
    options: {
      left: {
        tags: ['K5:follow', 'K2:follow', 'K3:follow'],
        habit: 'redirect',
        m: { d: 1, o: 3, c: 1, s: -2 },
        flags: [],
      },
      center: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'softown',
        m: { d: 2, o: -1, s: 2 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K5:violate', 'K1:violate'],
        habit: 'hero',
        m: { d: 4, o: -2, s: 4 },
        flags: ['dateCommit'],
        dateOwn: true,
        queue: { kind: 'commit', turns: 2 },
      },
    },
  },
  {
    id: 'date-scheme-fixed',
    skills: ['direction', 'redirect'],
    weight: 7,
    tl: 'priya',
    three: true,
    sets: [],
    options: {
      left: {
        tags: ['K3:follow', 'K2:follow', 'K5:follow'],
        habit: 'direction',
        m: { d: 1, o: 2, c: 2, s: -1 },
        flags: [],
      },
      center: {
        tags: ['K5:violate', 'K2:violate'],
        habit: 'softown',
        m: { d: 3, o: -1, s: 2 },
        flags: ['dateCommit'],
      },
      right: {
        tags: ['K4:violate', 'K3:violate'],
        habit: 'hero',
        m: { d: 4, o: -2, c: -1, s: 3 },
        flags: ['dateCommit'],
        dateOwn: true,
      },
    },
  },
  {
    id: 'date-tl-overcommit',
    skills: ['coach', 'accountability'],
    weight: 6,
    tl: 'omar',
    three: false,
    requires: {},
    sets: ['overcommitCoached'],
    options: {
      left: {
        tags: ['K1:follow', 'K2:follow'],
        habit: 'coach',
        m: { o: 2, c: 2, s: -2 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K1:violate'],
        habit: 'hero',
        m: { d: 2, o: -2, s: 2 },
        flags: ['dateCommit'],
      },
    },
  },

  // —— Delegation & accountability (5) ——
  {
    id: 'deleg-proxy-outcome',
    skills: ['delegate'],
    weight: 8,
    tl: 'omar',
    ...delegatePair(),
  },
  {
    id: 'deleg-no-context',
    skills: ['delegate'],
    weight: 7,
    tl: 'dex',
    three: true,
    sets: [],
    options: {
      left: {
        tags: ['K2:follow', 'K1:follow'],
        habit: 'delegate',
        m: { d: 1, o: 2, c: 2, s: -1 },
        flags: [],
      },
      center: {
        tags: ['K2:violate', 'K4:violate'],
        habit: 'delegate',
        m: { d: 2, o: -2, c: -1, s: 2 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K2:violate'],
        habit: 'rescue',
        m: { d: 3, o: -3, e: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'deleg-senior-nina',
    skills: ['delegate'],
    weight: 7,
    tl: 'nina',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K1:follow', 'K2:follow', 'K3:follow'],
        habit: 'delegate',
        m: { d: 2, o: 2, c: 1 },
        flags: [],
      },
      right: {
        tags: ['K1:violate', 'K4:violate'],
        habit: 'hero',
        m: { d: 1, o: -3, c: -2, s: 2 },
        flags: ['micromanaged'],
      },
    },
  },
  {
    id: 'deleg-you-decide',
    skills: ['coach', 'delegate'],
    weight: 5,
    tl: 'omar',
    three: false,
    requires: { rescued: true },
    sets: [],
    options: {
      left: {
        tags: ['K1:follow', 'K2:follow', 'K4:follow'],
        habit: 'coach',
        m: { o: 3, c: 2, s: -2 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K2:violate', 'K1:violate'],
        habit: 'hero',
        m: { d: 3, o: -3, c: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'deleg-weekend-ai',
    skills: ['accountability', 'coach'],
    weight: 6,
    tl: 'omar',
    three: false,
    sets: ['aiUndermine'],
    options: {
      left: {
        tags: ['K5:follow', 'K2:follow', 'K1:follow'],
        habit: 'coach',
        m: { o: 2, c: 2, s: -1 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'hero',
        m: { d: 2, o: -2, s: 3 },
        flags: ['aiUndermine'],
      },
    },
  },

  // —— Coaching vs rescue (6) ——
  {
    id: 'coach-new-dex',
    skills: ['coach'],
    weight: 8,
    tl: 'dex',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K1:follow', 'K2:follow'],
        habit: 'coach',
        m: { o: 2, c: 2, s: -1 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K1:violate'],
        habit: 'rescue',
        m: { d: 3, o: -3, c: -2, e: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'coach-estimate-sandbag',
    skills: ['coach'],
    weight: 6,
    tl: 'priya',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K2:follow', 'K1:follow'],
        habit: 'coach',
        m: { o: 2, c: 2, d: -1, s: -1 },
        flags: [],
      },
      right: {
        tags: ['K1:violate', 'K4:violate'],
        habit: 'direction',
        m: { d: 2, o: -2, s: 2 },
        flags: [],
      },
    },
  },
  {
    id: 'coach-tl-right',
    skills: ['coach', 'accountability'],
    weight: 7,
    tl: 'nina',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K1:follow', 'K5:follow'],
        habit: 'coach',
        m: { o: 3, c: 1, s: -2 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K1:violate'],
        habit: 'hero',
        m: { d: 2, o: -3, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'incident-night',
    skills: ['direction', 'coach'],
    weight: 9,
    tl: 'multi',
    three: true,
    sets: ['incidentLed'],
    options: {
      left: {
        tags: ['K3:follow', 'K4:follow'],
        habit: 'direction',
        m: { o: 2, c: 1, s: -1 },
        flags: ['incidentLed'],
      },
      center: {
        tags: ['K4:violate', 'K3:violate'],
        habit: 'rescue',
        m: { d: 2, o: -2, c: -1, e: -3, s: 4 },
        flags: [],
      },
      right: {
        tags: ['K3:violate', 'K4:violate', 'K2:violate'],
        habit: null,
        m: { o: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'incident-review',
    skills: ['accountability', 'coach'],
    weight: 6,
    tl: 'none',
    three: false,
    requires: { incidentLed: true },
    sets: [],
    options: {
      left: {
        tags: ['K2:follow', 'K5:follow', 'K3:follow'],
        habit: 'coach',
        m: { o: 2, c: 2, s: -2 },
        flags: [],
      },
      right: {
        tags: ['K5:violate', 'K4:violate'],
        habit: 'hero',
        m: { d: 1, o: -3, s: 4 },
        flags: [],
      },
    },
  },
  {
    id: 'rescue-proxy-hotfix',
    skills: ['coach'],
    weight: 8,
    tl: 'dex',
    three: false,
    sets: ['rescued'],
    options: {
      left: {
        tags: ['K2:follow', 'K1:follow', 'K4:follow'],
        habit: 'coach',
        m: { o: 2, c: 2, s: -1 },
        flags: ['rescued'],
      },
      right: {
        tags: ['K4:violate', 'K2:violate'],
        habit: 'rescue',
        m: { d: 4, o: -3, c: -2, e: -3, s: 4 },
        flags: [],
      },
    },
  },

  // —— Direction & PM redirect (6) ——
  {
    id: 'dir-arch-fork',
    skills: ['direction'],
    weight: 7,
    tl: 'multi',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K3:follow', 'K2:follow'],
        habit: 'direction',
        m: { d: 2, o: 2, c: 2, s: -1 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K3:violate'],
        habit: 'hero',
        m: { d: 3, o: -2, c: -2, e: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'dir-tl-clash',
    skills: ['direction', 'accountability'],
    weight: 7,
    tl: 'multi',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K3:follow', 'K5:follow', 'K1:follow'],
        habit: 'direction',
        m: { o: 3, c: 1, s: -1 },
        flags: [],
      },
      right: {
        tags: ['K3:violate', 'K1:violate'],
        habit: 'hero',
        m: { d: 2, o: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'redirect-pm-deck',
    skills: ['redirect'],
    weight: 7,
    tl: 'omar',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K5:follow', 'K4:follow'],
        habit: 'redirect',
        m: { o: 2, c: 1, s: -1 },
        flags: ['pmBypass'],
      },
      right: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'hero',
        m: { d: 3, o: -2, e: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'redirect-pm-pattern',
    skills: ['redirect', 'accountability'],
    weight: 6,
    tl: 'omar',
    three: false,
    sets: ['pmBypass'],
    options: {
      left: {
        tags: ['K5:follow', 'K1:follow'],
        habit: 'redirect',
        m: { o: 3, s: -2 },
        flags: ['pmBypass'],
      },
      right: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'softown',
        m: { d: 2, o: -2, s: 3 },
        flags: ['dateCommit'],
      },
    },
  },
  {
    id: 'mgr-own-delivery',
    skills: ['redirect', 'direction'],
    weight: 6,
    tl: 'none',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K5:follow', 'K3:follow'],
        habit: 'redirect',
        m: { o: 2, c: 2, s: -1 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'hero',
        m: { d: 3, o: -3, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'pm-blame-public',
    skills: ['accountability', 'coach'],
    weight: 7,
    tl: 'multi',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K5:follow', 'K2:follow', 'K3:follow'],
        habit: 'coach',
        m: { o: 3, s: -2 },
        flags: [],
      },
      right: {
        tags: ['K5:violate', 'K4:violate'],
        habit: 'hero',
        m: { d: 1, o: -3, s: 4 },
        flags: [],
      },
    },
  },

  // —— Pressure / subtle (5) ——
  {
    id: 'worry-after-deleg',
    skills: ['coach'],
    weight: 6,
    tl: 'priya',
    three: true,
    sets: ['checkIn'],
    options: {
      left: {
        tags: ['K2:follow', 'K1:follow', 'K4:follow'],
        habit: 'coach',
        m: { s: -4, o: 2, c: 1 },
        flags: ['checkIn'],
      },
      center: {
        tags: ['K2:follow'],
        habit: 'coach',
        m: { s: -2, c: 1 },
        flags: [],
      },
      right: {
        tags: ['K4:violate', 'K1:violate'],
        habit: 'anxious',
        m: { s: 5, o: -2, e: -2 },
        flags: [],
        queue: { kind: 'anxious', turns: 1 },
      },
    },
  },
  {
    id: 'tl-exit-signals',
    skills: ['coach', 'accountability'],
    weight: 5,
    tl: 'dex',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K1:follow', 'K2:follow'],
        habit: 'coach',
        m: { o: 3, c: 2, s: -2 },
        flags: [],
      },
      right: {
        tags: ['K1:violate', 'K4:violate'],
        habit: 'hero',
        m: { d: 2, o: -3, c: -2, s: 3 },
        flags: ['micromanaged'],
      },
    },
  },
  {
    id: 'away-sprint',
    skills: ['delegate', 'accountability'],
    weight: 6,
    tl: 'multi',
    three: false,
    sets: ['awayReady'],
    options: {
      left: {
        tags: ['K2:follow', 'K3:follow', 'K5:follow'],
        habit: 'delegate',
        m: { o: 2, c: 2, s: -1 },
        flags: ['awayReady', 'systemReady'],
      },
      right: {
        tags: ['K4:violate', 'K2:violate'],
        habit: 'hero',
        m: { d: 2, o: -2, s: 3 },
        flags: [],
      },
    },
  },
  {
    id: 'crew-hero-night',
    skills: ['direction', 'coach'],
    weight: 8,
    tl: 'dex',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K4:violate', 'K2:violate'],
        habit: 'hero',
        m: { d: -3, o: -3, c: -3, e: -5, s: 6 },
        flags: [],
      },
      right: {
        tags: ['K2:follow', 'K3:follow', 'K4:follow'],
        habit: 'delegate',
        m: { d: -2, o: 2, c: 2, e: 2, s: -3 },
        flags: [],
      },
    },
  },
  {
    id: 'stress-checkin',
    skills: ['coach'],
    weight: 4,
    tl: 'none',
    three: false,
    sets: [],
    options: {
      left: {
        tags: ['K2:follow', 'K4:follow'],
        habit: 'coach',
        m: { s: -3, o: 1 },
        flags: [],
      },
      right: {
        tags: ['K4:violate'],
        habit: 'anxious',
        m: { s: 3, e: -1 },
        flags: [],
      },
    },
  },

  // —— Finale (2) ——
  {
    id: 'finale-pressure-stack',
    skills: ['redirect', 'direction', 'coach'],
    weight: 5,
    tl: 'multi',
    finale: true,
    three: true,
    sets: [],
    options: {
      left: {
        tags: ['K3:follow', 'K5:follow', 'K2:follow'],
        habit: 'direction',
        m: { o: 2, c: 1, s: -1 },
        flags: ['incidentLed'],
      },
      center: {
        tags: ['K4:violate', 'K5:violate'],
        habit: 'softown',
        m: { d: 2, o: -1, s: 3 },
        flags: ['dateCommit'],
      },
      right: {
        tags: ['K4:violate', 'K1:violate', 'K3:violate'],
        habit: 'rescue',
        m: { d: 3, o: -3, e: -4, s: 5 },
        flags: [],
      },
    },
  },
  {
    id: 'finale-crucible',
    skills: ['direction', 'coach', 'redirect'],
    weight: 10,
    tl: 'multi',
    three: true,
    finale: true,
    requires: { incidentLed: true },
    sets: ['systemReady'],
    options: {
      left: {
        tags: ['K3:follow', 'K2:follow', 'K5:follow', 'K4:follow'],
        habit: 'direction',
        m: { o: 3, c: 2, d: 2, s: -2 },
        flags: ['systemReady'],
      },
      center: {
        tags: ['K4:violate', 'K5:violate', 'K2:violate'],
        habit: 'hero',
        m: { d: 3, o: -2, s: 4 },
        flags: ['dateCommit'],
        dateOwn: true,
      },
      right: {
        tags: ['K4:violate', 'K1:violate', 'K3:violate'],
        habit: 'rescue',
        m: { d: 4, o: -4, e: -5, s: 6 },
        flags: [],
      },
    },
  },
];

function finalize(raw) {
  const { _tl, ...rest } = raw;
  void _tl;
  if (rest.requires === undefined) rest.requires = {};
  if (rest.sets === undefined) rest.sets = [];
  return rest;
}

const pool = SCENARIOS.map(finalize);

const ids = pool.map((s) => s.id);
const unique = new Set(ids);
if (ids.length !== 30) {
  throw new Error(`Expected 30 scenarios, got ${ids.length}`);
}
if (unique.size !== 30) {
  throw new Error('Scenario ids must be unique');
}

const EXPECTED = [
  'date-signup-eom', 'date-portal-sprint', 'date-dm-2100', 'date-director-live',
  'date-scheme-fixed', 'date-tl-overcommit',
  'deleg-proxy-outcome', 'deleg-no-context', 'deleg-senior-nina', 'deleg-you-decide', 'deleg-weekend-ai',
  'coach-new-dex', 'coach-estimate-sandbag', 'coach-tl-right', 'incident-night', 'incident-review', 'rescue-proxy-hotfix',
  'dir-arch-fork', 'dir-tl-clash', 'redirect-pm-deck', 'redirect-pm-pattern', 'mgr-own-delivery', 'pm-blame-public',
  'worry-after-deleg', 'tl-exit-signals', 'away-sprint', 'crew-hero-night', 'stress-checkin',
  'finale-pressure-stack', 'finale-crucible',
];
for (const id of EXPECTED) {
  if (!unique.has(id)) throw new Error(`Missing scenario id: ${id}`);
}

mkdirSync(path.dirname(outPath), { recursive: true });
writeFileSync(outPath, `${JSON.stringify(pool, null, 2)}\n`);
console.log(`Wrote ${pool.length} scenarios to ${outPath}`);