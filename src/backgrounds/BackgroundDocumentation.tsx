"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";
import { createPortal } from "react-dom";
import { useRef } from "react";
import gsap from "gsap";
import "./styles/backgroundDocumentation.css";
import type {
  BackgroundPreset,
  BackgroundProps,
  UniformDef,
  UniformValue,
} from "./types";

interface BackgroundDocumentationProps {
  /** Background component (e.g. BackgroundTopo). */
  background: ComponentType<BackgroundProps>;

  /** Name used only to generate the example code. */
  backgroundName?: string;

  /** Default background values (each background exports its own as `preset`). */
  preset: BackgroundPreset;

  /** Import path displayed in the example code. */
  importFrom?: string;

  /** Text displayed in the "Installation" card. */
  installCode?: string;
  update?: string;
}

const DEFAULT_HEIGHT = 420;
const DEFAULT_TAG = "Abstract background";
const DEFAULT_TITLE = "Your content goes here";
const DEFAULT_TEXT =
  "The background keeps responding to the mouse even when there is text on top.";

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

export default function BackgroundDocumentation({
  background: Background,
  backgroundName = "BackgroundTopo",
  preset,
  importFrom = "@resourcess/resources",
  installCode = "npm install @resourcess/resources",
  update = "npm update @resourcess/resources",
}: BackgroundDocumentationProps) {
  const defaults = useMemo(() => {
    const d: Record<string, UniformValue> = {};
    for (const u of preset.uniforms) d[u.name] = u.value;
    return d;
  }, [preset]);

  const [height, setHeight] = useState<number>(DEFAULT_HEIGHT);
  const [values, setValues] = useState<Record<string, UniformValue>>(defaults);

  const [interactive, setInteractive] = useState(true);
  const [autoMove, setAutoMove] = useState(true);
  const [paused, setPaused] = useState(false);
  const [demo, setDemo] = useState(false);
  const [demoTag, setDemoTag] = useState(DEFAULT_TAG);
  const [demoTitle, setDemoTitle] = useState(DEFAULT_TITLE);
  const [demoText, setDemoText] = useState(DEFAULT_TEXT);
  const [full, setFull] = useState(false);
  const [runKey, setRunKey] = useState(0);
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

  const isDefaultDemo =
    demoTag === DEFAULT_TAG &&
    demoTitle === DEFAULT_TITLE &&
    demoText === DEFAULT_TEXT;

  // Reset the values when the background changes.
  useEffect(() => setValues(defaults), [defaults]);

  // Close full screen mode with Esc.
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

  const shared: BackgroundProps = { values, interactive, autoMove, paused };

  const demoContent = (
    <div className="bg-demo">
      {demoTag && <span className="bg-demo__tag">{demoTag}</span>}
      {demoTitle && <h2>{demoTitle}</h2>}
      {demoText && <p>{demoText}</p>}
    </div>
  );

  /** Import code. */
  const importsCode = `import { ${backgroundName} } from "${importFrom}";

import "${importFrom}/dist/index.css";`;

  /** Component code: only the props changed by the user are included. */
  const componentCode = useMemo(() => {
    const props: string[] = [];

    if (!interactive) props.push("interactive={false}");
    if (!autoMove) props.push("autoMove={false}");
    if (paused) props.push("paused");

    if (changed.length > 0) {
      const lines = changed
        .map((u) => `      ${u.name}: ${literal(values[u.name])},`)
        .join("\n");
      props.push(`values={{\n${lines}\n    }}`);
    }

    const open =
      props.length === 0
        ? `<${backgroundName}`
        : `<${backgroundName}\n    ${props.join("\n    ")}\n  `;

    // Escape { } < > so the generated JSX is valid.
    const esc = (s: string) => s.replace(/[{}<>]/g, (c) => `{"${c}"}`);
    const inner = [
      demoTag && `    <span>${esc(demoTag)}</span>`,
      demoTitle && `    <h1>${esc(demoTitle)}</h1>`,
      demoText && `    <p>${esc(demoText)}</p>`,
    ]
      .filter(Boolean)
      .join("\n");

    const body =
      demo && inner
        ? `${open}>\n${inner}\n  </${backgroundName}>`
        : `${open}${props.length === 0 ? " />" : "/>"}`;

    return `// The container needs a height: the background occupies 100% of it.\n<div style={{ position: "relative", height: ${height} }}>\n  ${body}\n</div>`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    backgroundName,
    height,
    interactive,
    autoMove,
    paused,
    demo,
    demoTag,
    demoTitle,
    demoText,
    values,
    preset,
  ]);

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
      "interactive  background responds to the mouse / touch (default true)",
      "autoMove     when the mouse is not over it, an invisible cursor moves automatically (default true)",
      "paused       freezes the animation",
      "fixed        covers the entire window, behind the page content",
      "children     content rendered on top of the background",
      "values       overrides parameters by name",
      "className    additional container class",
      "style        container styles",
    ].join("\n");
  }, [preset]);

  const interactionCode = useMemo(
    () => `// Mouse: the background follows the pointer while it is over it.
// Holding the click: stronger effect (higher hill, tighter swirl…).
// Fast movement: increases the "energy" and some colors glow brighter.
// Mobile: works with touch.

// Moves automatically without responding to the mouse (useful for decorative backgrounds):
<${backgroundName} interactive={false} />

// Responds to the mouse but stays still when you are not interacting with it:
<${backgroundName} autoMove={false} />`,
    [backgroundName],
  );

  const pageCode = useMemo(
    () => `// Full-page background, behind all content
// (remove the background color from <body> so it can be seen)
<${backgroundName} fixed />

<main style={{ position: "relative" }}>
  <h1>My website</h1>
</main>`,
    [backgroundName],
  );

  const fullCode = useMemo(
    () => `// Full-screen overlay above everything
{open && (
  <${backgroundName}
    fixed
    style={{ zIndex: 9999, pointerEvents: "auto" }}
  />
)}`,
    [backgroundName],
  );

  const tailwindCode = useMemo(
    () => `// Tailwind CSS
<div className="relative h-[420px] w-full overflow-hidden rounded-2xl">
  <${backgroundName} />
</div>`,
    [backgroundName],
  );

  const cssCode = useMemo(
    () => `// JSX
<section className="hero">
  <${backgroundName}>
    <h1>Title</h1>
  </${backgroundName}>
</section>

// CSS
.hero {
  position: relative;
  height: 60vh;
  min-height: 320px;
}

@media (max-width: 768px) {
  .hero {
    height: 50vh;
  }
}`,
    [backgroundName],
  );

  /** Copy code to the clipboard. */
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
          <span>Preview · move your mouse</span>
          <button onClick={() => setFull(true)}>Full screen</button>
        </div>

        <div className="bg-stage" style={{ height }}>
          <Background key={runKey} {...shared}>
            {demo ? demoContent : null}
          </Background>
        </div>
      </div>

      {/* FULL SCREEN */}
      {full &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <Background
              fixed
              style={{ zIndex: 9999, pointerEvents: "auto" }}
              {...shared}
            >
              {demo ? demoContent : null}
            </Background>
            <button className="bg-close" onClick={() => setFull(false)}>
              Close · Esc
            </button>
          </>,
          document.body,
        )}

      {/* HEIGHT */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Height</h3>
          <span>{height}px</span>
        </div>

        <input
          type="range"
          min="200"
          max="720"
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
        />
      </div>

      {/* INTERACTION */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Interaction</h3>
          <span>
            {interactive
              ? autoMove
                ? "Mouse + auto"
                : "Mouse"
              : autoMove
                ? "Auto"
                : "Static"}
          </span>
        </div>

        <div className="mp-buttons">
          <button
            className={`mp-toggle${interactive ? " active" : ""}`}
            onClick={() => setInteractive((v) => !v)}
          >
            Mouse
          </button>
          <button
            className={`mp-toggle${autoMove ? " active" : ""}`}
            onClick={() => setAutoMove((v) => !v)}
          >
            Auto move
          </button>
          <button
            className={`mp-toggle${demo ? " active" : ""}`}
            onClick={() => setDemo((v) => !v)}
          >
            Demo text
          </button>
        </div>

        <div className="mp-buttons">
          <button onClick={() => setPaused((p) => !p)}>
            {paused ? "Play" : "Pause"}
          </button>
          <button onClick={() => setRunKey((k) => k + 1)}>Restart</button>
        </div>
      </div>

      {/* DEMO TEXT */}
      <div className="mp-control">
        <div className="mp-control-title">
          <h3>Demo text</h3>
          <span>{!demo ? "Off" : isDefaultDemo ? "Default" : "Custom"}</span>
        </div>

        <label className="bg-field">
          Tag
          <input
            type="text"
            value={demoTag}
            maxLength={40}
            onChange={(e) => {
              setDemoTag(e.target.value);
              setDemo(true);
            }}
          />
        </label>

        <label className="bg-field">
          Title
          <input
            type="text"
            value={demoTitle}
            maxLength={60}
            onChange={(e) => {
              setDemoTitle(e.target.value);
              setDemo(true);
            }}
          />
        </label>

        <label className="bg-field">
          Text
          <textarea
            rows={3}
            value={demoText}
            maxLength={160}
            onChange={(e) => {
              setDemoText(e.target.value);
              setDemo(true);
            }}
          />
        </label>

        <div className="mp-buttons">
          <button
            className={`mp-toggle${demo ? " active" : ""}`}
            onClick={() => setDemo((v) => !v)}
          >
            Show text
          </button>
          <button
            disabled={isDefaultDemo}
            onClick={() => {
              setDemoTag(DEFAULT_TAG);
              setDemoTitle(DEFAULT_TITLE);
              setDemoText(DEFAULT_TEXT);
            }}
          >
            Original
          </button>
        </div>
      </div>

      {/* BACKGROUND PARAMETERS */}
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
          <button onClick={() => copyCode(update)}>Copy</button>
        </div>
        <pre>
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

      {/* INTERACTION */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Interaction</span>
          <button onClick={() => copyCode(interactionCode)}>Copy</button>
        </div>
        <pre>
          <code>{interactionCode}</code>
        </pre>
      </div>

      {/* PAGE BACKGROUND */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Page background</span>
          <button onClick={() => copyCode(pageCode)}>Copy</button>
        </div>
        <pre>
          <code>{pageCode}</code>
        </pre>
      </div>

      {/* FULL SCREEN */}
      <div className="mp-card">
        <div className="mp-header">
          <span>Full screen</span>
          <button onClick={() => copyCode(fullCode)}>Copy</button>
        </div>
        <pre>
          <code>{fullCode}</code>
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
            The background occupies <strong>100%</strong> of its container's
            width and height, so its size is determined by the container (for
            example, <strong>{"height: 420"}</strong> or <strong>60vh</strong>).
            On very large screens, the resolution is slightly reduced to
            maintain smooth performance, and it only renders while visible.
          </p>
        </div>

        <div className="mp-example">
          <div className="mp-header">
            <span>Tailwind CSS</span>
            <button onClick={() => copyCode(tailwindCode)}>Copy</button>
          </div>
          <pre>
            <code>{tailwindCode}</code>
          </pre>
        </div>

        <div className="mp-example">
          <div className="mp-header">
            <span>CSS + Media Queries</span>
            <button onClick={() => copyCode(cssCode)}>Copy</button>
          </div>
          <pre>
            <code>{cssCode}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
