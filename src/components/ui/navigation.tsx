"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";

import { UiIcon } from "./UiIcon";
import { UiPortal } from "./UiTheme";
import {
  cx,
  named,
  useControllable,
  useEscape,
  useFocusTrap,
  useLockScroll,
} from "./utils";

/* ============================================================
   NAVBAR
============================================================ */

export interface UiNavLink {
  label: ReactNode;
  href?: string;
  active?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
}

export interface UiNavbarProps {
  /** Logo o nombre de la marca. */
  brand?: ReactNode;
  links?: UiNavLink[];
  /** Botones o avatar a la derecha. */
  actions?: ReactNode;
  /** Se queda pegada arriba al hacer scroll. */
  sticky?: boolean;
  /** Fondo translúcido con desenfoque. */
  glass?: boolean;
  className?: string;
}

export const UiNavbar = named(function UiNavbar({
  brand,
  links = [],
  actions,
  sticky,
  glass,
  className,
}: UiNavbarProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  useEscape(() => setOpen(false), open);

  return (
    <header
      className={cx(
        "ui-navbar",
        sticky && "is-sticky",
        glass && "is-glass",
        open && "is-open",
        className,
      )}
    >
      <div className="ui-navbar__inner">
        {brand && <div className="ui-navbar__brand">{brand}</div>}

        <nav id={id} className="ui-navbar__links" aria-label="Main">
          {links.map((l, i) => {
            const cls = cx("ui-navbar__link", l.active && "is-active");
            const body = (
              <>
                {l.icon}
                {l.label}
              </>
            );
            return l.href ? (
              <a
                key={i}
                href={l.href}
                className={cls}
                aria-current={l.active ? "page" : undefined}
                onClick={l.onClick}
              >
                {body}
              </a>
            ) : (
              <button
                key={i}
                type="button"
                className={cls}
                aria-current={l.active ? "page" : undefined}
                onClick={l.onClick}
              >
                {body}
              </button>
            );
          })}
        </nav>

        {actions && <div className="ui-navbar__actions">{actions}</div>}

        <button
          type="button"
          className="ui-navbar__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <UiIcon name={open ? "x" : "menu"} size={22} />
        </button>
      </div>
    </header>
  );
}, "UiNavbar");

/* ============================================================
   SIDEBAR
============================================================ */

export interface UiSidebarItem {
  id: string;
  label?: ReactNode;
  icon?: ReactNode;
  /** Número o texto pequeño a la derecha. */
  badge?: ReactNode;
  href?: string;
  /** Submenú. */
  children?: UiSidebarItem[];
  /** Título de sección (no clicable). */
  heading?: string;
}

export interface UiSidebarProps {
  items: UiSidebarItem[];
  /** id de la opción activa. */
  active?: string;
  defaultActive?: string;
  onSelect?: (id: string) => void;
  header?: ReactNode;
  footer?: ReactNode;
  /** Solo íconos. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Muestra el botón para colapsar. */
  collapsible?: boolean;
  className?: string;
}

