/**
 * Informed policy: first legal action tagged follow (scenario pool).
 */
export function chooseAction({ observation: S, legal }) {
  const tagFn = globalThis.GAME_RULES?.tags;
  for (const action of legal) {
    if (action.id === 'wait') continue;
    const tags = tagFn ? tagFn(S, action) : [];
    if (tags.some((t) => t.endsWith(':follow'))) return action.id;
  }
  return legal.find((a) => a.id !== 'wait')?.id ?? legal[0]?.id;
}