"use client";

import { useMemo, useState } from "react";

import "./templates.css";
import {
  allCodeText,
  installCommand,
  pageExample,
  templateCatalog,
  zipEntriesFor,
  zipEntriesForAll,
  type TemplateEntry,
} from "./catalog";
import { highlight } from "./highlight";
import TemplateViewer from "./TemplateViewer";
import { createZip, downloadBlob } from "./zip";

interface TemplateGalleryProps {
  /** Carpeta pública con las vistas previas (<id>.jpg). Por defecto "/templates". */
  previewBase?: string;
  className?: string;
}

const lines = (s: string) => s.split("\n").length;
const kb = (s: string) => `${(new Blob([s]).size / 1024).toFixed(1)} KB`;

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Botón que cambia su texto un momento después de usarse. */
function ActionButton({
  label,
  doneLabel,
  onClick,
  variant = "outline",
  icon,
}: {
  label: string;
  doneLabel?: string;
  onClick: () => void | boolean | Promise<void | boolean>;
  variant?: "primary" | "outline" | "ghost";
  icon?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={`tp-btn tp-btn--${variant}`}
      onClick={async () => {
        const ok = await onClick();
        if (ok !== false && doneLabel) {
          setDone(true);
          setTimeout(() => setDone(false), 1700);
        }
      }}
    >
      {icon && <span aria-hidden="true">{done ? "✓" : icon}</span>}
      {done && doneLabel ? doneLabel : label}
    </button>
  );
}

