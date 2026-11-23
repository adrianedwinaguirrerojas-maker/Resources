import type { UniformDef, UniformValue } from "../shaders/types";

export const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  // origen arriba-izquierda, igual que los filtros
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

export const PRELUDE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform float uZoom; // densidad: ~1 en una tarjeta de 480px, crece en pantallas grandes

const float PI = 3.14159265;

float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.x, p.y, p.x) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.x, p.y, p.x) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}
// Posición (en uv.x) del frente de progreso. Con margen m cubre [0,1] justo en 0% y 100%.
float frontPos(float m) { return uProgress * (1.0 + 2.0 * m) - m; }
`;

export function declare(u: UniformDef) {
  const t = u.kind === "float" ? "float" : u.kind === "vec2" ? "vec2" : "vec3";
  return `uniform ${t} ${u.name};`;
}

export function hexToRgb(hex: string): [number, number, number] {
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

export interface LoaderRenderer {
  draw(
    w: number,
    h: number,
    time: number,
    progress: number,
    values: Record<string, UniformValue>,
    zoom?: number,
  ): void;
  dispose(): void;
}

/** Compila el fragment del loader y devuelve un renderer reutilizable (BaseLoader y miniaturas). */
export function createRenderer(
  gl: WebGLRenderingContext,
  fragment: string,
  uniforms: UniformDef[],
): LoaderRenderer {
  const compile = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s) ?? "shader error";
      gl.deleteShader(s);
      throw new Error(log);
    }
    return s;
  };

  const fsSrc = `${PRELUDE}\n${uniforms.map(declare).join("\n")}\n${fragment}\nvoid main() { gl_FragColor = vec4(loaderPixel(vUv).rgb, 1.0); }`;
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "link error");
  }
  gl.useProgram(program);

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

  const locRes = gl.getUniformLocation(program, "uRes");
  const locTime = gl.getUniformLocation(program, "uTime");
  const locProg = gl.getUniformLocation(program, "uProgress");
  const locZoom = gl.getUniformLocation(program, "uZoom");
  const locs = uniforms.map((u) => gl.getUniformLocation(program, u.name));

  return {
    draw(w, h, time, progress, values, zoom = 1) {
      gl.useProgram(program);
      gl.viewport(0, 0, w, h);
      gl.uniform2f(locRes, w, h);
      gl.uniform1f(locTime, time);
      gl.uniform1f(locProg, progress);
      gl.uniform1f(locZoom, zoom);
      uniforms.forEach((u, i) => {
        const l = locs[i];
        if (!l) return; // el compilador elimina uniforms sin usar
        const val = values[u.name] ?? u.value;
        if (u.kind === "float") gl.uniform1f(l, val as number);
        else if (u.kind === "vec2")
          gl.uniform2f(
            l,
            (val as [number, number])[0],
            (val as [number, number])[1],
          );
        else gl.uniform3f(l, ...hexToRgb(val as string));
      });
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteProgram(program);
      gl.deleteBuffer(buf);
    },
  };
}
