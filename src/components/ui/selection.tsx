"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { describedBy, labelId, UiField } from "./field";
import { UiIcon } from "./UiIcon";
import { UiPortal } from "./UiTheme";
import { clamp, cx, named, useClickOutside, useControllable, useEscape, useFloating, useIsoLayoutEffect } from "./utils";

export interface UiOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export type UiControlSize = "sm" | "md" | "lg";

const textOf = (o: UiOption) => (typeof o.label === "string" || typeof o.label === "number" ? String(o.label) : o.value);

/* ============================================================
   CHECKBOX
============================================================ */

export interface UiCheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange" | "checked" | "defaultChecked"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Estado "a medias" (algunos hijos marcados). */
  indeterminate?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  size?: UiControlSize;
  error?: boolean;
}

export const UiCheckbox = named(
  forwardRef<HTMLInputElement, UiCheckboxProps>(function UiCheckbox(
    { checked, defaultChecked = false, onChange, indeterminate, label, description, size = "md", error, disabled, className, ...rest },
    ref,
  ) {
    const [value, setValue] = useControllable<boolean>(checked, defaultChecked, onChange);
    const inner = useRef<HTMLInputElement | null>(null);
    useEffect(() => {
      if (inner.current) inner.current.indeterminate = !!indeterminate;
    }, [indeterminate, value]);

    return (
      <label className={cx("ui-check", `ui-check--${size}`, disabled && "is-disabled", error && "is-error", className)}>
        <input
          {...rest}
          ref={(n) => {
            inner.current = n;
            if (typeof ref === "function") ref(n);
            else if (ref) ref.current = n;
          }}
          type="checkbox"
          checked={value}
          disabled={disabled}
          onChange={(e) => setValue(e.target.checked)}
          aria-checked={indeterminate ? "mixed" : value}
        />
        <span className={cx("ui-check__box", indeterminate && "is-indeterminate")} aria-hidden="true">
          <UiIcon name="check" size={14} strokeWidth={3.2} className="ui-check__tick" />
          <UiIcon name="minus" size={14} strokeWidth={3.2} className="ui-check__dash" />
        </span>
        {(label || description) && (
          <span className="ui-check__text">
            {label && <span className="ui-check__label">{label}</span>}
            {description && <span className="ui-check__desc">{description}</span>}
          </span>
        )}
      </label>
    );
  }),
  "UiCheckbox",
);

export interface UiCheckboxGroupProps {
  options: UiOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  orientation?: "vertical" | "horizontal";
  disabled?: boolean;
  size?: UiControlSize;
  className?: string;
}

export const UiCheckboxGroup = named(function UiCheckboxGroup({
  options,
  value,
  defaultValue = [],
  onChange,
  label,
  helper,
  error,
  orientation = "vertical",
  disabled,
  size,
  className,
}: UiCheckboxGroupProps) {
  const [val, setVal] = useControllable<string[]>(value, defaultValue, onChange);
  const id = useId();
  return (
    <fieldset className={cx("ui-fieldset ui-group", className)} aria-describedby={describedBy(id, helper, error)} disabled={disabled}>
      {label && <legend className="ui-fieldset__legend">{label}</legend>}
      <div className={cx("ui-group__items", orientation === "horizontal" && "is-row")}>
        {options.map((o) => (
          <UiCheckbox
            key={o.value}
            size={size}
            label={o.label}
            description={o.description}
            disabled={o.disabled}
            error={!!error}
            checked={val.includes(o.value)}
            onChange={(on) => setVal(on ? [...val, o.value] : val.filter((v) => v !== o.value))}
          />
        ))}
      </div>
      <UiField id={id} helper={helper} error={error} />
    </fieldset>
  );
}, "UiCheckboxGroup");

/* ============================================================
   RADIO
============================================================ */

export interface UiRadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange"> {
  label?: ReactNode;
  description?: ReactNode;
  size?: UiControlSize;
  onChange?: (value: string) => void;
}

