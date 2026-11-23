"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";

import { UiCalendar } from "./calendar";
import { describedBy, labelId, UiField } from "./field";
import { UiIcon } from "./UiIcon";
import { UiPortal } from "./UiTheme";
import { clamp, cx, named, useClickOutside, useControllable, useEscape, useFloating } from "./utils";
import type { UiControlSize } from "./selection";

/* ============================================================
   INPUT / TEXT FIELD
============================================================ */

export interface UiInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "prefix"> {
  label?: ReactNode;
  helper?: ReactNode;
  /** Texto de error, o true para solo marcar en rojo. */
  error?: ReactNode | boolean;
  size?: UiControlSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  /** Texto fijo antes del valor (por ejemplo "https://"). */
  prefixText?: string;
  /** Texto fijo después del valor (por ejemplo "kg"). */
  suffixText?: string;
  /** Contenido propio a la derecha (botones, etc.). */
  rightSlot?: ReactNode;
}

export const UiInput = named(
  forwardRef<HTMLInputElement, UiInputProps>(function UiInput(
    { label, helper, error, size = "md", leftIcon, rightIcon, prefixText, suffixText, rightSlot, required, disabled, className, id: idProp, ...rest },
    ref,
  ) {
    const uid = useId();
    const id = idProp ?? `input-${uid}`;
    return (
      <UiField id={id} label={label} helper={helper} error={error} required={required} className={className}>
        <div className={cx("ui-input", `ui-control--${size}`, !!error && "is-error", disabled && "is-disabled")}>
          {leftIcon && <span className="ui-input__icon">{leftIcon}</span>}
          {prefixText && <span className="ui-input__affix">{prefixText}</span>}
          <input
            ref={ref}
            id={id}
            required={required}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(id, helper, error)}
            className="ui-input__el"
            {...rest}
          />
          {suffixText && <span className="ui-input__affix">{suffixText}</span>}
          {rightIcon && <span className="ui-input__icon">{rightIcon}</span>}
          {rightSlot}
        </div>
      </UiField>
    );
  }),
  "UiInput",
);

/** Otro nombre para UiInput. */
export const UiTextField = UiInput;

/* ============================================================
   TEXTAREA
============================================================ */

export interface UiTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  /** Crece solo según lo que se escribe. */
  autoResize?: boolean;
  /** Muestra el contador (usa maxLength). */
  showCount?: boolean;
}

