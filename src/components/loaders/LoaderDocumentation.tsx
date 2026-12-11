"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";

import { createPortal } from "react-dom";

import { useRef } from "react";

import gsap from "gsap";

import "../../styles/shaderDocumentation.css";

import "./styles/loaderDocumentation.css";

import type { UniformDef, UniformValue } from "../shaders/types";

import type { LoaderPreset, LoaderProps } from "./types";

interface LoaderDocumentationProps {
  /** Loader component (e.g. LoaderSlosh). */

  loader: ComponentType<LoaderProps>; /** Name used only to generate the example code. */

  loaderName?: string; /** Default loader values (each loader exports its own as `preset`). */

  preset: LoaderPreset; /** Import path displayed in the example code. */

  importFrom?: string; /** Text displayed in the "Installation" card. */

  installCode?: string;

  update?: string;
}

const DEFAULT_WIDTH = 480;

const DEFAULT_DURATION = 6;

const DEFAULT_TITLE = "Syncing library";

const DEFAULT_SUBTITLE = "Preparing your files";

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

export default function LoaderDocumentation({
  loader: Loader,

  loaderName = "LoaderSlosh",

  preset,

  importFrom = "@/components/loaders",

  installCode = "npm install @resourcess/resources",
  update = " npm update @resourcess/resources",
}: LoaderDocumentationProps) {
  const defaults = useMemo(() => {
    const d: Record<string, UniformValue> = {};

    for (const u of preset.uniforms) d[u.name] = u.value;

    return d;
  }, [preset]);

  const [width, setWidth] = useState<number>(DEFAULT_WIDTH);

  const [values, setValues] = useState<Record<string, UniformValue>>(defaults);

  const [mode, setMode] = useState<"auto" | "manual">("auto");

  const [manual, setManual] = useState(50);

  const [paused, setPaused] = useState(false);

  const [duration, setDuration] = useState(DEFAULT_DURATION);

  const [runKey, setRunKey] = useState(0);

  const [title, setTitle] = useState(DEFAULT_TITLE);

  const [subtitle, setSubtitle] = useState(DEFAULT_SUBTITLE);

  const [full, setFull] = useState(false);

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
  }, []); // Reset the values when the loader changes.

  useEffect(() => setValues(defaults), [defaults]); // Close full screen mode with Esc.

  useEffect(() => {
    if (!full) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [full]);

  const set = (name: string, v: UniformValue) =>
    setValues((prev) => ({ ...prev, [name]: v }));

  const changed = preset.uniforms.filter(
    (u) => !isSame(values[u.name] ?? u.value, u.value),
  );

  const resetAll = () => setValues(defaults);

  const shared: LoaderProps = {
    values,

    title,

    subtitle,

    progress: mode === "manual" ? manual : undefined,

    paused,

    duration,
  }; /** Import code. */

  const importsCode = `import { ${loaderName} } from "@resourcess/resources";

import "@resourcess/resources/dist/index.css";`; /** Component code: only the props changed by the user are included. */

  const componentCode = useMemo(() => {
    const props: string[] = [`style={{ width: ${width} }}`];

    if (mode === "manual") props.push(`progress={${manual}}`);
    else if (duration !== DEFAULT_DURATION)
      props.push(`duration={${duration}}`);

    if (title !== DEFAULT_TITLE) props.push(`title="${title}"`);

    if (subtitle !== DEFAULT_SUBTITLE)
      props.push(subtitle ? `subtitle="${subtitle}"` : `subtitle=""`);

    if (changed.length > 0) {
      const lines = changed
        .map((u) => `    ${u.name}: ${literal(values[u.name])},`)
        .join("\n");

      props.push(`values={{\n${lines}\n  }}`);
    }

    return `<${loaderName}\n  ${props.join("\n  ")}\n/>`; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    loaderName,
    width,
    mode,
    manual,
    duration,
    title,
    subtitle,
    values,
    preset,
  ]);

  const parametersCode = useMemo(() => {
    const pad = (s: string, n: number) => s.padEnd(n, " ");

    const rows = preset.uniforms.map(
      (u) =>
        `\({pad(u.name, 20)}\){pad(typeText(u), 9)}${pad(rangeText(u), 14)}default ${literal(u.value)}`,
    );

    return [
      `\({pad("Parameter", 20)}\){pad("Type", 9)}${pad("Range", 14)}Default`,

      ...rows,

      "",

      "progress    0–100. If provided, you control the progress; otherwise, it advances automatically",

      "autoPlay    automatic progress without progress (default true)",

      "duration    seconds from 0 to 100 in automatic mode (default 6)",

      "loop        restarts when it reaches 100 (default true)",

      "paused      pauses automatic progress",

      "title       main text",

      'subtitle    secondary text ("" to hide it)',

      "showPercent shows/hides the percentage (default true)",

      "fullScreen  covers the entire screen (loading screen)",

      "values      overrides parameters by name",

      "onComplete  called once progress reaches 100",

      "style       container styles (e.g. { width: 480 })",
    ].join("\n");
  }, [preset]);

  const controlledCode = useMemo(
    () => `const [progress, setProgress] = useState(0);

useEffect(() => {

  // replace this with your actual progress (download, upload, data loading…)

  const id = setInterval(() => setProgress((p) => Math.min(100, p + 2)), 100);

  return () => clearInterval(id);

}, []);

<${loaderName} progress={progress} onComplete={() => console.log("done")} />`,

    [loaderName],
  );

  const fullCode = useMemo(
    () => `// Loading screen that covers the entire window

{loading && (

  <${loaderName}

    fullScreen

    progress={progress}

    title="Loading"

    subtitle="One moment…"

  />

)}`,

    [loaderName],
  );

  const tailwindCode = useMemo(
    () => `// Tailwind CSS

<div className="w-full max-w-[480px] mx-auto">

  <${loaderName} />

</div>`,

    [loaderName],
  );

  const cssCode = useMemo(
    () => `// JSX

<div className="loader-container">

  <${loaderName} />

</div>

// CSS

.loader-container {

  width: 90%;

  max-width: 480px;

  margin: 0 auto;

}

@media (max-width: 768px) {

  .loader-container {

    width: 100%;

    max-width: 320px;

  }

}`,

    [loaderName],
  ); /** Copy code to the clipboard. */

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
                   {" "}
          <div className="mp-control-title">
                        <h3>{u.label}</h3>            <span>{hex}</span>       
             {" "}
          </div>
                   {" "}
          <div className="mp-buttons">
                       {" "}
            <label className="mp-color">
                            Color              {" "}
              <input
                type="color"
                value={val as string}
                onChange={(e) => set(u.name, e.target.value)}
              />
                            <span>{hex}</span>           {" "}
            </label>
                       {" "}
            <button disabled={isDefault} onClick={() => set(u.name, u.value)}>
                            Original            {" "}
            </button>
                     {" "}
          </div>
                 {" "}
        </div>
      );
    }

    if (u.kind === "vec2") {
      const [x, y] = val as [number, number];

      return (
        <div className="mp-control" key={u.name}>
                   {" "}
          <div className="mp-control-title">
                        <h3>{u.label}</h3>           {" "}
            <span>
                            {x.toFixed(2)}, {y.toFixed(2)}           {" "}
            </span>
                     {" "}
          </div>
                   {" "}
          <input
            type="range"
            min={u.min}
            max={u.max}
            step={u.step}
            value={x}
            aria-label={`${u.label} X`}
            onChange={(e) => set(u.name, [Number(e.target.value), y])}
          />
                   {" "}
          <input
            type="range"
            min={u.min}
            max={u.max}
            step={u.step}
            value={y}
            aria-label={`${u.label} Y`}
            onChange={(e) => set(u.name, [x, Number(e.target.value)])}
          />
                   {" "}
          <div className="mp-buttons">
                       {" "}
            <button disabled={isDefault} onClick={() => set(u.name, u.value)}>
                            Reset            {" "}
            </button>
                     {" "}
          </div>
                 {" "}
        </div>
      );
    }

    return (
      <div className="mp-control" key={u.name}>
               {" "}
        <div className="mp-control-title">
                    <h3>{u.label}</h3>         {" "}
          <span>{(val as number).toFixed(2)}</span>       {" "}
        </div>
               {" "}
        <input
          type="range"
          min={u.min}
          max={u.max}
          step={u.step}
          value={val as number}
          onChange={(e) => set(u.name, Number(e.target.value))}
        />
             {" "}
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="mp-documentation">
      {/* PREVIEW */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Preview</span>
          <button onClick={() => setFull(true)}>Full screen</button>
        </div>

        <div className="mp-preview">
          <div style={{ width, display: "block" }}>
            <Loader key={runKey} {...shared} />
          </div>
        </div>
      </div>

      {/* FULL SCREEN */}
      {full &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <Loader fullScreen {...shared} />
            <button className="lf-close" onClick={() => setFull(false)}>
              Close · Esc
            </button>
          </>,
          document.body,
        )}

      {/* SIZE */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Size</h3>
          <span>{width}px</span>
        </div>

        <input
          type="range"
          min="160"
          max="900"
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
        />
      </div>

      {/* PROGRESS */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Progress</h3>
          <span>
            {mode === "manual" ? `${manual}%` : paused ? "Paused" : "Auto"}
          </span>
        </div>

        <div className="mp-buttons">
          <button
            className={`mp-toggle${mode === "auto" ? " active" : ""}`}
            onClick={() => setMode("auto")}
          >
            Auto
          </button>

          <button
            className={`mp-toggle${mode === "manual" ? " active" : ""}`}
            onClick={() => setMode("manual")}
          >
            Manual
          </button>
        </div>

        {mode === "manual" ? (
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={manual}
            aria-label="Progress"
            onChange={(e) => setManual(Number(e.target.value))}
          />
        ) : (
          <>
            <div className="mp-control-title">
              <h3>Duration</h3>
              <span>{duration}s</span>
            </div>

            <input
              type="range"
              min="2"
              max="20"
              step="0.5"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            />

            <div className="mp-buttons">
              <button onClick={() => setPaused((p) => !p)}>
                {paused ? "Play" : "Pause"}
              </button>

              <button onClick={() => setRunKey((k) => k + 1)}>Restart</button>
            </div>
          </>
        )}
      </div>

      {/* TEXT */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Text</h3>
          <span>
            {title === DEFAULT_TITLE && subtitle === DEFAULT_SUBTITLE
              ? "Default"
              : "Custom"}
          </span>
        </div>

        <label className="lf-field">
          Title
          <input
            type="text"
            value={title}
            maxLength={40}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="lf-field">
          Subtitle
          <input
            type="text"
            value={subtitle}
            maxLength={48}
            onChange={(e) => setSubtitle(e.target.value)}
          />
        </label>

        <div className="mp-buttons">
          <button
            disabled={title === DEFAULT_TITLE && subtitle === DEFAULT_SUBTITLE}
            onClick={() => {
              setTitle(DEFAULT_TITLE);
              setSubtitle(DEFAULT_SUBTITLE);
            }}
          >
            Original
          </button>
        </div>
      </div>

      {/* LOADER PARAMETERS */}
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
          <span>Update </span>
          <button onClick={() => copyCode(update)}>Copy</button>
        </div>

        <pre>
          <code>{installCode}</code>
          <code>{update}</code>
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

      {/* PARAMETERS ACCORDION */}
      <details className="mp-card">
        <summary className="mp-header">
          <span>Parameters</span>
          <button
            onClick={(e) => {
              e.preventDefault();
              copyCode(parametersCode);
            }}
          >
            Copy
          </button>
        </summary>

        <pre>
          <code>{parametersCode}</code>
        </pre>
      </details>

      {/* CONTROLLED PROGRESS ACCORDION */}
      <details className="mp-card">
        <summary className="mp-header">
          <span>Controlled progress</span>
          <button
            onClick={(e) => {
              e.preventDefault();
              copyCode(controlledCode);
            }}
          >
            Copy
          </button>
        </summary>

        <pre>
          <code>{controlledCode}</code>
        </pre>
      </details>

      {/* FULL SCREEN ACCORDION */}
      <details className="mp-card">
        <summary className="mp-header">
          <span>Full screen</span>
          <button
            onClick={(e) => {
              e.preventDefault();
              copyCode(fullCode);
            }}
          >
            Copy
          </button>
        </summary>

        <pre>
          <code>{fullCode}</code>
        </pre>
      </details>

      {/* RESPONSIVE ACCORDION */}
      <details className="mp-card mp-responsive">
        <summary className="mp-header">
          <span>Responsive</span>
        </summary>

        <div className="mp-responsive-info">
          <h3>Responsive Sizes</h3>

          <p>
            The loader occupies <strong>100%</strong> of its container's width,
            maintains its aspect ratio, and its text scales with it. To set the
            size, use <strong>{"style={{ width: 480 }}"}</strong>; it also
            accepts values such as <strong>50vw</strong> or{" "}
            <strong>320px</strong>.
          </p>
        </div>

        {/* TAILWIND CSS */}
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
      </details>
    </section>
  );
}
