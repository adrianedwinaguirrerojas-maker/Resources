import {
  UiCheckbox, UiCheckboxGroup, UiChip, UiChipGroup, UiCombobox, UiRadioGroup, UiSegmentedControl,
  UiSelect, UiSlider, UiSwitch, UiToggleGroup, type UiOption,
} from "../selection";
import { UiStack } from "../layout";
import { UiIcon } from "../UiIcon";
import type { UiDocEntry } from "./types";

const fruits: UiOption[] = [
  { value: "mango", label: "Mango" },
  { value: "papaya", label: "Papaya" },
  { value: "chirimoya", label: "Cherimoya" },
  { value: "maracuya", label: "Passion fruit" },
  { value: "tuna", label: "Prickly pear", disabled: true },
];

const countries: UiOption[] = [
  { value: "bo", label: "Bolivia", description: "La Paz · Sucre" },
  { value: "pe", label: "Peru", description: "Lima" },
  { value: "cl", label: "Chile", description: "Santiago" },
  { value: "ar", label: "Argentina", description: "Buenos Aires" },
  { value: "co", label: "Colombia", description: "Bogotá" },
  { value: "uy", label: "Uruguay", description: "Montevideo" },
];

export const selectionDocs: UiDocEntry[] = [
  {
    id: "checkbox",
    name: "Checkbox",
    category: "selection",
    description: "Checkbox: checked, unchecked, indeterminate, disabled and in a group.",
    sections: [
      {
        title: "States",
        layout: "stack",
        node: (
          <>
            <UiCheckbox label="Unchecked" />
            <UiCheckbox label="Checked" defaultChecked />
            <UiCheckbox label="Indeterminate" indeterminate />
            <UiCheckbox label="Disabled" disabled />
            <UiCheckbox label="Checked and disabled" disabled defaultChecked />
            <UiCheckbox label="With error" error />
          </>
        ),
      },
      {
        title: "With description and sizes",
        layout: "stack",
        node: (
          <>
            <UiCheckbox size="sm" label="Small" />
            <UiCheckbox label="Get updates" description="We’ll email you once a month, no spam." defaultChecked />
            <UiCheckbox size="lg" label="Large" />
          </>
        ),
      },
      {
        title: "Group (CheckboxGroup)",
        node: (
          <UiCheckboxGroup
            label="Which fruits do you like?"
            helper="You can choose several."
            defaultValue={["mango"]}
            options={fruits}
          />
        ),
      },
    ],
    props: [
      ["checked / defaultChecked", "boolean", "false", "Checked state (controlled / initial)."],
      ["onChange", "(checked: boolean) => void", "—", "Called when checked or unchecked."],
      ["indeterminate", "boolean", "false", "\"Indeterminate\" state."],
      ["label / description", "ReactNode", "—", "Text and help next to the checkbox."],
      ["size", '"sm" | "md" | "lg"', '"md"', "Size."],
      ["error", "boolean", "false", "Marks the checkbox in red."],
      ["CheckboxGroup: options, value, onChange", "UiOption[], string[], fn", "—", "Group of checkboxes with a list of options."],
    ],
  },
  {
    id: "radio",
    name: "RadioGroup",
    aliases: ["Radio"],
    category: "selection",
    description: "Single selection among several options. Keyboard arrows change the option.",
    sections: [
      {
        title: "Vertical and horizontal",
        node: (
          <>
            <UiRadioGroup label="Plan" defaultValue="pro" options={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }, { value: "team", label: "Team", disabled: true }]} />
            <UiRadioGroup label="Size" orientation="horizontal" defaultValue="m" options={[{ value: "s", label: "S" }, { value: "m", label: "M" }, { value: "l", label: "L" }]} />
          </>
        ),
      },
      {
        title: "As cards",
        layout: "wide",
        node: (
          <UiRadioGroup
            variant="card"
            label="Shipping"
            defaultValue="std"
            options={[
              { value: "std", label: "Standard", description: "3 to 5 days · free" },
              { value: "fast", label: "Express", description: "24 hours · $25" },
            ]}
          />
        ),
      },
    ],
    props: [
      ["options", "UiOption[]", "—", "Options: { value, label, description, disabled }."],
      ["value / defaultValue", "string", "—", "Selected option (controlled / initial)."],
      ["onChange", "(value: string) => void", "—", "Called when another option is chosen."],
      ["variant", '"default" | "card"', '"default"', "Style of each option."],
      ["orientation", '"vertical" | "horizontal"', '"vertical"', "Layout."],
      ["label / helper / error", "ReactNode", "—", "Group title and messages."],
    ],
  },
  {
    id: "switch",
    name: "Switch",
    aliases: ["Toggle"],
    category: "selection",
    description: "Switch to turn something on or off instantly.",
    sections: [
      {
        title: "States and sizes",
        layout: "stack",
        node: (
          <>
            <UiSwitch label="Notifications" defaultChecked />
            <UiSwitch label="Airplane mode" />
            <UiSwitch label="Disabled" disabled />
            <UiSwitch size="sm" label="Small" defaultChecked />
            <UiSwitch size="lg" label="Large" description="With a description below." defaultChecked />
          </>
        ),
      },
    ],
    props: [
      ["checked / defaultChecked", "boolean", "false", "On state (controlled / initial)."],
      ["onChange", "(checked: boolean) => void", "—", "Called when it changes."],
      ["label / description", "ReactNode", "—", "Text next to the switch."],
      ["size", '"sm" | "md" | "lg"', '"md"', "Size."],
    ],
  },
  {
    id: "select",
    name: "Select",
    category: "selection",
    description: "Keyboard-accessible dropdown selector: arrows, Enter, Esc and type-to-search.",
    sections: [
      {
        title: "Basic",
        layout: "stack",
        node: (
          <>
            <UiStack style={{ width: 280 }}>
              <UiSelect label="Favorite fruit" placeholder="Pick a fruit" options={fruits} />
              <UiSelect label="With initial value" defaultValue="papaya" options={fruits} helper="Type a letter to jump to an option." />
            </UiStack>
          </>
        ),
      },
      {
        title: "Sizes, error and disabled",
        layout: "stack",
        node: (
          <UiStack style={{ width: 280 }}>
            <UiSelect size="sm" placeholder="Small" options={fruits} />
            <UiSelect size="lg" placeholder="Large" options={fruits} />
            <UiSelect label="Country" required error="Pick a country to continue" options={countries} />
            <UiSelect disabled placeholder="Disabled" options={fruits} />
          </UiStack>
        ),
      },
    ],
    props: [
      ["options", "UiOption[]", "—", "Options: { value, label, description, icon, disabled }."],
      ["value / defaultValue", "string", "—", "Selected value (controlled / initial)."],
      ["onChange", "(value: string) => void", "—", "Called when chosen."],
      ["placeholder", "string", '"Select an option"', "Text when nothing is selected."],
      ["label / helper / error", "ReactNode", "—", "Field label and messages."],
      ["size / disabled / required / name", "—", "—", "Size, state and name for forms."],
    ],
  },
  {
    id: "combobox",
    name: "Combobox",
    aliases: ["Autocomplete"],
    category: "selection",
    description: "Searchable selection: type and the options are filtered (autocomplete).",
    sections: [
      {
        title: "With search",
        node: (
          <UiStack style={{ width: 300 }}>
            <UiCombobox label="Country" placeholder="Type: bol, per, chi…" options={countries} helper="Try typing part of the name or city." />
            <UiCombobox label="With initial value" defaultValue="cl" options={countries} emptyText="No country matches" />
          </UiStack>
        ),
      },
    ],
    props: [
      ["options", "UiOption[]", "—", "Options that are filtered as you type."],
      ["value / defaultValue", "string", "—", "Selected value."],
      ["onChange", "(value: string) => void", "—", "Called when an option is chosen."],
      ["emptyText", "ReactNode", '"No results"', "Message when nothing matches."],
      ["label / helper / error / size", "—", "—", "Same as Select."],
    ],
  },
  {
    id: "slider",
    name: "Slider",
    category: "selection",
    description: "Value or range selector by dragging. With keyboard: arrows, Home and End.",
    sections: [
      {
        title: "Single value and range",
        layout: "stack",
        node: (
          <UiStack style={{ width: 340 }} gap={22}>
            <UiSlider label="Volume" showValue defaultValue={40} />
            <UiSlider label="Price" showValue min={0} max={1000} step={10} defaultValue={[200, 650]} formatValue={(n) => `$${n}`} />
            <UiSlider label="Disabled" defaultValue={60} disabled />
          </UiStack>
        ),
        code: `<UiSlider label="Volume" showValue defaultValue={40} />\n\n<UiSlider\n  label="Price"\n  showValue\n  min={0}\n  max={1000}\n  step={10}\n  defaultValue={[200, 650]}\n  formatValue={(n) => \`Bs \${n}\`}\n/>`,
      },
    ],
    props: [
      ["value / defaultValue", "number | [number, number]", "min", "A number, or [min, max] for a range."],
      ["onChange", "(value) => void", "—", "Called when the control is moved."],
      ["min / max / step", "number", "0 / 100 / 1", "Limits and step."],
      ["label / showValue", "ReactNode / boolean", "—", "Label and visible value."],
      ["formatValue", "(n: number) => string", "String", "How the value is displayed."],
    ],
  },
  {
    id: "chips",
    name: "Chips",
    aliases: ["Chip", "ChipGroup"],
    category: "selection",
    description: "Small tags: informative, selectable (filters) or with a button to remove them.",
    sections: [
      {
        title: "Variants and tones",
        node: (
          <>
            <UiChip variant="soft">Soft</UiChip>
            <UiChip variant="outline">Outline</UiChip>
            <UiChip variant="solid">Solid</UiChip>
            <UiChip tone="secondary">Secondary</UiChip>
            <UiChip tone="accent">Accent</UiChip>
            <UiChip tone="success">Success</UiChip>
            <UiChip tone="warning">Warning</UiChip>
            <UiChip tone="danger">Error</UiChip>
          </>
        ),
      },
      {
        title: "With icon and removable",
        node: (
          <>
            <UiChip icon={<UiIcon name="star" size={14} />} tone="accent">Favorite</UiChip>
            <UiChip onDelete={() => {}} tone="secondary">React</UiChip>
            <UiChip onDelete={() => {}} variant="outline">Next.js</UiChip>
          </>
        ),
      },
      {
        title: "Selectable filters (ChipGroup)",
        node: (
          <UiChipGroup
            defaultValue={["frio"]}
            options={[
              { value: "frio", label: "Cool" },
              { value: "calido", label: "Warm" },
              { value: "neutro", label: "Neutral" },
              { value: "vivo", label: "Vivid" },
            ]}
          />
        ),
      },
    ],
    props: [
      ["tone", '"neutral" | "primary" | "secondary" | "accent" | "success" | "warning" | "danger" | "info"', '"primary"', "Color."],
      ["variant", '"soft" | "outline" | "solid"', '"soft"', "Estilo."],
      ["selected / onClick", "boolean / fn", "—", "Makes the chip selectable."],
      ["onDelete", "() => void", "—", "Shows the \"x\" to remove it."],
      ["ChipGroup: options, multiple, value, onChange", "—", "multiple: true", "Group of filters."],
    ],
  },
  {
    id: "segmented",
    name: "SegmentedControl",
    category: "selection",
    description: "Segmented selector with an animated indicator. Ideal for switching views.",
    sections: [
      {
        title: "Basic",
        layout: "stack",
        node: (
          <>
            <UiSegmentedControl defaultValue="mes" options={[{ value: "dia", label: "Day" }, { value: "semana", label: "Week" }, { value: "mes", label: "Mes" }]} aria-label="Period" />
            <UiSegmentedControl
              defaultValue="grid"
              aria-label="View"
              options={[
                { value: "list", label: "List", icon: <UiIcon name="list" size={16} /> },
                { value: "grid", label: "Grid", icon: <UiIcon name="grid" size={16} /> },
                { value: "chart", label: "Chart", icon: <UiIcon name="chart" size={16} /> },
              ]}
            />
            <UiSegmentedControl size="sm" defaultValue="b" options={[{ value: "a", label: "Small" }, { value: "b", label: "Control" }]} />
          </>
        ),
      },
      {
        title: "Full width",
        layout: "wide",
        node: <UiSegmentedControl fullWidth defaultValue="b" options={[{ value: "a", label: "One" }, { value: "b", label: "Two" }, { value: "c", label: "Three" }]} />,
      },
    ],
    props: [
      ["options", "UiOption[]", "—", "Segments: { value, label, icon, disabled }."],
      ["value / defaultValue", "string", "first option", "Active segment."],
      ["onChange", "(value: string) => void", "—", "Called when it changes."],
      ["size", '"sm" | "md" | "lg"', '"md"', "Size."],
      ["fullWidth", "boolean", "false", "Takes up the full width."],
    ],
  },
  {
    id: "togglegroup",
    name: "ToggleGroup",
    category: "selection",
    description: "Group of toggle buttons: only one (single) or several (multiple).",
    sections: [
      {
        title: "Several (multiple)",
        node: (
          <UiToggleGroup
            aria-label="Format"
            iconOnly
            defaultValue={["bold"]}
            options={[
              { value: "bold", label: "Bold", icon: <UiIcon name="bold" size={17} /> },
              { value: "italic", label: "Italic", icon: <UiIcon name="italic" size={17} /> },
              { value: "underline", label: "Underline", icon: <UiIcon name="underline" size={17} /> },
            ]}
          />
        ),
      },
      {
        title: "Only one (single)",
        node: (
          <>
            <UiToggleGroup
              type="single"
              aria-label="Alignment"
              iconOnly
              defaultValue={["left"]}
              options={[
                { value: "left", label: "Left", icon: <UiIcon name="align-left" size={17} /> },
                { value: "center", label: "Center", icon: <UiIcon name="align-center" size={17} /> },
                { value: "right", label: "Right", icon: <UiIcon name="align-right" size={17} /> },
              ]}
            />
            <UiToggleGroup type="single" variant="soft" defaultValue={["b"]} options={[{ value: "a", label: "Soft" }, { value: "b", label: "Variant" }, { value: "c", label: "Soft" }]} />
          </>
        ),
      },
    ],
    props: [
      ["options", "UiOption[]", "—", "Buttons: { value, label, icon, disabled }."],
      ["type", '"single" | "multiple"', '"multiple"', "One option or several at a time."],
      ["value / defaultValue", "string[]", "[]", "Active options."],
      ["onChange", "(value: string[]) => void", "—", "Called when it changes."],
      ["variant / size / iconOnly", "—", '"outline" / "md"', "Group appearance."],
      ["allowEmpty", "boolean", "false", "In single mode, allows clearing the selection."],
    ],
  },
];
