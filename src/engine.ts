export const rates = {
  Cement: 420,
  Sand: 1800,
  Aggregate: 1550,
  Bricks: 9,
  Steel: 70,
  Paint: 260,
  Construction: 1900,
};
export type Material = keyof typeof rates;
export const units: Record<Material, string> = {
  Cement: "bag",
  Sand: "m³",
  Aggregate: "m³",
  Bricks: "pc",
  Steel: "kg",
  Paint: "L",
  Construction: "ft²",
};
export const conversions: Record<string, [string, number]> = {
  m: ["ft", 1 / 0.3048],
  mm: ["in", 1 / 25.4],
  "m²": ["ft²", 1 / 0.3048 ** 2],
  "m³": ["ft³", 1 / 0.3048 ** 3],
  kg: ["lb", 1 / 0.45359237],
  L: ["UK gal", 1 / 4.54609],
  "m²/L": ["ft²/UK gal", 4.54609 / 0.3048 ** 2],
};
export function convert(unit: string, imperial: boolean): [string, number] {
  return (imperial && conversions[unit]) || [unit, 1];
}
type Field = [string, string, number, string, number?, boolean?];
type Values = Record<string, number>;
export type Bend = { radius: number; angle: number };
export function arcMm({ radius, angle }: Bend) {
  if (
    !Number.isFinite(radius) ||
    radius <= 0 ||
    radius > 1e8 ||
    !Number.isFinite(angle) ||
    angle < 0 ||
    angle > 1e8
  )
    throw Error(
      "Enter a positive radius and a non-negative angle for each bend.",
    );
  return (Math.PI * radius * angle) / 180;
}
type Result = {
  bends?: Bend[];
  bar?: { count: number; diameter: number };
  label: string;
  value: number;
  unit: string;
  items: Partial<typeof rates>;
  details?: string;
};
type Tool = {
  title: string;
  fields: Field[];
  formula: string;
  run: (v: Values, additional?: Bend[]) => Result;
};
const waste: Field = ["w", "Wastage", 5, "%", 0];
const area: Field = ["area", "Net area", 100, "m²"];
const count: Field = ["n", "Number of bars", 10, "pcs", 1, true];
const dia: Field = ["d", "Bar diameter", 12, "mm"];
const extra = (v: Values) => 1 + v.w / 100;
const bags = (volume: number) => (volume * 1440) / 50;
export const weight = (d: number, length: number) =>
  Math.PI * (d / 2000) ** 2 * 7850 * length;
const bars = (v: Values, cut: number): Result => ({
  bar: { count: v.n, diameter: v.d },
  label: "Cut length per bar",
  value: cut,
  unit: "m",
  items: { Steel: weight(v.d, cut * v.n) },
  details:
    v.n +
    " × Ø" +
    v.d.toFixed(2) +
    " mm · " +
    (cut * v.n).toFixed(3) +
    " m total",
});
function bentBar(v: Values, straight: number, additional: Bend[] = []): Result {
  const bends = [{ radius: v.radius, angle: v.angle }, ...additional];
  const cut =
    straight + bends.reduce((sum, bend) => sum + arcMm(bend), 0) / 1000;
  return { ...bars(v, cut), bends };
}
const bendFormula =
  "Sum straight centreline segments between tangencies and all bend arcs. Each arc = π × centreline radius × angle / 180. Include hooks and laps from checked drawings. No detailing checks.";
