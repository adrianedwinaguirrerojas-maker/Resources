"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  float l = dot(clamp(c.rgb, 0.0, 1.0), LUMA);
  return vec4(clamp(mix(uFirst, uSecond, l), 0.0, 1.0), c.a);
}`,
  uniforms: [
    { name: "uFirst", label: "Dark Colors", kind: "color", value: "#1e1b4b" },
    { name: "uSecond", label: "Light Colors", kind: "color", value: "#fde68a" },
  ],
};

export default function FilterFalseColor(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
