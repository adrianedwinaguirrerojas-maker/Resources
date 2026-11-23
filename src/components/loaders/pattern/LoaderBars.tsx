"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Barras de ecualizador: las que ya pasó el progreso bailan, el resto queda en reposo. */
export const preset: LoaderPreset = {
  thumbProgress: 38,
  thumbTime: 2.1,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float t = uTime * uSpeed;
  float n = floor(uBars * uZoom + 0.5);
  float colId = floor(uv.x * n);
  float cx = (colId + 0.5) / n;
  float lx = fract(uv.x * n) - 0.5;

  float front = frontPos(0.05);
  float act = 1.0 - smoothstep(front - 0.03, front, cx);

  float wob = (0.5 + 0.5 * sin(t * 1.9 + colId * 0.9)) * (0.5 + 0.5 * sin(t * 1.2 + colId * 2.3 + 1.0));
  float h = mix(0.07, 0.2 + 0.78 * wob, act);

  // caja redondeada en píxeles
  vec2 px = vec2(lx * uRes.x / n, (uv.y - 0.5) * uRes.y);
  vec2 hs = vec2(uWidth * 0.5 * uRes.x / n, h * 0.5 * uRes.y);
  float rad = min(hs.x, hs.y);
  vec2 q = abs(px) - (hs - rad);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
  float m = 1.0 - smoothstep(-1.0, 1.0, sd);

  float top = clamp(abs(uv.y - 0.5) / max(h * 0.5, 0.001), 0.0, 1.0);
  vec3 lit = mix(uColorA, uColorB, top);
  vec3 idle = uBg + vec3(0.06);
  vec3 bar = mix(idle, lit, act);

  vec3 col = uBg;
  col += uColorA * 0.12 * act * exp(-max(sd, 0.0) * 0.06);   // resplandor
  col = mix(col, bar, m);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0b0f14"),
    { name: "uColorA", label: "Base Color", kind: "color", value: "#0ea5e9" },
    { name: "uColorB", label: "Tip Color", kind: "color", value: "#a7f3d0" },
    {
      name: "uBars",
      label: "Bars",
      kind: "float",
      value: 36,
      min: 8,
      max: 80,
      step: 1,
    },
    {
      name: "uWidth",
      label: "Thickness",
      kind: "float",
      value: 0.6,
      min: 0.2,
      max: 0.95,
      step: 0.01,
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

export default function LoaderBars(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