export const UiSidebar = named(function UiSidebar({
  items,
  active,
  defaultActive,
  onSelect,
  header,
  footer,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  collapsible = true,
  className,
}: UiSidebarProps) {
  const [current, setCurrent] = useControllable<string | undefined>(
    active,
    defaultActive ?? items.find((i) => !i.heading)?.id,
    onSelect as (v: string | undefined) => void,
  );
  const [collapsed, setCollapsed] = useControllable<boolean>(
    collapsedProp,
    defaultCollapsed,
    onCollapsedChange,
  );
  const [expanded, setExpanded] = useState<string[]>(() =>
    items
      .filter((i) =>
        i.children?.some((c) => c.id === (active ?? defaultActive)),
      )
      .map((i) => i.id),
  );

  const renderItem = (it: UiSidebarItem, depth = 0): ReactNode => {
    if (it.heading)
      return !collapsed ? (
        <li key={it.id} className="ui-side__heading">
          {it.heading}
        </li>
      ) : (
        <li key={it.id} className="ui-side__sep" role="separator" />
      );
    const hasKids = !!it.children?.length;
    const isOpen = expanded.includes(it.id) && !collapsed;
    const childActive = it.children?.some((c) => c.id === current);
    const isActive = current === it.id;
    const body = (
      <>
        {it.icon && <span className="ui-side__icon">{it.icon}</span>}
        {!collapsed && <span className="ui-side__label">{it.label}</span>}
        {!collapsed && it.badge != null && (
          <span className="ui-side__badge">{it.badge}</span>
        )}
        {!collapsed && hasKids && (
          <UiIcon name="chevron-down" size={16} className="ui-side__chev" />
        )}
      </>
    );
    const cls = cx(
      "ui-side__item",
      isActive && "is-active",
      childActive && "has-active-child",
      depth > 0 && "is-child",
    );
    const click = () => {
      if (hasKids)
        setExpanded(
          isOpen ? expanded.filter((x) => x !== it.id) : [...expanded, it.id],
        );
      else setCurrent(it.id);
    };
    return (
      <li key={it.id}>
        {it.href && !hasKids ? (
          <a
            href={it.href}
            className={cls}
            aria-current={isActive ? "page" : undefined}
            title={
              collapsed && typeof it.label === "string" ? it.label : undefined
            }
            onClick={click}
          >
            {body}
          </a>
        ) : (
          <button
            type="button"
            className={cls}
            aria-current={isActive ? "page" : undefined}
            aria-expanded={hasKids ? isOpen : undefined}
            title={
              collapsed && typeof it.label === "string" ? it.label : undefined
            }
            onClick={click}
          >
            {body}
          </button>
        )}
        {hasKids && (
          <div className={cx("ui-collapse", isOpen && "is-open")}>
            <div className="ui-collapse__inner">
              <ul className="ui-side__sub">
                {it.children!.map((c) => renderItem(c, depth + 1))}
              </ul>
            </div>
          </div>
        )}
      </li>
    );
  };

  return (
    <aside className={cx("ui-side", collapsed && "is-collapsed", className)}>
      {(header || collapsible) && (
        <div className="ui-side__top">
          {!collapsed && header && (
            <div className="ui-side__header">{header}</div>
          )}
          {collapsible && (
            <button
              type="button"
              className="ui-side__toggle"
              aria-label={collapsed ? "Expand menu" : "Collapse menu"}
              aria-pressed={collapsed}
              onClick={() => setCollapsed(!collapsed)}
            >
              <UiIcon
                name={collapsed ? "chevrons-right" : "chevrons-left"}
                size={18}
              />
            </button>
          )}
        </div>
      )}
      <nav className="ui-side__nav" aria-label="Side menu">
        <ul>{items.map((it) => renderItem(it))}</ul>
      </nav>
      {footer && !collapsed && <div className="ui-side__footer">{footer}</div>}
    </aside>
  );
}, "UiSidebar");

/* ============================================================
   BREADCRUMBS
============================================================ */

export interface UiBreadcrumbItem {
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
}

export interface UiBreadcrumbsProps {
  items: UiBreadcrumbItem[];
  separator?: ReactNode;
  /** Si hay más, los del medio se esconden detrás de "…". */
  maxItems?: number;
  className?: string;
}

