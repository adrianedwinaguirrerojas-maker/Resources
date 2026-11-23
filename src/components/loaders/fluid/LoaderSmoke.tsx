"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Humo morado con distorsión de dominio; el borde se deshilacha al avanzar. */
export const preset: LoaderPreset = {
  thumbProgress: 45,
  thumbTime: 4.0,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float t = uTime * uSpeed;
  vec2 q = vec2(uv.x * A, uv.y) * uScale;

  vec2 w = vec2(fbm(q + vec2(t * 0.5, t * 0.2)), fbm(q + vec2(5.2, 1.3) - vec2(t * 0.3, 0.0)));
  float n = fbm(q + 2.0 * w + vec2(-t * 0.6, 0.0));

  float soft = 0.18 + uTurb * 0.5;
  float front = frontPos(soft);
  float edge = front + (n - 0.5) * uTurb;
  float mask = 1.0 - smoothstep(edge - soft, edge + soft * 0.4, uv.x);

  float density = clamp(mask * (0.3 + 1.1 * n), 0.0, 1.0);
  vec3 smoke = mix(uColorA, uColorB, clamp(n + w.x * 0.6, 0.0, 1.0));
  vec3 col = mix(uBg, smoke, density);
  col += uColorB * pow(n, 3.0) * mask * 0.55;
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0d0b14"),
    { name: "uColorA", label: "Smoke Color", kind: "color", value: "#5b21b6" },
    { name: "uColorB", label: "Light Color", kind: "color", value: "#f0abfc" },
    {
      name: "uScale",
      label: "Scale",
      kind: "float",
      value: 2.2,
      min: 0.8,
      max: 6,
      step: 0.1,
    },
    {
      name: "uTurb",
      label: "Turbulence",
      kind: "float",
      value: 0.35,
      min: 0,
      max: 0.8,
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

export default function LoaderSmoke(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
