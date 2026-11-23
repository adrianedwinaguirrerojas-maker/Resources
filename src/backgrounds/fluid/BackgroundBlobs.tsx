"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Gotas de líquido que se fusionan; el mouse es una gota más y crece con el clic. */
export const preset: BackgroundPreset = {
  thumbTime: 5,
  thumbMouse: [0.6, 0.5],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed * 0.5;

  float field = 0.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 c = vec2(A * (0.5 + 0.38 * sin(t * (0.5 + 0.13 * fi) + fi * 2.1)),
                  0.5 + 0.34 * cos(t * (0.4 + 0.11 * fi) + fi * 1.7));
    float r = uSize * (0.07 + 0.03 * hash11(fi + 1.0));
    vec2 dq = p - c;
    field += r * r / (dot(dq, dq) + 0.0001);
  }

  // la gota del mouse
  float rm = uSize * 0.11 * (1.0 + uPress * 0.7 + uEnergy * 0.3) * (0.4 + 0.6 * uStrength);
  vec2 dm = p - m;
  field += rm * rm / (dot(dm, dm) + 0.0001);

  float body = smoothstep(1.0, 1.0 + uSoft, field);
  float inner = clamp((field - 1.0) / 2.5, 0.0, 1.0);
  float rim = exp(-abs(field - 1.0) * 5.0) * uGlow;
  float halo = smoothstep(0.15, 1.0, field) * (1.0 - body);

  vec3 col = uBg;
  col += uColorC * halo * 0.22;
  col = mix(col, mix(uColorA, uColorB, inner), body);
  col += uColorC * rim * 0.55;
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#080912"),
    { name: "uColorA", label: "Edge Color", kind: "color", value: "#5a3cff" },
    { name: "uColorB", label: "Center Color", kind: "color", value: "#ff4fa3" },
    { name: "uColorC", label: "Glow Color", kind: "color", value: "#67e1ff" },
    speedUniform(1),
    strengthUniform(1),
    {
      name: "uSize",
      label: "Droplet Size",
      kind: "float",
      value: 1,
      min: 0.4,
      max: 2,
      step: 0.05,
    },
    {
      name: "uSoft",
      label: "Edge Softness",
      kind: "float",
      value: 0.12,
      min: 0.02,
      max: 0.6,
      step: 0.01,
    },
    {
      name: "uGlow",
      label: "Glow",
      kind: "float",
      value: 1,
      min: 0,
      max: 2.5,
      step: 0.05,
    },
  ],
};

export default function BackgroundBlobs(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
