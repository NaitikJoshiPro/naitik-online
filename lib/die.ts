/**
 * The exploded stack borrows its visual language from a CMOS image sensor
 * cross-section: a colour filter array on the face, a pixel grid under it,
 * and metal routing at the base. Faces are assigned by depth, not by meaning.
 */
export type Face = "mosaic" | "pixels" | "traces";

export const faces: Face[] = [
  "mosaic", // drawn frontmost, the face you see while the stack is flush
  "pixels",
  "pixels",
  "pixels",
  "traces",
  "traces",
  "traces",
];

export const MOSAIC_COLS = 13;
export const MOSAIC_ROWS = 8;

type Cell = { key: string; tone: "r" | "g" | "b"; hot: boolean };

/**
 * Bayer RGGB tiling. Hot cells are picked by a fixed hash rather than by
 * random, so the server and client render the same grid.
 */
export function bayerCells(): Cell[] {
  const cells: Cell[] = [];
  for (let row = 0; row < MOSAIC_ROWS; row++) {
    for (let col = 0; col < MOSAIC_COLS; col++) {
      const even = row % 2 === 0;
      const tone: Cell["tone"] = even
        ? col % 2 === 0
          ? "r"
          : "g"
        : col % 2 === 0
          ? "g"
          : "b";
      cells.push({
        key: `${row}-${col}`,
        tone,
        hot: (row * 7 + col * 13 + row * col) % 19 === 0,
      });
    }
  }
  return cells;
}
