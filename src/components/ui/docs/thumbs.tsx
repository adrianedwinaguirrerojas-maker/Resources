import type { ReactNode } from "react";

import { UiButton } from "../actions";
import { UiCalendar } from "../calendar";
import {
  UiAccordion,
  UiAvatar,
  UiBadge,
  UiDivider,
  UiEmptyState,
  UiList,
  UiSkeleton,
  UiTable,
  UiTabs,
} from "../containers";
import { UiChart, UiDescriptions, UiStat, UiTimeline } from "../dataviz";
import { UiAlert, UiBanner, UiProgressBar } from "../feedback";
import {
  UiDatePicker,
  UiFieldset,
  UiFileUpload,
  UiInput,
  UiNumberInput,
  UiPasswordInput,
  UiSearchInput,
  UiTextarea,
  UiTimePicker,
} from "../inputs";
import { UiStack } from "../layout";
import { UiBreadcrumbs, UiPagination, UiStepper } from "../navigation";
import {
  UiCheckbox,
  UiChip,
  UiCombobox,
  UiRadioGroup,
  UiSelect,
  UiSlider,
  UiSwitch,
} from "../selection";
import { UiIcon } from "../UiIcon";

const w = (width: number, node: ReactNode) => (
  <div style={{ width, maxWidth: "100%" }}>{node}</div>
);

