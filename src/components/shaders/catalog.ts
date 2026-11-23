import type { ComponentType } from "react";
import type { ShaderProps } from "./BaseShader";
import FilterGamma, { preset as FilterGammaPreset } from "./color/FilterGamma";
import FilterLevels, {
  preset as FilterLevelsPreset,
} from "./color/FilterLevels";
import FilterHueRotate, {
  preset as FilterHueRotatePreset,
} from "./color/FilterHueRotate";
import FilterVibrance, {
  preset as FilterVibrancePreset,
} from "./color/FilterVibrance";
import FilterWhiteBalance, {
  preset as FilterWhiteBalancePreset,
} from "./color/FilterWhiteBalance";
import FilterHighlightShadow, {
  preset as FilterHighlightShadowPreset,
} from "./color/FilterHighlightShadow";
import FilterHighlightShadowTint, {
  preset as FilterHighlightShadowTintPreset,
} from "./color/FilterHighlightShadowTint";
import FilterColorInvert, {
  preset as FilterColorInvertPreset,
} from "./color/FilterColorInvert";
import FilterMonochrome, {
  preset as FilterMonochromePreset,
} from "./color/FilterMonochrome";
import FilterFalseColor, {
  preset as FilterFalseColorPreset,
} from "./color/FilterFalseColor";
import FilterGaussianBlur, {
  preset as FilterGaussianBlurPreset,
} from "./blur/FilterGaussianBlur";
import FilterSharpen, {
  preset as FilterSharpenPreset,
} from "./blur/FilterSharpen";
import FilterBulge, {
  preset as FilterBulgePreset,
} from "./distortion/FilterBulge";
import FilterPinch, {
  preset as FilterPinchPreset,
} from "./distortion/FilterPinch";
import FilterStretch, {
  preset as FilterStretchPreset,
} from "./distortion/FilterStretch";
import FilterSwirl, {
  preset as FilterSwirlPreset,
} from "./distortion/FilterSwirl";
import FilterSphereRefraction, {
  preset as FilterSphereRefractionPreset,
} from "./distortion/FilterSphereRefraction";
import FilterGlassSphere, {
  preset as FilterGlassSpherePreset,
} from "./distortion/FilterGlassSphere";

export type ShaderCategory = "color" | "blur" | "distortion";

export interface ShaderEntry {
  id: string;
  name: string;
  category: ShaderCategory;
  description: string;
  Component: ComponentType<ShaderProps>;
  preset: import("./types").ShaderPreset;
}

export const shaderCategories: { id: ShaderCategory; label: string }[] = [
  { id: "color", label: "Color" },
  { id: "blur", label: "Blur / Sharpen" },
  { id: "distortion", label: "Distorsión" },
];

export const shaderCatalog: ShaderEntry[] = [
  {
    id: "gamma",
    name: "Gamma",
    category: "color",
    description: "Curva de potencia por canal (gammaKernel).",
    Component: FilterGamma,
    preset: FilterGammaPreset,
  },
  {
    id: "levels",
    name: "Levels",
    category: "color",
    description:
      "Puntos de negro/blanco de entrada y salida + gamma medio (levelsKernel).",
    Component: FilterLevels,
    preset: FilterLevelsPreset,
  },
  {
    id: "hueRotate",
    name: "HueRotate",
    category: "color",
    description: "Rotación de matiz en el plano YIQ (hueRotateKernel).",
    Component: FilterHueRotate,
    preset: FilterHueRotatePreset,
  },
  {
    id: "vibrance",
    name: "Vibrance",
    category: "color",
    description:
      "Saturación inteligente: protege colores ya vivos (vibranceKernel).",
    Component: FilterVibrance,
    preset: FilterVibrancePreset,
  },
  {
    id: "whiteBalance",
    name: "WhiteBalance",
    category: "color",
    description: "Temperatura y tinte (whiteBalanceKernel).",
    Component: FilterWhiteBalance,
    preset: FilterWhiteBalancePreset,
  },
  {
    id: "highlightShadow",
    name: "HighlightShadow",
    category: "color",
    description:
      "Levanta sombras / recupera altas luces (highlightShadowKernel).",
    Component: FilterHighlightShadow,
    preset: FilterHighlightShadowPreset,
  },
  {
    id: "highlightShadowTint",
    name: "HighlightShadowTint",
    category: "color",
    description:
      "Tiñe sombras y altas luces por separado (highlightShadowTintKernel).",
    Component: FilterHighlightShadowTint,
    preset: FilterHighlightShadowTintPreset,
  },
  {
    id: "colorInvert",
    name: "ColorInvert",
    category: "color",
    description: "Invierte los colores: 1 - rgb (colorInvertKernel).",
    Component: FilterColorInvert,
    preset: FilterColorInvertPreset,
  },
  {
    id: "monochrome",
    name: "Monochrome",
    category: "color",
    description: "Luma re-teñida por un color (monochromeKernel).",
    Component: FilterMonochrome,
    preset: FilterMonochromePreset,
  },
  {
    id: "falseColor",
    name: "FalseColor",
    category: "color",
    description:
      "Mapa de degradado de dos colores por luminancia (falseColorKernel).",
    Component: FilterFalseColor,
    preset: FilterFalseColorPreset,
  },
  {
    id: "gaussianBlur",
    name: "GaussianBlur",
    category: "blur",
    description:
      "Desenfoque gaussiano (gaussianBlur*Kernel). Aquí en una sola pasada 17×17 con stride = radio/8.",
    Component: FilterGaussianBlur,
    preset: FilterGaussianBlurPreset,
  },
  {
    id: "sharpen",
    name: "Sharpen",
    category: "blur",
    description: "Enfoque con kernel en cruz (sharpenKernel).",
    Component: FilterSharpen,
    preset: FilterSharpenPreset,
  },
  {
    id: "bulge",
    name: "Bulge",
    category: "distortion",
    description:
      "Abultamiento / reducción alrededor de un punto (bulgeDistortionKernel).",
    Component: FilterBulge,
    preset: FilterBulgePreset,
  },
  {
    id: "pinch",
    name: "Pinch",
    category: "distortion",
    description: "Pellizco hacia dentro (pinchDistortionKernel).",
    Component: FilterPinch,
    preset: FilterPinchPreset,
  },
  {
    id: "stretch",
    name: "Stretch",
    category: "distortion",
    description: "Estira el centro de la imagen (stretchDistortionKernel).",
    Component: FilterStretch,
    preset: FilterStretchPreset,
  },
  {
    id: "swirl",
    name: "Swirl",
    category: "distortion",
    description: "Remolino alrededor de un punto (swirlDistortionKernel).",
    Component: FilterSwirl,
    preset: FilterSwirlPreset,
  },
  {
    id: "sphereRefraction",
    name: "SphereRefraction",
    category: "distortion",
    description:
      "Esfera que refracta la imagen sobre fondo negro (sphereRefractionKernel).",
    Component: FilterSphereRefraction,
    preset: FilterSphereRefractionPreset,
  },
  {
    id: "glassSphere",
    name: "GlassSphere",
    category: "distortion",
    description:
      "Bola de cristal sobre la imagen, con borde luminoso (glassSphereKernel).",
    Component: FilterGlassSphere,
    preset: FilterGlassSpherePreset,
  },
];
