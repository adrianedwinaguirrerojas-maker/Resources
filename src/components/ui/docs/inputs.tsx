"use client";

import { useState } from "react";

import { UiButton } from "../actions";
import { UiErrorMessage, UiHelperText, UiLabel } from "../field";
import {
  UiDatePicker, UiFieldset, UiFileUpload, UiForm, UiFormActions, UiInput, UiNumberInput, UiPasswordInput,
  UiSearchInput, UiTextarea, UiTimePicker, type UiFormValues,
} from "../inputs";
import { UiCheckbox, UiSelect } from "../selection";
import { UiStack } from "../layout";
import { UiIcon } from "../UiIcon";
import type { UiDocEntry } from "./types";

/** Form demo with a visible result (uses state, so it has its own code). */
function FormDemo() {
  const [result, setResult] = useState<UiFormValues | null>(null);
  return (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <UiForm onSubmit={setResult}>
        <UiInput name="name" label="Name" placeholder="Your name" required />
        <UiInput name="email" type="email" label="Email" placeholder="you@email.com" required leftIcon={<UiIcon name="mail" size={18} />} />
        <UiSelect name="role" label="Role" defaultValue="dev" options={[{ value: "dev", label: "Development" }, { value: "design", label: "Design" }, { value: "pm", label: "Product" }]} />
        <UiCheckbox name="terms" label="I accept the terms" />
        <UiFormActions>
          <UiButton type="reset" variant="ghost">Clear</UiButton>
          <UiButton type="submit">Submit</UiButton>
        </UiFormActions>
      </UiForm>
      {result && <pre className="uidoc-result">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}

const formCode = `<UiForm onSubmit={(values) => console.log(values)}>
  <UiInput name="name" label="Name" placeholder="Your name" required />
  <UiInput
    name="email"
    type="email"
    label="Email"
    placeholder="you@email.com"
    required
    leftIcon={<UiIcon name="mail" size={18} />}
  />
  <UiSelect
    name="role"
    label="Role"
    defaultValue="dev"
    options={[
      { value: "dev", label: "Development" },
      { value: "design", label: "Design" },
      { value: "pm", label: "Product" },
    ]}
  />
  <UiCheckbox name="terms" label="I accept the terms" />
  <UiFormActions>
    <UiButton type="reset" variant="ghost">Clear</UiButton>
    <UiButton type="submit">Submit</UiButton>
  </UiFormActions>
</UiForm>`;

const W = { width: "100%", maxWidth: 340 } as const;

export const inputDocs: UiDocEntry[] = [
  {
    id: "input",
    name: "Input",
    aliases: ["TextField"],
    category: "inputs",
    description: "Text field with label, help, error, icons and prefixes. Also called TextField.",
    sections: [
      {
        title: "Basic",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiInput label="Name" placeholder="Enter your name" />
            <UiInput label="Email" type="email" placeholder="you@email.com" helper="We’ll never share it." leftIcon={<UiIcon name="mail" size={18} />} required />
            <UiInput label="Website" prefixText="https://" placeholder="mi-sitio.com" />
            <UiInput label="Weight" suffixText="kg" placeholder="70" />
          </UiStack>
        ),
      },
      {
        title: "States and sizes",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiInput label="With error" defaultValue="correo-malo" error="Enter a valid email" />
            <UiInput label="Disabled" defaultValue="Not editable" disabled />
            <UiInput size="sm" placeholder="Small" />
            <UiInput size="lg" placeholder="Large" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["label / helper / error", "ReactNode", "—", "Label, help and error message (true only marks it red)."],
      ["size", '"sm" | "md" | "lg"', '"md"', "Size."],
      ["leftIcon / rightIcon", "ReactNode", "—", "Icons inside the field."],
      ["prefixText / suffixText", "string", "—", 'Fixed text before or after ("https://", "kg").'],
      ["rightSlot", "ReactNode", "—", "Custom content on the right (buttons)."],
      ["…<input> props", "InputHTMLAttributes", "—", "type, placeholder, value, onChange, required, disabled…"],
    ],
  },
  {
    id: "textarea",
    name: "Textarea",
    category: "inputs",
    description: "Long text field. Can grow automatically and show a character counter.",
    sections: [
      {
        title: "Variants",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiTextarea label="Mensaje" placeholder="Tell us what you need…" />
            <UiTextarea label="Auto-grow" autoResize rows={2} placeholder="Write several lines…" helper="Adjusts to the content." />
            <UiTextarea label="With counter" showCount maxLength={120} defaultValue="Maximum 120 characters." />
          </UiStack>
        ),
      },
    ],
    props: [
      ["label / helper / error", "ReactNode", "—", "Label and messages."],
      ["autoResize", "boolean", "false", "Grows with the content."],
      ["showCount / maxLength", "boolean / number", "—", "Character counter."],
      ["rows", "number", "4", "Initial rows."],
    ],
  },
  {
    id: "searchinput",
    name: "SearchInput",
    category: "inputs",
    description: "Search field with magnifier, clear button, Enter to search and Esc to clear.",
    sections: [
      {
        title: "Search",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiSearchInput placeholder="Search products…" />
            <UiSearchInput size="lg" defaultValue="cool palette" />
            <UiSearchInput size="sm" placeholder="Small" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["value / defaultValue", "string", '""', "Search text."],
      ["onChange", "(value: string) => void", "—", "Every time you type."],
      ["onSearch", "(value: string) => void", "—", "When Enter is pressed."],
      ["size / placeholder / disabled", "—", "—", "Appearance and help text."],
    ],
  },
  {
    id: "numberinput",
    name: "NumberInput",
    category: "inputs",
    description: "Numeric input with + and − buttons, keyboard arrows, minimum and maximum.",
    sections: [
      {
        title: "Numbers",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiNumberInput label="Quantity" defaultValue={1} min={1} max={10} helper="Between 1 and 10." />
            <UiNumberInput label="Price" defaultValue={19.9} step={0.1} suffixText="$" />
            <UiNumberInput label="Empty" placeholder="0" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["value / defaultValue", "number | null", "null", "Current value."],
      ["onChange", "(value: number | null) => void", "—", "Called when it changes."],
      ["min / max / step", "number", "-∞ / ∞ / 1", "Limits and step (↑ ↓ or buttons)."],
      ["suffixText / label / helper / error", "—", "—", "Fixed text and messages."],
    ],
  },
  {
    id: "passwordinput",
    name: "PasswordInput",
    category: "inputs",
    description: "Password with a show/hide button and an optional strength meter.",
    sections: [
      {
        title: "With meter",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiPasswordInput label="Password" placeholder="At least 8 characters" />
            <UiPasswordInput label="New password" showStrength defaultValue="Maple#2026!" autoComplete="new-password" />
            <UiPasswordInput label="Weak" showStrength defaultValue="abc" autoComplete="new-password" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["showStrength", "boolean", "false", "Bar that measures how secure it is."],
      ["…UiInput props", "UiInputProps", "—", "label, helper, error, size, value, onChange…"],
    ],
  },
  {
    id: "datepicker",
    name: "DatePicker",
    category: "inputs",
    description: "Date picker with a dropdown calendar (keyboard navigable) and minimum and maximum limits.",
    sections: [
      {
        title: "Dates",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiDatePicker label="Delivery date" helper="Pick a day." />
            <UiDatePicker label="With value" defaultValue={new Date(2026, 9, 25)} />
            <UiDatePicker label="Only from October 10, 2026" min={new Date(2026, 9, 10)} placeholder="From 10/10" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["value / defaultValue", "Date | null", "null", "Selected date."],
      ["onChange", "(date: Date | null) => void", "—", "Called when a date is picked or cleared."],
      ["min / max", "Date", "—", "Allowed dates."],
      ["locale", "string", '"en-US"', "Calendar language."],
      ["name", "string", "—", "Submits the date as YYYY-MM-DD in forms."],
    ],
  },
  {
    id: "timepicker",
    name: "TimePicker",
    category: "inputs",
    description: "Time picker with hour and minute columns, and a \"Now\" button.",
    sections: [
      {
        title: "Hours",
        layout: "stack",
        node: (
          <UiStack style={W}>
            <UiTimePicker label="Start time" />
            <UiTimePicker label="Every 15 minutes" minuteStep={15} defaultValue="14:30" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["value / defaultValue", 'string ("HH:MM")', '""', "24-hour time."],
      ["onChange", "(time: string) => void", "—", "Called when chosen."],
      ["minuteStep", "number", "5", "How many minutes between options."],
    ],
  },
  {
    id: "fileupload",
    name: "FileUpload",
    aliases: ["Dropzone"],
    category: "inputs",
    description: "File upload: drag and drop or browse. Validates type and size, and lists the files.",
    sections: [
      {
        title: "Images and PDF",
        layout: "stack",
        node: (
          <UiStack style={{ width: "100%", maxWidth: 460 }}>
            <UiFileUpload label="Documents" accept="image/*,.pdf" multiple maxSize={2 * 1024 * 1024} helper="Up to 2 MB each." />
            <UiFileUpload label="Profile picture" accept="image/*" title="Drop your photo here" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["accept", "string", "—", 'Allowed types: "image/*,.pdf".'],
      ["multiple", "boolean", "false", "Allows multiple files."],
      ["maxSize", "number (bytes)", "—", "Maximum size per file."],
      ["onFiles", "(files: File[]) => void", "—", "Receives the list of valid files."],
      ["title / label / helper / error", "—", "—", "Textos."],
    ],
  },
  {
    id: "form",
    name: "Form",
    category: "inputs",
    description: "Complete form: collects the field values (by their name) and delivers them as an object.",
    sections: [
      {
        title: "Sample form",
        layout: "center",
        node: <FormDemo />,
        code: formCode,
        note: "The values arrive in onSubmit as { name, email, role, terms }.",
      },
    ],
    props: [
      ["onSubmit", "(values, event) => void", "—", "Receives an object { [name]: value }."],
      ["gap", "number", "18", "Space between fields in px."],
      ["noValidate", "boolean", "false", "Disables the browser’s native validation."],
      ["UiFormActions", "align", '"end"', "Row of buttons at the end of the form."],
    ],
  },
  {
    id: "label",
    name: "Label",
    category: "inputs",
    description: "Field label. With required it adds the required-field asterisk.",
    sections: [
      {
        title: "Labels",
        layout: "stack",
        node: (
          <>
            <UiLabel htmlFor="demo-a">Full name</UiLabel>
            <UiLabel htmlFor="demo-b" required>Email address</UiLabel>
          </>
        ),
      },
    ],
    props: [
      ["htmlFor", "string", "—", "id of the field it belongs to."],
      ["required", "boolean", "false", "Adds the red asterisk."],
    ],
  },
  {
    id: "fieldset",
    name: "Fieldset",
    category: "inputs",
    description: "Groups related fields under a title, optionally inside a box.",
    sections: [
      {
        title: "With and without box",
        layout: "stack",
        node: (
          <>
            <UiFieldset legend="Personal data" description="We only use it for your invoice." card>
              <UiInput label="Name" placeholder="Name" />
              <UiInput label="Document" placeholder="Tax ID" />
            </UiFieldset>
            <UiFieldset legend="Locked" disabled>
              <UiInput label="Not editable" defaultValue="Locked" />
            </UiFieldset>
          </>
        ),
      },
    ],
    props: [
      ["legend", "ReactNode", "—", "Group title."],
      ["description", "ReactNode", "—", "Help text below the title."],
      ["card", "boolean", "false", "Draws a box."],
      ["disabled", "boolean", "false", "Disables all fields inside."],
    ],
  },
  {
    id: "helpertext",
    name: "HelperText / ErrorMessage",
    category: "inputs",
    description: "Help, success or error text to accompany a field.",
    sections: [
      {
        title: "Messages",
        layout: "stack",
        node: (
          <>
            <UiHelperText>Use 8 characters or more.</UiHelperText>
            <UiHelperText tone="success">Username available!</UiHelperText>
            <UiErrorMessage>This field is required.</UiErrorMessage>
          </>
        ),
      },
    ],
    props: [
      ["tone", '"default" | "error" | "success"', '"default"', "Message type (ErrorMessage is already an error)."],
      ["id", "string", "—", "To connect it with aria-describedby."],
    ],
  },
];
