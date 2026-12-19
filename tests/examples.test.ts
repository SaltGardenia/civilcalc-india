import test from "node:test";
import assert from "node:assert/strict";
import { problems, hindi, example } from "../src/examples.ts";
import { tools } from "../src/engine.ts";
test("each review case matches the worked result and has draft Hindi labels", () => {
  assert.deepEqual(Object.keys(problems).sort(), Object.keys(tools).sort());
  for (const key in tools) {
    const item = example(key);
    assert.ok(Math.abs(item.answer - item.expected) < 0.00000051, key);
    for (const label of [...item.fields.map((f) => f[0]), item.label])
      assert.ok(hindi[label], label);
  }
});
