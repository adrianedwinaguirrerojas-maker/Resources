"use client";

import { useState } from "react";
import { shaderCatalog, shaderCategories } from "./components/shaders/catalog";
import ShaderDocumentation from "./ShaderDocumentation";

/** Galería con todos los filtros: lista a la izquierda y documentación completa a la derecha. */
export default function ShaderGallery() {
  const [id, setId] = useState(shaderCatalog[0].id);
  const entry = shaderCatalog.find((e) => e.id === id)!;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px minmax(0, 1fr)", gap: 24, alignItems: "start" }}>
      <nav style={{ display: "grid", gap: 16, position: "sticky", top: 16 }}>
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
      <ShaderDocumentation
        key={entry.id}
        filter={entry.Component}
        filterName={`Filter${entry.name}`}
        preset={entry.preset}
      />
    </div>
  );
}
