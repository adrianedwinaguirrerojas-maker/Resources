
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./backgrounds.css";
import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";
import {
  backgroundCatalog,
  backgroundCategories,
  BackgroundDocumentation,
  type BackgroundEntry,
} from "@resourcess/resources";

/** "Todos" + las categorías del catálogo. */
type Filter = "all" | (typeof backgroundCategories)[number]["id"];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Todos" },
  ...backgroundCategories,
];

/** "topo" → "Backgroundtopo", conservando la lógica original. */
const componentName = (entry: BackgroundEntry) =>
  `Background${entry.name}`;

const categoryLabel = (entry: BackgroundEntry) =>
  backgroundCategories.find((c) => c.id === entry.category)?.label ??
  entry.category;

export default function BackgroundsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<BackgroundEntry | null>(null);
  const [search, setSearch] = useState("");

  const pageRef = useRef<HTMLDivElement>(null);

  // GSAP: animaciones visuales sin modificar el comportamiento del catálogo.
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      const intro = page.querySelector(".backgrounds-intro");
      const categories = page.querySelector(".backgrounds-categories");
      const searchBox = page.querySelector(".backgrounds-search");
      const cards = page.querySelectorAll(".backgrounds-card");
      const detailHeading = page.querySelector(
        ".backgrounds-detail-heading"
      );
      const detailDescription = page.querySelector(
        ".backgrounds-detail-desc"
      );
      const documentation = page.querySelector(
        ".backgrounds-documentation"
      );

      if (intro) {
        gsap.fromTo(
          intro,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
          }
        );
      }

      if (categories) {
        gsap.fromTo(
          categories,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            delay: 0.08,
            ease: "power2.out",
          }
        );
      }

      if (searchBox) {
        gsap.fromTo(
          searchBox,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            delay: 0.12,
            ease: "power2.out",
          }
        );
      }

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.05,
            delay: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      if (detailHeading) {
        gsap.fromTo(
          detailHeading,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
          }
        );
      }

      if (detailDescription) {
        gsap.fromTo(
          detailDescription,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            delay: 0.08,
            ease: "power2.out",
          }
        );
      }

      if (documentation) {
        gsap.fromTo(
          documentation,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            delay: 0.12,
            ease: "power2.out",
          }
        );
      }
    }, page);

    return () => ctx.revert();
  }, [filter, search, selected]);

  const items = backgroundCatalog.filter((item) => {
    const inCategory = filter === "all" || item.category === filter;
    const text = search.toLowerCase();

    const inSearch =
      item.name.toLowerCase().includes(text) ||
      item.description.toLowerCase().includes(text);

    return inCategory && inSearch;
  });

  /* DETALLE DE UN FONDO */
  if (selected) {
    return (
      <div
        ref={pageRef}
        className="layout backgrounds-page"
      >
        <Sidebar />

        <main className="content backgrounds-content">
          <button
            className="backgrounds-back"
            onClick={() => setSelected(null)}
          >
            <span aria-hidden="true">←</span>
            Volver a los fondos
          </button>

          <header className="backgrounds-detail-heading">
            <span className="backgrounds-eyebrow">
              COMPONENT DOCUMENTATION
            </span>

            <h1>{selected.name}<span className="backgrounds-title-dot">.</span></h1>
          </header>

          <p className="backgrounds-detail-desc">
            {selected.description}
          </p>

          <div className="backgrounds-documentation">
            <BackgroundDocumentation
              background={selected.Component}
              backgroundName={componentName(selected)}
              preset={selected.preset}
            />
          </div>
        </main>
      </div>
    );
  }

  /* LISTA DE FONDOS */
  return (
    <div
      ref={pageRef}
      className="layout backgrounds-page"
    >
      <Sidebar />

      <main className="content backgrounds-content">
        <header className="backgrounds-intro">
          <span className="backgrounds-eyebrow">
            COMPONENT LIBRARY / VISUALS
          </span>

          <h1>
            Backgrounds<span className="backgrounds-title-dot">.</span>
          </h1>

          <p className="backgrounds-intro-description">
            Explore a collection of interactive backgrounds designed
            to bring depth and movement to your interfaces. Browse
            different patterns, preview each effect, and discover
            the perfect visual for your next project.
          </p>

          <div className="backgrounds-intro-meta">
            <span className="backgrounds-status-dot" />
            <span>INTERACTIVE PREVIEWS</span>
            <span className="backgrounds-meta-divider">/</span>
            <span>{backgroundCatalog.length} BACKGROUNDS</span>
          </div>
        </header>

        <section
          className="backgrounds-library"
          aria-label="Background component library"
        >
          <div className="backgrounds-section-heading">
            <div>
              <span className="backgrounds-section-index">
                01 / EXPLORE
              </span>
              <h2>Discover the collection</h2>
            </div>

            <span className="backgrounds-section-note">
              Select a background to view its documentation
            </span>
          </div>

          {/* CATEGORÍAS */}
          <div
            className="backgrounds-categories"
            aria-label="Filter by category"
          >
            {filters.map((item) => (
              <button
                key={item.id}
                className={filter === item.id ? "active" : ""}
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* BUSCADOR */}
          <div className="backgrounds-search">
            <span
              className="backgrounds-search-icon"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                width="18"
                height="18"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </span>

            <input
              type="text"
              placeholder="Search backgrounds..."
              aria-label="Search backgrounds"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="backgrounds-search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            <span className="backgrounds-search-hint">SEARCH</span>
          </div>

          {/* FONDOS */}
          <div className="backgrounds-results-heading">
            <span>BACKGROUNDS</span>
            <span className="backgrounds-results-count">
              {String(items.length).padStart(2, "0")} RESULTS
            </span>
          </div>

          <div className="backgrounds-grid">
            {items.length === 0 ? (
              <div className="backgrounds-empty">
                <span className="backgrounds-empty-mark">∅</span>

                <h3>No backgrounds found</h3>

                <p>
                  Try another search term or select a different category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setFilter("all");
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              items.map((item, index) => {
                const Background = item.Component;

                return (
                  <button
                    key={item.id}
                    className="backgrounds-card"
                    onClick={() => setSelected(item)}
                    aria-label={`View ${item.name} documentation`}
                  >
                    <div className="backgrounds-card-preview">
                      <div className="backgrounds-preview-label">
                        <span className="backgrounds-preview-dot" />
                        LIVE PREVIEW
                      </div>

                      <span className="backgrounds-card-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="backgrounds-preview-stage">
                        <Background />
                      </div>

                      <div className="backgrounds-preview-footer">
                        <span>INTERACTIVE DESIGN</span>
                        <span className="backgrounds-preview-open">
                          VIEW COMPONENT ↗
                        </span>
                      </div>
                    </div>

                    <div className="backgrounds-card-info">
                      <div className="backgrounds-card-top">
                        <span className="backgrounds-card-name">
                          {item.name}
                        </span>

                        <span className="backgrounds-card-tag">
                          {categoryLabel(item)}
                        </span>
                      </div>

                      <p className="backgrounds-card-desc">
                        {item.description}
                      </p>

                      <div className="backgrounds-card-bottom">
                        <span>Explore background</span>
                        <span
                          className="backgrounds-card-arrow"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <footer className="backgrounds-library-footer">
            <span>DESIGNED FOR VISUAL DEPTH</span>
            <span>BUILT FOR DEVELOPERS</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
