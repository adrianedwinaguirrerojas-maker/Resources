"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Gotas verdes con brillo: cada gota "nace" cuando el progreso la alcanza. */
export const preset: LoaderPreset = {
  thumbProgress: 26,
  thumbTime: 2.0,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float cells = uCells * uZoom;
  vec2 p = vec2(uv.x * A, uv.y) * cells;
  vec2 ip = floor(p);
  float front = frontPos(0.14);
  vec3 col = uBg;
  vec3 L = normalize(vec3(-0.5, -0.65, 0.75));

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = ip + vec2(float(i), float(j));
      vec2 h = hash22(cell);
      vec2 center = cell + 0.5 + (h - 0.5) * 0.45;
      float key = center.x / (A * cells);
      float thr = key + hash21(cell + 9.1) * 0.12;
      float born = smoothstep(0.0, 0.1, front - thr);
      float bob = 1.0 + 0.05 * sin(uTime * uSpeed * 2.0 + h.x * 6.28);
      float rad = mix(0.3, 0.5, hash21(cell + 3.7)) * uSize * born * bob;
      if (rad > 0.01) {
        vec2 q = (p - center) / rad;
        float r2 = dot(q, q);
        if (r2 < 1.0) {
          float z = sqrt(1.0 - r2);
          vec3 n = vec3(q.x, q.y, z);
          float dif = clamp(dot(n, L), 0.0, 1.0);
          float spec = pow(clamp(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 26.0);
          vec3 base = mix(uColorA, uColorB, hash21(cell + 1.3));
          vec3 c = base * (0.22 + 0.95 * dif) + vec3(spec * 0.9) + pow(1.0 - z, 3.0) * uColorB * 0.55;
          float aa = 1.0 - smoothstep(0.93, 1.0, sqrt(r2));
          col = mix(col, c, aa);
        }
      }
    }
  }
  // destello suave en el frente
  col += uColorB * 0.12 * exp(-abs(uv.x - front) * 9.0) * step(0.001, uProgress);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0c110d"),
    { name: "uColorA", label: "Dark Green", kind: "color", value: "#15803d" },
    { name: "uColorB", label: "Light Green", kind: "color", value: "#86efac" },
    {
      name: "uCells",
      label: "Density",
      kind: "float",
      value: 7,
      min: 3,
      max: 14,
      step: 0.5,
    },
    {
      name: "uSize",
      label: "Drop Size",
      kind: "float",
      value: 0.9,
      min: 0.4,
      max: 1.1,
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

export default function LoaderDrops(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
