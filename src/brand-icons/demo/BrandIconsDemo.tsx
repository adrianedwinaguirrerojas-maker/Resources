"use client";

import { useMemo, useState } from "react";
import { brandCatalog, type BrandCategory } from "../catalog";

/** Demo rápida: todas las marcas de todas las categorías con buscador. */
export default function BrandIconsDemo() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const groups = useMemo(
    () =>
      (Object.keys(brandCatalog) as BrandCategory[])
        .map((category) => ({
          category,
          items: brandCatalog[category].filter((b) => b.name.toLowerCase().includes(q)),
        }))
        .filter((g) => g.items.length > 0),
    [q],
  );

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1>Brand Icons ({total})</h1>
      <input
        type="text"
        placeholder="Buscar marca..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: 8, width: "100%", maxWidth: 360, marginBottom: 16 }}
      />
      {groups.map(({ category, items }) => (
        <section key={category} style={{ marginBottom: 28 }}>
          <h2>{category} <small>({items.length})</small></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 12 }}>
            {items.map(({ name, icon: Icon }) => (
              <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: 12, border: "1px solid #ddd", borderRadius: 10 }}>
                <Icon width={48} height={48} />
                <span style={{ fontSize: 12 }}>{name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
