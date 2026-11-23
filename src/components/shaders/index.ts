export * from "./color";
export * from "./blur";
export * from "./distortion";

export { default as BaseShader } from "./BaseShader";
export type { ShaderProps, ShaderPreset, UniformDef, UniformKind, UniformValue } from "./types";
export { shaderCatalog, shaderCategories } from "./catalog";
export type { ShaderEntry, ShaderCategory } from "./catalog";

export { default as ShaderGallery } from "./ShaderGallery";
