"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { UiIcon } from "./UiIcon";
import { UiPortal } from "./UiTheme";
import type { UiTone } from "./selection";
import { cx, named } from "./utils";

type FeedbackTone = "info" | "success" | "warning" | "danger" | "neutral";

const toneIcon: Record<FeedbackTone, string> = {
  info: "info",
  success: "check-circle",
  warning: "alert-triangle",
  danger: "x-circle",
  neutral: "bell",
};

/* ============================================================
   ALERT
============================================================ */

export interface UiAlertProps {
  tone?: FeedbackTone;
  title?: ReactNode;
  children?: ReactNode;
  /** Ícono propio (o false para ocultarlo). */
  icon?: ReactNode | false;
  /** Botón de acción a la derecha. */
  action?: ReactNode;
  /** Si lo pasas, aparece una "x" para cerrar. */
  onClose?: () => void;
  className?: string;
}

export const UiAlert = named(function UiAlert({ tone = "info", title, children, icon, action, onClose, className }: UiAlertProps) {
  return (
    <div role={tone === "danger" || tone === "warning" ? "alert" : "status"} className={cx("ui-alert", `ui-tone--${tone}`, className)}>
      {icon !== false && <span className="ui-alert__icon">{icon ?? <UiIcon name={toneIcon[tone]} size={20} />}</span>}
      <div className="ui-alert__body">
        {title && <div className="ui-alert__title">{title}</div>}
        {children && <div className="ui-alert__text">{children}</div>}
      </div>
      {action && <div className="ui-alert__action">{action}</div>}
      {onClose && (
        <button type="button" className="ui-alert__x" aria-label="Dismiss alert" onClick={onClose}>
          <UiIcon name="x" size={16} />
        </button>
      )}
    </div>
  );
}, "UiAlert");

/* ============================================================
   BANNER
============================================================ */

export interface UiBannerProps {
  tone?: FeedbackTone | "promo";
  icon?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  onClose?: () => void;
  className?: string;
}

export const UiBanner = named(function UiBanner({ tone = "promo", icon, children, action, onClose, className }: UiBannerProps) {
  return (
    <div role="region" aria-label="Notice" className={cx("ui-banner", tone === "promo" ? "ui-banner--promo" : `ui-banner--tone ui-tone--${tone}`, className)}>
      <div className="ui-banner__inner">
        <span className="ui-banner__icon">{icon ?? <UiIcon name={tone === "promo" ? "sparkle" : toneIcon[tone as FeedbackTone]} size={18} />}</span>
        <span className="ui-banner__text">{children}</span>
        {action && <span className="ui-banner__action">{action}</span>}
      </div>
      {onClose && (
        <button type="button" className="ui-banner__x" aria-label="Dismiss alert" onClick={onClose}>
          <UiIcon name="x" size={16} />
        </button>
      )}
    </div>
  );
}, "UiBanner");

/* ============================================================
   PROGRESS
============================================================ */

export interface UiProgressBarProps {
  /** 0–100. Si lo omites, la barra queda "cargando" sin fin. */
  value?: number;
  max?: number;
  label?: ReactNode;
  showValue?: boolean;
  tone?: UiTone;
  size?: "sm" | "md" | "lg";
  striped?: boolean;
  className?: string;
}

export const UiProgressBar = named(function UiProgressBar({ value, max = 100, label, showValue, tone = "primary", size = "md", striped, className }: UiProgressBarProps) {
  const indeterminate = value === undefined;
  const pct = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cx("ui-progress", `ui-progress--${size}`, `ui-tone--${tone}`, className)}>
      {(label || showValue) && (
        <div className="ui-progress__head">
          {label && <span className="ui-progress__label">{label}</span>}
          {showValue && !indeterminate && <span className="ui-progress__value">{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        className={cx("ui-progress__track", indeterminate && "is-indeterminate", striped && "is-striped")}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        aria-label={typeof label === "string" ? label : "Progreso"}
      >
        <div className="ui-progress__bar" style={indeterminate ? undefined : { width: `${pct}%` }} />
      </div>
    </div>
  );
}, "UiProgressBar");

export interface UiProgressCircleProps {
  value: number;
  size?: number;
  thickness?: number;
  tone?: UiTone;
  /** Texto en el centro (por defecto el porcentaje). */
  children?: ReactNode;
  className?: string;
}

export const UiProgressCircle = named(function UiProgressCircle({ value, size = 96, thickness = 9, tone = "primary", children, className }: UiProgressCircleProps) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={cx("ui-pcircle", `ui-tone--${tone}`, className)} style={{ width: size, height: size }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ui-surface2)" strokeWidth={thickness} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--tone)"
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span className="ui-pcircle__text" style={{ fontSize: size * 0.22 }}>{children ?? `${Math.round(pct)}%`}</span>
    </div>
  );
}, "UiProgressCircle");

