"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Celdas tipo Voronoi con bordes brillantes; el mouse es una celda más grande. */
export const preset: BackgroundPreset = {
  thumbTime: 6,
  thumbMouse: [0.6, 0.48],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed * 0.4;

  vec2 g = p * uCells;
  vec2 ip = floor(g);
  vec2 fp = fract(g);

  float d1 = 9.0;
  float d2 = 9.0;
  vec2 bid = vec2(0.0);

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 b = vec2(float(i), float(j));
      vec2 rnd = hash22(ip + b);
      vec2 pt = b + 0.5 + 0.42 * sin(t + 6.2831 * rnd + vec2(0.0, 1.57));
      vec2 r = pt - fp;
      float d = dot(r, r);
      if (d < d1) { d2 = d1; d1 = d; bid = ip + b; }
      else if (d < d2) { d2 = d; }
    }
  }

  // el mouse es una semilla más; pesa menos para que su celda sea grande
  vec2 rm = m * uCells - g;
  float dm = dot(rm, rm) * (1.0 - 0.55 * clamp(uStrength, 0.0, 1.0) * (1.0 + uPress * 0.3));
  if (dm < d1) { d2 = d1; d1 = dm; bid = vec2(37.1, 9.7); }
  else if (dm < d2) { d2 = dm; }

  float edge = (sqrt(d2) - sqrt(d1)) * 0.5 / uCells;
  float wd = uWidth * CSSPX;
  float line = 1.0 - smoothstep(wd - PX, wd + PX, edge);

  float near = exp(-dot(p - m, p - m) * 6.0) * uStrength;
  vec3 col = uBg + uColorA * 0.07 * hash21(bid);
  col += uColorB * 0.06 * near;
  vec3 lc = mix(uColorA, uColorB, near);
  lc += uColorC * near * uEnergy;
  col = mix(col, lc, line * (0.45 + 0.55 * near));

  float seed = 1.0 - smoothstep(wd * 1.6 - PX, wd * 1.6 + PX, sqrt(d1) / uCells);
  col += uColorB * seed * 0.5;
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#07080f"),
    { name: "uColorA", label: "Color de los bordes", kind: "color", value: "#4b63d8" },
    { name: "uColorB", label: "Color cerca del mouse", kind: "color", value: "#6ef0d4" },
    { name: "uColorC", label: "Color de energía", kind: "color", value: "#ff7ac8" },
    speedUniform(1),
    strengthUniform(1),
    { name: "uCells", label: "Cantidad de celdas", kind: "float", value: 6, min: 2, max: 16, step: 0.5 },
    { name: "uWidth", label: "Grosor (px)", kind: "float", value: 1, min: 0.3, max: 3, step: 0.05 },
  ],
};

export default function BackgroundCells(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
