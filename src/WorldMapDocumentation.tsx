"use client";

import { useMemo, useState, type ComponentType } from "react";

import "./styles/mapDocumentation.css";
import type { MapPreset } from "./maps/BaseMap";
import type { WorldMapProps } from "./maps/mundo/worldShared";

interface WorldMapDocumentationProps {
  map: ComponentType<WorldMapProps>;
  mapName: string;
  preset: MapPreset;
}

/**
 * Documentation for the interactive world maps.
 * Only two colors (Land and Borders) and, on the globe, auto rotation.
 */
export default function WorldMapDocumentation({
  map: MapComponent,
  mapName,
  preset,
}: WorldMapDocumentationProps) {
  const isGlobe = preset.variant === "globe";

  const [fill, setFill] = useState<string>(preset.fill);
  const [stroke, setStroke] = useState<string>(preset.stroke);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  const importsCode = `import "@resourcess/resources/dist/index.css";

import { ${mapName} } from "@resourcess/resources";`;

  const componentCode = useMemo(() => {
    const props: string[] = [];
    if (fill !== preset.fill) props.push(`fill="${fill}"`);
    if (stroke !== preset.stroke) props.push(`stroke="${stroke}"`);
    if (isGlobe && !autoRotate) props.push("autoRotate={false}");

    return props.length === 0
      ? `<${mapName} />`
      : `<${mapName}\n  ${props.join("\n  ")}\n/>`;
  }, [mapName, preset, isGlobe, fill, stroke, autoRotate]);

  const dataCode = `// By default the data is downloaded from the network (world-atlas).
// If you want to use your own:
<${mapName} geography="/data/world.json" />`;

  const sizeCode = `// The map takes up the full width of its container.
// To limit it, set a size on the container:
<div style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}>
  <${mapName} />
</div>`;

  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.error("Could not copy the code");
    }
  };

  const colorsChanged = fill !== preset.fill || stroke !== preset.stroke;

  return (
    <section className="mp-documentation">
      {/* PREVIEW */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Preview</span>
        </div>

        <div className="mp-preview">
          <MapComponent
            fill={fill}
            stroke={stroke}
            autoRotate={isGlobe ? autoRotate : undefined}
          />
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

          <button
            disabled={!colorsChanged}
            onClick={() => {
              setFill(preset.fill);
              setStroke(preset.stroke);
            }}
          >
            Original
          </button>
        </div>
      </div>

      {/* ROTATION (globe only) */}
      {isGlobe && (
        <div className="mp-control">
          <div className="mp-control-title">
            <h3>Rotation</h3>
            <span>{autoRotate ? "On" : "Off"}</span>
          </div>

          <div className="mp-buttons">
            <button
              className={autoRotate ? "active mp-toggle" : "mp-toggle"}
              onClick={() => setAutoRotate((value) => !value)}
            >
              Auto rotate
            </button>
          </div>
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

      <div className="mp-card">
        <div className="mp-header">
          <span>Update</span>
          <button onClick={() => copyCode("npm update @resourcess/resources")}>
            Copy
          </button>
        </div>
        <pre>
          <code>npm update @resourcess/resources</code>
        </pre>
      </div>
      {/* USAGE */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Usage</span>
          <button onClick={() => copyCode(importsCode)}>Copy Imports</button>
        </div>
        <pre>
          <code>{importsCode}</code>
        </pre>
      </div>

      {/* COMPONENT */}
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

      {/* SIZE */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Responsive</span>
          <button onClick={() => copyCode(sizeCode)}>Copy</button>
        </div>
        <pre>
          <code>{sizeCode}</code>
        </pre>
      </div>
    </section>
  );
}
