"use client";

import { useMemo, useState } from "react";
import "./shaders.css";
import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";
import {
  ShaderDocumentation,
  shaderCatalog,
  shaderCategories,
  type ShaderEntry,
} from "@resourcess/resources";

export default function ShadersPage() {
  const [category, setCategory] = useState<string>(shaderCategories[0].id);
  const [selected, setSelected] = useState<ShaderEntry | null>(null);
  const [search, setSearch] = useState("");

  const itemsOfCategory = useMemo(() => {
    const q = search.trim().toLowerCase();

    return shaderCatalog.filter(
      (item) =>
        item.category === category && item.name.toLowerCase().includes(q),
    );
  }, [category, search]);

  /* DETALLE DE UN FILTRO */
  if (selected) {
    return (
      <div className="layout shaders-page">
        <Sidebar />

        <main className="content">
          <button className="shaders-back" onClick={() => setSelected(null)}>
            ← Volver a los shaders
          </button>

          <header className="shaders-detail-header">
            <span className="shaders-eyebrow">SHADER DOCUMENTATION / DETAIL</span>
            <h1>{selected.name}</h1>
            <p>{selected.description}</p>
          </header>

          <section className="shaders-detail-section" aria-label="Documentación del shader">
            <div className="shaders-detail-section-title">
              <span>COMPONENT PREVIEW</span>
              <h2>Preview &amp; documentation</h2>
              <p>Explore the shader preview and its available implementation details.</p>
            </div>
            <ShaderDocumentation
              filter={selected.Component}
              filterName={`Filter${selected.name}`}
              preset={selected.preset}
            />
          </section>
        </main>
      </div>
    );
  }

  /* LISTA DE SHADERS */
  return (
    <div className="layout shaders-page">
      <Sidebar />

      <main className="content">
        <header className="shaders-hero">
          <div className="shaders-hero-top">
            <span className="shaders-eyebrow">
              <span className="shaders-eyebrow-dot" aria-hidden="true" />
              COMPONENT LIBRARY
            </span>
            <span className="shaders-count">
              {shaderCatalog.length} SHADERS AVAILABLE
            </span>
          </div>

          <h1>Shader <span>Collection.</span></h1>
          <p className="shaders-hero-description">
            Discover visual shaders and creative filters for modern interfaces.
            Browse categories, preview effects, and explore each component's documentation.
          </p>

          <div className="shaders-hero-bottom">
            <span>Creative effects for modern experiences.</span>
            <span>LIBRARY / SHADERS</span>
          </div>
        </header>

        <section className="shaders-library" aria-labelledby="shaders-browse-title">
          <div className="shaders-section-heading">
            <div>
              <span className="shaders-section-label">EXPLORE COLLECTION</span>
              <h2 id="shaders-browse-title">Browse shaders</h2>
              <p>Select a category or search for a shader to explore its visual effect.</p>
            </div>
            <span className="shaders-results">
              {String(itemsOfCategory.length).padStart(2, "0")} RESULTS
            </span>
          </div>

          <div className="shaders-toolbar">
            {/* CATEGORÍAS */}
            <div className="shaders-categories" aria-label="Categorías de shaders">
              {shaderCategories.map((item) => (
                <button
                  key={item.id}
                  className={category === item.id ? "active" : ""}
                  onClick={() => {
                    setCategory(item.id);
                    setSelected(null);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* BUSCADOR */}
            <div className="shaders-search">
              <span className="shaders-search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Buscar shader..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Buscar shader"
              />
              <span className="shaders-search-decoration" aria-hidden="true">⌕</span>
            </div>
          </div>

          {/* FILTROS */}
          <div className="shaders-grid">
            {itemsOfCategory.length === 0 ? (
              <div className="shaders-empty">
                <span className="shaders-empty-mark" aria-hidden="true">∅</span>
                <h3>No shaders found</h3>
                <p>No hay shaders que coincidan con tu búsqueda. Prueba otra palabra o categoría.</p>
              </div>
            ) : (
              itemsOfCategory.map((item, index) => {
                const Filter = item.Component;

                return (
                  <button
                    key={item.id}
                    className="shaders-card"
                    onClick={() => setSelected(item)}
                  >
                    <div className="shaders-card-top">
                      <span className="shaders-card-index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="shaders-card-arrow" aria-hidden="true">↗</span>
                    </div>
                    <div className="shaders-card-thumb">
                      <Filter controls={false} style={{ width: 200 }} />
                    </div>
                    <div className="shaders-card-bottom">
                      <span>{item.name}</span>
                      <span className="shaders-card-type">SHADER</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <footer className="shaders-library-footer">
            <span>PART OF THE COMPONENT LIBRARY</span>
            <span>BUILT FOR DEVELOPERS · 2026</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
