"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Haz de neón con chispas que salen del frente y se quedan atrás. */
export const preset: LoaderPreset = {
  thumbProgress: 58,
  thumbTime: 3.3,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float t = uTime * uSpeed;
  float front = frontPos(0.04);
  vec3 col = uBg;

  // relleno suave con degradado
  float mask = 1.0 - smoothstep(front - 0.01, front + 0.01, uv.x);
  float grad = clamp(uv.x / max(front, 0.05), 0.0, 1.0);
  col += mix(uColorA, uColorB, grad) * 0.32 * mask * (0.75 + 0.25 * sin(uv.x * 40.0 - t * 3.0));

  // línea brillante en el frente
  float line = exp(-abs(uv.x - front) * 90.0);
  col += uColorB * line * (0.5 + 0.5 * (1.0 - abs(uv.y * 2.0 - 1.0)));

  // chispas
  vec3 sparks = vec3(0.0);
  for (int i = 0; i < 28; i++) {
    float fi = float(i);
    float h1 = hash11(fi * 1.37 + 0.5);
    float h2 = hash11(fi * 2.91 + 7.0);
    float h3 = hash11(fi * 5.13 + 3.0);
    float phase = fract(t * (0.25 + h1 * 0.45) + h2);
    float px = front - phase * (0.1 + h3 * 0.4);
    float py = h2 + sin(t * (1.0 + h1) + fi) * 0.07 * phase;
    vec2 dv = vec2((uv.x - px) * A, uv.y - py);
    float g = uGlow * 0.0007 / (dot(dv, dv) + 0.00025);
    sparks += mix(uColorA, uColorB, h3) * g * (1.0 - phase) * (1.0 - phase);
  }
  col += sparks * step(0.001, uProgress);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0a0d12"),
    { name: "uColorA", label: "Spark Color", kind: "color", value: "#f97316" },
    { name: "uColorB", label: "Beam Color", kind: "color", value: "#fde68a" },
    {
      name: "uGlow",
      label: "Glow",
      kind: "float",
      value: 1,
      min: 0.2,
      max: 3,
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

export default function LoaderSparks(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
