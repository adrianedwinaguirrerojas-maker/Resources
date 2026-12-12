"use client";

import { useMemo, useState, type ComponentType, type SVGProps } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./styles/socialIconDocumentation.css";
import GlowSvg from "./GlowSvg";

interface SocialIconDocumentationProps {
  /** Social media icon component (e.g., SocialInstagram). */
  icon: ComponentType<SVGProps<SVGSVGElement>>;

  /**
   * Name used only to generate the example code.
   * Example: "SocialInstagram" -> <SocialInstagram />
   */
  iconName?: string;
}

const DEFAULT_SIZE = 96;

export default function SocialIconDocumentation({
  icon: Icon,
  iconName = "SocialIcon",
}: SocialIconDocumentationProps) {
  const [size, setSize] = useState<number>(DEFAULT_SIZE);

  /** Glow: off by default. The user turns it on with the button. */
  const [glow, setGlow] = useState<boolean>(false);

  /** Color chosen by the user (null = automatic, the icon's own color). */
  const [customColor, setCustomColor] = useState<string | null>(null);

  /** Automatic color detected by the glow. */
  const [autoColor, setAutoColor] = useState<string>("#8b5cf6");

  /** Glow intensity: 1 = normal. */
  const [intensity, setIntensity] = useState<number>(1);

  /** Pulse: off by default. When enabled, the glow "breathes". */
  const [pulse, setPulse] = useState<boolean>(false);

  const glowColor = customColor ?? autoColor;

  /** Import code. */
  const importsCode = useMemo(() => {
    const css = `import "@resourcess/resources/dist/index.css";\n\n`;

    return glow
      ? `${css}import { GlowSvg, ${iconName} } from "@resourcess/resources";`
      : `${css}import { ${iconName} } from "@resourcess/resources";`;
  }, [iconName, glow]);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(
        ".si-card, .si-control, .si-responsive-info, .si-example",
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
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "all",
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);
  /** Component code based on the selected size. */
  const componentCode = useMemo(() => {
    const icon = `<${iconName} width={${size}} height={${size}} />`;

    // Without glow: just the icon
    if (!glow) return icon;

    // With glow: only props the user changed are written
    const props = ["enabled", `size={${size}}`];

    if (customColor) props.push(`color="${customColor}"`);
    if (intensity !== 1) props.push(`intensity={${+intensity.toFixed(1)}}`);
    if (pulse) props.push("pulse");

    return `<GlowSvg
  ${props.join("\n  ")}
>
  ${icon}
</GlowSvg>`;
  }, [iconName, size, glow, customColor, intensity, pulse]);

  /** Tailwind example. */
  const tailwindCode = useMemo(
    () => `// Tailwind CSS
<div className="w-full max-w-[64px] aspect-square mx-auto">
  <${iconName} className="w-full h-full" />
</div>`,
    [iconName],
  );

  /** CSS + media queries example. */
  const cssCode = useMemo(
    () => `// JSX
<div className="social-icon-container">
  <${iconName} width="100%" height="100%" />
</div>

// CSS
.social-icon-container {
  width: 90%;
  max-width: 64px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .social-icon-container {
    width: 100%;
    max-width: 48px;
  }
}`,
    [iconName],
  );

  /** vw example. */
  const vwCode = useMemo(
    () => `<${iconName} width="6vw" height="6vw" />`,
    [iconName],
  );

  /** Copy code to clipboard. */
  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.error("Could not copy the code");
    }
  };

  return (
    <section ref={sectionRef} className="si-documentation">
      {/* PREVIEW */}
      <div className="si-card">
        <div className="si-header">
          <span>Preview</span>
        </div>

        <div className="si-preview">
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
      </div>

      {/* SIZE */}
      <div className="si-control">
        <div className="si-control-title">
          <h3>Size</h3>
          <span>{size}px</span>
        </div>

        <input
          type="range"
          min="16"
          max="400"
          value={size}
          onChange={(event) => setSize(Number(event.target.value))}
        />
      </div>

      {/* GLOW */}
      <div className="si-control">
        <div className="si-control-title">
          <h3>Glow</h3>
          <span>{glow ? "On" : "Off"}</span>
        </div>

        <div className="si-buttons">
          <button
            className={glow ? "active" : ""}
            onClick={() => setGlow((value) => !value)}
          >
            Glow effect
          </button>

          {glow && (
            <>
              <button
                className={pulse ? "active si-toggle" : "si-toggle"}
                onClick={() => setPulse((value) => !value)}
              >
                Pulse
              </button>

              <label className="si-color">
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
        <div className="si-control">
          <div className="si-control-title">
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
      <div className="si-card">
        <div className="si-header">
          <span>Installation</span>

          <button onClick={() => copyCode("npm install @resourcess/resources")}>
            Copy
          </button>
        </div>

        <pre>
          <code>npm install @resourcess/resources</code>
        </pre>
      </div>

      <div className="si-card">
        <div className="si-header">
          <span>Update</span>

          <button onClick={() => copyCode("npm update @resourcess/resources")}>
            Copy
          </button>
        </div>

        <pre>
          <code>npm update @resourcess/resources</code>
        </pre>
      </div>

      {/* USAGE - IMPORTS */}
      <div className="si-card">
        <div className="si-header">
          <span>Usage</span>

          <button onClick={() => copyCode(importsCode)}>Copy Imports</button>
        </div>

        <pre>
          <code>{importsCode}</code>
        </pre>
      </div>

      {/* USAGE - COMPONENT */}
      <div className="si-card">
        <div className="si-header">
          <span>Component</span>

          <button onClick={() => copyCode(componentCode)}>
            Copy Component
          </button>
        </div>

        <pre>
          <code>{componentCode}</code>
        </pre>
      </div>

      {/* RESPONSIVE */}
      <div className="si-card si-responsive">
        <div className="si-header">
          <span>Responsive</span>
        </div>

        <div className="si-responsive-info">
          <h3>Responsive Sizes</h3>

          <p>
            Social media icons accept numeric values and CSS values such as{" "}
            <strong>100%</strong>, <strong>6vw</strong>, <strong>5vh</strong>,
            and <strong>64px</strong>.
          </p>
        </div>

        {/* TAILWIND */}
        <div className="si-example">
          <div className="si-header">
            <span>Tailwind CSS</span>
            <button onClick={() => copyCode(tailwindCode)}>Copy</button>
          </div>

          <pre>
            <code>{tailwindCode}</code>
          </pre>
        </div>

        {/* CSS + MEDIA QUERIES */}
        <div className="si-example">
          <div className="si-header">
            <span>CSS + Media Queries</span>
            <button onClick={() => copyCode(cssCode)}>Copy</button>
          </div>

          <pre>
            <code>{cssCode}</code>
          </pre>
        </div>

        {/* VW */}
        <div className="si-example">
          <div className="si-header">
            <span>Option 2: Using vw</span>
            <button onClick={() => copyCode(vwCode)}>Copy</button>
          </div>

          <pre>
            <code>{vwCode}</code>
          </pre>

          <p className="si-description">
            <strong>vw</strong> uses the screen width as a reference for the
            size.
          </p>
        </div>
      </div>
    </section>
  );
}
