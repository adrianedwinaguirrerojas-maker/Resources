"use client";

import {
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type Ref,
  type ReactNode,
} from "react";

import { UiIcon } from "./UiIcon";
import { UiPortal } from "./UiTheme";
import {
  cx,
  named,
  useClickOutside,
  useControllable,
  useEscape,
  useFloating,
  type Placement,
} from "./utils";

/* ============================================================
   BUTTON
============================================================ */

export type UiButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "link";
export type UiSize = "sm" | "md" | "lg";

export interface UiButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Estilo visual del botón. */
  variant?: UiButtonVariant;
  size?: UiSize;
  /** Muestra un spinner y bloquea el clic. */
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  /** Si lo pasas, se dibuja como enlace <a>. */
  href?: string;
  target?: string;
  rel?: string;
  children?: ReactNode;
}

export const UiButton = named(
  forwardRef<HTMLElement, UiButtonProps>(function UiButton(
    { variant = "primary", size = "md", loading, leftIcon, rightIcon, fullWidth, href, disabled, className, children, type, onClick, ...rest },
    ref,
  ) {
    const isDisabled = disabled || loading;
    const cls = cx("ui-btn", `ui-btn--${variant}`, `ui-btn--${size}`, fullWidth && "ui-btn--full", loading && "is-loading", className);
    const inner = (
      <>
        {loading ? <span className="ui-btn__spinner" aria-hidden="true" /> : leftIcon ? <span className="ui-btn__icon">{leftIcon}</span> : null}
        {children != null && <span className="ui-btn__label">{children}</span>}
        {!loading && rightIcon ? <span className="ui-btn__icon">{rightIcon}</span> : null}
      </>
    );

    if (href) {
      const { target, rel } = rest as { target?: string; rel?: string };
      return (
        <a
          ref={ref as Ref<HTMLAnchorElement>}
          href={isDisabled ? undefined : href}
          target={target}
          rel={target === "_blank" ? rel ?? "noopener noreferrer" : rel}
          aria-disabled={isDisabled || undefined}
          className={cls}
        >
          {inner}
        </a>
      );
    }

    return (
      <button
        ref={ref as Ref<HTMLButtonElement>}
        type={type ?? "button"}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cls}
        onClick={onClick}
        {...rest}
      >
        {inner}
      </button>
    );
  }),
  "UiButton",
);

/* ============================================================
   ICON BUTTON
============================================================ */

export interface UiIconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** El ícono (por ejemplo <UiIcon name="heart" />). */
  icon: ReactNode;
  /** Texto para lectores de pantalla (obligatorio: el botón no tiene texto). */
  label: string;
  variant?: Exclude<UiButtonVariant, "link">;
  size?: UiSize;
  /** Redondo en vez de cuadrado. */
  round?: boolean;
  loading?: boolean;
}

export const UiIconButton = named(
  forwardRef<HTMLButtonElement, UiIconButtonProps>(function UiIconButton(
    { icon, label, variant = "ghost", size = "md", round, loading, disabled, className, type, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        aria-label={label}
        title={label}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cx("ui-btn", "ui-btn--icon", `ui-btn--${variant}`, `ui-btn--${size}`, round && "ui-btn--round", loading && "is-loading", className)}
        {...rest}
      >
        {loading ? <span className="ui-btn__spinner" aria-hidden="true" /> : icon}
      </button>
    );
  }),
  "UiIconButton",
);

/* ============================================================
   BUTTON GROUP
============================================================ */

export interface UiButtonGroupProps {
  /** Pega los botones entre sí como una sola pieza. */
  attached?: boolean;
  orientation?: "horizontal" | "vertical";
  "aria-label"?: string;
  children?: ReactNode;
  className?: string;
}

export const UiButtonGroup = named(function UiButtonGroup({
  attached,
  orientation = "horizontal",
  children,
  className,
  ...rest
}: UiButtonGroupProps) {
  return (
    <div
      role="group"
      className={cx("ui-btn-group", attached && "ui-btn-group--attached", orientation === "vertical" && "ui-btn-group--vertical", className)}
      {...rest}
    >
      {children}
    </div>
  );
},
"UiButtonGroup");

/* ============================================================
   FAB (botón flotante)
============================================================ */

export interface UiFabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  icon: ReactNode;
  /** Si lo pasas, el botón se "extiende" con el texto. */
  label?: string;
  size?: "md" | "lg";
  variant?: "primary" | "secondary" | "accent";
  /** inline = queda donde lo escribes; las demás lo fijan en la pantalla. */
  position?: "inline" | "bottom-right" | "bottom-left" | "bottom-center";
}

export const UiFab = named(
  forwardRef<HTMLButtonElement, UiFabProps>(function UiFab(
    { icon, label, size = "md", variant = "primary", position = "inline", className, type, ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type ?? "button"}
        aria-label={label ? undefined : rest["aria-label"] ?? "Primary action"}
        className={cx("ui-fab", `ui-fab--${variant}`, `ui-fab--${size}`, label && "ui-fab--extended", position !== "inline" && `ui-fab--${position}`, className)}
        {...rest}
      >
        {icon}
        {label && <span>{label}</span>}
      </button>
    );
  }),
  "UiFab",
);

/* ============================================================
   LINK
============================================================ */

export interface UiLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Abre en otra pestaña y muestra la flechita. */
  external?: boolean;
  underline?: "hover" | "always" | "none";
  tone?: "primary" | "muted" | "inherit";
}

