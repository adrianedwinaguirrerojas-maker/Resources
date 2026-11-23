"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Plasma de senos entrelazados que se revela con el progreso. */
export const preset: LoaderPreset = {
  thumbProgress: 44,
  thumbTime: 1.7,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float t = uTime * uSpeed;
  vec2 p = vec2(uv.x * A, uv.y) * uScale;

  float v = sin(p.x * 1.3 + t);
  v += sin(p.y * 2.1 - t * 1.2);
  v += sin((p.x + p.y) * 1.1 + t * 0.7);
  v += sin(length(p - vec2(A * uScale * 0.5, uScale * 0.5)) * 1.7 - t * 1.5);
  v = v * 0.25 + 0.5;

  vec3 plasma = mix(uColorA, uColorB, 0.5 + 0.5 * sin(v * 6.2832));
  plasma = mix(plasma, vec3(1.0), pow(max(v, 0.0), 6.0) * 0.35);

  float front = frontPos(0.1);
  float edge = front + sin(uv.y * 9.0 + t * 1.5) * 0.015;
  float mask = 1.0 - smoothstep(edge - 0.015, edge + 0.015, uv.x);
  vec3 col = mix(uBg, plasma, mask);
  col += uColorB * exp(-abs(uv.x - edge) * 40.0) * 0.5 * step(0.001, uProgress);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0e0b16"),
    { name: "uColorA", label: "Color A", kind: "color", value: "#7c3aed" },
    { name: "uColorB", label: "Color B", kind: "color", value: "#f43f5e" },
    {
      name: "uScale",
      label: "Scale",
      kind: "float",
      value: 3,
      min: 1,
      max: 8,
      step: 0.1,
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

export default function LoaderPlasma(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
