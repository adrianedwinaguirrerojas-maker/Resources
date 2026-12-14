
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./loaders.css";
import Sidebar from "../components/Sidebar";

import "@resourcess/resources/dist/index.css";
import {
  loaderCatalog,
  loaderCategories,
  LoaderDocumentation,
  type LoaderEntry,
} from "@resourcess/resources";

/** "All" + the categories available in the catalog. */
type Filter = "all" | (typeof loaderCategories)[number]["id"];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Todos" },
  ...loaderCategories,
];

/** "slosh" → "LoaderSlosh". */
const componentName = (entry: LoaderEntry) =>
  `Loader${entry.name.charAt(0).toUpperCase()}${entry.name.slice(1)}`;

const categoryLabel = (entry: LoaderEntry) =>
  loaderCategories.find((c) => c.id === entry.category)?.label ??
  entry.category;

export default function LoadersPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<LoaderEntry | null>(null);
  const [search, setSearch] = useState("");

  const pageRef = useRef<HTMLDivElement>(null);

  // GSAP animations: presentation only; no catalog behavior is changed.
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      const intro = page.querySelector(".loaders-intro");
      const categories = page.querySelector(".loaders-categories");
      const searchBox = page.querySelector(".loaders-search");
      const cards = page.querySelectorAll(".loaders-card");
      const detailTitle = page.querySelector(".loaders-detail-heading");
      const detailDescription = page.querySelector(
        ".loaders-detail-desc"
      );
      const documentation = page.querySelector(
        ".loaders-documentation"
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
            duration: 0.5,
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
            duration: 0.45,
            delay: 0.12,
            ease: "power2.out",
          }
        );
      }

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.045,
            delay: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      if (detailTitle) {
        gsap.fromTo(
          detailTitle,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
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
            duration: 0.45,
            delay: 0.08,
            ease: "power2.out",
          }
        );
      }

      if (documentation) {
        gsap.fromTo(
          documentation,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            delay: 0.12,
            ease: "power2.out",
          }
        );
      }
    }, page);

    return () => ctx.revert();
  }, [filter, search, selected]);

  const items = loaderCatalog.filter((item) => {
    const inCategory = filter === "all" || item.category === filter;
    const text = search.toLowerCase();

    const inSearch =
      item.name.toLowerCase().includes(text) ||
      item.description.toLowerCase().includes(text);

    return inCategory && inSearch;
  });

  /* LOADER DETAIL */
  if (selected) {
    return (
      <div
        ref={pageRef}
        className="layout loaders-page"
      >
        <Sidebar />

        <main className="content loaders-content">
          <button
            className="loaders-back"
            onClick={() => setSelected(null)}
          >
            <span aria-hidden="true">←</span>
            Back to loaders
          </button>

          <header className="loaders-detail-heading">
            <span className="loaders-eyebrow">
              COMPONENT DOCUMENTATION
            </span>

            <h1>{selected.name}</h1>
          </header>

          <p className="loaders-detail-desc">
            {selected.description}
          </p>

          <div className="loaders-documentation">
            <LoaderDocumentation
              loader={selected.Component}
              loaderName={componentName(selected)}
              preset={selected.preset}
            />
          </div>
        </main>
      </div>
    );
  }

  /* LOADER CATALOG */
  return (
    <div
      ref={pageRef}
      className="layout loaders-page"
    >
      <Sidebar />

      <main className="content loaders-content">
        <header className="loaders-intro">
          <span className="loaders-eyebrow">
            COMPONENT LIBRARY / ANIMATION
          </span>

          <h1>Loaders<span className="loaders-title-dot">.</span></h1>

          <p className="loaders-intro-description">
            Explore a collection of animated loading components.
            Choose a category, preview each animation, and discover
            the component that fits your project.
          </p>

          <div className="loaders-intro-meta">
            <span className="loaders-status-dot" />
            <span>LIVE COMPONENT PREVIEWS</span>
            <span className="loaders-meta-divider">/</span>
            <span>{loaderCatalog.length} COMPONENTS</span>
          </div>
        </header>

        <section
          className="loaders-library"
          aria-label="Loader component library"
        >
          <div className="loaders-section-heading">
            <div>
              <span className="loaders-section-index">01 / EXPLORE</span>
              <h2>Browse the collection</h2>
            </div>

            <span className="loaders-section-note">
              Select a component to view its documentation
            </span>
          </div>

          {/* CATEGORIES */}
          <div
            className="loaders-categories"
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

          {/* SEARCH */}
          <div className="loaders-search">
            <span
              className="loaders-search-icon"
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
              placeholder="Search components..."
              aria-label="Search loaders"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="loaders-search-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            <span className="loaders-search-hint">SEARCH</span>
          </div>

          {/* LOADER GRID */}
          <div className="loaders-results-heading">
            <span>COMPONENTS</span>
            <span className="loaders-results-count">
              {String(items.length).padStart(2, "0")} RESULTS
            </span>
          </div>

          <div className="loaders-grid">
            {items.length === 0 ? (
              <div className="loaders-empty">
                <span className="loaders-empty-mark">∅</span>
                <h3>No components found</h3>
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
                const Loader = item.Component;

                return (
                  <button
                    key={item.id}
                    className="loaders-card"
                    onClick={() => setSelected(item)}
                    aria-label={`View ${item.name} documentation`}
                  >
                    <div className="loaders-card-preview">
                      <div className="loaders-preview-label">
                        <span className="loaders-preview-dot" />
                        LIVE PREVIEW
                      </div>

                      <span className="loaders-card-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="loaders-preview-stage">
                        <Loader
                          title={item.name}
                          subtitle=""
                          progress={item.preset.thumbProgress ?? 55}
                        />
                      </div>

                      <div className="loaders-preview-footer">
                        <span>ANIMATION</span>
                        <span className="loaders-preview-open">
                          VIEW COMPONENT ↗
                        </span>
                      </div>
                    </div>

                    <div className="loaders-card-info">
                      <div className="loaders-card-top">
                        <span className="loaders-card-name">
                          {item.name}
                        </span>

                        <span className="loaders-card-tag">
                          {categoryLabel(item)}
                        </span>
                      </div>

                      <p className="loaders-card-desc">
                        {item.description}
                      </p>

                      <div className="loaders-card-bottom">
                        <span>Explore component</span>
                        <span
                          className="loaders-card-arrow"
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

          <footer className="loaders-library-footer">
            <span>DESIGNED FOR MOTION</span>
            <span>BUILT FOR DEVELOPERS</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