export const UiRadio = named(
  forwardRef<HTMLInputElement, UiRadioProps>(function UiRadio(
    { label, description, size = "md", disabled, className, onChange, value, ...rest },
    ref,
  ) {
    return (
      <label className={cx("ui-check ui-radio", `ui-check--${size}`, disabled && "is-disabled", className)}>
        <input ref={ref} type="radio" value={value} disabled={disabled} onChange={(e) => onChange?.(e.target.value)} {...rest} />
        <span className="ui-check__box ui-radio__box" aria-hidden="true">
          <span className="ui-radio__dot" />
        </span>
        {(label || description) && (
          <span className="ui-check__text">
            {label && <span className="ui-check__label">{label}</span>}
            {description && <span className="ui-check__desc">{description}</span>}
          </span>
        )}
      </label>
    );
  }),
  "UiRadio",
);

export interface UiRadioGroupProps {
  options: UiOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  orientation?: "vertical" | "horizontal";
  /** "card" dibuja cada opción como una tarjeta seleccionable. */
  variant?: "default" | "card";
  disabled?: boolean;
  size?: UiControlSize;
  className?: string;
}

export const UiRadioGroup = named(function UiRadioGroup({
  options,
  value,
  defaultValue,
  onChange,
  name,
  label,
  helper,
  error,
  orientation = "vertical",
  variant = "default",
  disabled,
  size,
  className,
}: UiRadioGroupProps) {
  const uid = useId();
  const groupName = name ?? `radio-${uid}`;
  const [val, setVal] = useControllable<string | undefined>(value, defaultValue, onChange as (v: string | undefined) => void);
  return (
    <fieldset
      className={cx("ui-fieldset ui-group", className)}
      role="radiogroup"
      aria-describedby={describedBy(uid, helper, error)}
      disabled={disabled}
    >
      {label && <legend className="ui-fieldset__legend">{label}</legend>}
      <div className={cx("ui-group__items", orientation === "horizontal" && "is-row", variant === "card" && "is-cards")}>
        {options.map((o) => (
          <UiRadio
            key={o.value}
            name={groupName}
            value={o.value}
            size={size}
            label={o.label}
            description={o.description}
            disabled={o.disabled}
            checked={val === o.value}
            onChange={(v) => setVal(v)}
            className={variant === "card" ? "ui-radio--card" : undefined}
          />
        ))}
      </div>
      <UiField id={uid} helper={helper} error={error} />
    </fieldset>
  );
}, "UiRadioGroup");

/* ============================================================
   SWITCH
============================================================ */

export interface UiSwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange" | "checked" | "defaultChecked"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  size?: UiControlSize;
}

export const UiSwitch = named(
  forwardRef<HTMLInputElement, UiSwitchProps>(function UiSwitch(
    { checked, defaultChecked = false, onChange, label, description, size = "md", disabled, className, ...rest },
    ref,
  ) {
    const [value, setValue] = useControllable<boolean>(checked, defaultChecked, onChange);
    return (
      <label className={cx("ui-switch", `ui-switch--${size}`, disabled && "is-disabled", className)}>
        <input {...rest} ref={ref} type="checkbox" role="switch" checked={value} disabled={disabled} onChange={(e) => setValue(e.target.checked)} />
        <span className="ui-switch__track" aria-hidden="true">
          <span className="ui-switch__thumb" />
        </span>
        {(label || description) && (
          <span className="ui-check__text">
            {label && <span className="ui-check__label">{label}</span>}
            {description && <span className="ui-check__desc">{description}</span>}
          </span>
        )}
      </label>
    );
  }),
  "UiSwitch",
);

/* ============================================================
   LISTBOX (interno, lo usan Select y Combobox)
============================================================ */

interface ListboxProps {
  id: string;
  options: UiOption[];
  active: number;
  selected: string | undefined;
  onHover: (i: number) => void;
  onPick: (i: number) => void;
  empty?: ReactNode;
}

