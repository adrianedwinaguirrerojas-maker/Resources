"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import gsap from "gsap";

import "./styles/fileIconDocumentation.css";
import GlowSvg from "./GlowSvg";

interface FileIconDocumentationProps {
  /** File icon component. */
  icon: ComponentType<SVGProps<SVGSVGElement>>;

  /** Name used in code examples. */
  iconName?: string;
}

const DEFAULT_SIZE = 128;
const INSTALL_COMMAND = "npm install @resourcess/resources";
const UPDATE_COMMAND = "npm update @resourcess/resources";

export default function FileIconDocumentation({
  icon: Icon,
  iconName = "FileIcon",
}: FileIconDocumentationProps) {
  const rootRef = useRef<HTMLElement>(null);

  const [size, setSize] = useState(DEFAULT_SIZE);
  const [glow, setGlow] = useState(false);
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [autoColor, setAutoColor] = useState("#8b5cf6");
  const [intensity, setIntensity] = useState(1);
  const [pulse, setPulse] = useState(false);

  const glowColor = customColor ?? autoColor;

  // Animate only when the component mounts.
  useEffect(() => {
    const root = rootRef.current;

    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const items = root.querySelectorAll<HTMLElement>(".fi-card, .fi-control");

    const context = gsap.context(() => {
      gsap.fromTo(
        items,
        {
          y: 16,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  const importsCode = useMemo(() => {
    const css = `import "@resourcess/resources/dist/index.css";\n\n`;

    return glow
      ? `${css}import { GlowSvg, ${iconName} } from "@resourcess/resources";`
      : `${css}import { ${iconName} } from "@resourcess/resources";`;
  }, [iconName, glow]);

  const componentCode = useMemo(() => {
    const icon = `<${iconName} width={${size}} height={${size}} />`;

    if (!glow) return icon;

    const props = ["enabled", `size={${size}}`];

    if (customColor) props.push(`color="${customColor}"`);
    if (intensity !== 1) {
      props.push(`intensity={${Number(intensity.toFixed(1))}}`);
    }
    if (pulse) props.push("pulse");

    return `<GlowSvg
  ${props.join("\n  ")}
>
  ${icon}
</GlowSvg>`;
  }, [iconName, size, glow, customColor, intensity, pulse]);

  const tailwindCode = useMemo(
    () => `// Tailwind CSS
<div className="w-full max-w-[120px] aspect-square mx-auto">
  <${iconName} className="w-full h-full" />
</div>`,
    [iconName],
  );

  const cssCode = useMemo(
    () => `// JSX
<div className="file-icon-container">
  <${iconName} width="100%" height="100%" />
</div>

// CSS
.file-icon-container {
  width: 90%;
  max-width: 120px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .file-icon-container {
    width: 100%;
    max-width: 80px;
  }
}`,
    [iconName],
  );

  const vwCode = useMemo(
    () => `<${iconName} width="10vw" height="10vw" />`,
    [iconName],
  );

  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.error("Could not copy the code.");
    }
  };

  return (
    <section className="fi-documentation" ref={rootRef}>
      {/* PREVIEW */}
      <div className="fi-card">
        <div className="fi-header">
          <span>Preview</span>
          <span className="fi-status">
            <span className="fi-status-dot" />
            Live preview
          </span>
        </div>

        <div className="fi-preview">
          <GlowSvg
            enabled={glow}
            color={customColor ?? undefined}
            size={size}
            intensity={intensity}
            pulse={pulse}
            onColorDetected={setAutoColor}
          >
            <Icon width={size} height={size} />
          </GlowSvg>
        </div>

        <div className="fi-preview-footer">
          <span>File icon</span>
          <span>
            {size} × {size}px
          </span>
        </div>
      </div>

      {/* SIZE */}
      <div className="fi-control">
        <div className="fi-control-title">
          <div>
            <span className="fi-eyebrow">01 / Dimensions</span>
            <h3>Size</h3>
          </div>
          <span className="fi-value">{size}px</span>
        </div>

        <input
          aria-label="Icon size"
          type="range"
          min="16"
          max="400"
          value={size}
          onChange={(event) => setSize(Number(event.target.value))}
        />

        <div className="fi-range-labels">
          <span>16px</span>
          <span>400px</span>
        </div>
      </div>

      {/* GLOW */}
      <div className="fi-control">
        <div className="fi-control-title">
          <div>
            <span className="fi-eyebrow">02 / Appearance</span>
            <h3>Glow effect</h3>
          </div>
          <span className={`fi-value ${glow ? "is-active" : ""}`}>
            {glow ? "Enabled" : "Disabled"}
          </span>
        </div>

        <div className="fi-buttons">
          <button
            type="button"
            className={`fi-button-primary ${glow ? "active" : ""}`}
            aria-pressed={glow}
            onClick={() => setGlow((value) => !value)}
          >
            <span className="fi-button-dot" />
            {glow ? "Disable glow" : "Enable glow"}
          </button>

          {glow && (
            <>
              <button
                type="button"
                className={`fi-button-secondary ${pulse ? "active" : ""}`}
                aria-pressed={pulse}
                onClick={() => setPulse((value) => !value)}
              >
                Pulse {pulse ? "On" : "Off"}
              </button>

              <label className="fi-color">
                <input
                  type="color"
                  aria-label="Glow color"
                  value={glowColor}
                  onChange={(event) => setCustomColor(event.target.value)}
                />
                <span>Color</span>
                <code>{glowColor.toUpperCase()}</code>
              </label>

              <button
                type="button"
                className="fi-button-secondary"
                disabled={customColor === null}
                onClick={() => setCustomColor(null)}
              >
                Auto color
              </button>
            </>
          )}
        </div>
      </div>

      {/* INTENSITY */}
      {glow && (
        <div className="fi-control">
          <div className="fi-control-title">
            <div>
              <span className="fi-eyebrow">03 / Effect settings</span>
              <h3>Intensity</h3>
            </div>
            <span className="fi-value">{intensity.toFixed(1)}x</span>
          </div>

          <input
            aria-label="Glow intensity"
            type="range"
            min="0.2"
            max="2"
            step="0.1"
            value={intensity}
            onChange={(event) => setIntensity(Number(event.target.value))}
          />

          <div className="fi-range-labels">
            <span>Subtle</span>
            <span>Strong</span>
          </div>
        </div>
      )}

      {/* INSTALLATION */}
      <div className="fi-card">
        <div className="fi-header">
          <span>Installation</span>
          <button type="button" onClick={() => copyCode(INSTALL_COMMAND)}>
            Copy command
          </button>
        </div>
        <pre>
          <code>{INSTALL_COMMAND}</code>
        </pre>
      </div>

      <div className="fi-card">
        <div className="fi-header">
          <span>Update</span>
          <button type="button" onClick={() => copyCode(UPDATE_COMMAND)}>
            Copy command
          </button>
        </div>
        <pre>
          <code>{UPDATE_COMMAND}</code>
        </pre>
      </div>

      {/* IMPORTS */}
      <div className="fi-card">
        <div className="fi-header">
          <span>Usage / Imports</span>
          <button type="button" onClick={() => copyCode(importsCode)}>
            Copy imports
          </button>
        </div>
        <pre>
          <code>{importsCode}</code>
        </pre>
      </div>

      {/* COMPONENT */}
      <div className="fi-card">
        <div className="fi-header">
          <span>Component</span>
          <button type="button" onClick={() => copyCode(componentCode)}>
            Copy component
          </button>
        </div>
        <pre>
          <code>{componentCode}</code>
        </pre>
      </div>

      {/* RESPONSIVE */}
      <div className="fi-card fi-responsive">
        <div className="fi-header">
          <span>Responsive guide</span>
        </div>

        <div className="fi-responsive-info">
          <span className="fi-eyebrow">04 / Flexible sizing</span>
          <h3>Responsive sizes</h3>
          <p>
            Icons accept numeric sizes and CSS units such as{" "}
            <strong>100%</strong>, <strong>10vw</strong>, <strong>5vh</strong>,
            and <strong>120px</strong>.
          </p>
        </div>

        <div className="fi-example">
          <div className="fi-header">
            <span>Tailwind CSS</span>
            <button type="button" onClick={() => copyCode(tailwindCode)}>
              Copy
            </button>
          </div>
          <pre>
            <code>{tailwindCode}</code>
          </pre>
        </div>

        <div className="fi-example">
          <div className="fi-header">
            <span>CSS + Media Queries</span>
            <button type="button" onClick={() => copyCode(cssCode)}>
              Copy
            </button>
          </div>
          <pre>
            <code>{cssCode}</code>
          </pre>
        </div>

        <div className="fi-example">
          <div className="fi-header">
            <span>Viewport units / VW</span>
            <button type="button" onClick={() => copyCode(vwCode)}>
              Copy
            </button>
          </div>
          <pre>
            <code>{vwCode}</code>
          </pre>
          <p className="fi-description">
            The <strong>vw</strong> unit calculates the size based on the
            browser window width.
          </p>
        </div>
      </div>

      <footer className="fi-footer">
        <span>FILE ICONS</span>
        <span>Built for flexible interfaces.</span>
      </footer>
    </section>
  );
}
