"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import "page/dist/index.css";
import {
  UiBadge,
  UiButton,
  UiChip,
  UiDocumentation,
  UiEmptyState,
  UiIcon,
  UiSearchInput,
  UiSegmentedControl,
  UiTheme,
  UiToastProvider,
  uiDocCatalog,
  uiDocCategories,
  uiPalettes,
  type UiDocCategory,
  type UiDocEntry,
  type UiMode,
  type UiPalette,
} from "page";

type Filter = "all" | UiDocCategory;

export default function UiComponentsPage() {
  const [palette, setPalette] = useState<UiPalette>("ocean");
  const [mode, setMode] = useState<UiMode>("light");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<UiDocEntry | null>(null);

  // Mount gate: prevents the hydration mismatch caused by UiToastProvider's
  // internal UiPortal (it only renders on the client). Server and first
  // client render produce identical HTML, then the provider mounts normally.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: uiDocCatalog.length };

    for (const e of uiDocCatalog) {
      c[e.category] = (c[e.category] ?? 0) + 1;
    }

    return c;
  }, []);

  const items = uiDocCatalog.filter((e) => {
    const q = search.trim().toLowerCase();
    const inCat = filter === "all" || e.category === filter;
    const inSearch =
      !q ||
      `${e.name} ${e.description} ${(e.aliases ?? []).join(" ")}`
        .toLowerCase()
        .includes(q);

    return inCat && inSearch;
  });

  const catOf = (e: UiDocEntry) =>
    uiDocCategories.find((c) => c.id === e.category);

  const content = (
    <>
      <div className="uipage__head">
        <div>
          <h1 className="uipage__title">
            {selected ? selected.name : "UI Components"}
          </h1>

          <p className="uipage__lead">
            {selected
              ? selected.description
              : `${uiDocCatalog.length} ready-to-use components, with keyboard support, screen readers, and 5 palettes in light and dark mode.`}
          </p>
        </div>

        <div className="uipage__theme">
          <div
            className="uipage__palettes"
            role="group"
            aria-label="Color palette"
          >
            {uiPalettes.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`uipalette${
                  p.id === palette ? " is-active" : ""
                }`}
                aria-pressed={p.id === palette}
                onClick={() => setPalette(p.id)}
              >
                <span className="uipalette__dots" aria-hidden="true">
                  {p.swatch.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>

                {p.label}
                <small>{p.tone}</small>
              </button>
            ))}
          </div>

          <UiSegmentedControl
            size="sm"
            aria-label="Mode"
            value={mode}
            onChange={(v) => setMode(v as UiMode)}
            options={[
              {
                value: "light",
                label: "Light",
                icon: <UiIcon name="sun" size={15} />,
              },
              {
                value: "dark",
                label: "Dark",
                icon: <UiIcon name="moon" size={15} />,
              },
            ]}
          />
        </div>
      </div>

      {selected ? (
        <>
          <div className="uipage__back">
            <UiButton
              variant="outline"
              size="sm"
              leftIcon={<UiIcon name="chevron-left" size={16} />}
              onClick={() => setSelected(null)}
            >
              Back to components
            </UiButton>
          </div>

          <div className="uipage__detail-head">
            <UiBadge tone="secondary">{catOf(selected)?.label}</UiBadge>

            {selected.aliases?.map((a) => (
              <UiBadge key={a} tone="neutral" variant="outline">
                also: {a}
              </UiBadge>
            ))}
          </div>

          <UiDocumentation key={selected.id} entry={selected} />
        </>
      ) : (
        <>
          <div
            className="uipage__cats"
            role="group"
            aria-label="Categories"
          >
            <UiChip
              variant={filter === "all" ? "solid" : "outline"}
              onClick={() => setFilter("all")}
              selected={filter === "all"}
            >
              All · {counts.all}
            </UiChip>

            {uiDocCategories.map((c) => (
              <UiChip
                key={c.id}
                variant="outline"
                selected={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                {c.label} · {counts[c.id] ?? 0}
              </UiChip>
            ))}
          </div>

          <div className="uipage__filters">
            <UiSearchInput
              className="uipage__search"
              placeholder="Search component…"
              value={search}
              onChange={setSearch}
            />
          </div>

          <div className="uipage__grid">
            {items.length === 0 ? (
              <div className="uipage__empty">
                <UiEmptyState
                  title="No components with that name"
                  description="Try another word or change the category."
                />
              </div>
            ) : (
              items.map((e) => (
                <div key={e.id} className="uicard">
                  <div
                    className="uicard__preview"
                    aria-hidden="true"
                    ref={(el) => el?.setAttribute("inert", "")}
                  >
                    {e.thumb ?? e.sections[0].node}
                  </div>

                  <div className="uicard__info">
                    <div className="uicard__top">
                      <button
                        type="button"
                        className="uicard__name uicard__open"
                        onClick={() => setSelected(e)}
                      >
                        {e.name}
                      </button>

                      <UiBadge size="sm" tone="neutral">
                        {catOf(e)?.label}
                      </UiBadge>
                    </div>

                    <p className="uicard__desc">{e.description}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </>
  );

  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <UiTheme palette={palette} mode={mode} fill className="uipage">
          {mounted ? (
            <UiToastProvider>{content}</UiToastProvider>
          ) : (
            content
          )}
        </UiTheme>
      </main>
    </div>
  );
}