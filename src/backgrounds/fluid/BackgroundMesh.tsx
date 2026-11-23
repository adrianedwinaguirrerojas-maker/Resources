"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Degradado suave de manchas de color; el mouse es otra mancha que las atrae. */
export const preset: BackgroundPreset = {
  thumbTime: 6,
  thumbMouse: [0.66, 0.4],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed * 0.25;

  // tres focos de color que orbitan solos
  vec2 c1 = vec2(A * (0.28 + 0.2 * sin(t * 1.1)), 0.35 + 0.2 * cos(t * 0.9));
  vec2 c2 = vec2(A * (0.72 + 0.2 * cos(t * 0.8)), 0.3 + 0.2 * sin(t * 1.3));
  vec2 c3 = vec2(A * (0.5 + 0.25 * sin(t * 0.7 + 2.0)), 0.75 + 0.15 * cos(t * 1.0));

  // el mouse los atrae un poco
  c1 += (m - c1) * 0.2 * uStrength;
  c2 += (m - c2) * 0.2 * uStrength;
  c3 += (m - c3) * 0.2 * uStrength;

  // deformación suave del espacio
  vec2 wp = p + (vec2(fbm(p * 1.5 + t), fbm(p * 1.5 - t + 5.0)) - 0.5) * uWarp * 0.5;

  float r2 = uSize * uSize;
  float w1 = exp(-dot(wp - c1, wp - c1) / r2);
  float w2 = exp(-dot(wp - c2, wp - c2) / r2);
  float w3 = exp(-dot(wp - c3, wp - c3) / r2);
  float w4 = exp(-dot(wp - m, wp - m) / (r2 * 0.35)) * uStrength * (1.0 + uPress + uEnergy * 0.5);

  vec3 e = uColorA * w1 + uColorB * w2 + uColorC * w3 + uColorD * w4;
  // limita el brillo sin perder el color (así el centro no se quema a blanco)
  float mx = max(max(e.r, e.g), e.b);
  e *= (1.0 - exp(-mx * 1.3)) / max(mx, 0.0001);
  vec3 col = uBg + e;
  col += (hash21(gl_FragCoord.xy + floor(uTime * 24.0)) - 0.5) * uGrain;
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0a0a14"),
    { name: "uColorA", label: "Color 1", kind: "color", value: "#5b3df5" },
    { name: "uColorB", label: "Color 2", kind: "color", value: "#ff4f9a" },
    { name: "uColorC", label: "Color 3", kind: "color", value: "#1fc8ff" },
    { name: "uColorD", label: "Mouse Color", kind: "color", value: "#ffd36b" },
    speedUniform(1),
    strengthUniform(1),
    {
      name: "uSize",
      label: "Blob Size",
      kind: "float",
      value: 0.42,
      min: 0.15,
      max: 0.9,
      step: 0.01,
    },
    {
      name: "uWarp",
      label: "Distortion",
      kind: "float",
      value: 1,
      min: 0,
      max: 3,
      step: 0.05,
    },
    {
      name: "uGrain",
      label: "Grain",
      kind: "float",
      value: 0.04,
      min: 0,
      max: 0.2,
      step: 0.005,
    },
  ],
};

export default function BackgroundMesh(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