export const UiTextarea = named(
  forwardRef<HTMLTextAreaElement, UiTextareaProps>(function UiTextarea(
    { label, helper, error, autoResize, showCount, maxLength, rows = 4, required, disabled, className, id: idProp, onChange, value, defaultValue, ...rest },
    ref,
  ) {
    const uid = useId();
    const id = idProp ?? `textarea-${uid}`;
    const inner = useRef<HTMLTextAreaElement | null>(null);
    const [count, setCount] = useState(String(value ?? defaultValue ?? "").length);

    const resize = () => {
      const el = inner.current;
      if (!el || !autoResize) return;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight + 2}px`;
    };
    useEffect(resize);

    return (
      <UiField id={id} label={label} helper={helper} error={error} required={required} className={className}>
        <div className={cx("ui-input ui-textarea", !!error && "is-error", disabled && "is-disabled")}>
          <textarea
            {...rest}
            ref={(n) => {
              inner.current = n;
              if (typeof ref === "function") ref(n);
              else if (ref) ref.current = n;
            }}
            id={id}
            rows={rows}
            maxLength={maxLength}
            required={required}
            disabled={disabled}
            value={value}
            defaultValue={defaultValue}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(id, helper, error)}
            className={cx("ui-input__el", autoResize && "is-auto")}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
              setCount(e.target.value.length);
              onChange?.(e);
            }}
          />
          {showCount && (
            <span className={cx("ui-textarea__count", maxLength && count >= maxLength && "is-max")}>
              {count}
              {maxLength ? ` / ${maxLength}` : ""}
            </span>
          )}
        </div>
      </UiField>
    );
  }),
  "UiTextarea",
);

/* ============================================================
   SEARCH INPUT
============================================================ */

export interface UiSearchInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Se llama al presionar Enter. */
  onSearch?: (value: string) => void;
  placeholder?: string;
  label?: ReactNode;
  helper?: ReactNode;
  size?: UiControlSize;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
}

export const UiSearchInput = named(function UiSearchInput({
  value,
  defaultValue = "",
  onChange,
  onSearch,
  placeholder = "Search…",
  size = "md",
  className,
  ...rest
}: UiSearchInputProps) {
  const [val, setVal] = useControllable<string>(value, defaultValue, onChange);
  const ref = useRef<HTMLInputElement>(null);
  return (
    <UiInput
      ref={ref}
      type="search"
      role="searchbox"
      value={val}
      size={size}
      placeholder={placeholder}
      className={cx("ui-search", className)}
      leftIcon={<UiIcon name="search" size={18} />}
      onChange={(e) => setVal(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onSearch?.(val);
        if (e.key === "Escape" && val) setVal("");
      }}
      rightSlot={
        val ? (
          <button
            type="button"
            className="ui-input__btn"
            aria-label="Clear search"
            onClick={() => {
              setVal("");
              ref.current?.focus();
            }}
          >
            <UiIcon name="x" size={16} />
          </button>
        ) : undefined
      }
      {...rest}
    />
  );
}, "UiSearchInput");

/* ============================================================
   NUMBER INPUT
============================================================ */

export interface UiNumberInputProps {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  required?: boolean;
  disabled?: boolean;
  size?: UiControlSize;
  suffixText?: string;
  placeholder?: string;
  className?: string;
}

export const UiNumberInput = named(function UiNumberInput({
  value,
  defaultValue = null,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  size = "md",
  disabled,
  ...rest
}: UiNumberInputProps) {
  const [val, setVal] = useControllable<number | null>(value, defaultValue, onChange);
  const [text, setText] = useState(val == null ? "" : String(val));
  // sincroniza el texto solo si el valor cambió desde fuera (así "1." no se pierde al escribir)
  useEffect(() => {
    const n = parseFloat(text.replace(",", "."));
    if (val !== (Number.isNaN(n) ? null : n)) setText(val == null ? "" : String(val));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [val]);

  const decimals = (String(step).split(".")[1] ?? "").length;
  const commit = (n: number | null) => setVal(n == null ? null : Number(clamp(n, min, max).toFixed(decimals)));
  const bump = (dir: 1 | -1) => commit((val ?? 0) + dir * step);

  return (
    <UiInput
      {...rest}
      inputMode="decimal"
      size={size}
      disabled={disabled}
      value={text}
      onChange={(e) => {
        const t = e.target.value;
        if (/^-?\d*[.,]?\d*$/.test(t)) {
          setText(t);
          const n = parseFloat(t.replace(",", "."));
          setVal(Number.isNaN(n) ? null : n);
        }
      }}
      onBlur={() => {
        const n = parseFloat(text.replace(",", "."));
        commit(Number.isNaN(n) ? null : n);
        if (Number.isNaN(n)) setText("");
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp") { e.preventDefault(); bump(1); }
        if (e.key === "ArrowDown") { e.preventDefault(); bump(-1); }
      }}
      role="spinbutton"
      aria-valuemin={Number.isFinite(min) ? min : undefined}
      aria-valuemax={Number.isFinite(max) ? max : undefined}
      aria-valuenow={val ?? undefined}
      rightSlot={
        <span className="ui-input__steppers">
          <button type="button" tabIndex={-1} aria-label="Increase" disabled={disabled || (val ?? 0) >= max} onClick={() => bump(1)}>
            <UiIcon name="plus" size={14} strokeWidth={2.4} />
          </button>
          <button type="button" tabIndex={-1} aria-label="Decrease" disabled={disabled || (val ?? 0) <= min} onClick={() => bump(-1)}>
            <UiIcon name="minus" size={14} strokeWidth={2.4} />
          </button>
        </span>
      }
    />
  );
}, "UiNumberInput");

/* ============================================================
   PASSWORD INPUT
============================================================ */

export interface UiPasswordInputProps extends Omit<UiInputProps, "type" | "rightSlot"> {
  /** Barra que mide qué tan segura es la contraseña. */
  showStrength?: boolean;
}

function strengthOf(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return pw ? Math.max(1, Math.min(4, s - (pw.length < 8 ? 1 : 0))) : 0;
}

export const UiPasswordInput = named(
  forwardRef<HTMLInputElement, UiPasswordInputProps>(function UiPasswordInput({ showStrength, onChange, helper, ...rest }, ref) {
    const [show, setShow] = useState(false);
    const [pw, setPw] = useState(String(rest.value ?? rest.defaultValue ?? ""));
    const level = strengthOf(pw);
    const labels = ["", "Weak", "Fair", "Good", "Strong"];
    const tones = ["", "danger", "warning", "info", "success"];
    return (
      <div className="ui-password">
        <UiInput
          ref={ref}
          {...rest}
          type={show ? "text" : "password"}
          autoComplete={rest.autoComplete ?? "current-password"}
          helper={helper}
          onChange={(e) => {
            setPw(e.target.value);
            onChange?.(e);
          }}
          rightSlot={
            <button type="button" className="ui-input__btn" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow(!show)}>
              <UiIcon name={show ? "eye-off" : "eye"} size={18} />
            </button>
          }
        />
        {showStrength && (
          <div className={cx("ui-strength", level > 0 && `ui-tone--${tones[level]}`)} aria-live="polite">
            <div className="ui-strength__bars">
              {[1, 2, 3, 4].map((i) => (
                <span key={i} className={i <= level ? "is-on" : ""} />
              ))}
            </div>
            <span className="ui-strength__label">{level ? `Strength: ${labels[level]}` : "Type a password"}</span>
          </div>
        )}
      </div>
    );
  }),
  "UiPasswordInput",
);

/* ============================================================
   DATE PICKER
============================================================ */

export interface UiDatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  min?: Date;
  max?: Date;
  size?: UiControlSize;
  locale?: string;
  /** Nombre del campo (se envía como AAAA-MM-DD). */
  name?: string;
  className?: string;
}

export const UiDatePicker = named(function UiDatePicker({
  value,
  defaultValue = null,
  onChange,
  label,
  helper,
  error,
  required,
  disabled,
  placeholder = "Pick a date",
  min,
  max,
  size = "md",
  locale = "en-US",
  name,
  className,
}: UiDatePickerProps) {
  const uid = useId();
  const id = `date-${uid}`;
  const [val, setVal] = useControllable<Date | null>(value, defaultValue, onChange);
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const { style } = useFloating({ anchorRef, floatingRef: floatRef, open, offset: 6 });
  const close = () => setOpen(false);
  useClickOutside([anchorRef, floatRef], close, open);
  useEscape(() => {
    close();
    anchorRef.current?.focus();
  }, open);

  const text = val ? new Intl.DateTimeFormat(locale, { day: "2-digit", month: "long", year: "numeric" }).format(val) : "";
  const iso = val ? `${val.getFullYear()}-${String(val.getMonth() + 1).padStart(2, "0")}-${String(val.getDate()).padStart(2, "0")}` : "";

  return (
    <UiField id={id} label={label} helper={helper} error={error} required={required} className={className}>
      <button
        ref={anchorRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={label ? `${labelId(id)} ${id}` : undefined}
        disabled={disabled}
        aria-describedby={describedBy(id, helper, error)}
        className={cx("ui-select ui-picker", `ui-control--${size}`, open && "is-open", !!error && "is-error")}
        onClick={() => setOpen(!open)}
      >
        <UiIcon name="calendar" size={18} className="ui-picker__icon" />
        <span className={cx("ui-select__value", !text && "is-placeholder")}>{text || placeholder}</span>
        {val && !disabled && (
          <span
            role="button"
            tabIndex={-1}
            aria-label="Clear date"
            className="ui-input__btn"
            onClick={(e) => {
              e.stopPropagation();
              setVal(null);
            }}
          >
            <UiIcon name="x" size={15} />
          </span>
        )}
      </button>
      {name && <input type="hidden" name={name} value={iso} />}
      {open && (
        <UiPortal>
          <div ref={floatRef} style={style} className="ui-pop ui-pop--cal" role="dialog" aria-label="Calendar">
            <UiCalendar
              value={val}
              min={min}
              max={max}
              locale={locale}
              onChange={(d) => {
                setVal(d);
                close();
                anchorRef.current?.focus();
              }}
            />
          </div>
        </UiPortal>
      )}
    </UiField>
  );
}, "UiDatePicker");

/* ============================================================
   TIME PICKER
============================================================ */

export interface UiTimePickerProps {
  /** Hora en formato "HH:MM" (24 horas). */
  value?: string;
  defaultValue?: string;
  onChange?: (time: string) => void;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  /** Cada cuántos minutos hay una opción (5, 10, 15, 30…). */
  minuteStep?: number;
  size?: UiControlSize;
  name?: string;
  className?: string;
}

export const UiTimePicker = named(function UiTimePicker({
  value,
  defaultValue = "",
  onChange,
  label,
  helper,
  error,
  required,
  disabled,
  placeholder = "Pick a time",
  minuteStep = 5,
  size = "md",
  name,
  className,
}: UiTimePickerProps) {
  const uid = useId();
  const id = `time-${uid}`;
  const [val, setVal] = useControllable<string>(value, defaultValue, onChange);
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const { style } = useFloating({ anchorRef, floatingRef: floatRef, open, offset: 6 });
  const close = () => setOpen(false);
  useClickOutside([anchorRef, floatRef], close, open);
  useEscape(() => {
    close();
    anchorRef.current?.focus();
  }, open);

  const [hh, mm] = val ? val.split(":") : ["", ""];
  const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
  const minutes = useMemo(() => Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => String(i * minuteStep).padStart(2, "0")), [minuteStep]);
  const set = (h: string, m: string) => setVal(`${h || "00"}:${m || "00"}`);

  // lleva la hora elegida a la vista al abrir
  useEffect(() => {
    if (!open) return;
    floatRef.current?.querySelectorAll<HTMLElement>(".is-on").forEach((el) => el.scrollIntoView({ block: "center" }));
  }, [open]);

  return (
    <UiField id={id} label={label} helper={helper} error={error} required={required} className={className}>
      <button
        ref={anchorRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={label ? `${labelId(id)} ${id}` : undefined}
        disabled={disabled}
        aria-describedby={describedBy(id, helper, error)}
        className={cx("ui-select ui-picker", `ui-control--${size}`, open && "is-open", !!error && "is-error")}
        onClick={() => setOpen(!open)}
      >
        <UiIcon name="clock" size={18} className="ui-picker__icon" />
        <span className={cx("ui-select__value", !val && "is-placeholder")}>{val || placeholder}</span>
        <UiIcon name="chevron-down" size={18} className="ui-select__chev" />
      </button>
      {name && <input type="hidden" name={name} value={val} />}
      {open && (
        <UiPortal>
          <div ref={floatRef} style={style} className="ui-pop ui-pop--time" role="dialog" aria-label="Select time">
            <div className="ui-time">
              <div className="ui-time__col" role="listbox" aria-label="Hours">
                {hours.map((h) => (
                  <button key={h} type="button" role="option" aria-selected={h === hh} className={cx("ui-time__opt", h === hh && "is-on")} onClick={() => set(h, mm)}>
                    {h}
                  </button>
                ))}
              </div>
              <div className="ui-time__col" role="listbox" aria-label="Minutes">
                {minutes.map((m) => (
                  <button key={m} type="button" role="option" aria-selected={m === mm} className={cx("ui-time__opt", m === mm && "is-on")} onClick={() => set(hh, m)}>
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="ui-time__foot">
              <button
                type="button"
                className="ui-time__now"
                onClick={() => {
                  const d = new Date();
                  const m = String(Math.floor(d.getMinutes() / minuteStep) * minuteStep).padStart(2, "0");
                  set(String(d.getHours()).padStart(2, "0"), m);
                }}
              >
                Now
              </button>
              <button type="button" className="ui-time__ok" onClick={close}>
                Done
              </button>
            </div>
          </div>
        </UiPortal>
      )}
    </UiField>
  );
}, "UiTimePicker");

/* ============================================================
   FILE UPLOAD / DROPZONE
============================================================ */

export interface UiFileUploadProps {
  /** Tipos permitidos, por ejemplo "image/*,.pdf". */
  accept?: string;
  multiple?: boolean;
  /** Tamaño máximo por archivo en bytes. */
  maxSize?: number;
  /** Se llama con la lista completa de archivos válidos. */
  onFiles?: (files: File[]) => void;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  disabled?: boolean;
  /** Texto principal de la zona. */
  title?: string;
  className?: string;
}

const formatBytes = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`);

export const UiFileUpload = named(function UiFileUpload({
  accept,
  multiple,
  maxSize,
  onFiles,
  label,
  helper,
  error,
  disabled,
  title = "Drag your files here",
  className,
}: UiFileUploadProps) {
  const uid = useId();
  const id = `file-${uid}`;
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);
  const [drag, setDrag] = useState(false);

  const accepts = (f: File) => {
    if (!accept) return true;
    return accept.split(",").some((rule) => {
      const r = rule.trim().toLowerCase();
      if (r.startsWith(".")) return f.name.toLowerCase().endsWith(r);
      if (r.endsWith("/*")) return f.type.startsWith(r.slice(0, -1));
      return f.type === r;
    });
  };

  const add = (list: FileList | File[] | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const ok: File[] = [];
    const bad: string[] = [];
    for (const f of incoming) {
      if (!accepts(f)) bad.push(`${f.name}: tipo no permitido`);
      else if (maxSize && f.size > maxSize) bad.push(`${f.name}: supera ${formatBytes(maxSize)}`);
      else ok.push(f);
    }
    const next = multiple ? [...files, ...ok] : ok.slice(0, 1).length ? ok.slice(0, 1) : files;
    setRejected(bad);
    setFiles(next);
    onFiles?.(next);
  };

  const remove = (i: number) => {
    const next = files.filter((_, idx) => idx !== i);
    setFiles(next);
    onFiles?.(next);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    if (!disabled) add(e.dataTransfer.files);
  };

  return (
    <UiField id={id} label={label} helper={helper} error={error} className={className}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-describedby={describedBy(id, helper, error)}
        className={cx("ui-drop", drag && "is-drag", disabled && "is-disabled", !!error && "is-error")}
        onClick={() => !disabled && input.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !disabled) {
            e.preventDefault();
            input.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
      >
        <input
          ref={input}
          id={id}
          type="file"
          hidden
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
        <span className="ui-drop__icon">
          <UiIcon name="upload" size={26} />
        </span>
        <strong className="ui-drop__title">{drag ? "Drop to upload" : title}</strong>
        <span className="ui-drop__hint">
          or <u>browse your device</u>
          {(accept || maxSize) && (
            <>
              {" · "}
              {accept && <span>{accept.replace(/,/g, ", ")}</span>}
              {accept && maxSize && " · "}
              {maxSize && <span>max. {formatBytes(maxSize)}</span>}
            </>
          )}
        </span>
      </div>

      {rejected.length > 0 && (
        <ul className="ui-drop__errors" role="alert">
          {rejected.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      )}

      {files.length > 0 && (
        <ul className="ui-drop__list">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="ui-drop__file">
              <span className="ui-drop__fileicon">
                <UiIcon name={f.type.startsWith("image/") ? "image" : "file"} size={18} />
              </span>
              <span className="ui-drop__filename">
                {f.name}
                <small>{formatBytes(f.size)}</small>
              </span>
              <button type="button" className="ui-input__btn" aria-label={`Remove ${f.name}`} onClick={() => remove(i)}>
                <UiIcon name="x" size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </UiField>
  );
}, "UiFileUpload");

/** Otro nombre para UiFileUpload. */
export const UiDropzone = UiFileUpload;

/* ============================================================
   FORM / FIELDSET
============================================================ */

export type UiFormValues = Record<string, FormDataEntryValue | FormDataEntryValue[]>;

export interface UiFormProps {
  /** Recibe los valores del formulario como un objeto { nombre: valor }. */
  onSubmit?: (values: UiFormValues, event: FormEvent<HTMLFormElement>) => void;
  children?: ReactNode;
  /** Separación entre campos en px. */
  gap?: number;
  noValidate?: boolean;
  className?: string;
}

export const UiForm = named(function UiForm({ onSubmit, children, gap = 18, noValidate, className }: UiFormProps) {
  return (
    <form
      className={cx("ui-form", className)}
      style={{ gap }}
      noValidate={noValidate}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const values: UiFormValues = {};
        for (const [k, v] of data.entries()) {
          const prev = values[k];
          values[k] = prev === undefined ? v : Array.isArray(prev) ? [...prev, v] : [prev, v];
        }
        onSubmit?.(values, e);
      }}
    >
      {children}
    </form>
  );
}, "UiForm");

/** Fila de botones al final de un formulario. */
export const UiFormActions = named(function UiFormActions({ children, align = "end" }: { children?: ReactNode; align?: "start" | "end" | "between" }) {
  return <div className={cx("ui-form__actions", `is-${align}`)}>{children}</div>;
}, "UiFormActions");

export interface UiFieldsetProps {
  legend?: ReactNode;
  description?: ReactNode;
  /** Dibuja un recuadro alrededor. */
  card?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  className?: string;
}

export const UiFieldset = named(function UiFieldset({ legend, description, card, disabled, children, className }: UiFieldsetProps) {
  return (
    <fieldset className={cx("ui-fieldset", card && "ui-fieldset--card", className)} disabled={disabled}>
      {legend && <legend className="ui-fieldset__legend">{legend}</legend>}
      {description && <p className="ui-help">{description}</p>}
      {children}
    </fieldset>
  );
}, "UiFieldset");

