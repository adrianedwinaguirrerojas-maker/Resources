"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from "react";

import "./styles/shaderDocumentation.css";
import type {
  ShaderPreset,
  ShaderProps,
  UniformDef,
  UniformValue,
} from "./components/shaders/types";

import gsap from "gsap";
interface ShaderDocumentationProps {
  /** Filter component (e.g., FilterSwirl). */
  filter: ComponentType<ShaderProps>;

  /** Name used only to generate the example code. */
  filterName?: string;

  /** Filter default values (each filter exports its own as `preset`). */
  preset: ShaderPreset;

  /** Import path shown in the example code. */
  importFrom?: string;

  /** Text for the "Installation" card. */
  installCode?: string;

  updateCode?: string;
}

const DEFAULT_WIDTH = 480;

const fmt = (n: number) => +n.toFixed(3);

const isSame = (a: UniformValue, b: UniformValue) =>
  Array.isArray(a) && Array.isArray(b)
    ? a[0] === b[0] && a[1] === b[1]
    : a === b;

const literal = (v: UniformValue) =>
  typeof v === "number"
    ? String(fmt(v))
    : typeof v === "string"
      ? `"${v}"`
      : `[${fmt(v[0])}, ${fmt(v[1])}]`;

const rangeText = (u: UniformDef) =>
  u.kind === "color" ? "#rrggbb" : `${u.min ?? 0} – ${u.max ?? 1}`;

const typeText = (u: UniformDef) =>
  u.kind === "float" ? "number" : u.kind === "vec2" ? "[x, y]" : "color";

