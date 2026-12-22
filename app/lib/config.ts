export const LINKS = {
  github: "https://github.com/the-lotus-protocol",
  research: "https://github.com/the-lotus-protocol/research",
  atlas: "https://github.com/the-lotus-protocol/research/blob/main/CURRENT.md#atlas--autonomous-intelligence",
  sandbox: "https://www.guyphipps.dev/#sandbox-exhibit-view",
  timeline: "https://github.com/the-lotus-protocol/research/blob/main/TIMELINE.md",
  founder: "https://www.guyphipps.dev/",
};

export type GlyphConfig = { char: string; label: string; t: number };

export const GLYPHS: GlyphConfig[] = [
  { char: "⚘", label: "lotus", t: 4.65 },
  { char: "Ω", label: "total field", t: 4.2 },
  { char: "Ξ", label: "identity", t: 3.75 },
  { char: "❈", label: "bloom", t: 3.3 },
  { char: "⧉", label: "memory", t: 2.4 },
  { char: "↻", label: "recursion", t: 1.95 },
];

export const SPIRAL = {
  a: 1.0,
  b: 0.1,
  scale: 1.0,
  turns: 12.0,
  clockwise: true,
};

export const COLOR_STOPS = [
  { stop: 0.0, color: "#28d8c1" },
  { stop: 0.3, color: "#7a7eff" },
  { stop: 0.55, color: "#e267ff" },
  { stop: 0.75, color: "#ff6ab1" },
  { stop: 1.0, color: "#ff6a3d" },
];

