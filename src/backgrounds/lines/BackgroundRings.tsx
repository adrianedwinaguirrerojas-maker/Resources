"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Anillos que salen del mouse (y de su reflejo), irregulares como ondas en el agua. */
export const preset: BackgroundPreset = {
  thumbTime: 5,
  thumbMouse: [0.55, 0.48],
  fragment: `float ringLines(vec2 q, float t, float seed) {
  float d = length(q);
  float n = vnoise(q * 2.5 + vec2(seed, t * 0.1)) + 0.5 * vnoise(q * 5.0 - vec2(seed, t * 0.12));
  float wob = uWobble * (1.0 + uEnergy * 2.0);
  float dd = d + (n - 0.75) * wob * 0.12;
  float x = dd * uFreq - t * 0.5;
  float fr = abs(fract(x - 0.5) - 0.5) / uFreq;
  float w = uWidth * CSSPX;
  float l = 1.0 - smoothstep(w - PX, w + PX, fr);
  return l * exp(-d * uFade);
}

vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  vec2 m2 = vec2(A - m.x, 1.0 - m.y);
  float t = uTime * uSpeed;

  float l1 = ringLines(p - m, t, 1.0) * uStrength * (1.0 + uPress * 0.8);
  float l2 = ringLines(p - m2, t, 7.0) * 0.55;

  float d = length(p - m);
  vec3 col = uBg;
  col += uColorA * l1;
  col += uColorB * l2;
  col += uColorC * 0.2 * exp(-d * 5.0) * uStrength * (0.6 + uEnergy);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#07070d"),
    {
      name: "uColorA",
      label: "Mouse Ring Color",
      kind: "color",
      value: "#6f7bff",
    },
    {
      name: "uColorB",
      label: "Reflection Ring Color",
      kind: "color",
      value: "#ff5fc8",
    },
    { name: "uColorC", label: "Glow Color", kind: "color", value: "#8fd9ff" },
    speedUniform(1),
    strengthUniform(1),
    {
      name: "uFreq",
      label: "Ring Count",
      kind: "float",
      value: 16,
      min: 5,
      max: 40,
      step: 0.5,
    },
    {
      name: "uWobble",
      label: "Irregularity",
      kind: "float",
      value: 1,
      min: 0,
      max: 3,
      step: 0.05,
    },
    {
      name: "uFade",
      label: "Distance Fade",
      kind: "float",
      value: 1.1,
      min: 0,
      max: 4,
      step: 0.05,
    },
    {
      name: "uWidth",
      label: "Thickness (px)",
      kind: "float",
      value: 1,
      min: 0.3,
      max: 3,
      step: 0.05,
    },
  ],
};

export default function BackgroundRings(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
