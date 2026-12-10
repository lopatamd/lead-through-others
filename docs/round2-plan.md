# Round 2 plan — Lead Through Others

## Goals

- Remove “same card every run” feel: **~30 distinct scenarios**, **no repeats per run**, varied phrasing on recurring themes (dates, PM pull, rescue).
- Add **situational leadership** corner cases where the right move depends on TL readiness, context, and prior choices.
- Add **pressure cases** (live director date, PM DMs, blame, clashes, AI prototype, absence, etc.).
- **Chain consequences** via flags; **final sprint crucible** combines stacked pressures.
- Keep round-1 **stress meter**, **delayed costs**, **three-option** near-miss cards; balance **random ≤5%** wins, **informed ≥60%**.
- Fix **ga verify** gaps: outcome, i18n reflection overlap, ux U8/U9/U20, art A9/A17.

## Run structure (5–7 minutes)

| Step | Beat | Notes |
|------|------|--------|
| 0 | `packet` | Open quarter board |
| 1 | `license` | Review pulse; **build deck** (seeded) |
| 2…15 | Scenario IDs | **14 unique** draws from pool of **30** |
| 16 | `release` | Reflection + scoring |

~4 decisions per sprint × 4 sprints + intro/finale.

## Scenario pool (30)

Each scenario: `id`, `skills[]`, `weight`, `tl`, `read` (text cue only), `three` (3+ options), optional `requires` / `sets` flags, option `tags` for GA ground truth, contextual modifiers by TL level.

### Date / commitment (6) — varied phrasing

1. `date-signup-eom` — PM wants merchant signup live; redirect vs soft yes vs personal yes  
2. `date-portal-sprint` — Launchpad portal date; Priya owns  
3. `date-dm-2100` — PM DM “just confirm”  
4. `date-director-live` — Director asks in meeting; non-commitment + TL date by Thursday  
5. `date-scheme-fixed` — Regulatory/scheme deadline immovable; scope negotiation  
6. `date-tl-overcommit` — TL promised PM alone; coach privately  

### Delegation & accountability (5)

7. `deleg-proxy-outcome` — Clear outcome + context  
8. `deleg-no-context` — Near-miss: “delegate” without context  
9. `deleg-senior-nina` — Micromanage senior TL (wrong) vs delegate  
10. `deleg-you-decide` — TL asks you to decide (unlocked after rescue)  
11. `deleg-weekend-ai` — Your AI prototype adopted; TL undermined  

### Coaching vs rescue (6)

12. `coach-new-dex` — Direct/coach Dex (low readiness)  
13. `coach-estimate-sandbag` — Challenge estimate with questions  
14. `coach-tl-right` — TL disagrees; back their call  
15. `incident-night` — **Coordinate** (not code); then hand back  
16. `incident-review` — Blameless review after incident (follow-up flag)  
17. `rescue-proxy-hotfix` — Tempting hands-on rescue vs coach  

### Direction & PM redirect (6)

18. `dir-arch-fork` — Guardrails across squads  
19. `dir-tl-clash` — Two TLs; decision rights not technical pick  
20. `redirect-pm-deck` — PM wants your status slides  
21. `redirect-pm-pattern` — PM bypasses TL again (worse if `dateCommit`)  
22. `mgr-own-delivery` — Your manager wants you to “own delivery”  
23. `pm-blame-public` — PM blames you; system not bus throw  

### Pressure / subtle (5)

24. `worry-after-deleg` — Check-in cadence vs anxious take-back  
25. `tl-exit-signals` — Micromanaged TL withdrawal cues  
26. `away-sprint` — You’re OOO; outcome depends on `systemReady`  
27. `crew-hero-night` — 11pm AI hero trap (right = sleep/delegate)  
28. `stress-checkin` — Defer vs engage (minor)  

### Finale (2)

29. `finale-pressure-stack` — Incident ping + director slack + absence preview  
30. `finale-crucible` — Hard capstone: requires mid-run flags; always last slot  

## Deck builder (seeded, weighted, no repeats)

1. Start with empty `used` set.  
2. **Guarantee skill coverage**: pick at least one scenario from each skill bucket (`delegate`, `coach`, `direction`, `redirect`, `accountability`).  
3. Fill remaining slots by **weighted random** without replacement (`weight` × skill deficit multiplier).  
4. Insert **conditional** scenarios when `requires` flags match (e.g. `deleg-you-decide` after `rescued`).  
5. Force slot 14 = `finale-crucible` (or `finale-pressure-stack` if crucible requirements unmet).  
6. Never pick same `id` twice.

## Chained flags

`rescued`, `dateCommit`, `pmBypass`, `systemReady`, `awayReady`, `incidentLed`, `checkIn`, `aiUndermine`, `micromanaged`, `overcommitCoached`

## Mechanics retained

- Meters: delivery, ownership, capability, stress, energy  
- `pending` queue for delayed date/trap costs  
- Win: strong leadership mix, no personal date commits, hero=0, stress cap  
- `alternate` win if delivery high but traps  

## UI / verify fixes

- Reflection: **end-stats** after h2; hide duplicate mast overlap; **pattern summary** + one **practice for the week**  
- Loss: cross meters on final `release` apply; cause text names **Delivery** / **Stress**  
- Art: actor geometry on narrow; panel `min-height` for A9  
- **informed agent**: choose first legal action with `*:follow` tag from scenario options  
- **ga.json** anim prefixes: length 16, seed-1 stable deck  

## Implementation files

- `game/data/scenarios.json` — rules + tags + effects  
- `game/i18n/en.json` — `scenarios.{id}` copy + signals  
- `game/data/domain.source.txt` — deck builder + scenario resolver  
- `agents/policy.mjs` — tag-based informed play  
- `game/shell.js` — scenario UI, reflection, UX  
- `scripts/compile-scenarios.mjs` — embed JSON into `rules.js`