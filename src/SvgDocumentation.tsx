"use client";

import { useMemo, useState, type ComponentType } from "react";

import AnimatedSvg from "./AnimatedSvg";
import SvgWrapper from "./SvgWrapper";
import GlowSvg from "./GlowSvg";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./styles/styleD.css";

type Shape = "rectangle" | "square" | "circle";

type Format = "1x1" | "4x3";

type SizeValue = number | string;

const ANIMATIONS = [
  "none",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
  "twenty",
  "twentyOne",
  "twentyTwo",
  "twentyThree",
  "twentyFour",
] as const;

type Animation = (typeof ANIMATIONS)[number];

interface SvgDocumentationProps {
  /** Flag component in square format (viewBox 1:1) */
  svg1x1: ComponentType;

  /** Flag component in rectangular format (viewBox 4:3) */
  svg4x3: ComponentType;

  /**
   * Base name used only to generate the code snippet.
   * Example: "FlagFrance" -> FlagFrance1x1 / FlagFrance4x3
   */
  svgName?: string;
}

const ASPECT_RATIO: Record<Format, number> = {
  "1x1": 1,
  "4x3": 4 / 3,
};

const DEFAULT_WIDTH = 247;

export default function SvgDocumentation({
  svg1x1: Svg1x1,
  svg4x3: Svg4x3,
  svgName = "Flag",
}: SvgDocumentationProps) {
  const [shape, setShape] = useState<Shape>("rectangle");

  const [width, setWidth] = useState<SizeValue>(DEFAULT_WIDTH);

  const [height, setHeight] = useState<SizeValue>(() =>
    Math.round(DEFAULT_WIDTH / ASPECT_RATIO["4x3"]),
  );

  const [borderRadius, setBorderRadius] = useState<number | string>(10);

  const [animation, setAnimation] = useState<Animation>("none");

  /** Glow: apagado por defecto. El usuario lo enciende con el botón. */
  const [glow, setGlow] = useState<boolean>(false);

  /** Color elegido por el usuario (null = automático, el de la bandera). */
  const [customColor, setCustomColor] = useState<string | null>(null);

  /** Color automático que detectó el glow. */
  const [autoColor, setAutoColor] = useState<string>("#1e3a8a");

  /** Intensidad del glow: 1 = normal. */
  const [intensity, setIntensity] = useState<number>(1);

  /** Pulso: apagado por defecto. Si se enciende, el brillo "respira". */
  const [pulse, setPulse] = useState<boolean>(false);

  const glowColor = customColor ?? autoColor;
const sectionRef = useRef<HTMLElement>(null);

useEffect(() => {
  const section = sectionRef.current;
  if (!section) return;

  const ctx = gsap.context(() => {
    const cards = gsap.utils.toArray<HTMLElement>(
      ".doc-card, .doc-accordion, .doc-section-heading, .doc-footer",
    );

    gsap.fromTo(
      cards,
      {
        autoAlpha: 0,
        y: 18,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "all",
      },
    );
  }, section);

  return () => ctx.revert();
}, []);
  /**
   * Tamaño de referencia para el glow. Una bandera es más grande que un
   * ícono, así que se reduce un poco para que el resplandor no sea exagerado.
   */
  const glowSize =
    (typeof width === "number" ? width : DEFAULT_WIDTH) * 0.6;

  /**
   * The format depends automatically on the selected shape:
   *
   * Rectangle -> 4x3
   * Square    -> 1x1
   * Circle    -> 1x1
   */
  const format: Format = shape === "rectangle" ? "4x3" : "1x1";

  /** Active component based on the selected shape and format. */
  const SvgComponent = format === "1x1" ? Svg1x1 : Svg4x3;

  /** Component name used in generated code. */
  const componentName = `${svgName}${format}`;

  /**
   * Automatically calculates the height.
   */
  const recalcHeight = (newWidth: number, currentShape: Shape) => {
    if (currentShape === "square" || currentShape === "circle") {
      return newWidth;
    }

    return Math.round(newWidth / ASPECT_RATIO["4x3"]);
  };

  /**
   * Import code.
   */
  const importsCode = useMemo(() => {
    const glowImport = glow ? "  GlowSvg,\n" : "";

    return `import "@resourcess/resources/dist/index.css";

import {
  AnimatedSvg,
  SvgWrapper,
${glowImport}  ${componentName},
} from "@resourcess/resources";`;
  }, [componentName, glow]);

  /**
   * Component code.
   */
  const componentCode = useMemo(() => {
    const radius =
      typeof borderRadius === "number"
        ? `{${borderRadius}}`
        : `"${borderRadius}"`;

    const widthValue = typeof width === "number" ? `{${width}}` : `"${width}"`;

    const heightValue =
      typeof height === "number" ? `{${height}}` : `"${height}"`;

    const svgCode = `<AnimatedSvg animation="${animation}">
  <SvgWrapper
    shape="${shape}"
    width=${widthValue}
    height=${heightValue}
    borderRadius=${radius}
  >
    <${componentName} />
  </SvgWrapper>
</AnimatedSvg>`;

    // Sin glow: solo la bandera
    if (!glow) return svgCode;

    // Con glow: solo se escriben las props que el usuario cambió
    const props = [
      "enabled",
      'target="container"',
      `size={${Math.round(glowSize)}}`,
    ];

    if (customColor) props.push(`color="${customColor}"`);
    if (intensity !== 1) props.push(`intensity={${+intensity.toFixed(1)}}`);
    if (pulse) props.push("pulse");

    const inner = svgCode
      .split("\n")
      .map((line) => `  ${line}`)
      .join("\n");

    return `<GlowSvg
  ${props.join("\n  ")}
>
${inner}
</GlowSvg>`;
  }, [
    shape,
    width,
    height,
    borderRadius,
    animation,
    componentName,
    glow,
    customColor,
    intensity,
    pulse,
    glowSize,
  ]);

  /** Tailwind example. */
  const tailwindCode = useMemo(
    () => `// Tailwind CSS
<div className="w-full max-w-xs aspect-[4/3] mx-auto">
  <AnimatedSvg animation="two">
    <SvgWrapper
      shape="rectangle"
      width="100%"
      height="100%"
      borderRadius={10}
    >
      <${svgName}4x3 />
    </SvgWrapper>
  </AnimatedSvg>
</div>`,
    [svgName],
  );

  /** CSS + media queries example. */
  const cssCode = useMemo(
    () => `// JSX
<div className="flag-container">
  <AnimatedSvg animation="two">
    <SvgWrapper
      shape="rectangle"
      borderRadius={10}
      width="100%"
      height="100%"
    >
      <${svgName}4x3 />
    </SvgWrapper>
  </AnimatedSvg>
</div>

// CSS
.flag-container {
  width: 90%;
  max-width: 300px;
  aspect-ratio: 4 / 3;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .flag-container {
    width: 100%;
    max-width: 250px;
  }
}`,
    [svgName],
  );

  /** vw example. */
  const vwCode = `<SvgWrapper
  shape="rectangle"
  width="30vw"
  height="30vw"
  borderRadius={10}
>`;

  /**
   * Copy code to clipboard.
   */
  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.error("Failed to copy the code");
    }
  };

  /**
   * Change the shape.
   */
  const handleShapeChange = (value: Shape) => {
    setShape(value);

    const numericWidth = typeof width === "number" ? width : DEFAULT_WIDTH;

    setWidth(numericWidth);

    if (value === "rectangle") {
      setHeight(recalcHeight(numericWidth, "rectangle"));
      setBorderRadius(10);
    }

    if (value === "square") {
      setHeight(numericWidth);
      setBorderRadius(0);
    }

    if (value === "circle") {
      setHeight(numericWidth);
      setBorderRadius("50%");
    }
  };

  /**
   * Change size from the slider.
   */
  const handleSizeChange = (value: number) => {
    setWidth(value);

    setHeight(recalcHeight(value, shape));
  };


  return (
    <section ref={sectionRef} className="flag-documentation">
      {/* PREVIEW */}
      <div className="doc-card preview-card">
        <div className="doc-header">
          <div className="doc-heading">
            <span>Preview</span>
            <p>Live component preview</p>
          </div>
          <span className="doc-status">
            <i />
            Live
          </span>
        </div>

        <div className="flag-preview">
          <GlowSvg
            enabled={glow}
            target="container"
            color={customColor ?? undefined}
            size={glowSize}
            intensity={intensity}
            pulse={pulse}
            onColorDetected={setAutoColor}
          >
            <AnimatedSvg animation={animation}>
              <SvgWrapper
                shape={shape}
                width={width}
                height={height}
                borderRadius={borderRadius}
              >
                <SvgComponent />
              </SvgWrapper>
            </AnimatedSvg>
          </GlowSvg>
        </div>

        <div className="preview-meta">
          <span>{componentName}</span>
          <span>{shape} · {format}</span>
          <span>{animation === "none" ? "No animation" : `Animation ${animation}`}</span>
        </div>
      </div>

      {/* CUSTOMIZATION ACCORDION */}
      <details className="doc-accordion" open>
        <summary className="doc-accordion-heading">
          <span className="accordion-index">01</span>
          <span className="accordion-heading-copy">
            <strong>Customization</strong>
            <small>Adjust the appearance and behavior of your SVG</small>
          </span>
          <span className="accordion-chevron" aria-hidden="true" />
        </summary>

        <div className="doc-accordion-content">
          <p className="accordion-intro">
            Open a section to adjust each property.
          </p>

          {/* ANIMATION */}
          <details className="doc-accordion-item" open>
            <summary>
              <span className="control-summary-icon">A</span>
              <span className="control-summary-copy">
                <strong>Select animation</strong>
                <small>Choose an effect for your SVG</small>
              </span>
              <span className="control-current">
                {animation === "none"
                  ? "None"
                  : animation.charAt(0).toUpperCase() + animation.slice(1)}
              </span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>

            <div className="doc-accordion-item-content">
              <div className="doc-animation-grid">
                {ANIMATIONS.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={animation === item ? "active" : ""}
                    aria-pressed={animation === item}
                    onClick={() => setAnimation(item)}
                  >
                    {item === "none"
                      ? "None"
                      : item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
              <p className="control-hint">
                Choose an animation to preview its effect.
              </p>
            </div>
          </details>

          {/* SHAPE */}
          <details className="doc-accordion-item">
            <summary>
              <span className="control-summary-icon">S</span>
              <span className="control-summary-copy">
                <strong>Shape</strong>
                <small>Choose the SVG proportions</small>
              </span>
              <span className="control-current">
                {shape.charAt(0).toUpperCase() + shape.slice(1)}
              </span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>

            <div className="doc-accordion-item-content">
              <div className="doc-buttons">
                <button
                  type="button"
                  className={shape === "rectangle" ? "active" : ""}
                  aria-pressed={shape === "rectangle"}
                  onClick={() => handleShapeChange("rectangle")}
                >
                  Rectangle
                </button>
                <button
                  type="button"
                  className={shape === "square" ? "active" : ""}
                  aria-pressed={shape === "square"}
                  onClick={() => handleShapeChange("square")}
                >
                  Square
                </button>
                <button
                  type="button"
                  className={shape === "circle" ? "active" : ""}
                  aria-pressed={shape === "circle"}
                  onClick={() => handleShapeChange("circle")}
                >
                  Circle
                </button>
              </div>
              <p className="control-hint">
                Rectangle uses a 4:3 ratio. Square and circle use a 1:1 ratio.
              </p>
            </div>
          </details>

          {/* WIDTH */}
          <details className="doc-accordion-item">
            <summary>
              <span className="control-summary-icon">↔</span>
              <span className="control-summary-copy">
                <strong>Width</strong>
                <small>Adjust the component width</small>
              </span>
              <span className="control-current">
                {typeof width === "number" ? `${width}px` : width}
              </span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>

            <div className="doc-accordion-item-content">
              <div className="doc-control-title">
                <label htmlFor="svg-doc-width">Width</label>
                <span>{typeof width === "number" ? `${width}px` : width}</span>
              </div>
              <input
                id="svg-doc-width"
                type="range"
                min="50"
                max="600"
                value={typeof width === "number" ? width : DEFAULT_WIDTH}
                onChange={(event) =>
                  handleSizeChange(Number(event.target.value))
                }
              />
              <div className="range-labels">
                <span>50px</span>
                <span>600px</span>
              </div>
            </div>
          </details>

          {/* BORDER RADIUS */}
          <details className="doc-accordion-item">
            <summary>
              <span className="control-summary-icon">◩</span>
              <span className="control-summary-copy">
                <strong>Border radius</strong>
                <small>Round the corners of your SVG</small>
              </span>
              <span className="control-current">
                {typeof borderRadius === "number"
                  ? `${borderRadius}px`
                  : borderRadius}
              </span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>

            <div className="doc-accordion-item-content">
              <div className="doc-control-title">
                <label htmlFor="svg-doc-radius">Border radius</label>
                <span>
                  {typeof borderRadius === "number"
                    ? `${borderRadius}px`
                    : borderRadius}
                </span>
              </div>
              <input
                id="svg-doc-radius"
                type="range"
                min="0"
                max="100"
                value={borderRadius === "50%" ? 100 : Number(borderRadius)}
                disabled={shape === "circle"}
                onChange={(event) =>
                  setBorderRadius(Number(event.target.value))
                }
              />
              <p className="control-hint">
                {shape === "circle"
                  ? "Border radius is disabled when the circle shape is selected."
                  : "Move the slider to round the corners."}
              </p>
            </div>
          </details>

          {/* GLOW */}
          <details className="doc-accordion-item">
            <summary>
              <span className="control-summary-icon">✧</span>
              <span className="control-summary-copy">
                <strong>Glow effect</strong>
                <small>Apply a glowing effect to the SVG</small>
              </span>
              <span className={`control-current ${glow ? "is-enabled" : ""}`}>
                {glow ? "Enabled" : "Disabled"}
              </span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>

            <div className="doc-accordion-item-content">
              <button
                type="button"
                className={`doc-primary-toggle ${glow ? "active" : ""}`}
                aria-pressed={glow}
                onClick={() => setGlow((value) => !value)}
              >
                <span className="toggle-indicator" />
                {glow ? "Disable glow" : "Enable glow"}
              </button>

              {glow && (
                <div className="glow-options">
                  <button
                    type="button"
                    className={`doc-secondary-toggle ${pulse ? "active" : ""}`}
                    aria-pressed={pulse}
                    onClick={() => setPulse((value) => !value)}
                  >
                    {pulse ? "Pulse enabled" : "Enable pulse"}
                  </button>

                  <label className="doc-color">
                    <span className="color-picker-swatch">
                      <input
                        type="color"
                        value={glowColor}
                        aria-label="Choose glow color"
                        onChange={(event) =>
                          setCustomColor(event.target.value)
                        }
                      />
                    </span>
                    <span className="color-picker-copy">
                      <strong>Glow color</strong>
                      <small>{glowColor.toUpperCase()}</small>
                    </span>
                  </label>

                  <button
                    type="button"
                    className="doc-secondary-toggle"
                    disabled={customColor === null}
                    onClick={() => setCustomColor(null)}
                  >
                    Use automatic color
                  </button>

                  <div className="glow-intensity">
                    <div className="doc-control-title">
                      <label htmlFor="svg-doc-intensity">Intensity</label>
                      <span>{intensity.toFixed(1)}x</span>
                    </div>
                    <input
                      id="svg-doc-intensity"
                      type="range"
                      min="0.2"
                      max="2"
                      step="0.1"
                      value={intensity}
                      onChange={(event) =>
                        setIntensity(Number(event.target.value))
                      }
                    />
                    <div className="range-labels">
                      <span>0.2x</span>
                      <span>2.0x</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </details>
        </div>
      </details>

      {/* GETTING STARTED */}
      <section className="doc-section">
        <div className="doc-section-heading">
          <span className="section-eyebrow">02 / GETTING STARTED</span>
          <h2>Code examples</h2>
          <p>Copy the code and use the component in your project.</p>
        </div>

        {/* INSTALLATION */}
        <div className="doc-card">
          <div className="doc-header">
            <div className="doc-heading">
              <span>Installation</span>
              <p>Install the package</p>
            </div>
            <button
              type="button"
              onClick={() => copyCode("npm install @resourcess/resources")}
            >
              Copy
            </button>
          </div>
          <pre>
            <code>npm install @resourcess/resources</code>
          </pre>
        </div>

        <div className="doc-card">
          <div className="doc-header">
            <div className="doc-heading">
              <span>Update</span>
              <p>Update the package</p>
            </div>
            <button
              type="button"
              onClick={() => copyCode("npm update @resourcess/resources")}
            >
              Copy
            </button>
          </div>
          <pre>
            <code>npm update @resourcess/resources</code>
          </pre>
        </div>

        {/* IMPORTS */}
        <div className="doc-card">
          <div className="doc-header">
            <div className="doc-heading">
              <span>Usage / Imports</span>
              <p>Import the components you need</p>
            </div>
            <button type="button" onClick={() => copyCode(importsCode)}>
              Copy imports
            </button>
          </div>
          <pre>
            <code>{importsCode}</code>
          </pre>
        </div>

        {/* COMPONENT */}
        <div className="doc-card">
          <div className="doc-header">
            <div className="doc-heading">
              <span>Component</span>
              <p>Generated from your current settings</p>
            </div>
            <button type="button" onClick={() => copyCode(componentCode)}>
              Copy component
            </button>
          </div>
          <pre>
            <code>{componentCode}</code>
          </pre>
        </div>
      </section>

      {/* RESPONSIVE DESIGN ACCORDION */}
      <details className="doc-accordion responsive-accordion">
        <summary className="doc-accordion-heading">
          <span className="accordion-index">03</span>
          <span className="accordion-heading-copy">
            <strong>Responsive design</strong>
            <small>Examples for different screen sizes</small>
          </span>
          <span className="accordion-chevron" aria-hidden="true" />
        </summary>

        <div className="doc-accordion-content">
          <div className="responsive-info">
            <h3>Responsive examples</h3>
            <p>
              Choose a technique to make the SVG adapt to different screen
              sizes. SvgWrapper supports numeric values and CSS sizes such as{" "}
              <strong>100%</strong>, <strong>30vw</strong>, <strong>50vh</strong>{" "}
              and <strong>300px</strong>.
            </p>
          </div>

          {/* TAILWIND */}
          <details className="responsive-example" open>
            <summary>
              <span className="responsive-example-number">01</span>
              <span className="responsive-summary-copy">
                <strong>Tailwind CSS</strong>
                <small>Responsive width and aspect ratio utilities</small>
              </span>
              <span className="responsive-copy-action">View code</span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>
            <div className="responsive-code">
              <div className="responsive-code-toolbar">
                <span>JSX / TSX</span>
                <button type="button" onClick={() => copyCode(tailwindCode)}>
                  Copy code
                </button>
              </div>
              <pre>
                <code>{tailwindCode}</code>
              </pre>
            </div>
          </details>

          {/* CSS MEDIA QUERIES */}
          <details className="responsive-example">
            <summary>
              <span className="responsive-example-number">02</span>
              <span className="responsive-summary-copy">
                <strong>CSS + Media Queries</strong>
                <small>Adapt the component to mobile and desktop</small>
              </span>
              <span className="responsive-copy-action">View code</span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>
            <div className="responsive-code">
              <div className="responsive-code-toolbar">
                <span>JSX + CSS</span>
                <button type="button" onClick={() => copyCode(cssCode)}>
                  Copy code
                </button>
              </div>
              <pre>
                <code>{cssCode}</code>
              </pre>
            </div>
          </details>

          {/* VIEWPORT WIDTH */}
          <details className="responsive-example">
            <summary>
              <span className="responsive-example-number">03</span>
              <span className="responsive-summary-copy">
                <strong>Viewport width (vw)</strong>
                <small>Size the component relative to the viewport</small>
              </span>
              <span className="responsive-copy-action">View code</span>
              <span className="accordion-chevron" aria-hidden="true" />
            </summary>
            <div className="responsive-code">
              <div className="responsive-code-toolbar">
                <span>JSX / TSX</span>
                <button type="button" onClick={() => copyCode(vwCode)}>
                  Copy code
                </button>
              </div>
              <pre>
                <code>{vwCode}</code>
              </pre>
              <p className="responsive-description">
                <strong>vw</strong> uses the viewport width as a reference for
                responsive sizing.
              </p>
            </div>
          </details>
        </div>
      </details>

      <footer className="doc-footer">
        <span className="footer-mark">P</span>
        <span>
          <strong>{svgName}</strong>
          <small>Built with page</small>
        </span>
        <span className="footer-version">SVG COMPONENT</span>
      </footer>
    </section>
  );

}