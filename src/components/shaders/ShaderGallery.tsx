"use client";

import { useState } from "react";
import { shaderCatalog, shaderCategories } from "./catalog";

/** Galería con todos los filtros: lista a la izquierda, vista + sliders a la derecha. */
export default function ShaderGallery({ src }: { src?: string }) {
  const [id, setId] = useState(shaderCatalog[0].id);
  const entry = shaderCatalog.find((e) => e.id === id)!;
  const { Component } = entry;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 24, alignItems: "start" }}>
      <nav style={{ display: "grid", gap: 16 }}>
        {shaderCategories.map((cat) => (
          <div key={cat.id}>
            <strong style={{ fontSize: 12, textTransform: "uppercase", opacity: 0.6 }}>{cat.label}</strong>
            <div style={{ display: "grid", gap: 2, marginTop: 6 }}>
              {shaderCatalog.filter((e) => e.category === cat.id).map((e) => (
                <button key={e.id} onClick={() => setId(e.id)}
                  style={{ textAlign: "left", padding: "6px 10px", borderRadius: 8, border: 0, cursor: "pointer",
                    background: e.id === id ? "#4f46e5" : "transparent", color: e.id === id ? "#fff" : "inherit" }}>
                  {e.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <section>
        <h2 style={{ margin: "0 0 4px" }}>{entry.name}</h2>
        <p style={{ margin: "0 0 16px", opacity: 0.7 }}>{entry.description}</p>
        <Component key={entry.id} src={src} />
      </section>
    </div>
  );
}
