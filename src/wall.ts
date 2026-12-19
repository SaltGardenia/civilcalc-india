export type Rectangle = { width: number; height: number };
export type Opening = Rectangle & { count: number };
export type Wall = Rectangle & { openings: Opening[] };
export const maxGroups = 20;
export function blankWall(): Wall {
  return { width: NaN, height: NaN, openings: [] };
}
function checkSize({ width, height }: Rectangle, name: string) {
  if (
    ![width, height].every(
      (n) => Number.isFinite(n) && n >= 0.001 && n <= 10000,
    )
  )
    throw Error(name + " needs a width and height from 1 mm to 10,000 m.");
}
const display = (n: number) => Number(n.toPrecision(12));
const dimensions = (r: Rectangle) =>
  display(r.width) + " × " + display(r.height) + " m";

// One rectangular face. Locations and overlap cannot be inferred from sizes.
export function measureWall(wall: Wall) {
  checkSize(wall, "Wall");
  if (wall.openings.length > maxGroups)
    throw Error("Use at most 20 opening groups per wall.");
  const gross = wall.width * wall.height;
  let deducted = 0;
  const notes = ["Wall " + dimensions(wall) + " = " + display(gross) + " m²"];
  for (const [i, opening] of wall.openings.entries()) {
    const name = "Opening " + (i + 1);
    checkSize(opening, name);
    const { count, width, height } = opening;
    if (!Number.isInteger(count) || count < 1 || count > 10000)
      throw Error(name + " needs a whole count from 1 to 10,000.");
    if (width > wall.width || height > wall.height)
      throw Error(name + " exceeds the wall dimensions.");
    const area = count * width * height;
    deducted += area;
    notes.push(
      name +
        " · " +
        count +
        " × (" +
        dimensions(opening) +
        ") = " +
        display(area) +
        " m²",
    );
  }
  // Round only floating-point noise, before the downstream quantity calculation.
  const net = display(gross - deducted);
  if (net < 0.000001)
    throw Error("Leave at least 1 mm² of wall after deductions.");
  notes.push("Deduct " + display(deducted) + " m²");
  return { gross, deducted, net, notes: notes.join(" · ") };
}
