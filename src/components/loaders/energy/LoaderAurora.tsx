"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Cintas de aurora boreal ondulantes que van apareciendo de izquierda a derecha. */
export const preset: LoaderPreset = {
  thumbProgress: 72,
  thumbTime: 2.6,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float t = uTime * uSpeed;
  vec3 acc = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float y = 0.5
      + 0.22 * sin(uv.x * (3.0 + fi) * uWaves + t * (0.6 + fi * 0.2) + fi * 1.7)
      + 0.07 * sin(uv.x * 11.0 - t + fi);
    float band = exp(-pow((uv.y - y) * (6.0 + fi * 2.5), 2.0));
    vec3 c = mix(uColorA, uColorB, fi / 3.0);
    acc += c * band * (0.55 + 0.45 * sin(t * 0.9 + fi * 2.0));
  }
  // velo vertical de fondo
  float veil = fbm(vec2(uv.x * A * 2.0 - t * 0.2, uv.y * 2.0));
  acc += mix(uColorA, uColorB, uv.x) * 0.12 * veil;

  float front = frontPos(0.2);
  float mask = 1.0 - smoothstep(front - 0.2, front + 0.02, uv.x);
  vec3 col = uBg + acc * mask * uGlow;
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#070d14"),
    { name: "uColorA", label: "Color A", kind: "color", value: "#22d3a5" },
    { name: "uColorB", label: "Color B", kind: "color", value: "#8b5cf6" },
    {
      name: "uWaves",
      label: "Waves",
      kind: "float",
      value: 1,
      min: 0.3,
      max: 2.5,
      step: 0.05,
    },
    {
      name: "uGlow",
      label: "Glow",
      kind: "float",
      value: 1,
      min: 0.3,
      max: 2.5,
      step: 0.05,
    },
    {
      name: "uSpeed",
      label: "Speed",
      kind: "float",
      value: 1,
      min: 0,
      max: 4,
      step: 0.05,
    },
  ],
};

export default function LoaderAurora(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
