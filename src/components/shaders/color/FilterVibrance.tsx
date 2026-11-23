"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  vec3 rgb = c.rgb;
  float avg = (rgb.r + rgb.g + rgb.b) / 3.0;
  float mx = max(rgb.r, max(rgb.g, rgb.b));
  float amt = (mx - avg) * (-uVibrance * 3.0);
  return vec4(finish(mix(rgb, vec3(mx), amt)), c.a);
}`,
  uniforms: [
    {
      name: "uVibrance",
      label: "Vibrance",
      kind: "float",
      value: 0.8,
      min: -1,
      max: 1,
      step: 0.01,
    },
  ],
};

export default function FilterVibrance(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
