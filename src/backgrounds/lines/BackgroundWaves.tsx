"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Líneas horizontales que ondulan; el mouse las levanta como una montaña. */
export const preset: BackgroundPreset = {
  thumbTime: 7,
  thumbMouse: [0.6, 0.5],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed;
  float N = uLines;
  float s = 1.0 / N;
  float id0 = floor(uv.y * N);
  float wd = uWidth * CSSPX;

  vec3 col = uBg;
  for (int k = -7; k <= 7; k++) {
    float id = id0 + float(k);
    float base = (id + 0.5) * s;

    // oleaje propio de cada línea
    float wv = sin(p.x * 3.2 + t * 0.7 + id * 0.35) * 0.5 + sin(p.x * 6.1 - t * 0.5 + id * 0.9) * 0.25;
    float y = base + wv * uAmp * s * 1.6;

    // el mouse levanta las líneas cercanas
    float dx = p.x - m.x;
    float dy = base - m.y;
    float bump = exp(-(dx * dx + dy * dy) * 14.0);
    y -= bump * s * 4.5 * uStrength * (1.0 + uPress);

    float d = abs(uv.y - y);
    float l = 1.0 - smoothstep(wd - PX, wd + PX, d);

    vec3 lc = mix(uColorA, uColorB, clamp(id / N, 0.0, 1.0));
    lc += uColorC * bump * (1.0 + uEnergy);
    float a = l * clamp(0.55 + bump * uStrength * 0.9, 0.0, 1.0);
    col = mix(col, lc, a);
  }
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#080810"),
    { name: "uColorA", label: "Top Color", kind: "color", value: "#6d5cff" },
    { name: "uColorB", label: "Bottom Color", kind: "color", value: "#27d3ff" },
    { name: "uColorC", label: "Mouse Color", kind: "color", value: "#ff8ad8" },
    speedUniform(1),
    strengthUniform(1),
    {
      name: "uLines",
      label: "Line Count",
      kind: "float",
      value: 34,
      min: 10,
      max: 80,
      step: 1,
    },
    {
      name: "uAmp",
      label: "Wave Intensity",
      kind: "float",
      value: 1,
      min: 0,
      max: 2.5,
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

export default function BackgroundWaves(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
