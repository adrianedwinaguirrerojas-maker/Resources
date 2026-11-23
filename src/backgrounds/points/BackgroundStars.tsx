"use client";

import BaseBackground from "../BaseBackground";
import { bgUniform, speedUniform, strengthUniform } from "../common";
import type { BackgroundPreset, BackgroundProps } from "../types";

/** Cielo de estrellas con profundidad: se mueve con el mouse y brillan las cercanas. */
export const preset: BackgroundPreset = {
  thumbTime: 6,
  thumbMouse: [0.62, 0.42],
  fragment: `vec4 bgPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * A, uv.y);
  vec2 m = vec2(uMouse.x * A, uMouse.y);
  float t = uTime * uSpeed;
  vec2 par = (uMouse - 0.5) * vec2(A, 1.0);

  // nebulosa suave de fondo
  float neb = fbm(p * 1.3 + vec2(t * 0.02, -t * 0.015));
  vec3 col = uBg + uColorA * 0.14 * smoothstep(0.35, 0.85, neb);

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float scale = uDensity * (1.0 + fi * 0.8);
    // las capas lejanas se mueven menos con el mouse (profundidad)
    vec2 off = par * (0.03 + fi * 0.05) * uStrength + vec2(t * (0.006 + fi * 0.004), 0.0);
    vec2 g = (p + off) * scale + fi * 17.3;
    vec2 id = floor(g);
    vec2 f = fract(g);

    float h = hash21(id);
    vec2 pos = hash22(id + 3.7) * 0.5 + 0.25;
    float exists = step(1.0 - uAmount, h);

    float d = length(f - pos);
    float size = (0.04 + 0.04 * hash21(id + 9.1)) / (1.0 + fi * 0.35);
    float tw = 0.65 + 0.35 * sin(t * (1.0 + 3.0 * hash21(id + 1.3)) + h * 40.0);

    // cercanía de la estrella al mouse (en pantalla)
    vec2 sp = (id + pos - fi * 17.3) / scale - off;
    float dm = length(sp - m);
    float near = exp(-dm * dm * 9.0);

    float core = exp(-d * d / (size * size));
    vec3 sc = mix(uColorA, uColorB, hash21(id + 5.5));
    sc = mix(sc, uColorC, clamp(near * uStrength, 0.0, 1.0));
    col += sc * core * exists * tw * (1.0 + near * uStrength * 3.0 * (1.0 + uPress));
  }
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#04050c"),
    { name: "uColorA", label: "Color 1 de estrellas", kind: "color", value: "#9fb4ff" },
    { name: "uColorB", label: "Color 2 de estrellas", kind: "color", value: "#ffe3b8" },
    { name: "uColorC", label: "Color cerca del mouse", kind: "color", value: "#ff8fe0" },
    speedUniform(1),
    strengthUniform(1),
    { name: "uDensity", label: "Tamaño de la cuadrícula", kind: "float", value: 9, min: 4, max: 24, step: 0.5 },
    { name: "uAmount", label: "Cantidad de estrellas", kind: "float", value: 0.55, min: 0.1, max: 1, step: 0.01 },
  ],
};

export default function BackgroundStars(props: BackgroundProps) {
  return <BaseBackground {...preset} {...props} />;
}
