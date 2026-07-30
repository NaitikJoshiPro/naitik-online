import { palettes, type Palette } from "./sections";

type Rgb = [number, number, number];

const TOKENS = ["bg", "fg", "muted", "line", "panel", "accent"] as const;
type Token = (typeof TOKENS)[number];

function hexToRgb(hex: string): Rgb {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

const rgbPalettes: Record<number, Record<Token, Rgb>> = Object.fromEntries(
  Object.entries(palettes).map(([act, palette]) => [
    Number(act),
    Object.fromEntries(
      TOKENS.map((t) => [t, hexToRgb(palette[t as keyof Palette])]),
    ) as Record<Token, Rgb>,
  ]),
);

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function css(c: Rgb) {
  return `rgb(${Math.round(c[0])} ${Math.round(c[1])} ${Math.round(c[2])})`;
}

/**
 * Writes the interpolated palette for a scroll position onto the root element.
 * `from` and `to` are act numbers, `t` is the blend between them.
 */
export function paintTheme(root: HTMLElement, from: number, to: number, t: number) {
  const a = rgbPalettes[from] ?? rgbPalettes[1];
  const b = rgbPalettes[to] ?? a;
  for (const token of TOKENS) {
    const ca = a[token];
    const cb = b[token];
    const mixed: Rgb =
      t === 0
        ? ca
        : [lerp(ca[0], cb[0], t), lerp(ca[1], cb[1], t), lerp(ca[2], cb[2], t)];
    root.style.setProperty(`--${token}`, css(mixed));
  }
  return css(
    t === 0
      ? a.bg
      : ([
          lerp(a.bg[0], b.bg[0], t),
          lerp(a.bg[1], b.bg[1], t),
          lerp(a.bg[2], b.bg[2], t),
        ] as Rgb),
  );
}
