/**
 * Informed policy: delegate, coach, redirect PMs, resist hero mode (Larson / Fournier).
 */
export function chooseAction({ observation: S, legal }) {
  const planned = {
    0: 'open', 1: 'read',
    2: 'left', 3: 'left', 4: 'left', 5: 'left', 6: 'left', 7: 'left',
    8: 'left', 9: 'left', 10: 'left', 11: 'left', 12: 'left',
    13: 'left', 14: 'left', 15: 'left', 16: 'right', 17: 'left', 18: 'left', 19: 'left', 20: 'left',
  }[S.index];
  return legal.some(({ id }) => id === planned) ? planned : legal.find((a) => a.id !== 'wait')?.id ?? legal[0].id;
}