/** Miniaturas compactas para las tarjetas de la lista (id del componente → vista pequeña). */
export const uiThumbs: Record<string, ReactNode> = {
  button: (
    <>
      <UiButton>Save</UiButton>
      <UiButton variant="secondary">Edit</UiButton>
      <UiButton variant="outline">Cancel</UiButton>
      <UiButton variant="danger" size="sm">
        Delete
      </UiButton>
    </>
  ),
  checkbox: (
    <UiStack gap={10}>
      <UiCheckbox label="Checked" defaultChecked />
      <UiCheckbox label="Indeterminate" indeterminate />
      <UiCheckbox label="Unchecked" />
    </UiStack>
  ),
  radio: (
    <UiRadioGroup
      defaultValue="pro"
      options={[
        { value: "free", label: "Free" },
        { value: "pro", label: "Pro" },
        { value: "team", label: "Team" },
      ]}
    />
  ),
  switch: (
    <UiStack gap={12}>
      <UiSwitch label="Notifications" defaultChecked />
      <UiSwitch label="Airplane mode" />
    </UiStack>
  ),
  select: w(
    220,
    <UiSelect
      label="Fruit"
      defaultValue="mango"
      options={[
        { value: "mango", label: "Mango" },
        { value: "papaya", label: "Papaya" },
      ]}
    />,
  ),
  combobox: w(
    220,
    <UiCombobox
      label="Country"
      placeholder="Type to search…"
      options={[{ value: "bo", label: "Bolivia" }]}
    />,
  ),
  chips: (
    <>
      <UiChip>Soft</UiChip>
      <UiChip variant="outline">Outline</UiChip>
      <UiChip variant="solid">Solid</UiChip>
      <UiChip tone="accent">Accent</UiChip>
    </>
  ),
  slider: w(220, <UiSlider label="Price" showValue defaultValue={[20, 70]} />),
  input: w(
    220,
    <UiInput
      label="Email"
      placeholder="you@email.com"
      leftIcon={<UiIcon name="mail" size={18} />}
    />,
  ),
  textarea: w(
    220,
    <UiTextarea label="Mensaje" rows={2} placeholder="Tell us…" />,
  ),
  searchinput: w(220, <UiSearchInput defaultValue="cool palette" />),
  numberinput: w(
    150,
    <UiNumberInput label="Quantity" defaultValue={3} min={1} />,
  ),
  passwordinput: w(
    220,
    <UiPasswordInput
      label="Password"
      showStrength
      defaultValue="Maple#2026!"
      autoComplete="new-password"
    />,
  ),
  datepicker: w(
    220,
    <UiDatePicker label="Date" defaultValue={new Date(2026, 9, 25)} />,
  ),
  timepicker: w(200, <UiTimePicker label="Time" defaultValue="14:30" />),
  fileupload: w(230, <UiFileUpload title="Drop your files" />),
  form: w(
    220,
    <UiStack gap={10}>
      <UiInput size="sm" placeholder="Name" />
      <UiButton size="sm" fullWidth>
        Submit
      </UiButton>
    </UiStack>,
  ),
  fieldset: w(
    230,
    <UiFieldset legend="Data" card>
      <UiInput size="sm" placeholder="Name" />
    </UiFieldset>,
  ),
  accordion: w(
    230,
    <UiAccordion
      defaultValue={["a"]}
      items={[
        { id: "a", title: "Shipping", content: "3 to 5 days." },
        { id: "b", title: "Payments", content: "QR or card." },
      ]}
    />,
  ),
  tabs: w(
    230,
    <UiTabs
      defaultValue="a"
      items={[
        { id: "a", label: "Summary", content: "Overview." },
        { id: "b", label: "Settings", content: "" },
      ]}
    />,
  ),
  table: w(
    230,
    <UiTable
      dense
      columns={[
        { key: "n", header: "Name" },
        { key: "r", header: "Role" },
      ]}
      rows={[
        { id: 1, n: "Ana", r: "Design" },
        { id: 2, n: "Luis", r: "Dev" },
      ]}
    />,
  ),
  list: w(
    230,
    <UiList
      items={[
        {
          id: "1",
          title: "Ana Quispe",
          leading: <UiAvatar name="Ana Quispe" size="sm" />,
          trailing: (
            <UiBadge size="sm" tone="success">
              Active
            </UiBadge>
          ),
        },
        {
          id: "2",
          title: "Luis Mamani",
          leading: <UiAvatar name="Luis Mamani" size="sm" />,
        },
      ]}
    />,
  ),
  skeleton: w(
    200,
    <div style={{ display: "flex", gap: 12 }}>
      <UiSkeleton variant="circle" width={44} height={44} />
      <div style={{ flex: 1 }}>
        <UiSkeleton lines={3} />
      </div>
    </div>,
  ),
  divider: w(200, <UiDivider label="or continue with" />),
  emptystate: (
    <div style={{ zoom: 0.8 }}>
      <UiEmptyState
        compact
        title="No results"
        description="Try another search."
      />
    </div>
  ),
  breadcrumbs: (
    <UiBreadcrumbs
      items={[
        { label: "Home", href: "#" },
        { label: "Store", href: "#" },
        { label: "Shoes" },
      ]}
    />
  ),
  pagination: <UiPagination pageCount={8} defaultPage={3} />,
  stepper: w(
    230,
    <UiStepper
      defaultCurrent={1}
      steps={[{ title: "Account" }, { title: "Payment" }, { title: "End" }]}
    />,
  ),
  alert: w(
    240,
    <UiAlert tone="success" title="All set!">
      Payment processed.
    </UiAlert>,
  ),
  progress: w(
    220,
    <UiStack gap={14}>
      <UiProgressBar label="Uploading" showValue value={64} />
      <UiProgressBar value={35} tone="secondary" size="sm" />
    </UiStack>,
  ),
  banner: w(
    250,
    <UiBanner action={<a href="#">View</a>}>Fall deals!</UiBanner>,
  ),
  chart: w(
    240,
    <UiChart
      type="area"
      height={150}
      showGrid={false}
      labels={["A", "B", "C", "D", "E", "F"]}
      series={[
        { name: "Revenue", data: [4, 7, 5, 9, 8, 12], tone: "secondary" },
      ]}
    />,
  ),
  stat: w(
    210,
    <UiStat
      label="Revenue"
      value="$48,200"
      delta={12.4}
      trend={[3, 5, 4, 7, 6, 9, 11]}
    />,
  ),
  timeline: w(
    220,
    <UiTimeline
      timePosition="inline"
      items={[
        { title: "Order confirmed", time: "10:12", tone: "success" },
        { title: "On the way", time: "14:05", tone: "primary" },
      ]}
    />,
  ),
  calendar: (
    <div style={{ zoom: 0.5 }}>
      <UiCalendar
        defaultValue={new Date(2026, 9, 25)}
        markers={[{ date: "2026-10-12", tone: "accent" }]}
      />
    </div>
  ),
  descriptions: w(
    220,
    <UiDescriptions
      columns={1}
      items={[
        { label: "Customer", value: "Ana Quispe" },
        { label: "Total", value: "$342.50" },
      ]}
    />,
  ),
};
