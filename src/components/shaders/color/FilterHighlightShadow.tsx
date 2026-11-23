"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  vec3 rgb = max(c.rgb, 0.0);
  float luma = max(dot(clamp(rgb, 0.0, 1.0), LUMA), 1e-4);
  float shadow = clamp((pow(luma, 1.0 / (uShadows + 1.0)) + (-0.76) * pow(luma, 2.0 / (uShadows + 1.0))) - luma, 0.0, 1.0);
  float highlight = clamp((1.0 - (pow(1.0 - luma, 1.0 / (2.0 - uHighlights)) + (-0.8) * pow(1.0 - luma, 2.0 / (2.0 - uHighlights)))) - luma, -1.0, 0.0);
  float newLuma = luma + shadow + highlight;
  return vec4(finish(rgb * (newLuma / luma)), c.a);
}`,
  uniforms: [
    {
      name: "uShadows",
      label: "Shadows",
      kind: "float",
      value: 0.7,
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uHighlights",
      label: "Highlights",
      kind: "float",
      value: 0.4,
      min: 0,
      max: 1,
      step: 0.01,
    },
  ],
};

export default function FilterHighlightShadow(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
