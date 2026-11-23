"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Malla de puntos: crecen y se apartan cuando el mouse pasa cerca. */
export const preset: BackgroundPreset = {
  thumbTime: 3,
  thumbMouse: [0.6, 0.45],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed;

  vec2 g = p * uCells;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 c = (id + 0.5) / uCells;

  float d = length(c - m);
  float near = exp(-d * d * uRadius);
  float wave = 0.5 + 0.5 * sin(c.x * 5.0 + c.y * 3.0 + t * 1.2);

  // radio del punto (en unidades de celda): crece cerca del mouse y con el clic
  float r = mix(0.1, 0.22, wave * uWave) + near * uStrength * 0.3 * (1.0 + uPress * 0.5);
  vec2 push = normalize(c - m + vec2(0.00001)) * near * uStrength * 0.25;

  float aa = PX * uCells;
  float dist = length(f - push);
  float dotm = 1.0 - smoothstep(r - aa, r + aa, dist);

  vec3 dc = mix(uColorA, uColorB, near);
  dc += uColorC * near * uEnergy;
  vec3 col = uBg;
  col = mix(col, dc, dotm * (0.5 + 0.5 * near + 0.2 * wave));
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#08090f"),
    { name: "uColorA", label: "Color de los puntos", kind: "color", value: "#4a5a99" },
    { name: "uColorB", label: "Color cerca del mouse", kind: "color", value: "#6ee7ff" },
    { name: "uColorC", label: "Color de energía", kind: "color", value: "#ff7ad9" },
    speedUniform(1),
    strengthUniform(1),
    { name: "uCells", label: "Densidad", kind: "float", value: 26, min: 8, max: 60, step: 1 },
    { name: "uRadius", label: "Zona del mouse", kind: "float", value: 10, min: 3, max: 40, step: 0.5 },
    { name: "uWave", label: "Oleaje", kind: "float", value: 1, min: 0, max: 2, step: 0.05 },
  ],
};

export default function BackgroundDots(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
