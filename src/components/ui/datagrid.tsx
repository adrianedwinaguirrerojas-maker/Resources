"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";

import { UiCheckbox } from "./selection";
import { UiSearchInput } from "./inputs";
import { UiIcon } from "./UiIcon";
import { UiPagination } from "./navigation";
import { cx, useControllable } from "./utils";

export interface UiDataGridColumn<T = Record<string, unknown>> {
  key: string;
  header: ReactNode;
  /** Permite ordenar al hacer clic en el encabezado. */
  sortable?: boolean;
  align?: "left" | "center" | "right";
  width?: number | string;
  /** Dibuja la celda a tu manera. */
  render?: (row: T) => ReactNode;
}

export interface UiDataGridProps<T = Record<string, unknown>> {
  columns: UiDataGridColumn<T>[];
  rows: T[];
  /** Nombre del campo único de cada fila (por defecto "id"). */
  rowKey?: string;
  /** Filas por página. */
  pageSize?: number;
  /** Cuadro de búsqueda que filtra todas las columnas. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Casillas para elegir filas. */
  selectable?: boolean;
  selected?: string[];
  defaultSelected?: string[];
  onSelectionChange?: (keys: string[]) => void;
  /** Contenido extra junto al buscador (botones, filtros…). */
  toolbar?: ReactNode;
  dense?: boolean;
  striped?: boolean;
  empty?: ReactNode;
  className?: string;
}

type Dir = "asc" | "desc";

const text = (v: unknown) => (v == null ? "" : typeof v === "object" ? "" : String(v));

export function UiDataGrid<T extends Record<string, unknown>>({
  columns,
  rows,
  rowKey = "id",
  pageSize = 6,
  searchable,
  searchPlaceholder = "Search table…",
  selectable,
  selected,
  defaultSelected = [],
  onSelectionChange,
  toolbar,
  dense,
  striped,
  empty,
  className,
}: UiDataGridProps<T>) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: Dir } | null>(null);
  const [page, setPage] = useState(1);
  const [sel, setSel] = useControllable<string[]>(selected, defaultSelected, onSelectionChange);

  const keyOf = (r: T, i: number) => String(r[rowKey] ?? i);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => columns.some((c) => text(r[c.key]).toLowerCase().includes(q)));
  }, [rows, columns, query]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const list = [...filtered];
    list.sort((a, b) => {
      const va = a[sort.key];
      const vb = b[sort.key];
      const cmp = typeof va === "number" && typeof vb === "number" ? va - vb : text(va).localeCompare(text(vb), "en", { numeric: true, sensitivity: "base" });
      return sort.dir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [filtered, sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);
  const start = (page - 1) * pageSize;
  const visible = sorted.slice(start, start + pageSize);

  const toggleSort = (key: string) =>
    setSort((s) => (!s || s.key !== key ? { key, dir: "asc" } : s.dir === "asc" ? { key, dir: "desc" } : null));

  const visibleKeys = visible.map(keyOf);
  const allOn = visibleKeys.length > 0 && visibleKeys.every((k) => sel.includes(k));
  const someOn = visibleKeys.some((k) => sel.includes(k));

  return (
    <div className={cx("ui-grid-table", className)}>
      {(searchable || toolbar || (selectable && sel.length > 0)) && (
        <div className="ui-grid-table__bar">
          {searchable && (
            <UiSearchInput
              size="sm"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(v) => {
                setQuery(v);
                setPage(1);
              }}
              className="ui-grid-table__search"
            />
          )}
          {selectable && sel.length > 0 && (
            <span className="ui-grid-table__count">
              {sel.length} selected
              <button type="button" onClick={() => setSel([])}>Clear</button>
            </span>
          )}
          {toolbar && <div className="ui-grid-table__tools">{toolbar}</div>}
        </div>
      )}

      <div className="ui-table-wrap" tabIndex={0} role="region" aria-label="Data table">
        <table className={cx("ui-table is-hover", dense && "is-dense", striped && "is-striped")}>
          <thead>
            <tr>
              {selectable && (
                <th scope="col" style={{ width: 48 }}>
                  <UiCheckbox
                    aria-label="Select all rows on this page"
                    checked={allOn}
                    indeterminate={!allOn && someOn}
                    onChange={(on) => setSel(on ? Array.from(new Set([...sel, ...visibleKeys])) : sel.filter((k) => !visibleKeys.includes(k)))}
                  />
                </th>
              )}
              {columns.map((c) => {
                const dir = sort?.key === c.key ? sort.dir : null;
                return (
                  <th key={c.key} scope="col" style={{ width: c.width, textAlign: c.align }} aria-sort={dir ? (dir === "asc" ? "ascending" : "descending") : c.sortable ? "none" : undefined}>
                    {c.sortable ? (
                      <button type="button" className={cx("ui-sort", dir && "is-on")} onClick={() => toggleSort(c.key)}>
                        {c.header}
                        <span className="ui-sort__arrows" aria-hidden="true">
                          <UiIcon name="chevron-up" size={12} strokeWidth={3} className={dir === "asc" ? "is-active" : ""} />
                          <UiIcon name="chevron-down" size={12} strokeWidth={3} className={dir === "desc" ? "is-active" : ""} />
                        </span>
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="ui-table__empty">
                  {empty ?? "No results"}
                </td>
              </tr>
            )}
            {visible.map((row, i) => {
              const k = keyOf(row, start + i);
              const on = sel.includes(k);
              return (
                <tr key={k} className={on ? "is-selected" : undefined} aria-selected={selectable ? on : undefined}>
                  {selectable && (
                    <td>
                      <UiCheckbox aria-label={`Select row ${start + i + 1}`} checked={on} onChange={(v) => setSel(v ? [...sel, k] : sel.filter((x) => x !== k))} />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.key} style={{ textAlign: c.align }}>
                      {c.render ? c.render(row) : (row[c.key] as ReactNode)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="ui-grid-table__foot">
        <span className="ui-grid-table__info">
          {sorted.length === 0 ? "0 results" : `${start + 1}–${Math.min(start + pageSize, sorted.length)} of ${sorted.length}`}
        </span>
        {pageCount > 1 && <UiPagination page={page} pageCount={pageCount} onChange={setPage} size="sm" />}
      </div>
    </div>
  );
}
UiDataGrid.displayName = "UiDataGrid";

