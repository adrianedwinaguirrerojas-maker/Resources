"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ShaderProps, UniformDef, UniformValue } from "./types";

export type {
  ShaderPreset,
  ShaderProps,
  UniformDef,
  UniformValue,
} from "./types";

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  // origen arriba-izquierda, igual que Metal
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const PRELUDE = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
vec4 tex(vec2 uv) { return texture2D(uTex, uv); }
vec3 finish(vec3 rgb) { return clamp(rgb, 0.0, 1.0); }
vec4 finish4(vec4 c) { return clamp(c, 0.0, 1.0); }
vec2 toCircle(vec2 uv, vec2 c) { float a = uRes.y / uRes.x; return vec2(uv.x - c.x, (uv.y - c.y) * a); }
vec2 fromCircle(vec2 p, vec2 c) { float a = uRes.y / uRes.x; return vec2(p.x + c.x, p.y / a + c.y); }
`;

function declare(u: UniformDef) {
  const t = u.kind === "float" ? "float" : u.kind === "vec2" ? "vec2" : "vec3";
  return `uniform ${t} ${u.name};`;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16,
  );
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** Imagen de prueba (degradados + formas + rejilla) para ver bien los efectos sin subir nada. */
function makeDefaultImage(): HTMLCanvasElement {
  const w = 960,
    h = 640;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#1e3a8a");
  bg.addColorStop(0.5, "#be185d");
  bg.addColorStop(1, "#f59e0b");
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(255,255,255,0.35)";
  g.lineWidth = 1;
  for (let x = 0; x <= w; x += 40) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, h);
    g.stroke();
  }
  for (let y = 0; y <= h; y += 40) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y);
    g.stroke();
  }
  const dot = (x: number, y: number, r: number, col: string) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };
  dot(300, 320, 110, "#22c55e");
  dot(560, 260, 90, "#38bdf8");
  dot(720, 430, 70, "#f8fafc");
  dot(180, 150, 50, "#ef4444");
  g.fillStyle = "#0f172a";
  g.fillRect(380, 400, 200, 120);
  g.fillStyle = "#fde047";
  g.font = "bold 64px sans-serif";
  g.fillText("MetalForge", 250, 90);
  return c;
}

export default function BaseShader({
  fragment,
  uniforms = [],
  src,
  values,
  controls = true,
  className,
  style,
}: ShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<(v: Record<string, UniformValue>) => void>(() => {});
  const [error, setError] = useState<string | null>(null);

  const defaults = useMemo(() => {
    const d: Record<string, UniformValue> = {};
    for (const u of uniforms) d[u.name] = u.value;
    return { ...d, ...(values ?? {}) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(uniforms), JSON.stringify(values)]);

  const [vals, setVals] = useState<Record<string, UniformValue>>(defaults);
  useEffect(() => setVals(defaults), [defaults]);

  // ---- setup WebGL (cuando cambian shader o imagen) ----
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !fragment) return;
    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
    });
    if (!gl) {
      setError("WebGL no disponible en este navegador.");
      return;
    }
    setError(null);

    const compile = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(s) ?? "shader error");
      return s;
    };

    let program: WebGLProgram | null = null;
    let texture: WebGLTexture | null = null;
    let cancelled = false;

    const init = (
      image: TexImageSource & { width: number; height: number },
    ) => {
      if (cancelled) return;
      try {
        const fsSrc = `${PRELUDE}\n${uniforms.map(declare).join("\n")}\n${fragment}\nvoid main() { gl_FragColor = filterPixel(vUv); }`;
        program = gl.createProgram()!;
        gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
        gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSrc));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS))
          throw new Error(gl.getProgramInfoLog(program) ?? "link error");
        gl.useProgram(program);

        canvas.width = image.width;
        canvas.height = image.height;
        gl.viewport(0, 0, canvas.width, canvas.height);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW,
        );
        const loc = gl.getAttribLocation(program, "aPos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

        texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          image,
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        gl.uniform1i(gl.getUniformLocation(program, "uTex"), 0);
        gl.uniform2f(
          gl.getUniformLocation(program, "uRes"),
          canvas.width,
          canvas.height,
        );

        drawRef.current = (v) => {
          if (!program) return;
          for (const u of uniforms) {
            const l = gl.getUniformLocation(program, u.name);
            const val = v[u.name] ?? u.value;
            if (u.kind === "float") gl.uniform1f(l, val as number);
            else if (u.kind === "vec2")
              gl.uniform2f(
                l,
                (val as [number, number])[0],
                (val as [number, number])[1],
              );
            else gl.uniform3f(l, ...hexToRgb(val as string));
          }
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        drawRef.current(defaults);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    };

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => init(img);

    img.onerror = () => {
      setError("No se pudo cargar la imagen de prueba: /img.jpg");
    };

    img.src = src || "/img.jpg";

    return () => {
      cancelled = true;
      if (program) gl.deleteProgram(program);
      if (texture) gl.deleteTexture(texture);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fragment, src, JSON.stringify(uniforms.map((u) => [u.name, u.kind]))]);

  // ---- redibujar al mover sliders ----
  useEffect(() => {
    drawRef.current(vals);
  }, [vals]);

  const set = useCallback(
    (name: string, v: UniformValue) => setVals((p) => ({ ...p, [name]: v })),
    [],
  );

  return (
    <div className={className} style={{ display: "grid", gap: 12, ...style }}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "auto",
          borderRadius: 12,
          background: "#000",
        }}
      />
      {error && (
        <p style={{ color: "#ef4444", fontSize: 13, margin: 0 }}>{error}</p>
      )}
      {controls && uniforms.length > 0 && (
        <div style={{ display: "grid", gap: 8, fontSize: 13 }}>
          {uniforms.map((u) => {
            const val = vals[u.name] ?? u.value;
            if (u.kind === "color")
              return (
                <label key={u.name} style={row}>
                  <span>{u.label}</span>
                  <input
                    type="color"
                    value={val as string}
                    onChange={(e) => set(u.name, e.target.value)}
                  />
                </label>
              );
            if (u.kind === "vec2") {
              const [x, y] = val as [number, number];
              return (["X", "Y"] as const).map((axis, i) => (
                <label key={u.name + axis} style={row}>
                  <span>
                    {u.label} {axis}
                  </span>
                  <input
                    type="range"
                    min={u.min}
                    max={u.max}
                    step={u.step}
                    value={i ? y : x}
                    onChange={(e) =>
                      set(
                        u.name,
                        i ? [x, +e.target.value] : [+e.target.value, y],
                      )
                    }
                  />
                  <output>{(i ? y : x).toFixed(2)}</output>
                </label>
              ));
            }
            return (
              <label key={u.name} style={row}>
                <span>{u.label}</span>
                <input
                  type="range"
                  min={u.min}
                  max={u.max}
                  step={u.step}
                  value={val as number}
                  onChange={(e) => set(u.name, +e.target.value)}
                />
                <output>{(val as number).toFixed(2)}</output>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

const row: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "140px 1fr 48px",
  alignItems: "center",
  gap: 8,
};
