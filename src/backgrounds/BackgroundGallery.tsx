"use client";

import { useEffect, useState } from "react";

import "./styles/backgroundDocumentation.css";
import { backgroundCatalog, backgroundCategories } from "./catalog";
import { renderThumbnail } from "./thumbnail";
import BackgroundDocumentation from "./BackgroundDocumentation";

/** Galería de fondos: lista de estilos con miniatura a la izquierda y documentación completa a la derecha. */
export default function BackgroundGallery() {
  const [id, setId] = useState(backgroundCatalog[0].id);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const entry = backgroundCatalog.find((e) => e.id === id)!;

  // Una miniatura por estilo (un fotograma renderizado una sola vez).
  useEffect(() => {
    const t: Record<string, string> = {};
    for (const e of backgroundCatalog) {
      const url = renderThumbnail(e.id, e.preset);
      if (url) t[e.id] = url;
    }
    setThumbs(t);
  }, []);

  return (
    <div className="bg-gallery">
      <nav className="bg-gallery__nav" aria-label="Estilos de fondo">
        <strong className="bg-gallery__heading">Style</strong>

        {backgroundCategories.map((cat) => (
          <div key={cat.id} className="bg-gallery__group">
            <span className="bg-gallery__label">{cat.label}</span>

            {backgroundCatalog
              .filter((e) => e.category === cat.id)
              .map((e) => (
                <button
                  key={e.id}
                  className={`bg-thumb${e.id === id ? " is-active" : ""}`}
                  onClick={() => setId(e.id)}
                  aria-pressed={e.id === id}
                >
                  <span
                    className="bg-thumb__img"
                    style={thumbs[e.id] ? { backgroundImage: `url(${thumbs[e.id]})` } : undefined}
                  />
                  <span className="bg-thumb__name">{e.name}</span>
                </button>
              ))}
          </div>
        ))}
      </nav>

      <BackgroundDocumentation
        key={entry.id}
        background={entry.Component}
        backgroundName={`Background${entry.name}`}
        preset={entry.preset}
      />
    </div>
  );
}
