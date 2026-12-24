// The numbers the text quotes from the models behind its figures.
import { lemmas, plain } from "../src/sim/ladder.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { at, bySteps, everyone, ring, stepThreshold, threshold } from "../src/sim/switching.ts";
import { assemblies, staged, whole } from "../src/sim/watchmakers.ts";
import { lit, mostLit, place } from "../src/sim/venus.ts";
import { combine } from "../src/figures/fourturns.ts";
import { cell, swapped } from "../src/figures/diagonal.ts";
import { broken } from "../src/figures/disagree.ts";
import { carried, majority } from "../src/sim/passing.ts";
import { longRun } from "../src/sim/longrun.ts";

const near = (a: number, b: number, rel = 0.005) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel, `${a} is not within ${rel} of ${b}`);

test("chapter 6: thresholds", () => {
  assert.equal(threshold(1, 1), 0);
  assert.equal(threshold(1, 2), 0.25);
  assert.equal(threshold(1, 4), 0.375);
  assert.equal(threshold(1, 10), 0.45);
  assert.equal(threshold(1, 4, 10 / 20), 0.4375);
  assert.equal(threshold(1, 4, 10 / 5), 0.625);
});

test("chapter 6: everyone meets everyone", () => {
  const median = [8, 16, 24, 32, 40].map((n) => everyone(n, 0.375, 0.1, [0.5])[0]);
  [84.5, 2869, 119578, 5342918, 247391688].forEach((v, i) => near(median[i], v));
  for (let i = 1; i < median.length; i++) { const k = median[i] / median[i - 1]; assert.ok(k > 33 && k < 47, `growth ${k}`); }
});

test("chapter 6: a ring hardly slows with more people, and stalls above one half", () => {
  assert.equal(at(ring(8, 0.375, 0.1), 0.5), 8);
  assert.equal(at(ring(40, 0.375, 0.1), 0.5), 9);
  assert.ok(at(ring(160, 0.375, 0.1, 200), 0.5) <= 12);
  assert.equal(at(ring(16, 0.625, 0.1, 100), 0.5), Infinity);
});

test("chapter 7: steps", () => {
  for (const m of [2, 3, 4, 5]) assert.ok(Math.abs(stepThreshold(m, 4, 1) - 0.375) < 1e-12);
  assert.equal(stepThreshold(2, 4, 2), 0.25);
  assert.ok(Math.abs(stepThreshold(4, 4, 2)) < 1e-12);
  near(bySteps(1, 4, 2, 24, 0.1), 119578);
  near(bySteps(2, 4, 1, 24, 0.1), 2 * 119578);
  near(bySteps(2, 4, 2, 24, 0.1), 477, 0.01);
  near(bySteps(3, 4, 2, 24, 0.1), 22, 0.02);
});

test("chapter 8: watchmakers", () => {
  assert.equal(assemblies(1000, 10), 111);
  assert.equal(whole(1000, 0), 1000);
  assert.equal(staged(1000, 10, 0), 1110);
  near(whole(1000, 0.01), 2316256);
  near(staged(1000, 10, 0.01), 1173.6);
});

test("chapter 5: Ptolemy's Venus is never more than half lit, Tycho's is nearly full behind the Sun", () => {
  assert.ok(mostLit("ptolemy") <= 0.5);
  assert.ok(mostLit("tycho") > 0.99);
  for (let a = 5; a < 360; a += 5) { const r = (a * Math.PI) / 180; assert.equal(lit(place("tycho", r)), lit(place("copernicus", r))); }
});

test("chapters 1 and 2: the rectangle's moves undo themselves, a quarter turn does not", () => {
  for (let i = 0; i < 4; i++) assert.equal(combine("rect", i, i), 0);
  assert.equal(combine("turns", 1, 1), 2);
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) assert.equal(combine("add", a, b), combine("turns", a, b));
});

test("chapter 3: the ladder with and without lemmas", () => {
  // Count the uses of the second rule by building the proofs, not from the formula.
  const direct = (goal: number): number => { let k = 0, uses = 0; while (k < goal) { k++; uses++; } return uses; };
  for (let n = 1; n <= 12; n++) {
    assert.equal(plain(n), direct(2 ** n));
    let uses = 1, reach = 1;
    for (let k = 1; k <= n; k++) { uses += 2; reach *= 2; }
    assert.equal(reach, 2 ** n);
    assert.equal(lemmas(n), uses);
  }
});

test("chapter 4: the swapped diagonal is not a row of the table", () => {
  const bits = "110100001010101101001010110010010111", row = swapped(bits);
  for (let i = 0; i < 6; i++) assert.ok(row.some((v, j) => v !== cell(bits, i, j)));
});

test("chapter 6: two valleys", () => {
  const near1 = longRun(1, 2), far = longRun(1, 5);
  near(near1.low, 10 / 11); near(far.low, 10 / 11);
  near(near1.leaveHigh, 10); near(far.leaveHigh, 1e4); near(near1.leaveLow, 100);
});

test("chapter 8: three in a ring cannot all differ, a chain and a ring of four can", () => {
  const least = (shape: string) => Math.min(...[...Array(16).keys()].map((v) => broken(shape, v)));
  assert.deepEqual(["chain", "odd", "even"].map(least), [0, 1, 0]);
});

test("chapter 8: an answer handed down", () => {
  near(majority(1, 0.1, 9)[9], (1 + 0.8 ** 9) / 2, 1e-9);
  near(majority(2, 0.05, 9)[9], 0.936, 0.001);
  near(majority(2, 0.25, 9)[9], 0.514, 0.002);
  near(majority(3, 0.15, 9)[9], 0.833, 0.001);
  near(majority(3, 0.3, 9)[9], 0.512, 0.002);
  assert.ok(carried(2, 0.05) > 1 && carried(2, 0.25) < 1 && carried(3, 0.3) < 1);
});
