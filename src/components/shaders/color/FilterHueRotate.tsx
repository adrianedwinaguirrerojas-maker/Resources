"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  float y = dot(c.rgb, vec3(0.299, 0.587, 0.114));
  float i = dot(c.rgb, vec3(0.596, -0.274, -0.322));
  float q = dot(c.rgb, vec3(0.211, -0.523, 0.312));
  float a = radians(uAngle);
  float i2 = i * cos(a) - q * sin(a);
  float q2 = i * sin(a) + q * cos(a);
  vec3 rgb = vec3(y + 0.956 * i2 + 0.621 * q2,
                  y - 0.272 * i2 - 0.647 * q2,
                  y - 1.106 * i2 + 1.703 * q2);
  return vec4(finish(rgb), c.a);
}`,
  uniforms: [
    {
      name: "uAngle",
      label: "Angle (°)",
      kind: "float",
      value: 90,
      min: 0,
      max: 360,
      step: 1,
    },
  ],
};

export default function FilterHueRotate(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
