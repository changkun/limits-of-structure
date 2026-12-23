// Climbing to rung 2^n (chapter 3). Known: rung 0 can be reached, and from any rung the
// next one can. `plain` counts the uses of the second rule when it is the only one;
// `lemmas` counts them when "from any rung, 2^k further" may first be proved for
// k = 1 … n, each from the one before used twice, and the last is used once from rung 0.
export const plain = (n: number): number => 2 ** n;
export const lemmas = (n: number): number => 2 * n + 1;
