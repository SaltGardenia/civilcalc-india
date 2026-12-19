import test from "node:test";
import assert from "node:assert/strict";
import { readAnswer, compareAnswer } from "../src/compare.ts";
test("accept grouped prices and distinguish empty from zero", () => {
  assert.equal(readAnswer("20,90,000.00", "INR"), 2090000);
  assert.equal(readAnswer("2,090,000", "INR"), 2090000);
  assert.equal(readAnswer("  ", "m"), undefined);
  assert.equal(
    compareAnswer("slope", "0")?.comparison,
    "0.2 m below the displayed result",
  );
});
test("reject malformed results and fractional bricks", () => {
  for (const value of [
    "2,0",
    "12,345,67",
    "-4",
    "1e9",
    "NaN",
    "1.2 m",
    "1,234.1,5",
    "0x10",
    "1000000000001",
  ])
    assert.throws(() => readAnswer(value, "m"));
  assert.throws(() => readAnswer("499.5", "pcs"));
});
test("six-place comparisons report the direction and exact worked example", () => {
  assert.equal(
    compareAnswer("bbs", "1.251327")?.comparison,
    "Same to six decimal places",
  );
  assert.equal(
    compareAnswer("paint", "23")?.comparison,
    "2 L above the displayed result",
  );
  assert.match(
    compareAnswer("bbs", "1.25")!.summary,
    /Bend 2 = R 60 mm × 180°/,
  );
  assert.equal(compareAnswer("paint", ""), undefined);
});