export const UiBreadcrumbs = named(function UiBreadcrumbs({
  items,
  separator,
  maxItems,
  className,
}: UiBreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);
  const collapse = !!maxItems && items.length > maxItems && !expanded;
  const list: Array<UiBreadcrumbItem | "…"> = collapse
    ? [items[0], "…", ...items.slice(items.length - (maxItems! - 1))]
    : items;
  const sep = separator ?? <UiIcon name="chevron-right" size={14} />;

  return (
    <nav aria-label="Breadcrumb" className={cx("ui-crumbs", className)}>
      <ol>
        {list.map((it, i) => {
          const last = i === list.length - 1;
          return (
            <li key={i}>
              {it === "…" ? (
                <button
                  type="button"
                  className="ui-crumbs__more"
                  aria-label="Show full path"
                  onClick={() => setExpanded(true)}
                >
                  <UiIcon name="more" size={16} />
                </button>
              ) : last || !it.href ? (
                <span
                  className={cx("ui-crumbs__item", last && "is-current")}
                  aria-current={last ? "page" : undefined}
                >
                  {it.icon}
                  {it.label}
                </span>
              ) : (
                <a href={it.href} className="ui-crumbs__item ui-crumbs__link">
                  {it.icon}
                  {it.label}
                </a>
              )}
              {!last && (
                <span className="ui-crumbs__sep" aria-hidden="true">
                  {sep}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}, "UiBreadcrumbs");

/* ============================================================
   PAGINATION
============================================================ */

export interface UiPaginationProps {
  /** Página actual (empieza en 1). */
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  pageCount: number;
  /** Páginas visibles a cada lado de la actual. */
  siblings?: number;
  /** Muestra los botones "primera" y "última". */
  showEdges?: boolean;
  /** Versión simple: ‹ Página 3 de 10 ›. */
  simple?: boolean;
  size?: "sm" | "md";
  className?: string;
}

function pageRange(
  page: number,
  count: number,
  siblings: number,
): Array<number | "…"> {
  const total = siblings * 2 + 5;
  if (count <= total) return Array.from({ length: count }, (_, i) => i + 1);
  const left = Math.max(page - siblings, 2);
  const right = Math.min(page + siblings, count - 1);
  const out: Array<number | "…"> = [1];
  if (left > 2) out.push(left === 3 ? 2 : "…");
  for (let i = left; i <= right; i++) out.push(i);
  if (right < count - 1) out.push(right === count - 2 ? count - 1 : "…");
  out.push(count);
  return out;
}

export const UiPagination = named(function UiPagination({
  page,
  defaultPage = 1,
  onChange,
  pageCount,
  siblings = 1,
  showEdges,
  simple,
  size = "md",
  className,
}: UiPaginationProps) {
  const [cur, setCur] = useControllable<number>(page, defaultPage, onChange);
  const go = (n: number) => setCur(Math.min(pageCount, Math.max(1, n)));
  const btn = (
    label: string,
    icon: string,
    target: number,
    disabled: boolean,
  ) => (
    <button
      type="button"
      className="ui-pag__btn"
      aria-label={label}
      disabled={disabled}
      onClick={() => go(target)}
    >
      <UiIcon name={icon} size={16} />
    </button>
  );
  return (
    <nav
      aria-label="Pagination"
      className={cx("ui-pag", `ui-pag--${size}`, className)}
    >
      {showEdges && !simple && btn("First page", "chevrons-left", 1, cur <= 1)}
      {btn("Previous page", "chevron-left", cur - 1, cur <= 1)}
      {simple ? (
        <span className="ui-pag__text">
          Page <strong>{cur}</strong> of {pageCount}
        </span>
      ) : (
        pageRange(cur, pageCount, siblings).map((p, i) =>
          p === "…" ? (
            <span key={`e${i}`} className="ui-pag__gap" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className={cx(
                "ui-pag__btn",
                "ui-pag__num",
                p === cur && "is-active",
              )}
              aria-label={`Page ${p}`}
              aria-current={p === cur ? "page" : undefined}
              onClick={() => go(p)}
            >
              {p}
            </button>
          ),
        )
      )}
      {btn("Next page", "chevron-right", cur + 1, cur >= pageCount)}
      {showEdges &&
        !simple &&
        btn("Last page", "chevrons-right", pageCount, cur >= pageCount)}
    </nav>
  );
}, "UiPagination");

/* ============================================================
   STEPPER
============================================================ */

export interface UiStep {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  /** Marca este paso con error. */
  error?: boolean;
}

export interface UiStepperProps {
  steps: UiStep[];
  /** Paso actual (empieza en 0). */
  current?: number;
  defaultCurrent?: number;
  onChange?: (step: number) => void;
  orientation?: "horizontal" | "vertical";
  /** Permite hacer clic en los pasos. */
  clickable?: boolean;
  className?: string;
}

export const UiStepper = named(function UiStepper({
  steps,
  current,
  defaultCurrent = 0,
  onChange,
  orientation = "horizontal",
  clickable,
  className,
}: UiStepperProps) {
  const [cur, setCur] = useControllable<number>(
    current,
    defaultCurrent,
    onChange,
  );
  return (
    <ol
      className={cx(
        "ui-stepper",
        orientation === "vertical" && "is-vertical",
        className,
      )}
    >
      {steps.map((s, i) => {
        const state = s.error
          ? "error"
          : i < cur
            ? "done"
            : i === cur
              ? "active"
              : "todo";
        const inner = (
          <>
            <span className="ui-step__dot" aria-hidden="true">
              {state === "done" ? (
                <UiIcon name="check" size={16} strokeWidth={3} />
              ) : state === "error" ? (
                <UiIcon name="x" size={16} strokeWidth={3} />
              ) : (
                (s.icon ?? i + 1)
              )}
            </span>
            <span className="ui-step__text">
              <span className="ui-step__title">{s.title}</span>
              {s.description && (
                <span className="ui-step__desc">{s.description}</span>
              )}
            </span>
          </>
        );
        return (
          <li
            key={i}
            className={cx("ui-step", `is-${state}`)}
            aria-current={i === cur ? "step" : undefined}
          >
            {clickable ? (
              <button
                type="button"
                className="ui-step__main"
                onClick={() => setCur(i)}
              >
                {inner}
              </button>
            ) : (
              <div className="ui-step__main">{inner}</div>
            )}
            {i < steps.length - 1 && (
              <span className="ui-step__line" aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}, "UiStepper");

/* ============================================================
   COMMAND PALETTE
============================================================ */

export interface UiCommand {
  id: string;
  label: string;
  group?: string;
  icon?: ReactNode;
  shortcut?: string;
  /** Palabras extra para encontrar el comando. */
  keywords?: string[];
  disabled?: boolean;
  onSelect?: () => void;
}

export interface UiCommandPaletteProps {
  commands: UiCommand[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Botón que la abre. */
  trigger?: ReactElement;
  /** Tecla para abrirla con Ctrl/⌘ + tecla (por ejemplo "k"). Vacío = sin atajo. */
  hotkey?: string;
  placeholder?: string;
  emptyText?: string;
}

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export const UiCommandPalette = named(function UiCommandPalette({
  commands,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  trigger,
  hotkey,
  placeholder = "Type a command or search…",
  emptyText = "Nothing found",
}: UiCommandPaletteProps) {
  const [open, setOpen] = useControllable<boolean>(
    openProp,
    defaultOpen,
    onOpenChange,
  );
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const uid = useId();
  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };
  useLockScroll(open);
  useFocusTrap(panel, open);
  useEscape(close, open);

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === hotkey.toLowerCase()
      ) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey, open, setOpen]);

  const filtered = useMemo(() => {
    const q = norm(query).trim();
    if (!q) return commands;
    return commands.filter((c) =>
      q
        .split(/\s+/)
        .every((t) =>
          norm(
            `${c.label} ${c.group ?? ""} ${(c.keywords ?? []).join(" ")}`,
          ).includes(t),
        ),
    );
  }, [commands, query]);

  const groups = useMemo(() => {
    const map = new Map<string, UiCommand[]>();
    for (const c of filtered)
      map.set(c.group ?? "", [...(map.get(c.group ?? "") ?? []), c]);
    return [...map.entries()];
  }, [filtered]);
  const flat = groups.flatMap(([, list]) => list);

  const run = (c?: UiCommand) => {
    if (!c || c.disabled) return;
    c.onSelect?.();
    close();
  };

  useEffect(() => {
    document
      .getElementById(`${uid}-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, uid]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (flat.length ? (a + 1) % flat.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (flat.length ? (a - 1 + flat.length) % flat.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(flat[active]);
    }
  };

  const trig =
    trigger && isValidElement(trigger)
      ? cloneElement(trigger as ReactElement<Record<string, unknown>>, {
          onClick: () => setOpen(true),
          "aria-haspopup": "dialog",
        })
      : null;

  let index = -1;
  return (
    <>
      {trig}
      {open && (
        <UiPortal>
          <div
            className="ui-overlay ui-overlay--cmd"
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="ui-cmd"
            >
              <div className="ui-cmd__search">
                <UiIcon name="search" size={19} />
                <input
                  autoFocus
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={`${uid}-list`}
                  aria-activedescendant={
                    flat.length ? `${uid}-${active}` : undefined
                  }
                  value={query}
                  placeholder={placeholder}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onKeyDown}
                />
                <kbd>Esc</kbd>
              </div>
              <div id={`${uid}-list`} role="listbox" className="ui-cmd__list">
                {flat.length === 0 && (
                  <div className="ui-cmd__empty">{emptyText}</div>
                )}
                {groups.map(([name, list]) => (
                  <div key={name} role="group" aria-label={name || undefined}>
                    {name && <div className="ui-cmd__group">{name}</div>}
                    {list.map((c) => {
                      index++;
                      const i = index;
                      return (
                        <div
                          key={c.id}
                          id={`${uid}-${i}`}
                          role="option"
                          aria-selected={i === active}
                          aria-disabled={c.disabled || undefined}
                          className={cx(
                            "ui-cmd__item",
                            i === active && "is-active",
                          )}
                          onMouseMove={() => setActive(i)}
                          onClick={() => run(c)}
                        >
                          {c.icon && (
                            <span className="ui-cmd__icon">{c.icon}</span>
                          )}
                          <span className="ui-cmd__label">{c.label}</span>
                          {c.shortcut && <kbd>{c.shortcut}</kbd>}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="ui-cmd__foot">
                <span>
                  <kbd>↑</kbd>
                  <kbd>↓</kbd> navigate
                </span>
                <span>
                  <kbd>↵</kbd> select
                </span>
              </div>
            </div>
          </div>
        </UiPortal>
      )}
    </>
  );
}, "UiCommandPalette");
