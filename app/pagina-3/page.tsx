"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

import "./iconos.css";
import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";

import {
  IconDocumentation,
  iconCatalog,
  iconCategories,
  animatedCategories,
  type AnimatedIconComponent,
  type IconEntry,
  type IconHandle,
  type IconVariant,
} from "@resourcess/resources";

const variants: { id: IconVariant; label: string }[] = [
  { id: "line", label: "Line" },
  { id: "solid", label: "Solid" },
  { id: "duo", label: "Duo" },
  { id: "animated", label: "Animated" },
];

const PAGE_SIZE = 120;

const displayName = (name: string) =>
  name.replace(/^Icon/, "").replace(/(Line|Solid|Duo|Icon)$/, "");

const normalize = (value: string) =>
  value.trim().toLowerCase().replace(/[\s\\_-]+/g, "");

export default function IconosPage() {
  const [category, setCategory] = useState<string>(iconCategories[0].id);
  const [variant, setVariant] = useState<IconVariant>("line");
  const [selected, setSelected] = useState<IconEntry | null>(null);
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [loadedIcon, setLoadedIcon] = useState<AnimatedIconComponent | null>(null);

  const pageRef = useRef<HTMLDivElement>(null);
  const hasAnimatedPage = useRef(false);
  const handles = useRef(new Map<string, IconHandle>());

  const isAnimatedTab = variant === "animated";
  const categoryList = isAnimatedTab ? animatedCategories : iconCategories;

  // Animate the page only on its initial entrance.
  useEffect(() => {
    const page = pageRef.current;

    if (!page || hasAnimatedPage.current) return;

    hasAnimatedPage.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const elements = page.querySelectorAll(
        [
          ".icons-hero",
          ".icons-section-heading",
          ".icons-filter-panel",
          ".icons-results-heading",
          ".icons-footer",
        ].join(", "),
      );

      gsap.fromTo(
        elements,
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        },
      );
    }, page);

    return () => ctx.revert();
  }, []);

  // Load the real component of the selected animated icon (for the docs).
  useEffect(() => {
    setLoadedIcon(null);
    if (!selected?.animated) return;

    let cancelled = false;
    selected.load().then((Icon) => {
      if (!cancelled) setLoadedIcon(() => Icon);
    });

    return () => {
      cancelled = true;
    };
  }, [selected]);

  // Start again from the first batch whenever the filters change.
  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [category, variant, search]);

  const itemsOfCategory = useMemo(() => {
    const q = normalize(search);

    return iconCatalog.filter(
      (item) =>
        item.categories.includes(category) &&
        item.variant === variant &&
        (!q ||
          normalize(displayName(item.name)).includes(q) ||
          normalize(item.keywords).includes(q)),
    );
  }, [category, variant, search]);

  const visibleItems = isAnimatedTab
    ? itemsOfCategory.slice(0, limit)
    : itemsOfCategory;
  const remaining = itemsOfCategory.length - visibleItems.length;

  const changeCategory = (id: string) => {
    setCategory(id);
    setSelected(null);
  };

  const changeVariant = (id: IconVariant) => {
    setVariant(id);
    // Animated icons use a different category list.
    const list = id === "animated" ? animatedCategories : iconCategories;
    if (!list.some((c) => c.id === category)) setCategory(list[0].id);
  };

  // ICON DETAILS
  if (selected) {
    return (
      <div className="layout icons-page" ref={pageRef}>
        <Sidebar />

        <main className="content icons-content">
          <button
            className="icons-back"
            onClick={() => setSelected(null)}
            type="button"
          >
            <span aria-hidden="true">←</span>
            Back to catalog
          </button>

          <div className="icons-detail-heading">
            <div>
              <span className="icons-eyebrow">DOCUMENTATION</span>

              <h1>{displayName(selected.name)}</h1>

              <p>
                Explore the icon, review its properties, and learn
                how to use it in your projects.
              </p>
            </div>

            <span className="icons-detail-badge">{selected.variant}</span>
          </div>

          <div className="icons-documentation">
            {selected.animated ? (
              loadedIcon ? (
                <IconDocumentation
                  animated
                  icon={loadedIcon}
                  iconName={selected.name}
                  importPath={selected.importPath}
                  seconds={selected.seconds}
                />
              ) : (
                <p className="icons-loading">Loading icon…</p>
              )
            ) : (
              <IconDocumentation
                icon={selected.component}
                iconName={selected.name}
              />
            )}
          </div>
        </main>
      </div>
    );
  }

  // ICON CATALOG
  return (
    <div className="layout icons-page" ref={pageRef}>
      <Sidebar />

      <main className="content icons-content">
        <header className="icons-hero">
          <div className="icons-hero-copy">
            <span className="icons-eyebrow">COMPONENT LIBRARY</span>

            <h1>
              Icon<span>s.</span>
            </h1>

            <p>
              Find the perfect icon for your next project.
              Explore styles, discover categories, and learn
              more about each component.
            </p>
          </div>
        </header>

        <section className="icons-explorer">
          <div className="icons-section-heading">
            <div>
              <span className="icons-eyebrow">EXPLORE</span>
              <h2>Icon Catalog</h2>
            </div>

            <span className="icons-count">
              {itemsOfCategory.length}{" "}
              {itemsOfCategory.length === 1 ? "icon" : "icons"}
            </span>
          </div>

          <div className="icons-filter-panel">
            <div className="icons-filter-group">
              <span className="icons-filter-label">01 / Category</span>

              <div className="icons-categories">
                {categoryList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={category === item.id ? "active" : ""}
                    aria-pressed={category === item.id}
                    onClick={() => changeCategory(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="icons-filter-divider" />

            <div className="icons-filter-group">
              <span className="icons-filter-label">02 / Visual Style</span>

              <div className="icons-categories icons-variants">
                {variants.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={variant === item.id ? "active" : ""}
                    aria-pressed={variant === item.id}
                    onClick={() => changeVariant(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="icons-filter-divider" />

            <div className="icons-filter-group">
              <label
                className="icons-filter-label"
                htmlFor="icons-search-input"
              >
                03 / Search
              </label>

              <div className="icons-search">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M16 16L21 21"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  id="icons-search-input"
                  type="search"
                  placeholder="Search icons..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                  <button
                    type="button"
                    className="icons-clear-search"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="icons-results-heading">
            <span>RESULTS</span>

            <span>
              {itemsOfCategory.length.toString().padStart(2, "0")} ITEMS
            </span>
          </div>

          <div className="icons-grid">
            {itemsOfCategory.length === 0 ? (
              <div className="icons-empty">
                <div className="icons-empty-symbol">⌕</div>

                <h3>No icons found</h3>

                <p>
                  Try another name or change the category
                  and visual style.
                </p>

                <button type="button" onClick={() => setSearch("")}>
                  Clear search
                </button>
              </div>
            ) : (
              visibleItems.map((item, index) => {
                const name = displayName(item.name);

                return (
                  <button
                    key={item.id}
                    type="button"
                    className="icons-card"
                    onClick={() => setSelected(item)}
                    onMouseEnter={() =>
                      handles.current.get(item.id)?.startAnimation()
                    }
                    onMouseLeave={() =>
                      handles.current.get(item.id)?.stopAnimation()
                    }
                    aria-label={`View documentation for ${name}`}
                  >
                    <span className="icons-card-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="icons-card-icon">
                      {item.animated ? (
                        <Suspense fallback={<span className="icons-skeleton" />}>
                          <item.component
                            size={42}
                            once={false}
                            ref={(handle: IconHandle | null) => {
                              if (handle) handles.current.set(item.id, handle);
                              else handles.current.delete(item.id);
                            }}
                          />
                        </Suspense>
                      ) : (
                        <item.component width={42} height={42} />
                      )}
                    </span>

                    <span className="icons-card-footer">
                      <span className="icons-card-name">{name}</span>

                      <span className="icons-card-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {remaining > 0 && (
            <button
              type="button"
              className="icons-more"
              onClick={() => setLimit((value) => value + PAGE_SIZE)}
            >
              Show more ({remaining})
            </button>
          )}

          <footer className="icons-footer">
            <span>ICON LIBRARY</span>
            <span>BUILT FOR YOUR PROJECTS</span>
          </footer>
        </section>
      </main>
    </div>
  );
}