export const tools: Record<string, Tool> = {
  concrete: {
    title: "Concrete",
    fields: [
      ["l", "Length", 5, "m"],
      ["b", "Width", 4, "m"],
      ["t", "Thickness", 150, "mm"],
      ["sand", "Sand per part cement", 1.5, "parts"],
      ["stone", "Stone per part cement", 3, "parts"],
      waste,
    ],
    formula:
      "Wet volume = length × width × thickness. Dry ingredients = wet volume × 1.54 × (1 + wastage / 100). Divide by volume in the ratio 1 : sand : stone. Cement at 1,440 kg/m³, 50 kg per bag. No water or strength prediction.",
    run: (v) => {
      const value = (v.l * v.b * v.t) / 1000,
        part = (value * 1.54 * extra(v)) / (1 + v.sand + v.stone);
      return {
        label: "Wet concrete volume",
        value,
        unit: "m³",
        items: {
          Cement: bags(part),
          Sand: part * v.sand,
          Aggregate: part * v.stone,
        },
        details:
          "Mix 1 : " + v.sand + " : " + v.stone + " · " + v.w + "% wastage",
      };
    },
  },
  cost: {
    title: "Construction cost",
    fields: [
      ["area", "Built-up area", 100, "m²"],
      ["n", "Identical floors", 1, "floors", 1, true],
      ["w", "Contingency", 10, "%", 0],
    ],
    formula:
      "Area per floor × floors × rate per ft² × (1 + contingency / 100). BOQ shows equivalent charged area including contingency. Scope depends on your rate. Avoid double counting material lines.",
    run: (v) => ({
      value: v.area * v.n,
      label: "Total floor area",
      unit: "m²",
      items: { Construction: (v.area * v.n * extra(v)) / 0.3048 ** 2 },
    }),
  },
  brick: {
    title: "Brickwork",
    fields: [
      area,
      ["t", "Wall thickness", 200, "mm"],
      ["l", "Brick length", 190, "mm"],
      ["b", "Brick width", 90, "mm"],
      ["h", "Brick height", 90, "mm"],
      ["j", "Joint thickness", 10, "mm", 0],
      ["s", "Sand per part cement", 6, "parts"],
      waste,
    ],
    formula:
      "Use wall area less openings. Bricks = wall volume / brick module volume (one joint added on each axis). Dry mortar = (wall − net brick solids) × 1.33. Split 1 : sand. Apply waste to both, round up bricks. Ignores bond and frogs.",
    run: (v) => {
      const vol = (v.area * v.t) / 1000,
        n = (vol * 1e9) / ((v.l + v.j) * (v.b + v.j) * (v.h + v.j)),
        p =
          (Math.max(0, vol - (n * v.l * v.b * v.h) / 1e9) * 1.33 * extra(v)) /
          (1 + v.s);
      const value = Math.ceil(n * extra(v) - 1e-10);
      return {
        label: "Bricks including waste",
        value,
        unit: "pcs",
        items: { Bricks: value, Cement: bags(p), Sand: p * v.s },
      };
    },
  },
  steel: {
    title: "Steel weight",
    fields: [dia, ["l", "Length per bar", 12, "m"], count],
    formula:
      "Circular section area π × (diameter / 2)² × length × count × 7,850 kg/m³. Nominal mass only. No rolling tolerance or offcuts.",
    run: (v) => {
      const value = weight(v.d, v.l * v.n);
      return {
        label: "Total weight",
        value,
        unit: "kg",
        items: { Steel: value },
      };
    },
  },
  bbs: {
    title: "Bar bending schedule",
    fields: [
      dia,
      count,
      ["l", "Straight sum per bar", 5, "m"],
      ["radius", "Centreline radius", 40, "mm"],
      ["angle", "Total bend angle", 180, "°", 0],
    ],
    formula:
      bendFormula +
      " Group angles sharing a radius or add each bend in drawing order. Set the first angle to zero for a straight bar. Add each mark to the BOQ to build the schedule.",
    run: (v, extra) => bentBar(v, v.l, extra),
  },
  stirrup: {
    title: "Stirrup length",
    fields: [
      ["d", "Bar diameter", 8, "mm"],
      count,
      ["l", "Straight legs + tails", 1200, "mm"],
      ["radius", "Centreline radius", 24, "mm"],
      ["angle", "Sum of all bend angles", 540, "°"],
    ],
    formula:
      bendFormula +
      " Enter total straight lengths per link excluding arcs, including both tails. The example angles are illustrative.",
    run: (v, extra) => bentBar(v, v.l / 1000, extra),
  },
  plaster: {
    title: "Plaster",
    fields: [
      area,
      ["t", "Thickness", 12, "mm"],
      ["s", "Sand per part cement", 4, "parts"],
      waste,
    ],
    formula:
      "Wet mortar = net area × thickness. Dry volume = wet × 1.33 × (1 + wastage / 100). Split by volume 1 : sand. Cement at 1,440 kg/m³, 50 kg bags.",
    run: (v) => {
      const value = (v.area * v.t) / 1000,
        p = (value * 1.33 * extra(v)) / (1 + v.s);
      return {
        label: "Wet mortar volume",
        value,
        unit: "m³",
        items: { Cement: bags(p), Sand: p * v.s },
      };
    },
  },
  paint: {
    title: "Paint",
    fields: [
      area,
      ["n", "Coats", 2, "coats", 1, true],
      ["coverage", "Coverage per coat", 10, "m²/L"],
      waste,
    ],
    formula:
      "Net paintable area × coats / product coverage × (1 + wastage / 100). Primer and surface preparation excluded.",
    run: (v) => {
      const value = ((v.area * v.n) / v.coverage) * extra(v);
      return {
        label: "Paint required",
        value,
        unit: "L",
        items: { Paint: value },
      };
    },
  },
  slope: {
    title: "Slope & fall",
    fields: [
      ["l", "Horizontal run", 10, "m"],
      ["s", "Fall per 100 horizontal", 2, "%", 0],
    ],
    formula:
      "Vertical drop = horizontal run × slope / 100. Angle = arctan(slope / 100). Positive downward. No drainage or accessibility checks.",
    run: (v) => ({
      label: "Vertical fall",
      value: (v.l * v.s) / 100,
      unit: "m",
      items: {},
      details:
        ((Math.atan(v.s / 100) * 180) / Math.PI).toFixed(3) +
        "° · " +
        (v.s ? "1 in " + (100 / v.s).toFixed(3) : "Level"),
    }),
  },
};
export const defaults = (key: string): Values =>
  Object.fromEntries(tools[key].fields.map(([id, , n]) => [id, n]));
