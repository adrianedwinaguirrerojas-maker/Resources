import type { ComponentType } from "react";
import type { LoaderPreset, LoaderProps } from "./types";

import LoaderSlosh, { preset as LoaderSloshPreset } from "./fluid/LoaderSlosh";
import LoaderDrops, { preset as LoaderDropsPreset } from "./fluid/LoaderDrops";
import LoaderRipple, {
  preset as LoaderRipplePreset,
} from "./fluid/LoaderRipple";
import LoaderSmoke, { preset as LoaderSmokePreset } from "./fluid/LoaderSmoke";
import LoaderSpring, {
  preset as LoaderSpringPreset,
} from "./energy/LoaderSpring";
import LoaderSparks, {
  preset as LoaderSparksPreset,
} from "./energy/LoaderSparks";
import LoaderPlasma, {
  preset as LoaderPlasmaPreset,
} from "./energy/LoaderPlasma";
import LoaderAurora, {
  preset as LoaderAuroraPreset,
} from "./energy/LoaderAurora";
import LoaderHex, { preset as LoaderHexPreset } from "./pattern/LoaderHex";
import LoaderBars, { preset as LoaderBarsPreset } from "./pattern/LoaderBars";

export type LoaderCategory = "fluid" | "energy" | "pattern";
export interface LoaderEntry {
  id: string;
  name: string;
  category: LoaderCategory;
  description: string;
  Component: ComponentType<LoaderProps>;
  preset: LoaderPreset;
}

export const loaderCategories: { id: LoaderCategory; label: string }[] = [
  { id: "fluid", label: "Fluid" },
  { id: "energy", label: "Energy" },
  { id: "pattern", label: "Patterns" },
];

export const loaderCatalog: LoaderEntry[] = [
  {
    id: "slosh",
    name: "Slosh",
    category: "fluid",
    description: "Blue liquid that sloshes as the edge advances with progress.",
    Component: LoaderSlosh,
    preset: LoaderSloshPreset,
  },
  {
    id: "drops",
    name: "Drops",
    category: "fluid",
    description: "Glowing green drops that emerge as progress advances.",
    Component: LoaderDrops,
    preset: LoaderDropsPreset,
  },
  {
    id: "ripple",
    name: "Ripple",
    category: "fluid",
    description:
      "Concentric waves that originate at the front and expand outward.",
    Component: LoaderRipple,
    preset: LoaderRipplePreset,
  },
  {
    id: "smoke",
    name: "Smoke",
    category: "fluid",
    description: "Purple smoke with domain distortion and a frayed edge.",
    Component: LoaderSmoke,
    preset: LoaderSmokePreset,
  },
  {
    id: "spring",
    name: "Spring",
    category: "energy",
    description: "A front of orange flames with flickering tongues of fire.",
    Component: LoaderSpring,
    preset: LoaderSpringPreset,
  },
  {
    id: "sparks",
    name: "Sparks",
    category: "energy",
    description: "A neon beam with sparks bursting from the front.",
    Component: LoaderSparks,
    preset: LoaderSparksPreset,
  },
  {
    id: "plasma",
    name: "Plasma",
    category: "energy",
    description: "Intertwined sine-wave plasma revealed as progress advances.",
    Component: LoaderPlasma,
    preset: LoaderPlasmaPreset,
  },
  {
    id: "aurora",
    name: "Aurora",
    category: "energy",
    description: "Waving aurora ribbons appearing from left to right.",
    Component: LoaderAurora,
    preset: LoaderAuroraPreset,
  },
  {
    id: "hex",
    name: "Hex",
    category: "pattern",
    description: "A hexagonal grid that lights up in violet.",
    Component: LoaderHex,
    preset: LoaderHexPreset,
  },
  {
    id: "bars",
    name: "Bars",
    category: "pattern",
    description: "Equalizer bars that animate as progress passes them.",
    Component: LoaderBars,
    preset: LoaderBarsPreset,
  },
];
