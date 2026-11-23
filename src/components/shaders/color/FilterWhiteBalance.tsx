"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  vec3 rgb = c.rgb;
  rgb.r *= 1.0 + uTemperature * 0.25;
  rgb.b *= 1.0 - uTemperature * 0.25;
  rgb.g *= 1.0 - uTint * 0.25;
  rgb.r *= 1.0 + uTint * 0.10;
  rgb.b *= 1.0 + uTint * 0.10;
  return vec4(finish(rgb), c.a);
}`,
  uniforms: [
    { name: "uTemperature", label: "Temperature", kind: "float", value: 0.5, min: -1, max: 1, step: 0.01 },
    { name: "uTint", label: "Tint", kind: "float", value: 0, min: -1, max: 1, step: 0.01 },
],
};

export default function FilterWhiteBalance(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
