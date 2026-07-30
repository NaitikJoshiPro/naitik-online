export type SectionMeta = {
  id: string;
  index: string;
  label: string;
  act: 1 | 2 | 3 | 4;
};

export const sections: SectionMeta[] = [
  { id: "index", index: "00", label: "Index", act: 1 },
  { id: "now", index: "01", label: "Now", act: 1 },
  { id: "architecture", index: "02", label: "Architecture", act: 2 },
  { id: "impact", index: "03", label: "Impact", act: 3 },
  { id: "work", index: "04", label: "Work", act: 3 },
  { id: "trajectory", index: "05", label: "Trajectory", act: 3 },
  { id: "stack", index: "06", label: "Stack", act: 3 },
  { id: "contact", index: "07", label: "Contact", act: 4 },
];

export type Palette = {
  bg: string;
  fg: string;
  muted: string;
  line: string;
  panel: string;
  accent: string;
};

export const palettes: Record<number, Palette> = {
  1: {
    bg: "#08090a",
    fg: "#f2f3f5",
    muted: "#7c8288",
    line: "#1e2124",
    panel: "#0e1013",
    accent: "#4f7cff",
  },
  2: {
    bg: "#101215",
    fg: "#f2f3f5",
    muted: "#8a9099",
    line: "#262a2f",
    panel: "#171a1e",
    accent: "#4f7cff",
  },
  3: {
    bg: "#f4f2ed",
    fg: "#101215",
    muted: "#5f646b",
    line: "#d9d5cb",
    panel: "#edeae2",
    accent: "#173a6b",
  },
  4: {
    bg: "#08090a",
    fg: "#f2f3f5",
    muted: "#7c8288",
    line: "#1e2124",
    panel: "#0e1013",
    accent: "#4f7cff",
  },
};
