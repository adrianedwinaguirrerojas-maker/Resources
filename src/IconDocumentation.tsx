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

import "./styles/iconDocumentation.css";
import "./styles/iconAnimation.css";
import GlowSvg from "./GlowSvg";
import type { AnimatedIconComponent } from "./icons/animated/registry";

interface IconDocumentationProps {
  /** Icon component (e.g., IconHeartLine, or HeartIcon when animated). */
  icon: ComponentType<SVGProps<SVGSVGElement>> | AnimatedIconComponent;
  iconName?: string;
  animated?: boolean;
  importPath?: string;
  seconds?: number;
}

const DEFAULT_SPEED = 1;
const DEFAULT_SIZE = 96;
const DEFAULT_COLOR = "#ffffff";

const toHex = (n: number) => n.toString(16).padStart(2, "0");

function rgbToHex(value: string): string | null {
  const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return null;

  return `#${toHex(Number(match[1]))}${toHex(Number(match[2]))}${toHex(Number(match[3]))}`;
}

export default function IconDocumentation({
  icon: Icon,
  iconName = "Icon",
  animated = false,
  importPath = "@resourcess/resources",
  seconds = 0.8,
}: IconDocumentationProps) {
  const [size, setSize] = useState<number>(DEFAULT_SIZE);
  const [glow, setGlow] = useState<boolean>(false);
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [autoColor, setAutoColor] = useState<string>(DEFAULT_COLOR);
  const [intensity, setIntensity] = useState<number>(1);
  const [pulse, setPulse] = useState<boolean>(false);

  // All icons start white.
  const [iconColor, setIconColor] = useState<string>(DEFAULT_COLOR);
  const [baseColor, setBaseColor] = useState<string>(DEFAULT_COLOR);

  // Animation controls.
  const [animate, setAnimate] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(DEFAULT_SPEED);
  const [loop, setLoop] = useState<boolean>(false);
  const [once, setOnce] = useState<boolean>(true);
  const [replayKey, setReplayKey] = useState<number>(0);

  const previewRef = useRef<HTMLDivElement>(null);
  const documentationRef = useRef<HTMLElement>(null);

  // Animate documentation cards and controls on mount.
  useEffect(() => {
    const section = documentationRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const elements = section.querySelectorAll(
        ":scope > .ic-card, :scope > .ic-control",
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
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Animate the preview when a different icon is selected.
  useEffect(() => {
    if (animated) return;

    const svg = previewRef.current?.querySelector("svg");
    if (!svg) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const animation = gsap.fromTo(
      svg,
      {
        autoAlpha: 0,
        scale: 0.86,
        rotate: -5,
        transformOrigin: "50% 50%",
      },
      {
        autoAlpha: 1,
        scale: 1,
        rotate: 0,
        duration: 0.65,
        ease: "back.out(1.5)",
        clearProps: "transform,opacity,visibility",
      },
    );

    return () => {
      animation.kill();
    };
  }, [Icon, animated]);

  // Reset to white whenever a different icon is selected.
  useEffect(() => {
    setIconColor(DEFAULT_COLOR);
    setBaseColor(DEFAULT_COLOR);
  }, [Icon]);

  const shownIconColor = iconColor;

  // Explicitly pass white or the selected custom color to every icon.
  const colorProps = animated
    ? { color: iconColor }
    : { color: iconColor, fill: iconColor };

  const glowColor = customColor ?? iconColor ?? autoColor;

  const StaticIcon = Icon as ComponentType<SVGProps<SVGSVGElement>>;
  const AnimatedIcon = Icon as AnimatedIconComponent;

  const mode = !animate ? "Off" : loop ? "Loop" : once ? "Once" : "Hover";

  // Generate import statements.
  const importsCode = useMemo(() => {
    const css = `import "@resourcess/resources/dist/index.css";\n\n`;

    if (animated) {
      const icon = `import { ${iconName} } from "${importPath}";`;

      return glow
        ? `${css}import { GlowSvg } from "${importPath}";\n${icon}`
        : `${css}${icon}`;
    }

    return glow
      ? `${css}import { GlowSvg, ${iconName} } from "@resourcess/resources";`
      : `${css}import { ${iconName} } from "@resourcess/resources";`;
  }, [iconName, glow, animated, importPath]);

  // Generate component usage code.
  const componentCode = useMemo(() => {
    let icon: string;

    if (animated) {
      const iconProps = [
        `size={${size}}`,
        animate ? "animate" : "animate={false}",
        `color="${iconColor}"`,
      ];

      if (speed !== DEFAULT_SPEED) {
        iconProps.push(`speed={${+speed.toFixed(2)}}`);
      }

      if (animate && loop) iconProps.push("loop");
      if (animate && !loop && !once) iconProps.push("once={false}");

      icon = `<${iconName} ${iconProps.join(" ")} />`;
    } else {
      icon = `<${iconName} width={${size}} height={${size}} color="${iconColor}" fill="${iconColor}" />`;
    }

    if (!glow) return icon;

    const props = ["enabled", `size={${size}}`];

    if (customColor) props.push(`color="${customColor}"`);
    if (intensity !== 1) props.push(`intensity={${+intensity.toFixed(1)}}`);
    if (pulse) props.push("pulse");

    return `<GlowSvg
  ${props.join("\n  ")}
>
  ${icon}
</GlowSvg>`;
  }, [
    iconName,
    size,
    iconColor,
    glow,
    customColor,
    intensity,
    pulse,
    animated,
    animate,
    speed,
    loop,
    once,
  ]);

  const propsCode = `animate  boolean  true   Turns the animation on/off (hover included)
speed    number   1      0.5 = half speed, 2 = double speed
loop     boolean  false  Repeats the animation forever (wins over once)
once     boolean  true   Plays the animation once when it mounts
size     number | string  Pixels or any CSS length ("100%", "6vw")
color    string           Icon color (white by default)`;

  const installCode = animated
    ? "npm install @resourcess/resources"
    : "npm install @resourcess/resources";

  const update = "npm update @resourcess/resources";

  // Tailwind CSS responsive example.
  const tailwindCode = useMemo(
    () =>
      animated
        ? `// Tailwind CSS
<div className="w-full max-w-[64px] aspect-square mx-auto">
  <${iconName} size="100%" className="w-full h-full" color="${iconColor}" />
</div>`
        : `// Tailwind CSS
<div className="w-full max-w-[64px] aspect-square mx-auto">
  <${iconName} className="w-full h-full" color="${iconColor}" fill="${iconColor}" />
</div>`,
    [iconName, animated, iconColor],
  );

  // CSS responsive example.
  const cssCode = useMemo(
    () => `// JSX
<div className="icon-container">
  ${
    animated
      ? `<${iconName} size="100%" className="icon-fill" color="${iconColor}" />`
      : `<${iconName} width="100%" height="100%" color="${iconColor}" fill="${iconColor}" />`
  }
</div>

// CSS
.icon-container {
  width: 90%;
  max-width: 64px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .icon-container {
    width: 100%;
    max-width: 48px;
  }
}${
      animated
        ? `

.icon-fill {
  width: 100%;
  height: 100%;
}`
        : ""
    }`,
    [iconName, animated, iconColor],
  );

  // Viewport width example.
  const vwCode = useMemo(
    () =>
      animated
        ? `<${iconName} size="6vw" color="${iconColor}" />`
        : `<${iconName} width="6vw" height="6vw" color="${iconColor}" fill="${iconColor}" />`,
    [iconName, animated, iconColor],
  );

  // Copy code to the clipboard.
  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      console.error("Failed to copy code to the clipboard.");
    }
  };

  return (
    <section className="ic-documentation" ref={documentationRef}>
      {/* PREVIEW */}
      <div className="ic-card">
        <div className="ic-header">
          <span>Preview</span>
        </div>

        <div className="ic-preview" ref={previewRef}>
          <GlowSvg
            enabled={glow}
            color={glowColor}
            size={size}
            intensity={intensity}
            pulse={pulse}
            onColorDetected={setAutoColor}
          >
            {animated ? (
              <AnimatedIcon
                key={replayKey}
                size={size}
                animate={animate}
                speed={speed}
                loop={loop}
                once={once}
                {...colorProps}
              />
            ) : (
              <StaticIcon width={size} height={size} {...colorProps} />
            )}
          </GlowSvg>
        </div>
      </div>

      {/* SIZE */}
      <div className="ic-control">
        <div className="ic-control-title">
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

      {/* ICON COLOR */}
      <div className="ic-control">
        <div className="ic-control-title">
          <h3>Icon Color</h3>
          <span>
            {iconColor.toLowerCase() === DEFAULT_COLOR ? "White" : "Custom"}
          </span>
        </div>

        <div className="ic-buttons">
          <label className="ic-color">
            Color
            <input
              type="color"
              value={shownIconColor}
              onChange={(event) => setIconColor(event.target.value)}
            />
            <span>{shownIconColor.toUpperCase()}</span>
          </label>

          <button
            disabled={iconColor === DEFAULT_COLOR}
            onClick={() => setIconColor(DEFAULT_COLOR)}
          >
            Reset Color
          </button>
        </div>
      </div>

      {/* ANIMATION */}
      {animated && (
        <>
          <div className="ic-control">
            <div className="ic-control-title">
              <h3>Animation</h3>
              <span>{mode}</span>
            </div>

            <div className="ic-buttons">
              <button
                className={animate ? "active" : ""}
                onClick={() => setAnimate((value) => !value)}
              >
                {animate ? "Disable Animation" : "Enable Animation"}
              </button>

              <button
                className={loop ? "active ic-toggle" : "ic-toggle"}
                disabled={!animate}
                onClick={() => {
                  setLoop(!loop);
                  if (!loop) setOnce(false);
                }}
              >
                Loop
              </button>

              <button
                className={once ? "active ic-toggle" : "ic-toggle"}
                disabled={!animate}
                onClick={() => {
                  setOnce(!once);
                  if (!once) setLoop(false);
                }}
              >
                Once
              </button>

              <button
                disabled={!animate}
                onClick={() => setReplayKey((value) => value + 1)}
              >
                Replay
              </button>
            </div>

            <p className="ic-anim-hint">
              {loop
                ? "Repeats forever."
                : once
                  ? "Plays one time when the icon mounts. Hover replays it."
                  : "Plays only when you hover the icon."}
            </p>
          </div>

          <div className="ic-control">
            <div className="ic-control-title">
              <h3>Animation Speed</h3>
              <span>
                {speed.toFixed(2)}x · ~{(seconds / speed).toFixed(1)}s
              </span>
            </div>

            <input
              type="range"
              min="0.25"
              max="3"
              step="0.05"
              value={speed}
              disabled={!animate}
              onChange={(event) => setSpeed(Number(event.target.value))}
            />
          </div>
        </>
      )}

      {/* GLOW */}
      <div className="ic-control">
        <div className="ic-control-title">
          <h3>Glow Effect</h3>
          <span>{glow ? "On" : "Off"}</span>
        </div>

        <div className="ic-buttons">
          <button
            className={glow ? "active" : ""}
            onClick={() => setGlow((value) => !value)}
          >
            {glow ? "Disable Glow" : "Enable Glow"}
          </button>

          {glow && (
            <>
              <button
                className={pulse ? "active ic-toggle" : "ic-toggle"}
                onClick={() => setPulse((value) => !value)}
              >
                Pulse
              </button>

              <label className="ic-color">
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
                Auto Color
              </button>
            </>
          )}
        </div>
      </div>

      {/* INTENSITY */}
      {glow && (
        <div className="ic-control">
          <div className="ic-control-title">
            <h3>Glow Intensity</h3>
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
      <div className="ic-card">
        <div className="ic-header">
          <span>Installation</span>
          <button onClick={() => copyCode(installCode)}>Copy</button>
        </div>

        <pre>
          <code>{installCode}</code>
        </pre>
      </div>

       <div className="ic-card">
        <div className="ic-header">
          <span>Update</span>
          <button onClick={() => copyCode(update)}>Copy</button>
        </div>

        <pre>
          <code>{update}</code>
        </pre>
      </div>

      {/* IMPORTS */}
      <div className="ic-card">
        <div className="ic-header">
          <span>Usage</span>
          <button onClick={() => copyCode(importsCode)}>Copy Imports</button>
        </div>

        <pre>
          <code>{importsCode}</code>
        </pre>
      </div>

      {/* COMPONENT */}
      <div className="ic-card">
        <div className="ic-header">
          <span>Component</span>
          <button onClick={() => copyCode(componentCode)}>
            Copy Component
          </button>
        </div>

        <pre>
          <code>{componentCode}</code>
        </pre>
      </div>

      {/* ANIMATION PROPS */}
      {animated && (
        <div className="ic-card">
          <div className="ic-header">
            <span>Animation Props</span>
            <button onClick={() => copyCode(propsCode)}>Copy</button>
          </div>

          <pre>
            <code>{propsCode}</code>
          </pre>
        </div>
      )}

      {/* RESPONSIVE ACCORDION */}
      <details className="ic-card ic-responsive">
        <summary className="ic-responsive-summary">
          <div className="ic-responsive-heading">
            <span className="ic-responsive-kicker">LAYOUT &amp; SIZING</span>
            <h3>Responsive Design</h3>
            <p>Explore three ways to create flexible icon sizes.</p>
          </div>

          <span className="ic-accordion-icon" aria-hidden="true">
            +
          </span>
        </summary>

        <div className="ic-responsive-content">
          <div className="ic-responsive-info">
            <p>
              Icons support numeric dimensions and CSS values such as{" "}
              <strong>100%</strong>, <strong>6vw</strong>, <strong>5vh</strong>,
              and <strong>64px</strong>. Use <strong>color</strong> and{" "}
              <strong>fill</strong> to customize the icon color.
            </p>
          </div>

          <div className="ic-responsive-grid">
            <div className="ic-example">
              <div className="ic-header">
                <span>Tailwind CSS</span>
                <button onClick={() => copyCode(tailwindCode)}>Copy</button>
              </div>

              <pre>
                <code>{tailwindCode}</code>
              </pre>
            </div>

            <div className="ic-example">
              <div className="ic-header">
                <span>CSS + Media Queries</span>
                <button onClick={() => copyCode(cssCode)}>Copy</button>
              </div>

              <pre>
                <code>{cssCode}</code>
              </pre>
            </div>

            <div className="ic-example ic-example-vw">
              <div className="ic-header">
                <span>Viewport Width (vw)</span>
                <button onClick={() => copyCode(vwCode)}>Copy</button>
              </div>

              <pre>
                <code>{vwCode}</code>
              </pre>

              <p className="ic-description">
                The <strong>vw</strong> unit scales the icon according to the
                viewport width.
              </p>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}
