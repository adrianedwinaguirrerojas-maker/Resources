"use client";

import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";

import { UiIcon } from "./UiIcon";
import { UiPortal } from "./UiTheme";
import type { UiTone } from "./selection";
import {
  cx,
  named,
  useClickOutside,
  useControllable,
  useEscape,
  useFloating,
  useFocusTrap,
  useLockScroll,
  type Placement,
} from "./utils";

/* ============================================================
   CARD
============================================================ */

export interface UiCardProps {
  variant?: "elevated" | "outlined" | "filled";
  /** Sube y resalta al pasar el mouse. Con href o onClick toda la tarjeta es clicable. */
  interactive?: boolean;
  href?: string;
  onClick?: () => void;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export const UiCard = named(function UiCard({ variant = "outlined", interactive, href, onClick, children, className, style }: UiCardProps) {
  const clickable = !!(href || onClick);
  const cls = cx("ui-card", `ui-card--${variant}`, (interactive || clickable) && "ui-card--interactive", className);
  if (href)
    return (
      <a href={href} className={cls} style={style}>
        {children}
      </a>
    );
  return (
    <div
      className={cls}
      style={style}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}, "UiCard");

export interface UiCardHeaderProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  /** Avatar o ícono a la izquierda. */
  leading?: ReactNode;
  /** Botón o menú a la derecha. */
  action?: ReactNode;
  className?: string;
}

export const UiCardHeader = named(function UiCardHeader({ title, subtitle, leading, action, className }: UiCardHeaderProps) {
  return (
    <div className={cx("ui-card__header", className)}>
      {leading && <div className="ui-card__lead">{leading}</div>}
      <div className="ui-card__titles">
        {title && <h3 className="ui-card__title">{title}</h3>}
        {subtitle && <p className="ui-card__subtitle">{subtitle}</p>}
      </div>
      {action && <div className="ui-card__action">{action}</div>}
    </div>
  );
}, "UiCardHeader");

export const UiCardContent = named(function UiCardContent({ children, className }: { children?: ReactNode; className?: string }) {
  return <div className={cx("ui-card__content", className)}>{children}</div>;
}, "UiCardContent");

export const UiCardFooter = named(function UiCardFooter({
  children,
  align = "end",
  className,
}: {
  children?: ReactNode;
  align?: "start" | "end" | "between";
  className?: string;
}) {
  return <div className={cx("ui-card__footer", `is-${align}`, className)}>{children}</div>;
}, "UiCardFooter");

export interface UiCardMediaProps {
  src?: string;
  alt?: string;
  /** Proporción, por ejemplo 16/9. */
  ratio?: number;
  /** Sin imagen: dibuja un degradado de la paleta. */
  gradient?: "primary" | "secondary" | "accent" | "mixed";
  children?: ReactNode;
  className?: string;
}

export const UiCardMedia = named(function UiCardMedia({ src, alt = "", ratio = 16 / 9, gradient = "mixed", children, className }: UiCardMediaProps) {
  return (
    <div className={cx("ui-card__media", !src && `ui-card__media--${gradient}`, className)} style={{ aspectRatio: String(ratio) }}>
      {src && <img src={src} alt={alt} loading="lazy" />}
      {children && <div className="ui-card__media-over">{children}</div>}
    </div>
  );
}, "UiCardMedia");

export interface UiExpandableCardProps {
  title: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  variant?: UiCardProps["variant"];
  children?: ReactNode;
  className?: string;
}

export const UiExpandableCard = named(function UiExpandableCard({
  title,
  subtitle,
  leading,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  variant,
  children,
  className,
}: UiExpandableCardProps) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  const id = useId();
  return (
    <UiCard variant={variant} className={cx("ui-card--expandable", open && "is-open", className)}>
      <button type="button" className="ui-card__toggle" aria-expanded={open} aria-controls={`${id}-body`} onClick={() => setOpen(!open)}>
        {leading && <span className="ui-card__lead">{leading}</span>}
        <span className="ui-card__titles">
          <span className="ui-card__title">{title}</span>
          {subtitle && <span className="ui-card__subtitle">{subtitle}</span>}
        </span>
        <UiIcon name="chevron-down" size={20} className="ui-card__chev" />
      </button>
      <div id={`${id}-body`} role="region" className={cx("ui-collapse", open && "is-open")}>
        <div className="ui-collapse__inner">
          <div className="ui-card__content ui-card__content--flush">{children}</div>
        </div>
      </div>
    </UiCard>
  );
}, "UiExpandableCard");

