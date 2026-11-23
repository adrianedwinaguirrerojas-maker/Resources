"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Malla de hexágonos que se encienden en violeta al paso del progreso. */
export const preset: LoaderPreset = {
  thumbProgress: 22,
  thumbTime: 1.5,
  fragment: `float hexDist(vec2 p) {
  p = abs(p);
  float c = dot(p, normalize(vec2(1.0, 1.7320508)));
  return max(c, p.x);
}

vec4 loaderPixel(vec2 uv) {
  float A = uRes.x / uRes.y;
  float cells = uCells * uZoom;
  vec2 p = vec2(uv.x * A, uv.y) * cells;

  // coordenadas hexagonales: gv = local, id = centro de la celda
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(p, r) - h;
  vec2 b = mod(p - h, r) - h;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = p - gv;

  float key = id.x / (A * cells);
  float rnd = hash21(id);
  float front = frontPos(0.16);
  float on = smoothstep(0.0, 0.07, front - (key + rnd * 0.12));

  float hd = hexDist(gv);
  float aa = 1.5 / (uRes.y / cells);
  float shape = 1.0 - smoothstep(uSize - aa, uSize + aa, hd);

  float pulse = 0.72 + 0.28 * sin(uTime * uSpeed * 2.2 + rnd * 6.2832);
  vec3 lit = mix(uColorA, uColorB, rnd) * pulse;
  vec3 off = uBg + vec3(0.045);

  vec3 col = uBg;
  col = mix(col, off, shape * (1.0 - on));
  col = mix(col, lit, shape * on);
  col += lit * exp(-hd * 5.0) * on * 0.22;                       // halo
  float flash = exp(-abs(front - (key + rnd * 0.12)) * 22.0);   // destello al encenderse
  col += vec3(1.0) * shape * flash * 0.35 * step(0.001, uProgress);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#0d0b16"),
    { name: "uColorA", label: "Violet", kind: "color", value: "#7c3aed" },
    { name: "uColorB", label: "Lilac", kind: "color", value: "#c4b5fd" },
    {
      name: "uCells",
      label: "Density",
      kind: "float",
      value: 9,
      min: 4,
      max: 22,
      step: 0.5,
    },
    {
      name: "uSize",
      label: "Hex Size",
      kind: "float",
      value: 0.4,
      min: 0.15,
      max: 0.5,
      step: 0.01,
    },
    {
      name: "uSpeed",
      label: "Speed",
      kind: "float",
      value: 1,
      min: 0,
      max: 4,
      step: 0.05,
    },
  ],
};

export default function LoaderHex(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
