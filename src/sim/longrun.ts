// Two structures that can be translated into each other (chapter 6, Appendix F). One lies
// `high` units above the other, the pass between them `pass` units above the lower one.
// Every unit of cost makes a change ten times rarer.

export const chance = (cost: number): number => 10 ** -cost;

// The long-run share of the lower one, and the average wait before leaving each.
export function longRun(high: number, pass: number): { low: number; leaveLow: number; leaveHigh: number } {
  const up = chance(pass), down = chance(pass - high);
  return { low: down / (up + down), leaveLow: 1 / up, leaveHigh: 1 / down };
}