/** Tarjeta con la vista previa (si falta la imagen, dibuja un degradado con los colores de la plantilla). */
function Thumb({ t, base }: { t: TemplateEntry; base: string }) {
  const [failed, setFailed] = useState(false);
  const [bg, fg, accent] = t.colors;
  return (
    <div
      className="tp-thumb"
      style={{
        background: `linear-gradient(135deg, ${bg}, ${accent})`,
        color: fg,
      }}
    >
      {!failed && (
        <img
          src={`${base}/${t.id}.jpg`}
          alt={`Vista previa de ${t.name}`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <span className="tp-thumb__name">{t.name.split("—")[0].trim()}</span>
      )}
    </div>
  );
}

export default function TemplateGallery({
  previewBase = "/templates",
  className,
}: TemplateGalleryProps) {
  const [selected, setSelected] = useState<TemplateEntry | null>(null);
  const [live, setLive] = useState<TemplateEntry | null>(null);
  const [tag, setTag] = useState("Todas");
  const [search, setSearch] = useState("");
  const [file, setFile] = useState<string>("");

  const tags = useMemo(
    () => [
      "Todas",
      ...Array.from(new Set(templateCatalog.flatMap((t) => t.tags))),
    ],
    [],
  );
  const items = templateCatalog.filter((t) => {
    const q = search.trim().toLowerCase();
    const okTag = tag === "Todas" || t.tags.includes(tag);
    const okSearch =
      !q ||
      `${t.name} ${t.description} ${t.tags.join(" ")}`
        .toLowerCase()
        .includes(q);
    return okTag && okSearch;
  });

  const open = (t: TemplateEntry) => {
    setSelected(t);
    setFile(Object.keys(t.files)[0] ?? "");
    window.scrollTo?.({ top: 0 });
  };

  const zipOne = (t: TemplateEntry) =>
    downloadBlob(createZip(zipEntriesFor(t)), `${t.id}-template.zip`);
  const zipAll = () =>
    downloadBlob(createZip(zipEntriesForAll()), "plantillas-web.zip");

  /* ----------------------------- DETALLE ----------------------------- */
  if (selected) {
    const t = selected;
    const names = Object.keys(t.files);
    const current = file && t.files[file] ? file : names[0];
    const code = t.files[current] ?? "";

    return (
      <div className={`tp ${className ?? ""}`}>
        <button
          type="button"
          className="tp-back"
          onClick={() => setSelected(null)}
        >
          ← Back to templates
        </button>

        <header className="tp-detail__head">
          <div>
            <h1 className="tp-title">{t.name}</h1>
            <p className="tp-lead">{t.description}</p>
            <div className="tp-tags">
              {t.tags.map((x) => (
                <span key={x} className="tp-tag">
                  {x}
                </span>
              ))}
            </div>
          </div>
          <div className="tp-actions">
            <ActionButton
              variant="primary"
              icon="▶"
              label="Live Preview"
              onClick={() => setLive(t)}
            />
            <ActionButton
              icon="⧉"
              label="Copy All Code"
              doneLabel="Copied!"
              onClick={() => copyText(allCodeText(t))}
            />
            <ActionButton
              icon="⬇"
              label="Download .zip"
              doneLabel="Downloading…"
              onClick={() => zipOne(t)}
            />
          </div>
        </header>

        <section className="tp-card">
          <h2 className="tp-h2">1 · Install Dependencies</h2>
          <div className="tp-install">
            <code>{installCommand(t)}</code>
            <ActionButton
              variant="ghost"
              label="Copy"
              doneLabel="Copied"
              onClick={() => copyText(installCommand(t))}
            />
          </div>
          {t.note && <p className="tp-note">⚠ {t.note}</p>}
        </section>

        <section className="tp-card">
          <div className="tp-code__head">
            <h2 className="tp-h2">2 · Copy the Code</h2>
            <span className="tp-meta">
              {names.length} files · {lines(allCodeText(t))} lines
            </span>
          </div>

          <div className="tp-tabs" role="tablist" aria-label="Template files">
            {names.map((n) => (
              <button
                key={n}
                type="button"
                role="tab"
                aria-selected={n === current}
                className={`tp-tab${n === current ? " is-active" : ""}`}
                onClick={() => setFile(n)}
              >
                {n}
                <small>
                  {lines(t.files[n])} lines · {kb(t.files[n])}
                </small>
              </button>
            ))}
          </div>

          <div className="tp-code" role="tabpanel">
            <div className="tp-code__bar">
              <span>{current}</span>
              <ActionButton
                variant="ghost"
                icon="⧉"
                label="Copy File"
                doneLabel="Copied!"
                onClick={() => copyText(code)}
              />
            </div>
            <pre tabIndex={0}>
              <code>{highlight(code, current)}</code>
            </pre>
          </div>
        </section>

        <section className="tp-card">
          <h2 className="tp-h2">3 · Use It on a Page</h2>
          <div className="tp-code tp-code--small">
            <div className="tp-code__bar">
              <span>app/{t.id}/page.tsx</span>
              <ActionButton
                variant="ghost"
                icon="⧉"
                label="Copy"
                doneLabel="Copied!"
                onClick={() => copyText(pageExample(t))}
              />
            </div>
            <pre tabIndex={0}>
              <code>{highlight(pageExample(t), "page.tsx")}</code>
            </pre>
          </div>
          <p className="tp-note">
            The .zip includes everything: the component, styles, example page,
            and a README with setup instructions.
          </p>
        </section>

        {live && (
          <TemplateViewer template={live} onClose={() => setLive(null)} />
        )}
      </div>
    );
  }

  /* ------------------------------ LISTA ------------------------------ */
  return (
    <div className={`tp ${className ?? ""}`}>
      <header className="tp-head">
        <div>
          <h1 className="tp-title">Web Templates</h1>
          <p className="tp-lead">
            {templateCatalog.length} complete pages built with React and GSAP.
            Preview them live, copy the code, or download them as a .zip file.
          </p>
        </div>
        <ActionButton
          icon="⬇"
          label="Download All (.zip)"
          doneLabel="Downloading…"
          onClick={zipAll}
        />
      </header>

      <div className="tp-filters">
        <div className="tp-chips" role="group" aria-label="Filter by tag">
          {tags.map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={tag === x}
              className={`tp-chip${tag === x ? " is-active" : ""}`}
              onClick={() => setTag(x)}
            >
              {x}
            </button>
          ))}
        </div>
        <input
          className="tp-search"
          type="search"
          placeholder="Search templates…"
          aria-label="Search templates"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="tp-grid">
        {items.length === 0 && (
          <p className="tp-empty">No templates found matching your search.</p>
        )}
        {items.map((t) => (
          <article key={t.id} className="tp-item">
            <button
              type="button"
              className="tp-item__preview"
              onClick={() => setLive(t)}
              aria-label={`Preview ${t.name} live`}
            >
              <Thumb t={t} base={previewBase} />
              <span className="tp-item__play">▶ Live Preview</span>
            </button>
            <div className="tp-item__body">
              <h3 className="tp-item__name">{t.name}</h3>
              <p className="tp-item__desc">{t.description}</p>
              <div className="tp-tags">
                {t.tags.map((x) => (
                  <span key={x} className="tp-tag">
                    {x}
                  </span>
                ))}
                {t.deps.map((d) => (
                  <span key={d} className="tp-tag tp-tag--dep">
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <footer className="tp-item__foot">
              <button
                type="button"
                className="tp-btn tp-btn--primary"
                onClick={() => open(t)}
              >
                {"</>"} View Code
              </button>
              <button
                type="button"
                className="tp-btn tp-btn--outline"
                onClick={() => zipOne(t)}
              >
                ⬇ .zip
              </button>
            </footer>
          </article>
        ))}
      </div>

      {live && <TemplateViewer template={live} onClose={() => setLive(null)} />}
    </div>
  );
}