function Listbox({ id, options, active, selected, onHover, onPick, empty }: ListboxProps) {
  useEffect(() => {
    document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, id]);

  return (
    <div id={id} role="listbox" className="ui-listbox">
      {options.length === 0 && <div className="ui-listbox__empty">{empty ?? "No results"}</div>}
      {options.map((o, i) => (
        <div
          key={o.value}
          id={`${id}-${i}`}
          role="option"
          aria-selected={o.value === selected}
          aria-disabled={o.disabled || undefined}
          className={cx("ui-opt", i === active && "is-active", o.value === selected && "is-selected")}
          onMouseEnter={() => !o.disabled && onHover(i)}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => !o.disabled && onPick(i)}
        >
          {o.icon && <span className="ui-opt__icon">{o.icon}</span>}
          <span className="ui-opt__text">
            <span className="ui-opt__label">{o.label}</span>
            {o.description && <span className="ui-opt__desc">{o.description}</span>}
          </span>
          {o.value === selected && <UiIcon name="check" size={16} className="ui-opt__check" />}
        </div>
      ))}
    </div>
  );
}

/** Busca el siguiente índice habilitado (circular). */
function nextEnabled(options: UiOption[], from: number, dir: 1 | -1) {
  const n = options.length;
  if (n === 0) return -1;
  for (let step = 1; step <= n; step++) {
    const i = (((from + dir * step) % n) + n) % n;
    if (!options[i].disabled) return i;
  }
  return -1;
}

/* ============================================================
   SELECT
============================================================ */

export interface UiSelectProps {
  options: UiOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  required?: boolean;
  disabled?: boolean;
  size?: UiControlSize;
  /** Nombre del campo (para formularios). */
  name?: string;
  id?: string;
  className?: string;
}

