"use client";

import { useMemo, useState, type ComponentType } from "react";

import "./styles/mapDocumentation.css";
import GlowSvg from "./GlowSvg";
import WorldMapDocumentation from "./WorldMapDocumentation";
import type { WorldMapProps } from "./maps/mundo/worldShared";
import type { MapMarker, MapPreset, MapProps } from "./maps/BaseMap";
import { useEffect, useRef } from "react";
import gsap from "gsap";
interface MapDocumentationProps {
  /** Componente del mapa (por ejemplo MapEuropa). */
  map: ComponentType<MapProps>;

  /** Nombre usado solo para generar el código de ejemplo. */
  mapName?: string;

  /** Valores por defecto del mapa (cada mapa exporta el suyo como `preset`). */
  preset: MapPreset;
}

const DEFAULT_WIDTH = 480;
const DEFAULT_LAND_COLOR = "#0059ff";
const DEFAULT_BORDER_COLOR = "#f9f9f9";
const DEFAULT_OCEAN_COLOR = "#02040B";

/** Ciudades de ejemplo para el botón "Markers". */
const sampleMarkers: MapMarker[] = [
  { name: "Nueva York", coordinates: [-74, 40.7] },
  { name: "París", coordinates: [2.35, 48.85] },
  { name: "Tokio", coordinates: [139.7, 35.7] },
  { name: "Sídney", coordinates: [151.2, -33.9] },
  { name: "El Cairo", coordinates: [31.2, 30] },
  { name: "Ciudad de México", coordinates: [-99.1, 19.4] },
];

const markersCode = `markers={[
    ${sampleMarkers
      .map((m) => `{ coordinates: [${m.coordinates.join(", ")}] }`)
      .join(",\n    ")},
  ]}`;

