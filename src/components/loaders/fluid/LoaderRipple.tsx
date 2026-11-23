"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Ondas concéntricas que nacen en el frente y se expanden hacia atrás. */
export const preset: LoaderPreset = {
  thumbProgress: 62,
  thumbTime: 2.8,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float t = uTime * uSpeed;
  float front = frontPos(0.2);
  vec2 c = vec2(front * A, 0.5);
  float d = length(vec2(uv.x * A, uv.y) - c);

  float wave = 0.5 + 0.5 * sin(d * uFreq * 14.0 - t * 4.0);
  float fade = exp(-d * uFalloff);
  float mask = 1.0 - smoothstep(front - 0.02, front + 0.02, uv.x);

  vec3 ring = mix(uColorA, uColorB, wave);
  vec3 col = uBg + ring * wave * fade * 0.9 * mask;
  col += uColorB * 0.18 * mask * (0.4 + 0.6 * wave) * smoothstep(0.0, 1.0, uv.x / max(front, 0.05));
  // núcleo luminoso donde nace la onda
  col += uColorB * exp(-d * 9.0) * 0.8 * step(0.001, uProgress);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0b0d17"),
    { name: "uColorA", label: "Base Color", kind: "color", value: "#312e81" },
    { name: "uColorB", label: "Wave Color", kind: "color", value: "#22d3ee" },
    {
      name: "uFreq",
      label: "Frequency",
      kind: "float",
      value: 1,
      min: 0.3,
      max: 3,
      step: 0.05,
    },
    {
      name: "uFalloff",
      label: "Range",
      kind: "float",
      value: 1.1,
      min: 0.3,
      max: 4,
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

export default function LoaderRipple(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