/* ============================================================
   ACCORDION
============================================================ */

export interface UiAccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface UiAccordionProps {
  items: UiAccordionItem[];
  /** single: uno abierto a la vez · multiple: varios. */
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  variant?: "default" | "separated";
  className?: string;
}

export const UiAccordion = named(function UiAccordion({
  items,
  type = "single",
  value,
  defaultValue = [],
  onChange,
  variant = "default",
  className,
}: UiAccordionProps) {
  const [open, setOpen] = useControllable<string[]>(value, defaultValue, onChange);
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);

  const toggle = (id: string) => {
    const isOpen = open.includes(id);
    if (type === "single") setOpen(isOpen ? [] : [id]);
    else setOpen(isOpen ? open.filter((x) => x !== id) : [...open, id]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const btns = Array.from(root.current?.querySelectorAll<HTMLButtonElement>(".ui-acc__btn:not(:disabled)") ?? []);
    const i = btns.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? btns.length - 1 : e.key === "ArrowDown" ? (i + 1) % btns.length : (i - 1 + btns.length) % btns.length;
    btns[next].focus();
  };

  return (
    <div ref={root} className={cx("ui-acc", `ui-acc--${variant}`, className)} onKeyDown={onKeyDown}>
      {items.map((it) => {
        const isOpen = open.includes(it.id);
        return (
          <div key={it.id} className={cx("ui-acc__item", isOpen && "is-open")}>
            <h3 className="ui-acc__head">
              <button
                type="button"
                id={`${uid}-${it.id}-btn`}
                className="ui-acc__btn"
                aria-expanded={isOpen}
                aria-controls={`${uid}-${it.id}`}
                disabled={it.disabled}
                onClick={() => toggle(it.id)}
              >
                {it.icon && <span className="ui-acc__icon">{it.icon}</span>}
                <span className="ui-acc__title">{it.title}</span>
                <UiIcon name="chevron-down" size={18} className="ui-acc__chev" />
              </button>
            </h3>
            <div id={`${uid}-${it.id}`} role="region" aria-labelledby={`${uid}-${it.id}-btn`} className={cx("ui-collapse", isOpen && "is-open")}>
              <div className="ui-collapse__inner">
                <div className="ui-acc__body">{it.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}, "UiAccordion");

/* ============================================================
   OVERLAY (Modal y Drawer)
============================================================ */

const CloseContext = createContext<(() => void) | null>(null);

/** Envuelve un botón: al hacer clic cierra el Modal / Drawer / Popover que lo contiene. */
export const UiClose = named(function UiClose({ children }: { children: ReactElement }) {
  const close = useContext(CloseContext);
  if (!isValidElement(children)) return children;
  const child = children as ReactElement<{ onClick?: (e: unknown) => void }>;
  return cloneElement(child, {
    onClick: (e: unknown) => {
      child.props.onClick?.(e);
      close?.();
    },
  });
}, "UiClose");

interface OverlayBase {
  /** Botón (o elemento) que lo abre. */
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  closeOnOverlay?: boolean;
  closeOnEsc?: boolean;
  showClose?: boolean;
  children?: ReactNode;
  className?: string;
}

function useOverlay({ open: openProp, defaultOpen = false, onOpenChange }: OverlayBase) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  return { open, setOpen };
}

function withTrigger(trigger: ReactElement | undefined, open: boolean, setOpen: (v: boolean) => void) {
  if (!trigger || !isValidElement(trigger)) return null;
  const t = trigger as ReactElement<{ onClick?: (e: unknown) => void }>;
  return cloneElement(t as ReactElement<Record<string, unknown>>, {
    "aria-haspopup": "dialog",
    "aria-expanded": open,
    onClick: (e: unknown) => {
      t.props.onClick?.(e);
      setOpen(true);
    },
  });
}

function OverlayShell({
  kind,
  open,
  setOpen,
  title,
  description,
  footer,
  closeOnOverlay = true,
  closeOnEsc = true,
  showClose = true,
  children,
  className,
  panelClass,
}: OverlayBase & { kind: "modal" | "drawer"; open: boolean; setOpen: (v: boolean) => void; panelClass: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const uid = useId();
  const close = () => setOpen(false);
  useLockScroll(open);
  useFocusTrap(panel, open);
  useEscape(close, open && closeOnEsc);
  if (!open) return null;

  return (
    <UiPortal>
      <div className={cx("ui-overlay", `ui-overlay--${kind}`)} onMouseDown={(e) => e.target === e.currentTarget && closeOnOverlay && close()}>
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? `${uid}-t` : undefined}
          aria-describedby={description ? `${uid}-d` : undefined}
          tabIndex={-1}
          className={cx("ui-panel", panelClass, className)}
        >
          <CloseContext.Provider value={close}>
            {(title || showClose) && (
              <header className="ui-panel__head">
                <div className="ui-panel__titles">
                  {title && (
                    <h2 id={`${uid}-t`} className="ui-panel__title">
                      {title}
                    </h2>
                  )}
                  {description && (
                    <p id={`${uid}-d`} className="ui-panel__desc">
                      {description}
                    </p>
                  )}
                </div>
                {showClose && (
                  <button type="button" className="ui-panel__x" aria-label="Close" onClick={close}>
                    <UiIcon name="x" size={18} />
                  </button>
                )}
              </header>
            )}
            <div className="ui-panel__body">{children}</div>
            {footer && <footer className="ui-panel__foot">{footer}</footer>}
          </CloseContext.Provider>
        </div>
      </div>
    </UiPortal>
  );
}

/* ---------- Modal ---------- */
export interface UiModalProps extends OverlayBase {
  size?: "sm" | "md" | "lg";
}

export const UiModal = named(function UiModal({ size = "md", trigger, ...props }: UiModalProps) {
  const { open, setOpen } = useOverlay(props);
  return (
    <>
      {withTrigger(trigger, open, setOpen)}
      <OverlayShell kind="modal" {...props} open={open} setOpen={setOpen} panelClass={`ui-panel--modal ui-panel--${size}`} />
    </>
  );
}, "UiModal");

/* ---------- Drawer ---------- */
export interface UiDrawerProps extends OverlayBase {
  side?: "left" | "right" | "top" | "bottom";
}

export const UiDrawer = named(function UiDrawer({ side = "right", trigger, ...props }: UiDrawerProps) {
  const { open, setOpen } = useOverlay(props);
  return (
    <>
      {withTrigger(trigger, open, setOpen)}
      <OverlayShell kind="drawer" {...props} open={open} setOpen={setOpen} panelClass={`ui-panel--drawer ui-panel--${side}`} />
    </>
  );
}, "UiDrawer");

/* ============================================================
   POPOVER
============================================================ */

export interface UiPopoverProps {
  trigger: ReactElement;
  /** Contenido flotante. */
  children?: ReactNode;
  title?: ReactNode;
  placement?: Placement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Ancho del panel en px. */
  width?: number;
  className?: string;
}

export const UiPopover = named(function UiPopover({
  trigger,
  children,
  title,
  placement = "bottom-start",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  width = 280,
  className,
}: UiPopoverProps) {
  const [open, setOpen] = useControllable<boolean>(openProp, defaultOpen, onOpenChange);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const { style, side } = useFloating({ anchorRef, floatingRef: floatRef, open, placement, offset: 10 });
  const close = () => {
    setOpen(false);
    anchorRef.current?.querySelector<HTMLElement>("button, a")?.focus();
  };
  useClickOutside([anchorRef, floatRef], () => setOpen(false), open);
  useEscape(close, open);

  const trig = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { "aria-haspopup": "dialog", "aria-expanded": open })
    : trigger;

  return (
    <>
      <span ref={anchorRef} className="ui-anchor" onClick={() => setOpen(!open)}>
        {trig}
      </span>
      {open && (
        <UiPortal>
          <div ref={floatRef} role="dialog" aria-label={typeof title === "string" ? title : undefined} data-side={side} style={{ ...style, width }} className={cx("ui-pop ui-pop--card", className)}>
            <CloseContext.Provider value={close}>
              {title && <div className="ui-pop__title">{title}</div>}
              <div className="ui-pop__body">{children}</div>
            </CloseContext.Provider>
          </div>
        </UiPortal>
      )}
    </>
  );
}, "UiPopover");

/* ============================================================
   TOOLTIP
============================================================ */

export interface UiTooltipProps {
  /** Texto que se muestra. */
  content: ReactNode;
  children: ReactElement;
  placement?: Placement;
  /** Milisegundos antes de mostrarse. */
  delay?: number;
}

export const UiTooltip = named(function UiTooltip({ content, children, placement = "top", delay = 120 }: UiTooltipProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const { style, side } = useFloating({ anchorRef, floatingRef: floatRef, open, placement, offset: 8 });

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEscape(hide, open);

  const child = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, { "aria-describedby": open ? id : undefined })
    : children;

  return (
    <>
      <span ref={anchorRef} className="ui-anchor" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
        {child}
      </span>
      {open && (
        <UiPortal>
          <div ref={floatRef} id={id} role="tooltip" data-side={side} style={style} className="ui-tip">
            {content}
          </div>
        </UiPortal>
      )}
    </>
  );
}, "UiTooltip");

/* ============================================================
   TABS
============================================================ */

export interface UiTabItem {
  id: string;
  label: ReactNode;
  /** Contenido del panel (si lo omites, las pestañas funcionan solo como navegación). */
  content?: ReactNode;
  icon?: ReactNode;
  /** Número o texto pequeño junto a la etiqueta. */
  badge?: ReactNode;
  disabled?: boolean;
}

export interface UiTabsProps {
  items: UiTabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  variant?: "underline" | "pills" | "boxed";
  orientation?: "horizontal" | "vertical";
  fullWidth?: boolean;
  className?: string;
}

export const UiTabs = named(function UiTabs({
  items,
  value,
  defaultValue,
  onChange,
  variant = "underline",
  orientation = "horizontal",
  fullWidth,
  className,
}: UiTabsProps) {
  const [val, setVal] = useControllable<string>(value, defaultValue ?? items.find((i) => !i.disabled)?.id ?? "", onChange);
  const uid = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const vertical = orientation === "vertical";

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const [prev, next] = vertical ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
    if (![prev, next, "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
    const cur = enabled.indexOf(items.findIndex((i) => i.id === val));
    const target = e.key === "Home" ? enabled[0] : e.key === "End" ? enabled[enabled.length - 1] : enabled[(cur + (e.key === next ? 1 : -1) + enabled.length) % enabled.length];
    setVal(items[target].id);
    refs.current[target]?.focus();
  };

  const active = items.find((i) => i.id === val);
  const hasPanels = items.some((i) => i.content !== undefined);

  return (
    <div className={cx("ui-tabs", `ui-tabs--${variant}`, vertical && "ui-tabs--vertical", fullWidth && "ui-tabs--full", className)}>
      <div role="tablist" aria-orientation={orientation} className="ui-tabs__list" onKeyDown={onKeyDown}>
        {items.map((it, i) => (
          <button
            key={it.id}
            ref={(n) => {
              refs.current[i] = n;
            }}
            type="button"
            role="tab"
            id={`${uid}-${it.id}-tab`}
            aria-selected={it.id === val}
            aria-controls={`${uid}-${it.id}-panel`}
            tabIndex={it.id === val ? 0 : -1}
            disabled={it.disabled}
            className={cx("ui-tabs__tab", it.id === val && "is-active")}
            onClick={() => setVal(it.id)}
          >
            {it.icon}
            <span>{it.label}</span>
            {it.badge != null && <span className="ui-tabs__badge">{it.badge}</span>}
          </button>
        ))}
      </div>
      {hasPanels && active && (
        <div role="tabpanel" id={`${uid}-${active.id}-panel`} aria-labelledby={`${uid}-${active.id}-tab`} tabIndex={0} className="ui-tabs__panel">
          {active.content}
        </div>
      )}
    </div>
  );
}, "UiTabs");

/* ============================================================
   TABLE
============================================================ */

export interface UiTableColumn<T = Record<string, unknown>> {
  key: string;
  header: ReactNode;
  align?: "left" | "center" | "right";
  width?: number | string;
  /** Dibuja la celda a tu manera. */
  render?: (row: T, index: number) => ReactNode;
}

export interface UiTableProps<T = Record<string, unknown>> {
  columns: UiTableColumn<T>[];
  rows: T[];
  /** Nombre del campo único de cada fila (por defecto "id"). */
  rowKey?: string;
  caption?: ReactNode;
  striped?: boolean;
  hoverable?: boolean;
  dense?: boolean;
  stickyHeader?: boolean;
  /** Alto máximo en px: aparece scroll vertical. */
  maxHeight?: number;
  empty?: ReactNode;
  className?: string;
}

export function UiTable<T extends Record<string, unknown>>({
  columns,
  rows,
  rowKey = "id",
  caption,
  striped,
  hoverable = true,
  dense,
  stickyHeader,
  maxHeight,
  empty,
  className,
}: UiTableProps<T>) {
  return (
    <div className={cx("ui-table-wrap", className)} style={maxHeight ? { maxHeight } : undefined} tabIndex={0} role="region" aria-label={typeof caption === "string" ? caption : "Table"}>
      <table className={cx("ui-table", striped && "is-striped", hoverable && "is-hover", dense && "is-dense", stickyHeader && "is-sticky")}>
        {caption && <caption className="ui-table__caption">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" style={{ width: c.width, textAlign: c.align }}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="ui-table__empty">
                {empty ?? "No data"}
              </td>
            </tr>
          )}
          {rows.map((row, i) => (
            <tr key={String(row[rowKey] ?? i)}>
              {columns.map((c) => (
                <td key={c.key} style={{ textAlign: c.align }}>
                  {c.render ? c.render(row, i) : (row[c.key] as ReactNode)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
UiTable.displayName = "UiTable";

/* ============================================================
   LIST
============================================================ */

export interface UiListItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  /** Avatar o ícono a la izquierda. */
  leading?: ReactNode;
  /** Texto, badge o botón a la derecha. */
  trailing?: ReactNode;
  href?: string;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
}

export interface UiListProps {
  items: UiListItem[];
  divided?: boolean;
  /** Las filas se resaltan al pasar el mouse. */
  interactive?: boolean;
  className?: string;
}

export const UiList = named(function UiList({ items, divided = true, interactive, className }: UiListProps) {
  return (
    <ul className={cx("ui-list", divided && "is-divided", className)}>
      {items.map((it) => {
        const inner = (
          <>
            {it.leading && <span className="ui-list__lead">{it.leading}</span>}
            <span className="ui-list__text">
              <span className="ui-list__title">{it.title}</span>
              {it.description && <span className="ui-list__desc">{it.description}</span>}
            </span>
            {it.trailing && <span className="ui-list__trail">{it.trailing}</span>}
          </>
        );
        const cls = cx("ui-list__row", (interactive || it.href || it.onClick) && "is-interactive", it.selected && "is-selected", it.disabled && "is-disabled");
        return (
          <li key={it.id}>
            {it.href ? (
              <a href={it.href} className={cls} aria-current={it.selected ? "true" : undefined}>
                {inner}
              </a>
            ) : it.onClick ? (
              <button type="button" className={cls} disabled={it.disabled} onClick={it.onClick} aria-pressed={it.selected}>
                {inner}
              </button>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}, "UiList");

/* ============================================================
   AVATAR
============================================================ */

export interface UiAvatarProps {
  src?: string;
  /** Nombre: se usa para las iniciales y el texto alternativo. */
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | number;
  shape?: "circle" | "rounded";
  status?: "online" | "away" | "busy" | "offline";
  className?: string;
}

const AVATAR_TONES: UiTone[] = ["primary", "secondary", "accent", "success", "info", "warning"];
const avatarSizes = { xs: 24, sm: 32, md: 40, lg: 56, xl: 80 };
const initialsOf = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
const toneFor = (name = "") => AVATAR_TONES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_TONES.length];

export const UiAvatar = named(function UiAvatar({ src, name, size = "md", shape = "circle", status, className }: UiAvatarProps) {
  const [failed, setFailed] = useState(false);
  const px = typeof size === "number" ? size : avatarSizes[size];
  const showImg = src && !failed;
  return (
    <span
      className={cx("ui-avatar", `ui-avatar--${shape}`, !showImg && `ui-tone--${toneFor(name)}`, className)}
      style={{ width: px, height: px, fontSize: px * 0.38 }}
      role="img"
      aria-label={name ?? "Avatar"}
    >
      {showImg ? <img src={src} alt="" onError={() => setFailed(true)} /> : name ? initialsOf(name) : <UiIcon name="user" size={px * 0.5} />}
      {status && <span className={cx("ui-avatar__status", `is-${status}`)} aria-label={status} style={{ width: Math.max(8, px * 0.26), height: Math.max(8, px * 0.26) }} />}
    </span>
  );
}, "UiAvatar");

export interface UiAvatarGroupProps {
  children: ReactNode;
  /** Máximo de avatares visibles; el resto aparece como "+N". */
  max?: number;
  size?: UiAvatarProps["size"];
  className?: string;
}

export const UiAvatarGroup = named(function UiAvatarGroup({ children, max = 4, size = "md", className }: UiAvatarGroupProps) {
  const list = (Array.isArray(children) ? children : [children]).flat().filter(Boolean) as ReactElement<UiAvatarProps>[];
  const shown = list.slice(0, max);
  const extra = list.length - shown.length;
  const px = typeof size === "number" ? size : avatarSizes[size];
  return (
    <div className={cx("ui-avatars", className)} role="group">
      {shown.map((c, i) => (isValidElement(c) ? cloneElement(c, { key: i, size }) : c))}
      {extra > 0 && (
        <span className="ui-avatar ui-avatar--circle ui-avatars__more" style={{ width: px, height: px, fontSize: px * 0.34 }}>
          +{extra}
        </span>
      )}
    </div>
  );
}, "UiAvatarGroup");

/* ============================================================
   BADGE
============================================================ */

export interface UiBadgeProps {
  children?: ReactNode;
  /** Número a mostrar (usa max para "99+"). */
  count?: number;
  max?: number;
  /** Solo un puntito de estado. */
  dot?: boolean;
  tone?: UiTone;
  variant?: "soft" | "solid" | "outline";
  size?: "sm" | "md";
  /** Pega el badge en la esquina de otro elemento (un ícono, un avatar…). */
  anchor?: ReactNode;
  /** Hace pulsar el puntito. */
  pulse?: boolean;
  className?: string;
}

export const UiBadge = named(function UiBadge({
  children,
  count,
  max = 99,
  dot,
  tone = "primary",
  variant = "soft",
  size = "md",
  anchor,
  pulse,
  className,
}: UiBadgeProps) {
  const label = count != null ? (count > max ? `${max}+` : String(count)) : children;
  const hidden = count === 0 && anchor && !dot;
  const badge = dot ? (
    <span className={cx("ui-badge-dot", `ui-tone--${tone}`, pulse && "is-pulse", anchor && "is-anchored", className)} role="status" aria-label={typeof children === "string" ? children : "Status"} />
  ) : (
    <span className={cx("ui-badge", `ui-badge--${variant}`, `ui-badge--${size}`, `ui-tone--${tone}`, anchor && "is-anchored", count != null && "is-count", className)}>
      {label}
    </span>
  );
  if (!anchor) {
    return dot && children ? (
      <span className="ui-badge-status">
        {badge}
        <span>{children}</span>
      </span>
    ) : (
      badge
    );
  }
  return (
    <span className="ui-badge-wrap">
      {anchor}
      {!hidden && badge}
    </span>
  );
}, "UiBadge");

/* ============================================================
   SKELETON
============================================================ */

export interface UiSkeletonProps {
  variant?: "text" | "circle" | "rect" | "rounded";
  width?: number | string;
  height?: number | string;
  /** Cantidad de líneas (solo variante text). */
  lines?: number;
  className?: string;
}

export const UiSkeleton = named(function UiSkeleton({ variant = "text", width, height, lines = 1, className }: UiSkeletonProps) {
  if (variant === "text" && lines > 1) {
    return (
      <div className={cx("ui-skel-lines", className)} role="status" aria-label="Loading" aria-busy="true">
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className="ui-skel ui-skel--text" style={{ width: i === lines - 1 ? "62%" : width ?? "100%", height }} />
        ))}
      </div>
    );
  }
  return (
    <span
      role="status"
      aria-label="Loading"
      aria-busy="true"
      className={cx("ui-skel", `ui-skel--${variant}`, className)}
      style={{ width: width ?? (variant === "circle" ? 44 : "100%"), height: height ?? (variant === "circle" ? 44 : variant === "text" ? undefined : 120) }}
    />
  );
}, "UiSkeleton");

/* ============================================================
   DIVIDER
============================================================ */

export interface UiDividerProps {
  orientation?: "horizontal" | "vertical";
  /** Texto en el centro de la línea. */
  label?: ReactNode;
  dashed?: boolean;
  /** Espacio arriba y abajo (o a los lados) en px. */
  spacing?: number;
  className?: string;
}

export const UiDivider = named(function UiDivider({ orientation = "horizontal", label, dashed, spacing = 0, className }: UiDividerProps) {
  const vertical = orientation === "vertical";
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cx("ui-divider", vertical && "ui-divider--vertical", dashed && "is-dashed", label && "has-label", className)}
      style={vertical ? { marginInline: spacing } : { marginBlock: spacing }}
    >
      {label && <span className="ui-divider__label">{label}</span>}
    </div>
  );
}, "UiDivider");

/* ============================================================
   EMPTY STATE
============================================================ */

export interface UiEmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Botón o botones de acción. */
  action?: ReactNode;
  compact?: boolean;
  className?: string;
}

export const UiEmptyState = named(function UiEmptyState({ icon, title, description, action, compact, className }: UiEmptyStateProps) {
  return (
    <div className={cx("ui-empty", compact && "is-compact", className)}>
      <div className="ui-empty__art" aria-hidden="true">
        <span className="ui-empty__ring" />
        <span className="ui-empty__icon">{icon ?? <UiIcon name="folder" size={30} />}</span>
      </div>
      <h3 className="ui-empty__title">{title}</h3>
      {description && <p className="ui-empty__desc">{description}</p>}
      {action && <div className="ui-empty__action">{action}</div>}
    </div>
  );
}, "UiEmptyState");