export const UiSelect = named(function UiSelect({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Select an option",
  label,
  helper,
  error,
  required,
  disabled,
  size = "md",
  name,
  id: idProp,
  className,
}: UiSelectProps) {
  const uid = useId();
  const id = idProp ?? `select-${uid}`;
  const listId = `${id}-list`;
  const [val, setVal] = useControllable<string | undefined>(value, defaultValue, onChange as (v: string | undefined) => void);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", t: 0 });
  const { style } = useFloating({ anchorRef: triggerRef, floatingRef: floatRef, open, matchWidth: true, offset: 6 });

  const selected = options.find((o) => o.value === val);

  const openMenu = () => {
    if (disabled) return;
    const i = options.findIndex((o) => o.value === val);
    setActive(i >= 0 ? i : nextEnabled(options, -1, 1));
    setOpen(true);
  };
  const close = () => setOpen(false);
  const pick = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    setVal(o.value);
    close();
    triggerRef.current?.focus();
  };

  useClickOutside([triggerRef, floatRef], close, open);
  useEscape(close, open);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(nextEnabled(options, active, 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(nextEnabled(options, active, -1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(nextEnabled(options, -1, 1)); }
    else if (e.key === "End") { e.preventDefault(); setActive(nextEnabled(options, 0, -1)); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(active); }
    else if (e.key === "Tab") close();
    else if (e.key.length === 1) {
      // buscar escribiendo
      const now = Date.now();
      typed.current.text = now - typed.current.t > 600 ? e.key.toLowerCase() : typed.current.text + e.key.toLowerCase();
      typed.current.t = now;
      const i = options.findIndex((o) => !o.disabled && textOf(o).toLowerCase().startsWith(typed.current.text));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <UiField id={id} label={label} helper={helper} error={error} required={required} className={className}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        aria-labelledby={label ? `${labelId(id)} ${id}` : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, helper, error)}
        disabled={disabled}
        className={cx("ui-select", `ui-control--${size}`, open && "is-open", !!error && "is-error")}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={onKeyDown}
      >
        <span className={cx("ui-select__value", !selected && "is-placeholder")}>
          {selected ? (
            <>
              {selected.icon}
              {selected.label}
            </>
          ) : (
            placeholder
          )}
        </span>
        <UiIcon name="chevron-down" size={18} className="ui-select__chev" />
      </button>
      {name && <input type="hidden" name={name} value={val ?? ""} />}
      {open && (
        <UiPortal>
          <div ref={floatRef} style={style} className="ui-pop ui-pop--list">
            <Listbox id={listId} options={options} active={active} selected={val} onHover={setActive} onPick={pick} />
          </div>
        </UiPortal>
      )}
    </UiField>
  );
}, "UiSelect");

/* ============================================================
   COMBOBOX / AUTOCOMPLETE
============================================================ */

export interface UiComboboxProps {
  options: UiOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode | boolean;
  required?: boolean;
  disabled?: boolean;
  size?: UiControlSize;
  /** Texto cuando ninguna opción coincide. */
  emptyText?: ReactNode;
  name?: string;
  id?: string;
  className?: string;
}

export const UiCombobox = named(function UiCombobox({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Type to search…",
  label,
  helper,
  error,
  required,
  disabled,
  size = "md",
  emptyText,
  name,
  id: idProp,
  className,
}: UiComboboxProps) {
  const uid = useId();
  const id = idProp ?? `combo-${uid}`;
  const listId = `${id}-list`;
  const [val, setVal] = useControllable<string | undefined>(value, defaultValue, onChange as (v: string | undefined) => void);
  const selected = options.find((o) => o.value === val);
  const [query, setQuery] = useState(selected ? textOf(selected) : "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const anchorRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const { style } = useFloating({ anchorRef, floatingRef: floatRef, open, matchWidth: true, offset: 6 });

  // si cambia la selección desde fuera, actualiza el texto
  useEffect(() => {
    setQuery(selected ? textOf(selected) : "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [val]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || (selected && q === textOf(selected).toLowerCase())) return options;
    return options.filter((o) => textOf(o).toLowerCase().includes(q) || String(o.description ?? "").toLowerCase().includes(q));
  }, [options, query, selected]);

  const close = () => {
    setOpen(false);
    setQuery(selected ? textOf(selected) : "");
  };
  const pick = (i: number) => {
    const o = filtered[i];
    if (!o || o.disabled) return;
    setVal(o.value);
    setQuery(textOf(o));
    setOpen(false);
  };
  useClickOutside([anchorRef, floatRef], close, open);
  useEscape(close, open);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) { setOpen(true); setActive(nextEnabled(filtered, -1, 1)); } else setActive(nextEnabled(filtered, active, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(nextEnabled(filtered, active, -1));
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Tab") close();
  };

  return (
    <UiField id={id} label={label} helper={helper} error={error} required={required} className={className}>
      <div ref={anchorRef} className={cx("ui-select ui-combo", `ui-control--${size}`, open && "is-open", !!error && "is-error", disabled && "is-disabled")}>
        <input
          id={id}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && filtered.length ? `${listId}-${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, helper, error)}
          autoComplete="off"
          className="ui-combo__input"
          placeholder={placeholder}
          disabled={disabled}
          value={query}
          onFocus={() => !disabled && setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        <button type="button" tabIndex={-1} aria-label="Show options" disabled={disabled} className="ui-combo__btn" onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen(!open)}>
          <UiIcon name="chevron-down" size={18} className="ui-select__chev" />
        </button>
      </div>
      {name && <input type="hidden" name={name} value={val ?? ""} />}
      {open && (
        <UiPortal>
          <div ref={floatRef} style={style} className="ui-pop ui-pop--list">
            <Listbox id={listId} options={filtered} active={active} selected={val} onHover={setActive} onPick={pick} empty={emptyText} />
          </div>
        </UiPortal>
      )}
    </UiField>
  );
}, "UiCombobox");

/* ============================================================
   SLIDER (un valor o un rango)
============================================================ */

export interface UiSliderProps {
  /** Un número, o [mínimo, máximo] para un rango. */
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: ReactNode;
  /** Muestra el valor actual junto a la etiqueta. */
  showValue?: boolean;
  formatValue?: (n: number) => string;
  disabled?: boolean;
  className?: string;
}

export const UiSlider = named(function UiSlider({
  value,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue,
  formatValue = (n) => String(n),
  disabled,
  className,
}: UiSliderProps) {
  const [val, setVal] = useControllable<number | [number, number]>(value, defaultValue ?? min, onChange);
  const id = useId();
  const isRange = Array.isArray(val);
  const lo = isRange ? val[0] : min;
  const hi = isRange ? val[1] : (val as number);
  const pct = (n: number) => ((clamp(n, min, max) - min) / (max - min || 1)) * 100;

  return (
    <div className={cx("ui-slider", isRange && "ui-slider--range", disabled && "is-disabled", className)}>
      {(label || showValue) && (
        <div className="ui-slider__head">
          {label && <label htmlFor={`${id}-hi`} className="ui-label">{label}</label>}
          {showValue && (
            <output className="ui-slider__value">
              {isRange ? `${formatValue(lo)} – ${formatValue(hi)}` : formatValue(hi)}
            </output>
          )}
        </div>
      )}
      <div className="ui-slider__box" style={{ ["--lo" as string]: `${isRange ? pct(lo) : 0}%`, ["--hi" as string]: `${pct(hi)}%` }}>
        <div className="ui-slider__track">
          <div className="ui-slider__fill" />
        </div>
        {isRange && (
          <input
            type="range"
            aria-label={label ? `${typeof label === "string" ? label : "Value"} minimum` : "Minimum"}
            min={min}
            max={max}
            step={step}
            value={lo}
            disabled={disabled}
            onChange={(e) => setVal([Math.min(Number(e.target.value), hi), hi])}
          />
        )}
        <input
          id={`${id}-hi`}
          type="range"
          aria-label={isRange ? `${typeof label === "string" ? label : "Value"} maximum` : undefined}
          min={min}
          max={max}
          step={step}
          value={hi}
          disabled={disabled}
          onChange={(e) => setVal(isRange ? [lo, Math.max(Number(e.target.value), lo)] : Number(e.target.value))}
        />
      </div>
    </div>
  );
}, "UiSlider");

/* ============================================================
   CHIP / CHIP GROUP
============================================================ */

export type UiTone = "neutral" | "primary" | "secondary" | "accent" | "success" | "warning" | "danger" | "info";

export interface UiChipProps {
  children?: ReactNode;
  /** Chip seleccionable: se marca/desmarca al hacer clic. */
  selected?: boolean;
  onClick?: () => void;
  /** Muestra una "x" para quitar el chip. */
  onDelete?: () => void;
  icon?: ReactNode;
  tone?: UiTone;
  variant?: "soft" | "outline" | "solid";
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
}

export const UiChip = named(function UiChip({
  children,
  selected,
  onClick,
  onDelete,
  icon,
  tone = "primary",
  variant = "soft",
  size = "md",
  disabled,
  className,
}: UiChipProps) {
  const cls = cx("ui-chip", `ui-chip--${variant}`, `ui-chip--${size}`, `ui-tone--${tone}`, selected && "is-selected", onClick && "is-clickable", disabled && "is-disabled", className);
  const body = (
    <>
      {selected && !icon && <UiIcon name="check" size={14} strokeWidth={2.6} />}
      {icon}
      <span>{children}</span>
    </>
  );
  return (
    <span className={cls}>
      {onClick ? (
        <button type="button" className="ui-chip__main" aria-pressed={!!selected} disabled={disabled} onClick={onClick}>
          {body}
        </button>
      ) : (
        <span className="ui-chip__main">{body}</span>
      )}
      {onDelete && (
        <button type="button" className="ui-chip__x" aria-label="Remove" disabled={disabled} onClick={onDelete}>
          <UiIcon name="x" size={13} strokeWidth={2.6} />
        </button>
      )}
    </span>
  );
}, "UiChip");

export interface UiChipGroupProps {
  options: UiOption[];
  /** Varias selecciones (por defecto) o una sola. */
  multiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  tone?: UiTone;
  variant?: "soft" | "outline" | "solid";
  size?: "sm" | "md";
  className?: string;
}

export const UiChipGroup = named(function UiChipGroup({
  options,
  multiple = true,
  value,
  defaultValue = [],
  onChange,
  tone = "primary",
  variant = "outline",
  size,
  className,
}: UiChipGroupProps) {
  const [val, setVal] = useControllable<string[]>(value, defaultValue, onChange);
  const toggle = (v: string) => {
    if (multiple) setVal(val.includes(v) ? val.filter((x) => x !== v) : [...val, v]);
    else setVal(val.includes(v) ? [] : [v]);
  };
  return (
    <div role="group" className={cx("ui-chip-group", className)}>
      {options.map((o) => (
        <UiChip key={o.value} icon={o.icon} tone={tone} variant={variant} size={size} disabled={o.disabled} selected={val.includes(o.value)} onClick={() => toggle(o.value)}>
          {o.label}
        </UiChip>
      ))}
    </div>
  );
}, "UiChipGroup");

/* ============================================================
   SEGMENTED CONTROL
============================================================ */

export interface UiSegmentedControlProps {
  options: UiOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: UiControlSize;
  fullWidth?: boolean;
  "aria-label"?: string;
  className?: string;
}

export const UiSegmentedControl = named(function UiSegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
  size = "md",
  fullWidth,
  className,
  ...rest
}: UiSegmentedControlProps) {
  const [val, setVal] = useControllable<string>(value, defaultValue ?? options[0]?.value ?? "", onChange);
  const index = Math.max(0, options.findIndex((o) => o.value === val));
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);

  // mide el segmento activo para que el indicador siempre coincida, aunque los segmentos midan distinto
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[index];
      if (el) setBox((b) => (b && b.x === el.offsetLeft && b.w === el.offsetWidth ? b : { x: el.offsetLeft, w: el.offsetWidth }));
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (rootRef.current) ro?.observe(rootRef.current);
    return () => ro?.disconnect();
  }, [index, options.length, size, fullWidth]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next = e.key === "Home" ? nextEnabled(options, -1, 1) : e.key === "End" ? nextEnabled(options, 0, -1) : nextEnabled(options, index, dir as 1 | -1);
    if (next >= 0) {
      setVal(options[next].value);
      refs.current[next]?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      role="radiogroup"
      className={cx("ui-seg", `ui-control--${size}`, fullWidth && "ui-seg--full", className)}
      style={{ ["--n" as string]: options.length, ["--i" as string]: index, ...(box ? { ["--x" as string]: `${box.x}px`, ["--w" as string]: `${box.w}px` } : {}) }}
      onKeyDown={onKeyDown}
      {...rest}
    >
      <span className="ui-seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(n) => { refs.current[i] = n; }}
          type="button"
          role="radio"
          aria-checked={o.value === val}
          tabIndex={o.value === val ? 0 : -1}
          disabled={o.disabled}
          className={cx("ui-seg__item", o.value === val && "is-active")}
          onClick={() => setVal(o.value)}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}, "UiSegmentedControl");

/* ============================================================
   TOGGLE GROUP
============================================================ */

export interface UiToggleGroupProps {
  options: UiOption[];
  /** "single": una opción a la vez · "multiple": varias. */
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  size?: UiControlSize;
  variant?: "outline" | "soft";
  /** En "single", permite quitar la selección volviendo a hacer clic. */
  allowEmpty?: boolean;
  /** Solo muestra los íconos (el texto queda como etiqueta accesible). */
  iconOnly?: boolean;
  "aria-label"?: string;
  className?: string;
}

export const UiToggleGroup = named(function UiToggleGroup({
  options,
  type = "multiple",
  value,
  defaultValue = [],
  onChange,
  size = "md",
  variant = "outline",
  allowEmpty = false,
  iconOnly,
  className,
  ...rest
}: UiToggleGroupProps) {
  const [val, setVal] = useControllable<string[]>(value, defaultValue, onChange);
  const toggle = (v: string) => {
    if (type === "multiple") setVal(val.includes(v) ? val.filter((x) => x !== v) : [...val, v]);
    else setVal(val.includes(v) ? (allowEmpty ? [] : val) : [v]);
  };
  return (
    <div role="group" className={cx("ui-toggles", `ui-toggles--${variant}`, `ui-control--${size}`, className)} {...rest}>
      {options.map((o) => {
        const on = val.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            aria-label={iconOnly && typeof o.label === "string" ? o.label : undefined}
            title={iconOnly && typeof o.label === "string" ? o.label : undefined}
            disabled={o.disabled}
            className={cx("ui-toggles__item", on && "is-on", iconOnly && "is-icon")}
            onClick={() => toggle(o.value)}
          >
            {o.icon}
            {!iconOnly && o.label}
          </button>
        );
      })}
    </div>
  );
}, "UiToggleGroup");
