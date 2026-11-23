"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec2 sphereUV(vec2 uv, out bool inside) {
  vec2 p = toCircle(uv, uCenter);
  inside = length(p) < uRadius;
  if (!inside) return uv;
  vec2 pn = p / uRadius;
  float depth = sqrt(max(1.0 - dot(pn, pn), 0.0));
  vec3 n = normalize(vec3(pn, depth));
  vec3 r = refract(vec3(0.0, 0.0, -1.0), n, uIndex);
  return (r.xy + 1.0) * 0.5;
}

vec4 filterPixel(vec2 uv) {
  bool inside;
  vec2 suv = sphereUV(uv, inside);
  return inside ? finish4(tex(suv)) : vec4(0.0, 0.0, 0.0, 1.0);
}`,
  uniforms: [
    {
      name: "uCenter",
      label: "Center",
      kind: "vec2",
      value: [0.5, 0.5],
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uRadius",
      label: "Radius",
      kind: "float",
      value: 0.4,
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uIndex",
      label: "Refractive Index",
      kind: "float",
      value: 0.71,
      min: 0.3,
      max: 1,
      step: 0.01,
    },
  ],
};

export default function FilterSphereRefraction(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