/* ============================================================
   SPINNER / LOADER
============================================================ */

export interface UiSpinnerProps {
  variant?: "ring" | "dots" | "bars" | "pulse";
  size?: number;
  tone?: UiTone;
  /** Texto bajo el spinner (también es la etiqueta accesible). */
  label?: string;
  className?: string;
}

export const UiSpinner = named(function UiSpinner({ variant = "ring", size = 32, tone = "primary", label, className }: UiSpinnerProps) {
  return (
    <span role="status" aria-label={label ?? "Loading"} className={cx("ui-spinner", `ui-spinner--${variant}`, `ui-tone--${tone}`, className)} style={{ ["--s" as string]: `${size}px` }}>
      <span className="ui-spinner__art" aria-hidden="true">
        {variant === "dots" && (<><i /><i /><i /></>)}
        {variant === "bars" && (<><i /><i /><i /><i /></>)}
      </span>
      {label && <span className="ui-spinner__label">{label}</span>}
    </span>
  );
}, "UiSpinner");

/** Otro nombre para UiSpinner. */
export const UiLoader = UiSpinner;

/* ============================================================
   TOAST / SNACKBAR
============================================================ */

export interface UiToastOptions {
  title?: ReactNode;
  description?: ReactNode;
  tone?: FeedbackTone;
  /** Milisegundos visible (0 = no se cierra solo). */
  duration?: number;
  /** Botón dentro del aviso (por ejemplo "Deshacer"). */
  action?: { label: string; onClick: () => void };
  /** "snackbar" = pastilla oscura compacta. */
  kind?: "toast" | "snackbar";
}

interface ToastItem extends UiToastOptions {
  id: number;
}

interface ToastApi {
  toast: (o: UiToastOptions | string) => number;
  dismiss: (id?: number) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

/** Devuelve { toast, dismiss }. Debe usarse dentro de <UiToastProvider>. */
export function useUiToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useUiToast debe usarse dentro de <UiToastProvider>.");
  return ctx;
}

export interface UiToastProviderProps {
  children?: ReactNode;
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center";
  /** Máximo de avisos a la vez. */
  max?: number;
}

let toastId = 0;

export const UiToastProvider = named(function UiToastProvider({ children, position = "bottom-right", max = 4 }: UiToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id?: number) => setItems((l) => (id == null ? [] : l.filter((t) => t.id !== id))), []);
  const toast = useCallback(
    (o: UiToastOptions | string) => {
      const opts = typeof o === "string" ? { title: o } : o;
      const id = ++toastId;
      setItems((l) => [...l.slice(-(max - 1)), { duration: 4500, tone: "neutral", ...opts, id }]);
      return id;
    },
    [max],
  );
  const api = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <UiPortal>
        <div className={cx("ui-toasts", `ui-toasts--${position}`)} aria-live="polite" aria-relevant="additions">
          {items.map((t) => (
            <ToastView key={t.id} item={t} onDismiss={() => dismiss(t.id)} />
          ))}
        </div>
      </UiPortal>
    </ToastContext.Provider>
  );
}, "UiToastProvider");

function ToastView({ item, onDismiss }: { item: ToastItem; onDismiss: () => void }) {
  const [paused, setPaused] = useState(false);
  const left = useRef(item.duration ?? 0);
  const started = useRef(0);

  useEffect(() => {
    if (!item.duration || paused) return;
    started.current = Date.now();
    const t = setTimeout(onDismiss, left.current);
    return () => {
      clearTimeout(t);
      left.current -= Date.now() - started.current;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  const tone = item.tone ?? "neutral";
  const snack = item.kind === "snackbar";
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cx("ui-toast", snack ? "ui-toast--snack" : `ui-toast--card ui-tone--${tone}`)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {!snack && (
        <span className="ui-toast__icon">
          <UiIcon name={toneIcon[tone]} size={20} />
        </span>
      )}
      <div className="ui-toast__body">
        {item.title && <div className="ui-toast__title">{item.title}</div>}
        {item.description && <div className="ui-toast__desc">{item.description}</div>}
      </div>
      {item.action && (
        <button
          type="button"
          className="ui-toast__action"
          onClick={() => {
            item.action!.onClick();
            onDismiss();
          }}
        >
          {item.action.label}
        </button>
      )}
      <button type="button" className="ui-toast__x" aria-label="Close" onClick={onDismiss}>
        <UiIcon name="x" size={15} />
      </button>
    </div>
  );
}
