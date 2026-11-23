"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Líneas de nivel de un terreno que se mueve; el mouse levanta una colina. */
export const preset: BackgroundPreset = {
  thumbTime: 9,
  thumbMouse: [0.64, 0.44],
  fragment: `float terrain(vec2 p, vec2 m, float t) {
  float h = fbm(p * uScale + vec2(t, -t * 0.7));
  float d = length(p - m);
  h += uStrength * 0.5 * exp(-d * d * 8.0) * (1.0 + uPress * 0.9);
  return h;
}

vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed * 0.1;

  // altura y pendiente del terreno (para que todas las líneas midan lo mismo en pantalla)
  float e = PX * 1.5;
  float h = terrain(p, m, t);
  float hx = terrain(p + vec2(e, 0.0), m, t);
  float hy = terrain(p + vec2(0.0, e), m, t);
  float grad = length(vec2(hx - h, hy - h)) / e;

  float x = h * uLevels;
  float dl = abs(fract(x - 0.5) - 0.5) / max(uLevels * grad, 0.0001);
  float w = uWidth * CSSPX;
  float line = 1.0 - smoothstep(w - PX, w + PX, dl);

  float near = exp(-length(p - m) * 2.6) * uStrength;
  vec3 col = uBg + uColorA * 0.1 * smoothstep(0.2, 0.9, h);
  vec3 lc = mix(uColorA, uColorB, smoothstep(0.25, 0.95, h));
  lc += uColorB * near * (0.7 + uEnergy * 0.6);

  float a = line * clamp(0.45 + 0.55 * smoothstep(0.1, 0.8, h) + near, 0.0, 1.0);
  col = mix(col, lc, a);
  col += uColorB * near * 0.07;
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#070b14"),
    {
      name: "uColorA",
      label: "Lower Lines Color",
      kind: "color",
      value: "#2a5bff",
    },
    {
      name: "uColorB",
      label: "Upper Lines Color",
      kind: "color",
      value: "#7fe3ff",
    },
    speedUniform(1),
    strengthUniform(1),
    {
      name: "uScale",
      label: "Relief Size",
      kind: "float",
      value: 2.2,
      min: 0.8,
      max: 6,
      step: 0.1,
    },
    {
      name: "uLevels",
      label: "Line Count",
      kind: "float",
      value: 18,
      min: 6,
      max: 40,
      step: 1,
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

export default function BackgroundTopo(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
