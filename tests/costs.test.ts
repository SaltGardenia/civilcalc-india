import test from "node:test";
import assert from "node:assert/strict";
import { costSummary, calculate, rates, defaults } from "../src/engine.ts";
function entry(key: string, paint = 100) {
  return {
    ...calculate(key, defaults(key), { ...rates, Paint: paint }),
    key,
    inputs: "fixture",
    mark: key,
  };
}
test("never add composite area rates to potentially overlapping material estimates", () => {
  const building = entry("cost");
  const mixed = costSummary([
    building,
    entry("paint"),
    entry("paint", 110),
    entry("slope"),
  ]);
  assert.deepEqual(mixed.rows, [
    { label: "Area estimate", amount: building.total },
    { label: "Materials only", amount: 4410 },
  ]);
  assert.ok(mixed.warning);
  assert.ok(costSummary([building, entry("paint", 0)]).warning);
});
test("unpriced measurements do not split a single cost scope", () => {
  const building = entry("cost");
  assert.deepEqual(costSummary([building, entry("slope")]).rows, [
    { label: "Grand total", amount: building.total },
  ]);
  assert.equal(
    costSummary([entry("paint", 10.33), entry("paint", 1.01)]).rows[0].amount,
    238.14,
  );
  assert.equal(costSummary([]).rows[0].amount, 0);
});
