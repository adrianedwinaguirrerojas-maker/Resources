"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Cuadrícula que se curva como una lente alrededor del mouse. */
export const preset: BackgroundPreset = {
  thumbTime: 4,
  thumbMouse: [0.6, 0.45],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed;

  vec2 q = p - m;
  float d = length(q);
  float falloff = exp(-d * d * uRadius);
  float pull = clamp(uStrength * 0.7 * falloff * (1.0 + uPress * 0.35), 0.0, 0.92);

  // la lente separa las líneas cerca del cursor + un leve oleaje de fondo
  vec2 w = p - q * pull;
  w += 0.012 * uWave * vec2(sin(p.y * 6.0 + t), cos(p.x * 6.0 + t * 1.1));

  vec2 g = w * uCells;
  vec2 f = abs(fract(g - 0.5) - 0.5);
  float mag = uCells * max(1.0 - pull, 0.15);
  float wd = uWidth * CSSPX;

  float lx = 1.0 - smoothstep(wd - PX, wd + PX, f.x / mag);
  float ly = 1.0 - smoothstep(wd - PX, wd + PX, f.y / mag);
  float dd = length(f) / mag;
  float nodes = 1.0 - smoothstep(wd * 2.4 - PX, wd * 2.4 + PX, dd);
  float line = max(max(lx, ly), nodes);

  vec3 col = uBg + uColorB * 0.09 * falloff;
  vec3 lc = mix(uColorA, uColorB, falloff);
  lc += uColorC * falloff * (0.25 + uEnergy);
  col = mix(col, lc, line * (0.3 + 0.7 * falloff));
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#07090f"),
    { name: "uColorA", label: "Line Color", kind: "color", value: "#3b4a8c" },
    {
      name: "uColorB",
      label: "Color Near Mouse",
      kind: "color",
      value: "#58d6ff",
    },
    { name: "uColorC", label: "Energy Color", kind: "color", value: "#ff6ad5" },
    speedUniform(1),
    strengthUniform(1),
    {
      name: "uCells",
      label: "Cell Count",
      kind: "float",
      value: 14,
      min: 4,
      max: 40,
      step: 1,
    },
    {
      name: "uRadius",
      label: "Lens Size",
      kind: "float",
      value: 7,
      min: 2,
      max: 25,
      step: 0.5,
    },
    {
      name: "uWave",
      label: "Wave Intensity",
      kind: "float",
      value: 0.6,
      min: 0,
      max: 2,
      step: 0.05,
    },
    {
      name: "uWidth",
      label: "Thickness (px)",
      kind: "float",
      value: 0.9,
      min: 0.3,
      max: 3,
      step: 0.05,
    },
  ],
};

export default function BackgroundGrid(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
