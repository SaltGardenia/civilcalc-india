import test from "node:test";
test("ordered mixed-radius arcs use exact quarter and half circumferences", () => {
  for (const k of ["bbs", "stirrup"]) {
    const v = {
      ...defaults(k),
      l: k === "bbs" ? 1 : 1000,
      angle: 90,
      radius: 40,
    };
    const r = calculate(k, v, rates, [{ radius: 60, angle: 180 }]);
    near(r.value, 1.251327412287);
    near(
      r.items.Steel,
      Math.PI * (defaults(k).d / 2000) ** 2 * 7850 * 10 * 1.251327412287,
    );
    assert.deepEqual(r.bends, [
      { radius: 40, angle: 90 },
      { radius: 60, angle: 180 },
    ]);
    for (const b of [
      { radius: 0, angle: 90 },
      { radius: 10, angle: NaN },
      { radius: 5, angle: -90 },
    ])
      assert.throws(() => calculate(k, v, rates, [b]));
  }
});
import assert from "node:assert/strict";
import { calculate, defaults, rates, convert, tools } from "../src/engine.ts";
const calc = (key: string, v = {}) =>
  calculate(key, { ...defaults(key), ...v }, rates);
function near(a: number | undefined, b: number) {
  assert.ok(a !== undefined && Math.abs(a - b) < 1e-6, String(a) + " vs " + b);
}
test("3 cubic metres at 1:1.5:3", () => {
  const r = calc("concrete", { w: 0 });
  near(r.value, 3);
  near(r.items.Cement, 24.192);
  near(r.items.Sand, 1.26);
  near(r.items.Aggregate, 2.52);
});
test("1000 ft² with contingency", () =>
  near(calc("cost", { area: 92.90304 }).total, 2090000));
test("one cubic metre modular brickwork", () => {
  const r = calc("brick", { area: 5, w: 0 });
  near(r.value, 500);
  near(r.items.Cement, ((0.2305 * 1.33) / 7) * 28.8);
});
test("12 mm nominal mass", () =>
  near(calc("steel", { l: 1, n: 1 }).value, 0.887814084));
test("straight and bent marks", () => {
  near(calc("bbs", { angle: 0 }).value, 5);
  near(calc("bbs").value, 5.125663706);
});
test("link arc length", () => near(calc("stirrup").value, 1.426194671));
test("plaster mortar yield", () =>
  near(calc("plaster", { w: 0 }).items.Sand, 1.2768));
test("paint coats and wastage", () => near(calc("paint").value, 21));
test("fall and level", () => {
  near(calc("slope").value, 0.2);
  near(calc("slope", { s: 0 }).value, 0);
});
test("metric equivalence", () => {
  near(0.3048 * convert("m", true)[1], 1);
  near(4.54609 * convert("L", true)[1], 1);
  near(25.4 * convert("mm", true)[1], 1);
});
test("reject invalid values and fractional counts", () => {
  for (const k in tools)
    assert.throws(() => calc(k, { [tools[k].fields[0][0]]: NaN }));
  assert.throws(() => calc("paint", { n: 1.1 }));
  assert.throws(() => calc("paint", { coverage: 0 }));
  assert.throws(() =>
    calculate("steel", defaults("steel"), { ...rates, Steel: -1 }),
  );
});
test("custom rates frozen per line", () =>
  near(
    calculate("paint", defaults("paint"), { ...rates, Paint: 100 }).total,
    2100,
  ));
