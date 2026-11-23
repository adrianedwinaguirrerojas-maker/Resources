"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  float luma = dot(clamp(c.rgb, 0.0, 1.0), LUMA);
  vec3 s = mix(c.rgb, max(c.rgb, uShadowColor * luma), uShadowIntensity * (1.0 - luma));
  vec3 r = mix(s, max(s, uHighlightColor * luma), uHighlightIntensity * luma);
  return vec4(finish(r), c.a);
}`,
 uniforms: [
    { name: "uShadowColor", label: "Shadow Color", kind: "color", value: "#2563eb" },
    { name: "uShadowIntensity", label: "Shadow Intensity", kind: "float", value: 0.8, min: 0, max: 1, step: 0.01 },
    { name: "uHighlightColor", label: "Highlight Color", kind: "color", value: "#f59e0b" },
    { name: "uHighlightIntensity", label: "Highlight Intensity", kind: "float", value: 0.6, min: 0, max: 1, step: 0.01 },
],
};

export default function FilterHighlightShadowTint(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
