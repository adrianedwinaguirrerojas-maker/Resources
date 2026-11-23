import type { UniformDef } from "../shaders/types";

/** Color de fondo de la tarjeta (todos los loaders lo incluyen). */
export const bgUniform = (value = "#10101a"): UniformDef => ({
  name: "uBg",
  label: "Fondo",
  kind: "color",
  value,
});
