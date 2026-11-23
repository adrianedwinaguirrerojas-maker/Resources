"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Tinta que se mezcla en el agua; el mouse la hace girar como un remolino. */
export const preset: BackgroundPreset = {
  thumbTime: 8,
  thumbMouse: [0.58, 0.46],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed * 0.15;

  // remolino alrededor del mouse
  vec2 q = p - m;
  float d = length(q);
  float ang = uStrength * 2.2 * exp(-d * d * 5.0) * (1.0 + uPress);
  vec2 s = (m + rot(q, ang)) * uScale;

  // deformación del espacio en dos pasos (efecto humo / tinta)
  vec2 a = vec2(fbm(s + vec2(0.0, t)), fbm(s + vec2(5.2, 1.3) - t));
  vec2 b = vec2(fbm(s + 3.0 * a + vec2(1.7, 9.2) + t * 0.5), fbm(s + 3.0 * a + vec2(8.3, 2.8) - t * 0.4));
  float f = fbm(s + 3.5 * b);

  vec3 col = mix(uBg, uColorA, smoothstep(0.2, 0.7, f));
  col = mix(col, uColorB, smoothstep(0.45, 0.95, length(a)) * 0.8);
  col = mix(col, uColorC, smoothstep(0.55, 1.0, b.x * f * 2.0) * 0.7);
  col += uColorC * exp(-d * 4.0) * 0.12 * uStrength * (1.0 + uEnergy);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#07060f"),
    { name: "uColorA", label: "Base Color", kind: "color", value: "#2a1a8a" },
    { name: "uColorB", label: "Vein Color", kind: "color", value: "#d6338f" },
    { name: "uColorC", label: "Light Color", kind: "color", value: "#46d9ff" },
    speedUniform(1),
    strengthUniform(1),
    {
      name: "uScale",
      label: "Smoke Size",
      kind: "float",
      value: 1.6,
      min: 0.6,
      max: 4,
      step: 0.05,
    },
  ],
};

export default function BackgroundInk(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
