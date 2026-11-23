import type { BackgroundPreset } from "./types";
import { createRenderer } from "./glUtil";

const cache = new Map<string, string>();

/**
 * Dibuja un fotograma del fondo en un canvas temporal y lo devuelve como data-URL.
 * Se usa para las miniaturas de la galería (así no hay un contexto WebGL por miniatura).
 */
export function renderThumbnail(key: string, preset: BackgroundPreset, w = 320, h = 200): string | null {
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
    r.draw(
      w,
      h,
      preset.thumbTime ?? 6,
      { mouse: preset.thumbMouse ?? [0.62, 0.42], press: 0, active: 1, energy: 0.3 },
      {},
      1,
    );
    const url = canvas.toDataURL("image/png");
    r.dispose();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    cache.set(key, url);
    return url;
  } catch {
    return null;
  }
}
