import type { ComponentType } from "react";
import type { MapPreset, MapProps } from "./BaseMap";
import MapMundoGlobo, {
  preset as presetMapMundoGlobo,
} from "./mundo/MapMundoGlobo";
import MapMundoPlano, {
  preset as presetMapMundoPlano,
} from "./mundo/MapMundoPlano";
import MapGloboAmerica, {
  preset as presetMapGloboAmerica,
} from "./globos/MapGloboAmerica";
import MapGloboEuropaAfrica, {
  preset as presetMapGloboEuropaAfrica,
} from "./globos/MapGloboEuropaAfrica";
import MapGloboAsia, {
  preset as presetMapGloboAsia,
} from "./globos/MapGloboAsia";
import MapGloboPacifico, {
  preset as presetMapGloboPacifico,
} from "./globos/MapGloboPacifico";
import MapGloboPoloNorte, {
  preset as presetMapGloboPoloNorte,
} from "./globos/MapGloboPoloNorte";
import MapGloboPoloSur, {
  preset as presetMapGloboPoloSur,
} from "./globos/MapGloboPoloSur";
import MapEuropa, { preset as presetMapEuropa } from "./regiones/MapEuropa";
import MapAsia, { preset as presetMapAsia } from "./regiones/MapAsia";
import MapAfrica, { preset as presetMapAfrica } from "./regiones/MapAfrica";
import MapNorteamerica, {
  preset as presetMapNorteamerica,
} from "./regiones/MapNorteamerica";
import MapSudamerica, {
  preset as presetMapSudamerica,
} from "./regiones/MapSudamerica";
import MapLatinoamerica, {
  preset as presetMapLatinoamerica,
} from "./regiones/MapLatinoamerica";
import MapOceania, { preset as presetMapOceania } from "./regiones/MapOceania";
import MapEstadosUnidos, {
  preset as presetMapEstadosUnidos,
} from "./regiones/MapEstadosUnidos";

export interface MapEntry {
  /** Nombre del componente, por ejemplo "MapEuropa". */
  name: string;
  /** Nombre visible, por ejemplo "Europa". */
  label: string;
  category: string;
  component: ComponentType<MapProps>;
  preset: MapPreset;
}

export const mapCategories: { id: string; label: string }[] = [
  { id: "mundo", label: "Mundo" },
  { id: "globos", label: "Globos" },
  { id: "regiones", label: "Regiones" },
];

export const mapCatalog: MapEntry[] = [
  {
    name: "MapMundoGlobo",
    label: "Globo",
    category: "mundo",
    component: MapMundoGlobo,
    preset: presetMapMundoGlobo,
  },
  {
    name: "MapMundoPlano",
    label: "Mapa plano",
    category: "mundo",
    component: MapMundoPlano,
    preset: presetMapMundoPlano,
  },
  {
    name: "MapGloboAmerica",
    label: "Globo América",
    category: "globos",
    component: MapGloboAmerica,
    preset: presetMapGloboAmerica,
  },
  {
    name: "MapGloboEuropaAfrica",
    label: "Globo Europa y África",
    category: "globos",
    component: MapGloboEuropaAfrica,
    preset: presetMapGloboEuropaAfrica,
  },
  {
    name: "MapGloboAsia",
    label: "Globo Asia",
    category: "globos",
    component: MapGloboAsia,
    preset: presetMapGloboAsia,
  },
  {
    name: "MapGloboPacifico",
    label: "Globo Pacífico",
    category: "globos",
    component: MapGloboPacifico,
    preset: presetMapGloboPacifico,
  },
  {
    name: "MapGloboPoloNorte",
    label: "Globo Polo Norte",
    category: "globos",
    component: MapGloboPoloNorte,
    preset: presetMapGloboPoloNorte,
  },
  {
    name: "MapGloboPoloSur",
    label: "Globo Polo Sur",
    category: "globos",
    component: MapGloboPoloSur,
    preset: presetMapGloboPoloSur,
  },
  {
    name: "MapEuropa",
    label: "Europa",
    category: "regiones",
    component: MapEuropa,
    preset: presetMapEuropa,
  },
  {
    name: "MapAsia",
    label: "Asia",
    category: "regiones",
    component: MapAsia,
    preset: presetMapAsia,
  },
  {
    name: "MapAfrica",
    label: "África",
    category: "regiones",
    component: MapAfrica,
    preset: presetMapAfrica,
  },
  {
    name: "MapNorteamerica",
    label: "Norteamérica",
    category: "regiones",
    component: MapNorteamerica,
    preset: presetMapNorteamerica,
  },
  {
    name: "MapSudamerica",
    label: "Sudamérica",
    category: "regiones",
    component: MapSudamerica,
    preset: presetMapSudamerica,
  },
  {
    name: "MapLatinoamerica",
    label: "Latinoamérica",
    category: "regiones",
    component: MapLatinoamerica,
    preset: presetMapLatinoamerica,
  },
  {
    name: "MapOceania",
    label: "Oceanía",
    category: "regiones",
    component: MapOceania,
    preset: presetMapOceania,
  },
  {
    name: "MapEstadosUnidos",
    label: "Estados Unidos",
    category: "regiones",
    component: MapEstadosUnidos,
    preset: presetMapEstadosUnidos,
  },
];