export function calculate(
  key: string,
  v: Values,
  prices: typeof rates,
  additional: Bend[] = [],
) {
  for (const [id, label, , , min = 0.000001, int] of tools[key].fields) {
    const n = v[id];
    if (
      !Number.isFinite(n) ||
      n < min ||
      n > 1e8 ||
      (int && !Number.isInteger(n))
    )
      throw Error(
        "Check " +
          label.toLowerCase() +
          " · " +
          (int
            ? "whole number ≥ 1"
            : min
              ? "positive value required"
              : "zero or more") +
          " (max 100 million in base units).",
      );
  }
  const isBar = key === "bbs" || key === "stirrup";
  if (additional.length && !isBar)
    throw Error("Only bars and stirrups accept bends.");
  if (additional.length > 49) throw Error("Limit each mark to 50 bend groups.");
  const result = tools[key].run(v, additional);
  const lines = Object.entries(result.items).map(([name, qty]) => {
    const material = name as Material,
      rate = prices[material];
    if (!Number.isFinite(rate) || rate < 0 || rate > 1e8)
      throw Error("Check " + name + " rate.");
    return {
      material,
      qty,
      unit: units[material],
      rate,
      amount: Math.round(qty * rate * 100) / 100,
    };
  });
  const total =
    Math.round(lines.reduce((sum, l) => sum + l.amount, 0) * 100) / 100;
  if (
    [result.value, total, ...lines.map((l) => l.qty)].some(
      (n) => !Number.isFinite(n) || n > 1e12,
    )
  )
    throw Error("Result out of range. Check dimensions.");
  return { ...result, lines, total };
}
export type Entry = ReturnType<typeof calculate> & {
  key: string;
  mark: string;
  inputs: string;
};

export function schedule(entries: Entry[]) {
  return entries.flatMap((e) =>
    e.bar
      ? [
          {
            mark: e.mark,
            diameter: e.bar.diameter,
            count: e.bar.count,
            cut: e.value,
            length: e.value * e.bar.count,
            kg: e.items.Steel!,
          },
        ]
      : [],
  );
}

// A built-up area rate may include some or all of the individual materials.
// Never infer a combined budget from both scopes. Sum the saved line amounts in paise.
export function costSummary(entries: Entry[]) {
  let composite = 0,
    materials = 0,
    hasComposite = false,
    hasMaterials = false;
  for (const e of entries) {
    for (const line of e.lines) {
      const paise = Math.round(line.amount * 100);
      if (line.material === "Construction") {
        hasComposite = true;
        composite += paise;
      } else {
        hasMaterials = true;
        materials += paise;
      }
    }
  }
  if (hasComposite && hasMaterials)
    return {
      warning:
        "The area rate may already include these materials. Check the scope of each estimate before combining costs.",
      rows: [
        { label: "Area estimate", amount: composite / 100 },
        { label: "Materials only", amount: materials / 100 },
      ],
    };
  return {
    warning: "",
    rows: [{ label: "Grand total", amount: (composite + materials) / 100 }],
  };
}
export function quantities(entries: Entry[]) {
  const totals = new Map<Material, number>();
  for (const e of entries)
    for (const line of e.lines) {
      if (line.material === "Construction") continue;
      totals.set(line.material, (totals.get(line.material) ?? 0) + line.qty);
    }
  return Array.from(totals, ([material, qty]) => ({
    material,
    qty,
    unit: units[material],
  }));
}