export default function ShaderDocumentation({
  filter: Filter,
  filterName = "FilterSwirl",
  preset,
  importFrom = "@resourcess/resources",
  installCode = "npm install @resourcess/resources",
  updateCode = "npm update @resourcess/resources",
}: ShaderDocumentationProps) {
  const defaults = useMemo(() => {
    const d: Record<string, UniformValue> = {};
    for (const u of preset.uniforms) d[u.name] = u.value;
    return d;
  }, [preset]);

  const [width, setWidth] = useState<number>(DEFAULT_WIDTH);
  const [values, setValues] = useState<Record<string, UniformValue>>(defaults);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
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
  // If the filter changes, values are reset.
  useEffect(() => setValues(defaults), [defaults]);

  // Frees the uploaded image when it changes or on unmount.
  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const set = (name: string, v: UniformValue) =>
    setValues((prev) => ({ ...prev, [name]: v }));

  const changed = preset.uniforms.filter(
    (u) => !isSame(values[u.name] ?? u.value, u.value),
  );

  const resetAll = () => setValues(defaults);

  const onFile = (file?: File) => {
    if (!file) return;
    setImageUrl(URL.createObjectURL(file));
  };

  /** Import code. */
  const importsCode = `import { ${filterName} } from "${importFrom}";`;

  /** Component code: only the props the user changed are written. */
  const componentCode = useMemo(() => {
    const props: string[] = [`style={{ width: ${width} }}`, "controls={false}"];

    if (imageUrl) props.push(`src="/your-image.jpg"`);

    if (changed.length > 0) {
      const lines = changed
        .map((u) => `    ${u.name}: ${literal(values[u.name])},`)
        .join("\n");
      props.push(`values={{\n${lines}\n  }}`);
    }

    return `<${filterName}\n  ${props.join("\n  ")}\n/>`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterName, width, imageUrl, values, preset]);

  const parametersCode = useMemo(() => {
    const pad = (s: string, n: number) => s.padEnd(n, " ");
    const rows = preset.uniforms.map(
      (u) =>
        `${pad(u.name, 20)}${pad(typeText(u), 9)}${pad(rangeText(u), 14)}default ${literal(u.value)}`,
    );
    return [
      `${pad("Parameter", 20)}${pad("Type", 9)}${pad("Range", 14)}Default`,
      ...rows,
      "",
      "src       Image URL (optional; otherwise a test image is used)",
      "values    overrides parameters by name",
      "controls  shows/hides the sliders (default true)",
      "style     container styles (e.g., { width: 480 })",
    ].join("\n");
  }, [preset]);

  const imageCode = useMemo(
    () => `// By default a test image generated on canvas is used.
// To use your own (same domain or with CORS enabled):
<${filterName} src="/images/photo.jpg" />`,
    [filterName],
  );

  const tailwindCode = useMemo(
    () => `// Tailwind CSS
<div className="w-full max-w-[480px] mx-auto">
  <${filterName} controls={false} />
</div>`,
    [filterName],
  );

  const cssCode = useMemo(
    () => `// JSX
<div className="filter-container">
  <${filterName} controls={false} />
</div>

// CSS
.filter-container {
  width: 90%;
  max-width: 480px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .filter-container {
    width: 100%;
    max-width: 320px;
  }
}`,
    [filterName],
  );

  const vwCode = useMemo(
    () => `<${filterName} controls={false} style={{ width: "50vw" }} />`,
    [filterName],
  );

  /** Copy code to clipboard. */
  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.error("Could not copy the code");
    }
  };

  const renderControl = (u: UniformDef) => {
    const val = values[u.name] ?? u.value;
    const isDefault = isSame(val, u.value);

    if (u.kind === "color") {
      const hex = (val as string).toUpperCase();
      return (
        <div className="mp-control" key={u.name}>
          <div className="mp-control-title">
            <h3>{u.label}</h3>
            <span>{hex}</span>
          </div>

          <div className="mp-buttons">
            <label className="mp-color">
              Color
              <input
                type="color"
                value={val as string}
                onChange={(e) => set(u.name, e.target.value)}
              />
              <span>{hex}</span>
            </label>

            <button disabled={isDefault} onClick={() => set(u.name, u.value)}>
              Original
            </button>
          </div>
        </div>
      );
    }

    if (u.kind === "vec2") {
      const [x, y] = val as [number, number];
      return (
        <div className="mp-control" key={u.name}>
          <div className="mp-control-title">
            <h3>{u.label}</h3>
            <span>
              {x.toFixed(2)}, {y.toFixed(2)}
            </span>
          </div>

          <input
            type="range"
            min={u.min}
            max={u.max}
            step={u.step}
            value={x}
            aria-label={`${u.label} X`}
            onChange={(e) => set(u.name, [Number(e.target.value), y])}
          />

          <input
            type="range"
            min={u.min}
            max={u.max}
            step={u.step}
            value={y}
            aria-label={`${u.label} Y`}
            onChange={(e) => set(u.name, [x, Number(e.target.value)])}
          />

          <div className="mp-buttons">
            <button disabled={isDefault} onClick={() => set(u.name, u.value)}>
              Reset
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="mp-control" key={u.name}>
        <div className="mp-control-title">
          <h3>{u.label}</h3>
          <span>{(val as number).toFixed(2)}</span>
        </div>

        <input
          type="range"
          min={u.min}
          max={u.max}
          step={u.step}
          value={val as number}
          onChange={(e) => set(u.name, Number(e.target.value))}
        />
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="mp-documentation">
      {/* PREVIEW */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Preview </span>
        </div>

        <div className="mp-preview">
          <div style={{ width, display: "block" }}>
            <Filter
              controls={false}
              src={imageUrl ?? undefined}
              values={values}
            />
          </div>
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
          onChange={(e) => setWidth(Number(e.target.value))}
        />
      </div>

      {/* IMAGE */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Image</h3>
          <span>{imageUrl ? "Custom" : "Test"}</span>
        </div>

        <div className="mp-buttons">
          <button onClick={() => fileRef.current?.click()}>Upload image</button>

          <button disabled={!imageUrl} onClick={() => setImageUrl(null)}>
            Original
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              onFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {/* FILTER PARAMETERS */}
      {preset.uniforms.map(renderControl)}

      {/* RESET */}
      {preset.uniforms.length > 1 && (
        <div className="mp-control">
          <div className="mp-control-title">
            <h3>Parameters</h3>
            <span>
              {changed.length === 0 ? "Default" : `${changed.length} changed`}
            </span>
          </div>

          <div className="mp-buttons">
            <button disabled={changed.length === 0} onClick={resetAll}>
              Reset all
            </button>
          </div>
        </div>
      )}

      {/* INSTALLATION */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Installation</span>

          <button onClick={() => copyCode(installCode)}>Copy</button>
        </div>

        <pre>
          <code>{installCode}</code>
        </pre>
      </div>

      <div className="mp-card">
        <div className="mp-header">
          <span>Update</span>

          <button onClick={() => copyCode(updateCode)}>Copy</button>
        </div>

        <pre>
          <code>{updateCode}</code>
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

      {/* PARAMETERS */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Parameters</span>

          <button onClick={() => copyCode(parametersCode)}>Copy</button>
        </div>

        <pre>
          <code>{parametersCode}</code>
        </pre>
      </div>

      {/* DATA */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Image source</span>

          <button onClick={() => copyCode(imageCode)}>Copy</button>
        </div>

        <pre>
          <code>{imageCode}</code>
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
            The filter takes up <strong>100%</strong> of its container's width
            and the height adjusts automatically based on the image. To set the
            size use <strong>{"style={{ width: 480 }}"}</strong>; it also
            accepts values like <strong>50vw</strong> or <strong>320px</strong>.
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
            <strong>vw</strong> uses the screen width as a reference for the
            size.
          </p>
        </div>
      </div>
    </section>
  );
}
