import { calculate, defaults, rates, tools, type Bend } from "./engine.ts";
type Problem = {
  given: Record<string, number>;
  extra?: Bend[];
  work: string;
  expected: number;
  unit: string;
  hi: string;
};
export const problems: Record<string, Problem> = {
  concrete: {
    given: { w: 0 },
    work: "5 × 4 × (150 / 1,000) = 3",
    expected: 3,
    unit: "m³",
    hi: "कंक्रीट",
  },
  cost: {
    given: { area: 92.90304 },
    work: "92.90304 / 0.3048² × 1,900 × 1.10 = 20,90,000",
    expected: 2090000,
    unit: "INR",
    hi: "निर्माण लागत",
  },
  brick: {
    given: { area: 5, w: 0 },
    work: "5 × 0.2 / (0.2 × 0.1 × 0.1) = 500",
    expected: 500,
    unit: "pcs",
    hi: "ईंट की चिनाई",
  },
  steel: {
    given: { n: 1, l: 1 },
    work: "π × (0.012 / 2)² × 1 × 7,850 ≈ 0.887814",
    expected: 0.887814,
    unit: "kg",
    hi: "सरिये का वज़न",
  },
  bbs: {
    given: { l: 1, angle: 90 },
    extra: [{ radius: 60, angle: 180 }],
    work: "1 + (20π + 60π) / 1,000 ≈ 1.251327",
    expected: 1.251327,
    unit: "m",
    hi: "बार बेंडिंग शेड्यूल",
  },
  stirrup: {
    given: {},
    work: "(1,200 + 24 × 3π) / 1,000 ≈ 1.426195",
    expected: 1.426195,
    unit: "m",
    hi: "रिंग की कटाई की लंबाई",
  },
  plaster: {
    given: { w: 0 },
    work: "100 × 12 / 1,000 = 1.2",
    expected: 1.2,
    unit: "m³",
    hi: "प्लास्टर",
  },
  paint: {
    given: {},
    work: "100 × 2 / 10 × 1.05 = 21",
    expected: 21,
    unit: "L",
    hi: "पेंट",
  },
  slope: {
    given: {},
    work: "10 × (2 / 100) = 0.2",
    expected: 0.2,
    unit: "m",
    hi: "ढाल और ऊँचाई का अंतर",
  },
};
export function example(key: string) {
  const p = problems[key];
  const values = { ...defaults(key), ...p.given };
  const result = calculate(key, values, rates, p.extra);
  const fields = tools[key].fields.map(([id, label, , unit]) => [
    label,
    values[id] + " " + unit,
  ]);
  if (p.extra) fields.push(["Bend 2", "R 60 mm × 180°"]);
  if (key === "cost") fields.push(["Construction rate", "₹1,900 / ft²"]);
  if (key === "steel") fields.push(["Steel density", "7,850 kg/m³"]);
  return {
    ...p,
    fields,
    label: key === "cost" ? "Estimated cost" : result.label,
    answer: key === "cost" ? result.total : result.value,
  };
}
export const hindi: Record<string, string> = {
  Length: "लंबाई",
  Width: "चौड़ाई",
  Thickness: "मोटाई",
  "Sand per part cement": "सीमेंट के प्रति भाग में रेत",
  "Stone per part cement": "सीमेंट के प्रति भाग में गिट्टी",
  Wastage: "बर्बादी",
  "Built-up area": "निर्मित क्षेत्रफल",
  "Identical floors": "एक जैसे तल",
  Contingency: "आकस्मिक खर्च",
  "Construction rate": "निर्माण दर",
  "Net area": "शुद्ध क्षेत्रफल",
  "Wall thickness": "दीवार की मोटाई",
  "Brick length": "ईंट की लंबाई",
  "Brick width": "ईंट की चौड़ाई",
  "Brick height": "ईंट की ऊँचाई",
  "Joint thickness": "जोड़ की मोटाई",
  "Bar diameter": "सरिये का व्यास",
  "Number of bars": "सरियों की संख्या",
  "Length per bar": "प्रति सरिया लंबाई",
  "Steel density": "इस्पात का घनत्व",
  "Straight sum per bar": "प्रति सरिया सीधे हिस्सों की कुल लंबाई",
  "Centreline radius": "मध्य रेखा की त्रिज्या",
  "Total bend angle": "कुल मोड़ कोण",
  "Bend 1 angle": "पहले मोड़ का कोण",
  "Bend 2": "दूसरा मोड़",
  "Straight legs + tails": "सीधे हिस्से और हुक के सीधे सिरे",
  "Sum of all bend angles": "सभी मोड़ों के कोणों का योग",
  Coats: "परतें",
  "Coverage per coat": "प्रति परत कवरेज",
  "Horizontal run": "क्षैतिज दूरी",
  "Fall per 100 horizontal": "प्रति 100 क्षैतिज इकाई पर गिरावट",
  "Wet concrete volume": "गीले कंक्रीट का आयतन",
  "Estimated cost": "अनुमानित लागत",
  "Bricks including waste": "बर्बादी सहित ईंटों की संख्या",
  "Total weight": "कुल वज़न",
  "Cut length per bar": "प्रति सरिया कटाई की लंबाई",
  "Wet mortar volume": "गीले मसाले का आयतन",
  "Paint required": "पेंट की मात्रा",
  "Vertical fall": "ऊर्ध्वाधर गिरावट",
};
