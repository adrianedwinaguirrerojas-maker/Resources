"use client";

import type { ReactNode } from "react";
import { UiIcon } from "./UiIcon";
import { cx, named } from "./utils";

/* ---------- Label ---------- */
export interface UiLabelProps {
  id?: string;
  htmlFor?: string;
  /** Agrega un asterisco de campo obligatorio. */
  required?: boolean;
  children?: ReactNode;
  className?: string;
}

export const UiLabel = named(function UiLabel({ id, htmlFor, required, children, className }: UiLabelProps) {
  return (
    <label id={id} htmlFor={htmlFor} className={cx("ui-label", className)}>
      {children}
      {required && (
        <span className="ui-label__req" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}, "UiLabel");

/* ---------- HelperText / ErrorMessage ---------- */
export interface UiHelperTextProps {
  tone?: "default" | "error" | "success";
  id?: string;
  children?: ReactNode;
  className?: string;
}

export const UiHelperText = named(function UiHelperText({ tone = "default", id, children, className }: UiHelperTextProps) {
  if (children == null || children === false) return null;
  return (
    <p id={id} role={tone === "error" ? "alert" : undefined} className={cx("ui-help", tone !== "default" && `ui-help--${tone}`, className)}>
      {tone === "error" && <UiIcon name="alert-triangle" size={14} />}
      {tone === "success" && <UiIcon name="check-circle" size={14} />}
      <span>{children}</span>
    </p>
  );
}, "UiHelperText");

export const UiErrorMessage = named(function UiErrorMessage(props: Omit<UiHelperTextProps, "tone">) {
  return <UiHelperText tone="error" {...props} />;
}, "UiErrorMessage");

/* ---------- Field (etiqueta + control + ayuda/error) ---------- */
export interface UiFieldProps {
  /** id del control (el label apunta a él). */
  id?: string;
  label?: ReactNode;
  helper?: ReactNode;
  /** Mensaje de error (texto) o true para solo marcar el campo en rojo. */
  error?: ReactNode | boolean;
  required?: boolean;
  children?: ReactNode;
  className?: string;
}

/** id de la etiqueta de un campo. */
export const labelId = (id: string) => `${id}-label`;

export const fieldIds = (id: string) => ({ help: `${id}-help`, error: `${id}-error` });

export const UiField = named(function UiField({ id, label, helper, error, required, children, className }: UiFieldProps) {
  const ids = id ? fieldIds(id) : { help: undefined, error: undefined };
  const hasErrorText = error != null && error !== true && error !== false && error !== "";
  return (
    <div className={cx("ui-field", className)}>
      {label != null && (
        <UiLabel id={id ? labelId(id) : undefined} htmlFor={id} required={required}>
          {label}
        </UiLabel>
      )}
      {children}
      {hasErrorText ? <UiErrorMessage id={ids.error}>{error}</UiErrorMessage> : <UiHelperText id={ids.help}>{helper}</UiHelperText>}
    </div>
  );
}, "UiField");

/** Une los ids de ayuda/error para aria-describedby. */
export function describedBy(id: string, helper: unknown, error: unknown) {
  const ids = fieldIds(id);
  const hasErr = error != null && error !== true && error !== false && error !== "";
  return hasErr ? ids.error : helper ? ids.help : undefined;
}
