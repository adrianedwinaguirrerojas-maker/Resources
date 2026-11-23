"use client";

import { useEffect, useState } from "react";

import "./styles/loaderDocumentation.css";
import { loaderCatalog, loaderCategories } from "./catalog";
import { renderThumbnail } from "./thumbnail";
import LoaderDocumentation from "./LoaderDocumentation";

/** Galería de loaders: lista de estilos con miniatura a la izquierda y documentación completa a la derecha. */
export default function LoaderGallery() {
  const [id, setId] = useState(loaderCatalog[0].id);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const entry = loaderCatalog.find((e) => e.id === id)!;

  // Una miniatura por estilo (un fotograma renderizado una sola vez).
  useEffect(() => {
    const t: Record<string, string> = {};
    for (const e of loaderCatalog) {
      const url = renderThumbnail(e.id, e.preset);
      if (url) t[e.id] = url;
    }
    setThumbs(t);
  }, []);

  return (
    <div className="lf-gallery">
      <nav className="lf-gallery__nav" aria-label="Estilos de loader">
        <strong className="lf-gallery__heading">Style</strong>

        {loaderCategories.map((cat) => (
          <div key={cat.id} className="lf-gallery__group">
            <span className="lf-gallery__label">{cat.label}</span>

            {loaderCatalog
              .filter((e) => e.category === cat.id)
              .map((e) => (
                <button
                  key={e.id}
                  className={`lf-thumb${e.id === id ? " is-active" : ""}`}
                  onClick={() => setId(e.id)}
                  aria-pressed={e.id === id}
                >
                  <span
                    className="lf-thumb__img"
                    style={thumbs[e.id] ? { backgroundImage: `url(${thumbs[e.id]})` } : undefined}
                  >
                    <b>Syncing library</b>
                    <i>{e.preset.thumbProgress ?? 50}%</i>
                  </span>
                  <span className="lf-thumb__name">{e.name}</span>
                </button>
              ))}
          </div>
        ))}
      </nav>

      <LoaderDocumentation
        key={entry.id}
        loader={entry.Component}
        loaderName={`Loader${entry.name}`}
        preset={entry.preset}
      />
    </div>
  );
}
