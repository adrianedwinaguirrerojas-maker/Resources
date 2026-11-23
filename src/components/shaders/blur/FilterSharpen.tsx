"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec2 tx = vec2(1.0 / uRes.x, 0.0);
  vec2 ty = vec2(0.0, 1.0 / uRes.y);
  vec4 c = tex(uv);
  vec3 sum = tex(uv + ty).rgb + tex(uv - ty).rgb + tex(uv - tx).rgb + tex(uv + tx).rgb;
  return vec4(finish(c.rgb * (1.0 + 4.0 * uAmount) - uAmount * sum), c.a);
}`,
  uniforms: [
    {
      name: "uAmount",
      label: "Amount",
      kind: "float",
      value: 1,
      min: 0,
      max: 2,
      step: 0.01,
    },
  ],
};

export default function FilterSharpen(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
