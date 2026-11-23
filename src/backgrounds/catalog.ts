import type { ComponentType } from "react";
import type { BackgroundPreset, BackgroundProps } from "./types";

import BackgroundTopo, {
  preset as BackgroundTopoPreset,
} from "./lines/BackgroundTopo";
import BackgroundWaves, {
  preset as BackgroundWavesPreset,
} from "./lines/BackgroundWaves";
import BackgroundGrid, {
  preset as BackgroundGridPreset,
} from "./lines/BackgroundGrid";
import BackgroundRings, {
  preset as BackgroundRingsPreset,
} from "./lines/BackgroundRings";
import BackgroundMesh, {
  preset as BackgroundMeshPreset,
} from "./fluid/BackgroundMesh";
import BackgroundInk, {
  preset as BackgroundInkPreset,
} from "./fluid/BackgroundInk";
import BackgroundBlobs, {
  preset as BackgroundBlobsPreset,
} from "./fluid/BackgroundBlobs";
import BackgroundDots, {
  preset as BackgroundDotsPreset,
} from "./points/BackgroundDots";
import BackgroundStars, {
  preset as BackgroundStarsPreset,
} from "./points/BackgroundStars";
import BackgroundCells, {
  preset as BackgroundCellsPreset,
} from "./points/BackgroundCells";

export type BackgroundCategory = "lines" | "fluid" | "points";

export interface BackgroundEntry {
  id: string;
  name: string;
  category: BackgroundCategory;
  description: string;
  Component: ComponentType<BackgroundProps>;
  preset: BackgroundPreset;
}

export const backgroundCategories: { id: BackgroundCategory; label: string }[] =
  [
    { id: "lines", label: "Lines" },
    { id: "fluid", label: "Fluids" },
    { id: "points", label: "Points & Cells" },
  ];

export const backgroundCatalog: BackgroundEntry[] = [
  {
    id: "topo",
    name: "Topo",
    category: "lines",
    description: "Contour lines of a living terrain; the mouse raises a hill.",
    Component: BackgroundTopo,
    preset: BackgroundTopoPreset,
  },
  {
    id: "waves",
    name: "Waves",
    category: "lines",
    description: "Horizontal lines that ripple and rise as the mouse moves.",
    Component: BackgroundWaves,
    preset: BackgroundWavesPreset,
  },
  {
    id: "grid",
    name: "Grid",
    category: "lines",
    description: "A grid that bends like a lens around the mouse.",
    Component: BackgroundGrid,
    preset: BackgroundGridPreset,
  },
  {
    id: "rings",
    name: "Rings",
    category: "lines",
    description:
      "Irregular rings that emerge from the mouse and its reflection.",
    Component: BackgroundRings,
    preset: BackgroundRingsPreset,
  },
  {
    id: "mesh",
    name: "Mesh",
    category: "fluid",
    description: "A soft gradient of color spots attracted to the mouse.",
    Component: BackgroundMesh,
    preset: BackgroundMeshPreset,
  },
  {
    id: "ink",
    name: "Ink",
    category: "fluid",
    description: "Ink in water that swirls and spins with the mouse.",
    Component: BackgroundInk,
    preset: BackgroundInkPreset,
  },
  {
    id: "blobs",
    name: "Blobs",
    category: "fluid",
    description:
      "Liquid droplets that merge together; the mouse becomes another droplet.",
    Component: BackgroundBlobs,
    preset: BackgroundBlobsPreset,
  },
  {
    id: "dots",
    name: "Dots",
    category: "points",
    description: "A grid of dots that grow and move apart near the mouse.",
    Component: BackgroundDots,
    preset: BackgroundDotsPreset,
  },
  {
    id: "stars",
    name: "Stars",
    category: "points",
    description:
      "A starry sky with depth that glows as the mouse moves across it.",
    Component: BackgroundStars,
    preset: BackgroundStarsPreset,
  },
  {
    id: "cells",
    name: "Cells",
    category: "points",
    description:
      "Voronoi-style cells with glowing edges and one cell that follows the mouse.",
    Component: BackgroundCells,
    preset: BackgroundCellsPreset,
  },
];
