import type { LoaderPreset } from "./types";
import { createRenderer } from "./glUtil";

const cache = new Map<string, string>();

/**
 * Dibuja un fotograma del loader en un canvas temporal y lo devuelve como data-URL.
 * Se usa para las miniaturas de la galería (así no hay un contexto WebGL por miniatura).
 */
export function renderThumbnail(key: string, preset: LoaderPreset, w = 360, h = 100): string | null {
  if (typeof document === "undefined") return null;
  const hit = cache.get(key);
  if (hit) return hit;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
  if (!gl) return null;

  try {
    const r = createRenderer(gl, preset.fragment, preset.uniforms);
    r.draw(w, h, preset.thumbTime ?? 3.2, (preset.thumbProgress ?? 50) / 100, {});
    const url = canvas.toDataURL("image/png");
    r.dispose();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    cache.set(key, url);
    return url;
  } catch {
    return null;
  }
}
