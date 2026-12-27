/**
 * The Horseshoe drawn in blocks: low in the middle, stands rising on both
 * sides, in scarlet, gray, and white. Decorative.
 */

const COLUMNS = 48;
const ROWS = 7;
const colors = ["#bb0000", "#bb0000", "#8a0000", "#bb0000", "#a7b1b7", "#8a0000", "#ffffff"];

const blocks = Array.from({ length: COLUMNS }, (_, x) => {
  const fromCenter = Math.abs(x - (COLUMNS - 1) / 2) / ((COLUMNS - 1) / 2);
  const height = 1 + Math.round((ROWS - 1) * fromCenter ** 1.7);
  return Array.from({ length: height }, (_, y) => ({ x, y, fill: colors[(x * 5 + y * 3) % colors.length] }));
}).flat();

export function Shoe() {
  return (
    <svg
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="block h-28 w-full sm:h-auto"
    >
      {blocks.map((b) => (
        <rect key={`${b.x}-${b.y}`} x={b.x + 0.06} y={ROWS - 1 - b.y + 0.06} width={0.88} height={0.88} fill={b.fill} />
      ))}
    </svg>
  );
}
