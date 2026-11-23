"use client";

import BaseLoader from "../BaseLoader";
import { bgUniform } from "../common";
import type { LoaderPreset, LoaderProps } from "../types";

/** Frente de llamas naranjas: borde irregular con lenguas de fuego. */
export const preset: LoaderPreset = {
  thumbProgress: 66,
  thumbTime: 3.0,
  fragment: `vec4 loaderPixel(vec2 uv) {
  float t = uTime * uSpeed;
  float front = frontPos(0.16 + uFlame * 0.12);

  // borde dentado que parpadea
  float n1 = fbm(vec2(uv.y * 5.0, t * 1.4));
  float n2 = vnoise(vec2(uv.y * 14.0 - t * 2.2, t));
  float spike = abs(n1 * 2.0 - 1.0) * 0.7 + n2 * 0.3;
  float e = front + (spike - 0.35) * 0.22 * uFlame;
  float d = e - uv.x;

  vec3 col = uBg;

  // lenguas que salen por delante del frente
  float tongue = exp(min(d, 0.0) * (22.0 / max(uFlame, 0.2))) * (0.4 + 0.6 * n2);
  col += uColorA * tongue * 0.55 * step(0.001, uProgress);

  // cuerpo: caliente cerca del borde, rojo oscuro atrás
  float heat = clamp(1.0 - d / 0.55, 0.0, 1.0);
  heat = pow(heat, 1.3) * (0.8 + 0.25 * fbm(vec2(uv.x * 6.0 - t * 0.8, uv.y * 4.0 + t)));
  heat += smoothstep(0.8, 1.0, uProgress) * 0.4 * (0.6 + 0.4 * fbm(vec2(uv.x * 4.0 - t, uv.y * 5.0)));  // al terminar, todo arde
  vec3 body = mix(uColorA * 0.45, uColorB, smoothstep(0.0, 0.6, heat));
  body = mix(body, vec3(1.0, 0.9, 0.55), smoothstep(0.6, 1.0, heat));
  float f = 1.0 - smoothstep(-0.004, 0.004, -d);
  col = mix(col, body, f);
  return vec4(col, 1.0);
}`,
  uniforms: [
    bgUniform("#120c0a"),
    { name: "uColorA", label: "Deep Red", kind: "color", value: "#b91c1c" },
    { name: "uColorB", label: "Orange", kind: "color", value: "#fb923c" },
    {
      name: "uFlame",
      label: "Flame",
      kind: "float",
      value: 1,
      min: 0.3,
      max: 2,
      step: 0.05,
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

export default function LoaderSpring(props: LoaderProps) {
  return <BaseLoader {...preset} {...props} />;
}
