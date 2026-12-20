import test from "node:test";
import assert from "node:assert/strict";
import { blankWall, measureWall, maxGroups } from "../src/wall.ts";
import { calculate, defaults, rates } from "../src/engine.ts";
const door = { width: 1, height: 2.1, count: 1 };
const windows = { width: 1.2, height: 1, count: 2 };
const wall = { width: 6, height: 3, openings: [door, windows] };

test("wall deductions agree with integer millimetre areas across all group counts", () => {
  for (let groups = 1; groups <= maxGroups; groups++) {
    for (let sample = 1; sample <= 50; sample++) {
      const width = 30000 + sample * 53;
      const height = 2400 + sample * 19;
      let netMM2 = width * height;
      const openings = Array.from({ length: groups }, (_, i) => {
        const w = 200 + i * 7 + sample;
        const h = 520 + i * 11 + sample;
        const count = 1 + ((sample + i) % 3);
        netMM2 -= w * h * count;
        return { width: w / 1000, height: h / 1000, count };
      });
      const result = measureWall({
        width: width / 1000,
        height: height / 1000,
        openings,
      });
      assert.equal(result.net, netMM2 / 1e6);
    }
  }
});

test("one door and two windows reduce one face before waste and coats", () => {
  const { gross, deducted, net, notes } = measureWall(wall);
  assert.equal(gross, 18);
  assert.equal(deducted, 4.5);
  assert.equal(net, 13.5);
  assert.match(notes, /2 × \(1.2 × 1 m\) = 2.4 m²/);
  const run = (key: string, options = {}) =>
    calculate(key, { ...defaults(key), area: net, w: 0, ...options }, rates)
      .value;
  assert.equal(run("paint", { n: 2, coverage: 10 }), 2.7);
  assert.equal(run("plaster", { t: 12 }), 0.162);
  assert.equal(run("brick", { t: 200, l: 190, b: 90, h: 90, j: 10 }), 1350);
});
test("metric and imperial wall inputs represent the same area", () => {
  const foot = 0.3048;
  const result = measureWall({
    width: 12 * foot,
    height: 9 * foot,
    openings: [{ width: 3 * foot, height: 7 * foot, count: 2 }],
  });
  assert.ok(Math.abs(result.net / foot ** 2 - 66) < 1e-9);
  assert.equal(measureWall({ ...wall, openings: [] }).net, 18);
});
test("reject incomplete, oversized or fully deducted walls and invalid counts", () => {
  assert.throws(() => measureWall(blankWall()));
  for (const width of [0, -1, NaN, Infinity, 10001])
    assert.throws(() => measureWall({ ...wall, width }));
  for (const opening of [
    { ...door, width: 7 },
    { ...door, height: 4 },
    { ...door, width: 0 },
    { ...door, count: 0 },
    { ...door, count: 1.1 },
    { ...door, count: NaN },
    { ...door, count: 10001 },
    { width: 3, height: 3, count: 2 },
    { width: 3, height: 3, count: 3 },
  ])
    assert.throws(() => measureWall({ ...wall, openings: [opening] }));
  assert.throws(() =>
    measureWall({ ...wall, openings: Array(maxGroups + 1).fill(door) }),
  );
});
