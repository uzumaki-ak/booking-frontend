// Design tokens duplicated as TS consts for use in JS (GSAP colors, motion values)
// Keep in sync with @theme block in globals.css

export const colors = {
  canvas: "#000000",
  surfaceSoft: "#0d0d0d",
  surfaceCard: "#1a1a1a",
  surfaceElevated: "#262626",
  carbonGray: "#2b2b2b",
  mBlueLight: "#0066b1",
  mBlueDark: "#1c69d4",
  mRed: "#e22718",
  onDark: "#ffffff",
  body: "#bbbbbb",
  bodyStrong: "#e6e6e6",
  muted: "#7e7e7e",
  hairline: "#3c3c3c",
  hairlineStrong: "#262626",
  warning: "#f4b400",
  success: "#0fa336",
} as const;

export const ease = {
  // BMW-M motion: heavy, controlled, never bouncy
  expo: [0.16, 1, 0.3, 1] as const,
  expoIn: [0.7, 0, 0.84, 0] as const,
  industrial: [0.65, 0, 0.35, 1] as const,
} as const;

export const durations = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
  cinematic: 1.2,
} as const;