export const UiLink = named(
  forwardRef<HTMLAnchorElement, UiLinkProps>(function UiLink(
    { external, underline = "hover", tone = "primary", className, children, ...rest },
    ref,
  ) {
    return (
      <a
        ref={ref}
        className={cx("ui-link", `ui-link--${tone}`, `ui-link--u-${underline}`, className)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
        {external && <UiIcon name="arrow-up-right" size={14} />}
      </a>
    );
  }),
  "UiLink",
);

/* ============================================================
   MENU
============================================================ */

export interface UiMenuItem {
  id: string;
  label?: ReactNode;
  icon?: ReactNode;
  /** Atajo de teclado mostrado a la derecha, por ejemplo "⌘K". */
  shortcut?: string;
  disabled?: boolean;
  /** Estilo de acción peligrosa (borrar, salir...). */
  danger?: boolean;
  /** Dibuja una línea separadora en lugar de una opción. */
  separator?: boolean;
  /** Título de sección (texto pequeño, no clicable). */
  heading?: string;
  href?: string;
  onSelect?: () => void;
}

export interface UiMenuProps {
  items: UiMenuItem[];
  /** Se llama al elegir cualquier opción. */
  onSelect?: (item: UiMenuItem) => void;
  /** Pone el foco en la primera opción al montarse. */
  autoFocus?: boolean;
  "aria-label"?: string;
  className?: string;
}

export const UiMenu = named(function UiMenu({ items, onSelect, autoFocus, className, ...rest }: UiMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  const focusables = () =>
    Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? []);

  // foco inicial (espera un fotograma: el menú flotante se muestra cuando ya está posicionado)
  useEffect(() => {
    if (!autoFocus) return;
    const raf = requestAnimationFrame(() => focusables()[0]?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const list = focusables();
    const i = list.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % list.length;
    else if (e.key === "ArrowUp") next = (i - 1 + list.length) % list.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = list.length - 1;
    if (next >= 0) {
      e.preventDefault();
      list[next]?.focus();
    }
  };

  return (
    <div ref={ref} role="menu" className={cx("ui-menu", className)} onKeyDown={onKeyDown} {...rest}>
      {items.map((it) => {
        if (it.separator) return <div key={it.id} role="separator" className="ui-menu__sep" />;
        if (it.heading) return <div key={it.id} className="ui-menu__heading">{it.heading}</div>;
        const cls = cx("ui-menu__item", it.danger && "is-danger");
        const content = (
          <>
            {it.icon && <span className="ui-menu__icon">{it.icon}</span>}
            <span className="ui-menu__label">{it.label}</span>
            {it.shortcut && <kbd className="ui-menu__kbd">{it.shortcut}</kbd>}
          </>
        );
        const pick = () => {
          if (it.disabled) return;
          it.onSelect?.();
          onSelect?.(it);
        };
        return it.href ? (
          <a key={it.id} role="menuitem" href={it.href} aria-disabled={it.disabled || undefined} className={cls} onClick={pick}>
            {content}
          </a>
        ) : (
          <button key={it.id} type="button" role="menuitem" aria-disabled={it.disabled || undefined} tabIndex={-1} className={cls} onClick={pick}>
            {content}
          </button>
        );
      })}
    </div>
  );
},
"UiMenu");

/* ============================================================
   DROPDOWN MENU
============================================================ */

export interface UiDropdownMenuProps {
  /** El botón que abre el menú (normalmente un <UiButton>). */
  trigger: ReactElement;
  items: UiMenuItem[];
  placement?: Placement;
  onSelect?: (item: UiMenuItem) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export const UiDropdownMenu = named(function UiDropdownMenu({
  trigger,
  items,
  placement = "bottom-start",
  onSelect,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
}: UiDropdownMenuProps) {
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const { style, side } = useFloating({ anchorRef, floatingRef: floatRef, open, placement, offset: 6 });

  const close = () => {
    setOpen(false);
    anchorRef.current?.querySelector<HTMLElement>("button, a")?.focus();
  };
  useClickOutside([anchorRef, floatRef], () => setOpen(false), open);
  useEscape(close, open);

  const trig = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<Record<string, unknown>>, { "aria-haspopup": "menu", "aria-expanded": open })
    : trigger;

  return (
    <>
      <span
        ref={anchorRef}
        className={cx("ui-anchor", className)}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {trig}
      </span>
      {open && (
        <UiPortal>
          <div ref={floatRef} style={style} className="ui-pop ui-pop--menu" data-side={side}>
            <UiMenu
              autoFocus
              items={items}
              onSelect={(it) => {
                onSelect?.(it);
                close();
              }}
            />
          </div>
        </UiPortal>
      )}
    </>
  );
},
"UiDropdownMenu");

/* ============================================================
   TOOLBAR
============================================================ */

export interface UiToolbarProps {
  orientation?: "horizontal" | "vertical";
  "aria-label"?: string;
  children?: ReactNode;
  className?: string;
}

export const UiToolbar = named(function UiToolbar({ orientation = "horizontal", children, className, ...rest }: UiToolbarProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Flechas: pasa de un botón a otro (un solo "tab" para toda la barra)
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = orientation === "horizontal" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
    if (!keys.includes(e.key) && e.key !== "Home" && e.key !== "End") return;
    const list = Array.from(ref.current?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], input:not([disabled])") ?? []);
    const i = list.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : e.key === keys[1] ? (i + 1) % list.length : (i - 1 + list.length) % list.length;
    list[next]?.focus();
  };

  return (
    <div ref={ref} role="toolbar" aria-orientation={orientation} className={cx("ui-toolbar", orientation === "vertical" && "ui-toolbar--vertical", className)} onKeyDown={onKeyDown} {...rest}>
      {children}
    </div>
  );
},
"UiToolbar");

export const UiToolbarSeparator = named(function UiToolbarSeparator() {
  return <span role="separator" className="ui-toolbar__sep" />;
}, "UiToolbarSeparator");

