"use client";

import { useMemo, useState } from "react";
import "./mapas.css";
import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";
import {
  MapDocumentation,
  mapCatalog,
  mapCategories,
  type MapEntry,
} from "@resourcess/resources";

export default function MapasPage() {
  const [category, setCategory] = useState<string>(mapCategories[0].id);
  const [selected, setSelected] = useState<MapEntry | null>(null);
  const [search, setSearch] = useState("");

  const itemsOfCategory = useMemo(() => {
    const q = search.trim().toLowerCase();

    return mapCatalog.filter(
      (item) =>
        item.category === category && item.label.toLowerCase().includes(q),
    );
  }, [category, search]);

  /* DETALLE DE UN MAPA: misma documentación y mismo botón de regreso */
  if (selected) {
    return (
      <div className="layout maps-page">
        <Sidebar />

        <main className="content">
          <button className="maps-back" onClick={() => setSelected(null)}>
            ← Volver a los mapas
          </button>

          <header className="maps-detail-intro">
            <span className="maps-eyebrow">
              <span className="maps-eyebrow-dot" aria-hidden="true" />
              MAP COMPONENT / DOCUMENTATION
            </span>
            <h1>{selected.label}</h1>
            <p>
              Explore this map component, review its documentation, and learn
              how to use it in your next project.
            </p>
            <div className="maps-detail-meta">
              <span>MAP LIBRARY</span>
              <span>COMPONENT REFERENCE</span>
            </div>
          </header>

          <MapDocumentation
            map={selected.component}
            mapName={selected.name}
            preset={selected.preset}
          />
        </main>
      </div>
    );
  }

  /* LISTA DE MAPAS: lógica de categorías, búsqueda y selección intacta */
  return (
    <div className="layout maps-page">
      <Sidebar />

      <main className="content">
        <header className="maps-hero">
          <div className="maps-hero-top">
            <span className="maps-eyebrow">
              <span className="maps-eyebrow-dot" aria-hidden="true" />
              COMPONENT LIBRARY
            </span>
            <span className="maps-count">
              {mapCatalog.length} MAPS AVAILABLE
            </span>
          </div>

          <h1>
            Map <span>Collection.</span>
          </h1>

          <p className="maps-hero-description">
            Discover map components for modern interfaces. Browse the
            collection, explore different styles, and find the right map for
            your next project.
          </p>

          <div className="maps-hero-bottom">
            <span className="maps-hero-note">Designed for modern interfaces.</span>
            <span className="maps-hero-index">LIBRARY / MAPS</span>
          </div>
        </header>

        <section className="maps-library" aria-labelledby="maps-library-title">
          <div className="maps-section-heading">
            <div>
              <span className="maps-section-label">EXPLORE COLLECTION</span>
              <h2 id="maps-library-title">Browse maps</h2>
              <p>
                Select a category or search for a specific map to explore its
                component and documentation.
              </p>
            </div>
            <span className="maps-results">
              {String(itemsOfCategory.length).padStart(2, "0")} RESULTS
            </span>
          </div>

          <div className="maps-toolbar">
            {/* CATEGORÍAS: misma lógica original */}
            <div className="maps-categories" aria-label="Categorías de mapas">
              {mapCategories.map((item) => (
                <button
                  key={item.id}
                  className={category === item.id ? "active" : ""}
                  onClick={() => {
                    setCategory(item.id);
                    setSelected(null);
                  }}
                  aria-pressed={category === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* BUSCADOR: mismo estado y mismo evento */}
            <div className="maps-search">
              <span className="maps-search-icon" aria-hidden="true">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Buscar mapa..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Buscar mapa"
              />
              <span className="maps-search-shortcut" aria-hidden="true">⌕</span>
            </div>
          </div>

          <div className="maps-grid">
            {itemsOfCategory.length === 0 ? (
              <div className="maps-empty">
                <span className="maps-empty-mark" aria-hidden="true">∅</span>
                <h3>No hay mapas disponibles</h3>
                <p>No hay mapas que coincidan con tu búsqueda. Prueba otra palabra o categoría.</p>
              </div>
            ) : (
              itemsOfCategory.map((item, index) => {
                const MapView = item.component;

                return (
                  <button
                    key={item.name}
                    className="maps-card"
                    onClick={() => setSelected(item)}
                    style={{ animationDelay: `${Math.min(index, 12) * 25}ms` }}
                  >
                    <div className="maps-card-top">
                      <span className="maps-card-index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="maps-card-arrow" aria-hidden="true">↗</span>
                    </div>

                    <div className="maps-card-map">
                      <MapView width={200} />
                    </div>

                    <div className="maps-card-bottom">
                      <span>{item.label}</span>
                      <span className="maps-card-type">MAP</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <footer className="maps-library-footer">
            <span>PART OF THE COMPONENT LIBRARY</span>
            <span>BUILT FOR DEVELOPERS · 2026</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
