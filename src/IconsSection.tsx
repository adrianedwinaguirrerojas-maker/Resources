"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";

import "./styles/iconDocumentation.css";
import "./styles/iconsSection.css";
import "./styles/iconAnimation.css";
import IconDocumentation from "./IconDocumentation";
import {
  animatedCategories,
  animatedSets,
  iconCatalog,
  iconCategories,
  type AnimatedIconComponent,
  type AnimatedSet,
  type IconEntry,
  type IconVariant,
} from "./icons/catalog";
import type { IconHandle } from "./icons/animated/playback";

const VARIANTS: { id: IconVariant; label: string }[] = [
  { id: "line", label: "Line" },
  { id: "solid", label: "Solid" },
  { id: "duo", label: "Duo" },
  { id: "animated", label: "Animated" },
];

const SUFFIX: Record<Exclude<IconVariant, "animated">, string> = {
  line: "Line",
  solid: "Solid",
  duo: "Duo",
};

/** Cuántos íconos animados se dibujan por tanda (cada uno es un componente con motion). */
const PAGE_SIZE = 120;

const normalize = (value: string) => value.trim().toLowerCase().replace(/[\s_-]+/g, "");

export default function IconsSection() {
  const [variant, setVariant] = useState<IconVariant>("line");
  const [category, setCategory] = useState<string>("todas");
  const [animatedSet, setAnimatedSet] = useState<AnimatedSet | "todos">("todos");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("IconHeart");
  const [selectedAnimated, setSelectedAnimated] = useState("lucide/HeartIcon");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [loaded, setLoaded] = useState<{
    id: string;
    Icon: AnimatedIconComponent;
  } | null>(null);

  const isAnimatedTab = variant === "animated";
  const handles = useRef(new Map<string, IconHandle>());

  const byVariant = useMemo(
    () =>
      iconCatalog.filter(
        (entry) =>
          entry.variant === variant &&
          (!entry.animated || animatedSet === "todos" || entry.set === animatedSet),
      ),
    [variant, animatedSet],
  );

  const filtered = useMemo(() => {
    const q = normalize(query);
    return byVariant.filter(
      (entry) =>
        (category === "todas" || entry.categories.includes(category)) &&
        (!q ||
          entry.name.toLowerCase().includes(q) ||
          normalize(entry.keywords).includes(q)),
    );
  }, [byVariant, category, query]);

  /** Categorías visibles: en Animated solo las que tienen íconos en el set elegido. */
  const categoryChips = useMemo(() => {
    if (!isAnimatedTab) return iconCategories;
    const used = new Set(byVariant.flatMap((entry) => entry.categories));
    return animatedCategories.filter((c) => used.has(c.id));
  }, [isAnimatedTab, byVariant]);

  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [variant, category, animatedSet, query]);

  /** Los íconos estáticos se buscan por nombre base, así se mantiene la selección al cambiar de variante. */
  const active: IconEntry | undefined =
    (isAnimatedTab
      ? byVariant.find((entry) => entry.id === selectedAnimated)
      : byVariant.find(
          (entry) => entry.id === selected + SUFFIX[variant as keyof typeof SUFFIX],
        )) ??
    filtered[0] ??
    byVariant[0];

  // Carga el componente animado activo para la documentación (sin Suspense).
  const activeAnimated = active?.animated ? active : null;
  const activeAnimatedId = activeAnimated?.id;

  useEffect(() => {
    if (!activeAnimated) return;

    let cancelled = false;
    activeAnimated.load().then((Icon) => {
      if (!cancelled) setLoaded({ id: activeAnimated.id, Icon });
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeAnimatedId]);

  const pick = (entry: IconEntry) => {
    if (entry.animated) setSelectedAnimated(entry.id);
    else setSelected(entry.name.replace(/(Line|Solid|Duo)$/, ""));
  };

  const changeVariant = (next: IconVariant) => {
    setVariant(next);
    setCategory("todas");
  };

  const visible = isAnimatedTab ? filtered.slice(0, limit) : filtered;
  const remaining = filtered.length - visible.length;

  return (
    <div className="is-section">
      <div className="ic-card is-picker">
        <div className="ic-header">
          <span>Íconos</span>
          <span className="is-count">
            {filtered.length} / {byVariant.length}
          </span>
        </div>

        <div className="is-toolbar">
          <input
            className="is-search"
            type="search"
            placeholder="Buscar ícono… (heart, arrow, user)"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <div className="is-tabs">
            {VARIANTS.map((v) => (
              <button
                key={v.id}
                className={variant === v.id ? "active" : ""}
                onClick={() => changeVariant(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {isAnimatedTab && (
          <div className="is-tabs is-sets">
            <button
              className={animatedSet === "todos" ? "active" : ""}
              onClick={() => {
                setAnimatedSet("todos");
                setCategory("todas");
              }}
            >
              Todos
            </button>

            {animatedSets.map((s) => (
              <button
                key={s.id}
                className={animatedSet === s.id ? "active" : ""}
                onClick={() => {
                  setAnimatedSet(s.id);
                  setCategory("todas");
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        <div className="is-categories">
          <button
            className={category === "todas" ? "active" : ""}
            onClick={() => setCategory("todas")}
          >
            Todas
          </button>

          {categoryChips.map((c) => (
            <button
              key={c.id}
              className={category === c.id ? "active" : ""}
              onClick={() => setCategory(c.id)}
            >
              <i style={{ background: c.color }} />
              {c.label}
            </button>
          ))}
        </div>

        <div className="is-grid">
          {visible.map((entry) => {
            const className =
              active?.id === entry.id ? "is-item active" : "is-item";

            if (entry.animated) {
              const Icon = entry.component;
              return (
                <button
                  key={entry.id}
                  title={`${entry.name} · ${entry.set}`}
                  className={className}
                  onClick={() => pick(entry)}
                  onMouseEnter={() => handles.current.get(entry.id)?.startAnimation()}
                  onMouseLeave={() => handles.current.get(entry.id)?.stopAnimation()}
                >
                  <Suspense fallback={<span className="is-skeleton" />}>
                    <Icon
                      size={28}
                      once={false}
                      ref={(handle: IconHandle | null) => {
                        if (handle) handles.current.set(entry.id, handle);
                        else handles.current.delete(entry.id);
                      }}
                    />
                  </Suspense>
                  <span>{entry.label}</span>
                </button>
              );
            }

            const Icon = entry.component;
            return (
              <button
                key={entry.id}
                title={entry.name}
                className={className}
                onClick={() => pick(entry)}
              >
                <Icon width={28} height={28} />
                <span>{entry.label}</span>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <p className="is-empty">No se encontró ningún ícono.</p>
          )}
        </div>

        {remaining > 0 && (
          <button
            className="is-more"
            onClick={() => setLimit((value) => value + PAGE_SIZE)}
          >
            Mostrar más ({remaining})
          </button>
        )}

        <p className="is-license">
          {isAnimatedTab
            ? "Animados con AnimateIcons (MIT) — formas de Lucide (ISC) y Hugeicons Free (MIT)."
            : "Basados en Ant Design Icons — licencia MIT, © 2018-present Ant UED."}
        </p>
      </div>

      {active && !active.animated && (
        <IconDocumentation icon={active.component} iconName={active.name} />
      )}

      {active?.animated &&
        (loaded?.id === active.id ? (
          <IconDocumentation
            animated
            icon={loaded.Icon}
            iconName={active.name}
            importPath={active.importPath}
            seconds={active.seconds}
          />
        ) : (
          <div className="ic-card">
            <div className="ic-header">
              <span>Preview</span>
            </div>
            <div className="ic-preview">
              <span className="is-skeleton is-skeleton-lg" />
            </div>
          </div>
        ))}
    </div>
  );
}