function ClassicMapDocumentation({
  map: MapComponent,
  mapName = "MapWorld",
  preset,
}: MapDocumentationProps) {
  const isGlobe = preset.projection === "geoOrthographic";

  /** Posición inicial: en los globos se gira, en el resto se centra. */
  const initialLon = isGlobe
    ? -(preset.rotate?.[0] ?? 0)
    : (preset.center?.[0] ?? 0);
  const initialLat = isGlobe
    ? -(preset.rotate?.[1] ?? 0)
    : (preset.center?.[1] ?? 0);

  const [width, setWidth] = useState<number>(DEFAULT_WIDTH);
  const [zoom, setZoom] = useState<number>(1);
  const [lon, setLon] = useState<number>(initialLon);
  const [lat, setLat] = useState<number>(initialLat);

  const [fill, setFill] = useState<string>(DEFAULT_LAND_COLOR);
  const [stroke, setStroke] = useState<string>(DEFAULT_BORDER_COLOR);
  const [strokeWidth, setStrokeWidth] = useState<number>(0.5);
  const [oceanOn, setOceanOn] = useState<boolean>(true);
  const [ocean, setOcean] = useState<string>(DEFAULT_OCEAN_COLOR);

  const [graticule, setGraticule] = useState<boolean>(
    preset.graticule ?? false,
  );
  const [markersOn, setMarkersOn] = useState<boolean>(false);
  const [zoomable, setZoomable] = useState<boolean>(false);

  /** Glow: apagado por defecto. */
  const [glow, setGlow] = useState<boolean>(false);
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [autoColor, setAutoColor] = useState<string>("#2F55A4");
  const [intensity, setIntensity] = useState<number>(1);
  const [pulse, setPulse] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(
        ".mp-card, .mp-control, .mp-responsive-info, .mp-example",
      );

      gsap.fromTo(
        elements,
        {
          autoAlpha: 0,
          y: 18,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "all",
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);
  const glowColor = customColor ?? autoColor;

  const scale = Math.round(preset.scale * zoom);
  const positionChanged = lon !== initialLon || lat !== initialLat;

  const mapProps: MapProps = {
    width,
    scale,
    ...(isGlobe
      ? {
          rotate: [-lon, -lat, preset.rotate?.[2] ?? 0] as [
            number,
            number,
            number,
          ],
        }
      : { center: [lon, lat] as [number, number] }),
    fill,
    stroke,
    strokeWidth,
    ocean: oceanOn ? ocean : null,
    graticule,
    markers: markersOn ? sampleMarkers : undefined,
    zoomable,
  };

  /** Código de importación. */
  const importsCode = useMemo(() => {
    const css = `import "@resourcess/resources/dist/index.css";\n\n`;

    return glow
      ? `${css}import { GlowSvg, ${mapName} } from "@resourcess/resources";`
      : `${css}import { ${mapName} } from "@resourcess/resources";`;
  }, [mapName, glow]);

  /** Código del componente: solo se escriben las props que el usuario cambió. */
  const componentCode = useMemo(() => {
    const props: string[] = [`width={${width}}`];

    if (zoom !== 1) props.push(`scale={${scale}}`);

    if (positionChanged) {
      props.push(
        isGlobe
          ? `rotate={[${-lon}, ${-lat}, ${preset.rotate?.[2] ?? 0}]}`
          : `center={[${lon}, ${lat}]}`,
      );
    }

    if (fill !== preset.fill) props.push(`fill="${fill}"`);
    if (stroke !== preset.stroke) props.push(`stroke="${stroke}"`);
    if (strokeWidth !== 0.5) props.push(`strokeWidth={${strokeWidth}}`);

    if (!oceanOn && preset.ocean !== null) props.push("ocean={null}");
    else if (oceanOn && ocean !== preset.ocean) props.push(`ocean="${ocean}"`);

    if (graticule !== (preset.graticule ?? false)) {
      props.push(graticule ? "graticule" : "graticule={false}");
    }
    if (markersOn) props.push(markersCode);
    if (zoomable) props.push("zoomable");

    const tag = `<${mapName}\n  ${props.join("\n  ")}\n/>`;

    if (!glow) return tag;

    const glowProps = ["enabled", `size={${width}}`];

    if (customColor) glowProps.push(`color="${customColor}"`);
    if (intensity !== 1) glowProps.push(`intensity={${+intensity.toFixed(1)}}`);
    if (pulse) glowProps.push("pulse");

    const inner = tag
      .split("\n")
      .map((line) => `  ${line}`)
      .join("\n");

    return `<GlowSvg\n  ${glowProps.join("\n  ")}\n>\n${inner}\n</GlowSvg>`;
  }, [
    mapName,
    preset,
    isGlobe,
    width,
    zoom,
    scale,
    lon,
    lat,
    positionChanged,
    fill,
    stroke,
    strokeWidth,
    oceanOn,
    ocean,
    graticule,
    markersOn,
    zoomable,
    glow,
    customColor,
    intensity,
    pulse,
  ]);

  const tailwindCode = useMemo(
    () => `// Tailwind CSS
<div className="w-full max-w-[480px] mx-auto">
  <${mapName} style={{ width: "100%" }} />
</div>`,
    [mapName],
  );

  const cssCode = useMemo(
    () => `// JSX
<div className="map-container">
  <${mapName} style={{ width: "100%" }} />
</div>

// CSS
.map-container {
  width: 90%;
  max-width: 480px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .map-container {
    width: 100%;
    max-width: 320px;
  }
}`,
    [mapName],
  );

  const vwCode = useMemo(
    () => `<${mapName} style={{ width: "50vw" }} />`,
    [mapName],
  );

  const dataCode = useMemo(
    () => `// Por defecto los datos se descargan de la red (world-atlas).
// Si quieres usar los tuyos:
<${mapName} geography="/datos/mundo.json" />`,
    [mapName],
  );

  /** Copiar código al portapapeles. */
  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.error("No se pudo copiar el código");
    }
  };

  const resetPosition = () => {
    setLon(initialLon);
    setLat(initialLat);
  };

  return (
    <section ref={sectionRef} className="mp-documentation">
      {/* PREVIEW */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Preview </span>
        </div>

        <div className="mp-preview">
          <GlowSvg
            enabled={glow}
            color={customColor ?? undefined}
            size={width / 5}
            intensity={intensity}
            pulse={pulse}
            onColorDetected={setAutoColor}
          >
            <MapComponent {...mapProps} />
          </GlowSvg>
        </div>
      </div>

      {/* SIZE */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Size</h3>
          <span>{width}px</span>
        </div>

        <input
          type="range"
          min="120"
          max="900"
          value={width}
          onChange={(event) => setWidth(Number(event.target.value))}
        />
      </div>

      {/* ZOOM */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Zoom</h3>
          <span>{zoom.toFixed(1)}x</span>
        </div>

        <input
          type="range"
          min="0.5"
          max="3"
          step="0.1"
          value={zoom}
          onChange={(event) => setZoom(Number(event.target.value))}
        />
      </div>

      {/* POSITION */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>{isGlobe ? "Rotation" : "Center"}</h3>
          <span>
            {lon.toFixed(0)}°, {lat.toFixed(0)}°
          </span>
        </div>

        <input
          type="range"
          min="-180"
          max="180"
          value={lon}
          aria-label="Longitud"
          onChange={(event) => setLon(Number(event.target.value))}
        />

        <input
          type="range"
          min="-90"
          max="90"
          value={lat}
          aria-label="Latitud"
          onChange={(event) => setLat(Number(event.target.value))}
        />

        <div className="mp-buttons">
          <button disabled={!positionChanged} onClick={resetPosition}>
            Reset
          </button>
        </div>
      </div>

      {/* COLORS */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Colors</h3>
          <span>{fill.toUpperCase()}</span>
        </div>

        <div className="mp-buttons">
          <label className="mp-color">
            Land
            <input
              type="color"
              value={fill}
              onChange={(event) => setFill(event.target.value)}
            />
            <span>{fill.toUpperCase()}</span>
          </label>

          <label className="mp-color">
            Borders
            <input
              type="color"
              value={stroke}
              onChange={(event) => setStroke(event.target.value)}
            />
            <span>{stroke.toUpperCase()}</span>
          </label>

          <label className="mp-color">
            Sea
            <input
              type="color"
              value={ocean}
              onChange={(event) => {
                setOcean(event.target.value);
                setOceanOn(true);
              }}
            />
            <span>{ocean.toUpperCase()}</span>
          </label>

          <button
            disabled={
              fill === DEFAULT_LAND_COLOR &&
              stroke === DEFAULT_BORDER_COLOR &&
              ocean === DEFAULT_OCEAN_COLOR
            }
            onClick={() => {
              setFill(DEFAULT_LAND_COLOR);
              setStroke(DEFAULT_BORDER_COLOR);
              setOcean(DEFAULT_OCEAN_COLOR);
            }}
          >
            Original
          </button>
        </div>
      </div>

      {/* BORDER WIDTH */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Border width</h3>
          <span>{strokeWidth.toFixed(1)}</span>
        </div>

        <input
          type="range"
          min="0"
          max="3"
          step="0.1"
          value={strokeWidth}
          onChange={(event) => setStrokeWidth(Number(event.target.value))}
        />
      </div>

      {/* EXTRAS */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Extras</h3>
          <span>
            {[
              oceanOn && "Sea",
              graticule && "Grid",
              markersOn && "Markers",
              zoomable && "Drag",
            ]
              .filter(Boolean)
              .join(" · ") || "None"}
          </span>
        </div>

        <div className="mp-buttons">
          <button
            className={oceanOn ? "active mp-toggle" : "mp-toggle"}
            onClick={() => setOceanOn((value) => !value)}
          >
            Sea
          </button>

          <button
            className={graticule ? "active mp-toggle" : "mp-toggle"}
            onClick={() => setGraticule((value) => !value)}
          >
            Grid
          </button>

          <button
            className={markersOn ? "active mp-toggle" : "mp-toggle"}
            onClick={() => setMarkersOn((value) => !value)}
          >
            Markers
          </button>

          <button
            className={zoomable ? "active mp-toggle" : "mp-toggle"}
            onClick={() => setZoomable((value) => !value)}
          >
            Drag &amp; zoom
          </button>
        </div>
      </div>

      {/* GLOW */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Glow</h3>
          <span>{glow ? "On" : "Off"}</span>
        </div>

        <div className="mp-buttons">
          <button
            className={glow ? "active" : ""}
            onClick={() => setGlow((value) => !value)}
          >
            Glow effect
          </button>

          {glow && (
            <>
              <button
                className={pulse ? "active mp-toggle" : "mp-toggle"}
                onClick={() => setPulse((value) => !value)}
              >
                Pulse
              </button>

              <label className="mp-color">
                Color
                <input
                  type="color"
                  value={glowColor}
                  onChange={(event) => setCustomColor(event.target.value)}
                />
                <span>{glowColor.toUpperCase()}</span>
              </label>

              <button
                disabled={customColor === null}
                onClick={() => setCustomColor(null)}
              >
                Auto
              </button>
            </>
          )}
        </div>
      </div>

      {/* INTENSITY */}
      {glow && (
        <div className="mp-control">
          <div className="mp-control-title">
            <h3>Intensity</h3>
            <span>{intensity.toFixed(1)}x</span>
          </div>

          <input
            type="range"
            min="0.2"
            max="2"
            step="0.1"
            value={intensity}
            onChange={(event) => setIntensity(Number(event.target.value))}
          />
        </div>
      )}

      {/* INSTALLATION */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Installation</span>

          <button onClick={() => copyCode("npm install @resourcess/resources")}>
            Copy
          </button>
        </div>

        <pre>
          <code>npm install @resourcess/resources</code>
        </pre>
      </div>

      {/* USAGE - IMPORTS */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Usage</span>

          <button onClick={() => copyCode(importsCode)}>Copy Imports</button>
        </div>

        <pre>
          <code>{importsCode}</code>
        </pre>
      </div>

      {/* USAGE - COMPONENT */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Component</span>

          <button onClick={() => copyCode(componentCode)}>
            Copy Component
          </button>
        </div>

        <pre>
          <code>{componentCode}</code>
        </pre>
      </div>

      {/* DATA */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Data</span>

          <button onClick={() => copyCode(dataCode)}>Copy</button>
        </div>

        <pre>
          <code>{dataCode}</code>
        </pre>
      </div>

      {/* RESPONSIVE */}
      <div className="mp-card mp-responsive">
        <div className="mp-header">
          <span>Responsive</span>
        </div>

        <div className="mp-responsive-info">
          <h3>Responsive Sizes</h3>

          <p>
            La prop <strong>width</strong> es el ancho en px y el alto se ajusta
            solo. Para que el mapa se adapte a su contenedor usa{" "}
            <strong>style={'{{ width: "100%" }}'}</strong>; también acepta
            valores como <strong>50vw</strong> o <strong>320px</strong>.
          </p>
        </div>

        {/* TAILWIND */}
        <div className="mp-example">
          <div className="mp-header">
            <span>Tailwind CSS</span>
            <button onClick={() => copyCode(tailwindCode)}>Copy</button>
          </div>

          <pre>
            <code>{tailwindCode}</code>
          </pre>
        </div>

        {/* CSS + MEDIA QUERIES */}
        <div className="mp-example">
          <div className="mp-header">
            <span>CSS + Media Queries</span>
            <button onClick={() => copyCode(cssCode)}>Copy</button>
          </div>

          <pre>
            <code>{cssCode}</code>
          </pre>
        </div>

        {/* VW */}
        <div className="mp-example">
          <div className="mp-header">
            <span>Option 2: Using vw</span>
            <button onClick={() => copyCode(vwCode)}>Copy</button>
          </div>

          <pre>
            <code>{vwCode}</code>
          </pre>

          <p className="mp-description">
            <strong>vw</strong> usa el ancho de la pantalla como referencia para
            el tamaño.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Los mapas del mundo interactivos (globo y plano) usan una documentación
 * reducida: solo colores (y giro automático en el globo). El resto de mapas
 * conserva todos sus controles.
 */
export default function MapDocumentation(props: MapDocumentationProps) {
  if (props.preset.variant) {
    return (
      <WorldMapDocumentation
        map={props.map as unknown as ComponentType<WorldMapProps>}
        mapName={props.mapName ?? "MapMundoGlobo"}
        preset={props.preset}
      />
    );
  }

  return <ClassicMapDocumentation {...props} />;
}
