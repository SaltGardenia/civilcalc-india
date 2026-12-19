import { useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Link2 } from "lucide-react";
import { problems, example, hindi } from "./examples";
import { tools } from "./engine";
import { compareAnswer } from "./compare";
const repo = "https://github.com/homeauraconstruction/civilcalc-india";
export function Examples({ id, dark }: { id: string; dark: boolean }) {
  const key = Object.hasOwn(problems, id) ? id : "concrete";
  const item = example(key);
  const [hi, language] = useState(() => {
    try {
      return localStorage.getItem("civilcalc-glossary") === "hi";
    } catch {
      return false;
    }
  });
  const [revealed, reveal] = useState(false);
  const [answer, enter] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  let comparison: ReturnType<typeof compareAnswer>,
    error = "";
  try {
    comparison = compareAnswer(key, answer);
  } catch (e) {
    error = (e as Error).message;
  }
  const [copied, copy] = useState("");
  const url =
    "https://homeauraconstruction.github.io/civilcalc-india/#examples/" + key;
  const index = Object.keys(problems).indexOf(key);
  const next = Object.keys(problems)[(index + 1) % 9];
  return (
    <div className={"app " + (dark ? "dark" : "")}>
      <article className="examples">
        <div className="flex flex-wrap gap-4 justify-between mb-6 noPrint">
          <a href="#" className="inline-flex items-center gap-2">
            <ArrowLeft />
            Back to calculators
          </a>
          <button
            aria-pressed={hi}
            className="outline"
            onClick={() => {
              language(!hi);
              try {
                localStorage.setItem("civilcalc-glossary", hi ? "en" : "hi");
              } catch {
                /* Keep the current selection in memory. */
              }
            }}
          >
            <span lang="hi">हिन्दी</span> ·{" "}
            {hi ? "Hide draft labels" : "Show draft labels"}
          </button>
        </div>
        <h1>Check a calculation</h1>
        <p className="mt-2 mb-5">
          Try a hand calculation before revealing the result. These examples use
          fixed inputs and leave your project untouched.
        </p>
        <div className="flex gap-2 flex-wrap noPrint">
          {Object.keys(problems).map((k) => (
            <a
              key={k}
              aria-current={key === k ? "page" : undefined}
              href={"#examples/" + k}
            >
              {tools[k].title}
            </a>
          ))}
        </div>
        <section className="panel my-5">
          <div className="flex justify-between items-center gap-2">
            <span className="text-sm">Example {index + 1} of 9</span>
            <button
              className="rates noPrint"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(url);
                  copy("Link copied");
                } catch {
                  copy(url);
                }
              }}
            >
              <Link2 />
              Copy example link
            </button>
          </div>
          <p role="status" className="wrap-anywhere">
            {copied}
          </p>
          <h2 className="mt-2">
            <BookOpen />
            {tools[key].title} {hi && <span lang="hi">· {item.hi}</span>}
          </h2>
          {hi && (
            <p className="mb-3">
              Draft Hindi terms for review.{" "}
              <span lang="hi">
                हिन्दी शब्दावली का मसौदा। कृपया शब्दों की जाँच करें।
              </span>
            </p>
          )}
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {item.fields.map(([label, value]) => {
              const term =
                label === "Total bend angle" ? "Bend 1 angle" : label;
              return (
                <div
                  key={label}
                  className="flex justify-between gap-3 py-2 border-b border-[var(--border)]"
                >
                  <dt>
                    {term}
                    {hi && <small lang="hi">{hindi[term]}</small>}
                  </dt>
                  <dd className="font-semibold text-right">{value}</dd>
                </div>
              );
            })}
          </dl>
          <div className="my-5">
            <strong>
              Find the {item.label.toLowerCase()} ({item.unit})
            </strong>
            {hi && <p lang="hi">{hindi[item.label]}</p>}
          </div>
          <label className="mb-3 noPrint">
            Your result (optional)
            <div className="field">
              <input
                aria-label="Your result"
                aria-describedby="review-unit"
                inputMode="decimal"
                maxLength={32}
                autoComplete="off"
                value={answer}
                placeholder="Enter your hand calculation"
                onChange={(e) => {
                  enter(e.target.value);
                  setCopyStatus("");
                }}
              />
              <span id="review-unit">{item.unit}</span>
            </div>
          </label>
          {error && (
            <p role="alert" className="my-2">
              {error}
            </p>
          )}
          {!revealed ? (
            <button
              className="primary"
              disabled={!!error}
              onClick={() => reveal(true)}
            >
              Reveal calculation <ArrowRight />
            </button>
          ) : (
            <section
              className="rounded-lg p-4"
              style={{ background: "var(--light)" }}
            >
              <strong data-testid="answer">
                {item.answer.toLocaleString("en-IN", {
                  maximumFractionDigits: 6,
                })}{" "}
                {item.unit}
              </strong>
              <div className="my-2">
                {item.work} {item.unit}
              </div>
              {comparison && (
                <section
                  className="my-4 p-3 rounded-lg wrap-anywhere"
                  style={{ background: "var(--surface)" }}
                  aria-live="polite"
                >
                  <p className="wrap-anywhere">
                    Your result · {comparison.own} {item.unit}
                  </p>
                  <strong>{comparison.comparison}</strong>
                  <p>
                    Comparison uses six decimal places. Check assumptions and
                    rounding separately.
                  </p>
                </section>
              )}
              <p>{tools[key].formula}</p>
            </section>
          )}
          {revealed && comparison && (
            <details className="noPrint">
              <summary>Prepare a review note</summary>
              <p>
                This stays on your device. Copy it into the GitHub form and add
                your own steps. Check for private information before posting.
              </p>
              <textarea
                className="w-full text-sm my-3 p-3 border rounded-lg"
                aria-label="Review note"
                rows={7}
                readOnly
                value={comparison.summary}
              />
              <button
                className="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(comparison.summary);
                    setCopyStatus("Note copied");
                  } catch {
                    setCopyStatus("Select the text above to copy it manually.");
                  }
                }}
              >
                Copy review note
              </button>
              <p role="status">{copyStatus}</p>
            </details>
          )}
          <div className="flex justify-between flex-wrap gap-3 mt-6 noPrint">
            <a
              href={
                repo +
                "/issues/new?template=calculation-check.yml&title=" +
                encodeURIComponent("Calculation check — " + tools[key].title)
              }
            >
              Contribute a hand check
            </a>
            <a href={"#examples/" + next}>Next example →</a>
          </div>
        </section>
        <p>
          These are project examples awaiting independent review. Use synthetic
          figures only. Leave out names, client files and site addresses.{" "}
          <a href={repo + "/issues/3"}>Review the Hindi terms</a>
        </p>
      </article>
    </div>
  );
}
