import type { UniformDef } from "./types";
/** Background color (included in all backgrounds). */
export const bgUniform = (value = "#0a0b12"): UniformDef => ({
  name: "uBg",
  label: "Background",
  kind: "color",
  value,
});

/** Animation speed (included in all backgrounds). */
export const speedUniform = (value = 1): UniformDef => ({
  name: "uSpeed",
  label: "Speed",
  kind: "float",
  value,
  min: 0,
  max: 4,
  step: 0.05,
});

/** How much the background reacts to the mouse (included in all backgrounds). */
export const strengthUniform = (value = 1): UniformDef => ({
  name: "uStrength",
  label: "Mouse Strength",
  kind: "float",
  value,
  min: 0,
  max: 2,
  step: 0.05,
});
