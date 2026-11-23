export * from "./lines";
export * from "./fluid";
export * from "./points";

export { default as BaseBackground } from "./BaseBackground";
export { default as Background, getBackgroundType } from "./Background";
export type { BackgroundVariant } from "./Background";
export type { BackgroundProps, BackgroundPreset } from "./types";
export { backgroundCatalog, backgroundCategories } from "./catalog";
export type { BackgroundEntry, BackgroundCategory } from "./catalog";

export { default as BackgroundGallery } from "./BackgroundGallery";
export { default as BackgroundDocumentation } from "./BackgroundDocumentation";
