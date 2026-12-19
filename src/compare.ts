import { example } from "./examples.ts";
import { tools } from "./engine.ts";
export function readAnswer(input: string, unit: string) {
  const value = input.trim();
  if (!value) return undefined;
  const decimal =
    /^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d+)?$/;
  const n = Number(value.replaceAll(",", ""));
  if (
    !decimal.test(value) ||
    !Number.isFinite(n) ||
    n > 1e12 ||
    (unit === "pcs" && !Number.isInteger(n))
  )
    throw Error(
      unit === "pcs"
        ? "Use a whole number of bricks, from 0 to 1 trillion."
        : "Enter a number from 0 to 1 trillion, using a dot for decimals.",
    );
  return n;
}
export function compareAnswer(key: string, input: string) {
  const item = example(key);
  const own = readAnswer(input, item.unit);
  if (own === undefined) return;
  // Match the six-decimal example display, without introducing an engineering tolerance.
  const answer = Number(item.answer.toFixed(6));
  const difference = Number((Number(own.toFixed(6)) - answer).toFixed(6));
  const format = (n: number) =>
    n.toLocaleString("en-IN", { maximumFractionDigits: 6 }) + " " + item.unit;
  const comparison =
    difference === 0
      ? "Same to six decimal places"
      : format(Math.abs(difference)) +
        (difference > 0 ? " above" : " below") +
        " the displayed result";
  const summary = [
    tools[key].title + " · CivilCalc India v1.2.0-rc.1",
    "https://pky916575-afk.github.io/civilcalc-india/#examples/" + key,
    ...item.fields.map(([label, v]) => label + " = " + v),
    "Entered value = " + own + " " + item.unit,
    "Displayed result = " + format(answer),
    "Comparison = " + comparison,
    "Generated comparison only. Include the original steps and rounding when reporting a check.",
  ].join("\n");
  return { own, comparison, summary };
}
