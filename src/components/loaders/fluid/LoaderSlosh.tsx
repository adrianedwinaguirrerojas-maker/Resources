"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Líquido azul que chapotea: el borde del fluido avanza con el progreso. */
export const preset: LoaderPreset = {
  thumbProgress: 49,
  thumbTime: 2.4,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float amp = uWave * 0.06;
  float t = uTime * uSpeed;
  float front = frontPos(0.1 + amp * 2.2);
  vec3 col = uBg;

  // capa trasera, más tenue y desfasada
  float e2 = front - 0.04 + sin(uv.y * 7.0 + t * 1.3 + 1.7) * amp * 0.8 + sin(uv.y * 13.0 - t * 0.9) * amp * 0.35;
  float f2 = 1.0 - smoothstep(-0.004, 0.004, uv.x - e2);
  col = mix(col, uColorA * 0.6, f2 * 0.7);

  // capa delantera: borde curvo (abultado en el centro) + olas
  float bulge = (1.0 - pow(abs(uv.y * 2.0 - 1.0), 2.0)) * amp * 1.4;
  float e = front + bulge + sin(uv.y * 6.0 + t) * amp + sin(uv.y * 11.0 - t * 1.4 + 2.0) * amp * 0.45;
  float d = e - uv.x;
  float f = 1.0 - smoothstep(-0.003, 0.003, -d);

  float depth = clamp(d / 0.55, 0.0, 1.0);
  vec3 body = mix(uColorB, uColorA, pow(depth, 0.55));
  float n = fbm(vec2(uv.x * A * 3.0 - t * 0.3, uv.y * 3.0 + t * 0.2));
  body *= 0.82 + 0.38 * n;

  float rim = exp(-abs(d) * 55.0) * uGlow;
  body += uColorB * rim;
  col += uColorB * rim * 0.45 * (1.0 - f);
  col = mix(col, body, f);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0d0e18"),
    { name: "uColorA", label: "Deep Color", kind: "color", value: "#0a1d6b" },
    { name: "uColorB", label: "Edge Color", kind: "color", value: "#3b8bff" },
    {
      name: "uSpeed",
      label: "Speed",
      kind: "float",
      value: 1,
      min: 0,
      max: 4,
      step: 0.05,
    },
    {
      name: "uWave",
      label: "Waves",
      kind: "float",
      value: 1,
      min: 0,
      max: 2.5,
      step: 0.05,
    },
    {
      name: "uGlow",
      label: "Edge Glow",
      kind: "float",
      value: 0.6,
      min: 0,
      max: 2,
      step: 0.05,
    },
  ],
};

export default function LoaderSlosh(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
