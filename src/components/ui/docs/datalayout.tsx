import { UiButton } from "../actions";
import { UiAvatar, UiBadge } from "../containers";
import { UiCalendar } from "../calendar";
import { UiDataGrid } from "../datagrid";
import { UiChart, UiDescriptions, UiStat, UiTimeline } from "../dataviz";
import {
  UiAspectRatio, UiBox, UiContainer, UiFlex, UiGrid, UiGridItem, UiSpacer, UiStack,
} from "../layout";
import { UiIcon } from "../UiIcon";
import type { UiDocEntry } from "./types";

const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"];

const people = [
  { id: 1, name: "Ana Quispe", role: "Design", city: "La Paz", status: "Active", hours: 38 },
  { id: 2, name: "Luis Mamani", role: "Development", city: "El Alto", status: "On vacation", hours: 0 },
  { id: 3, name: "Rosa Choque", role: "Product", city: "Cochabamba", status: "Active", hours: 41 },
  { id: 4, name: "Mateo Flores", role: "Development", city: "Santa Cruz", status: "Inactive", hours: 12 },
  { id: 5, name: "Sofía Condori", role: "Design", city: "Sucre", status: "Active", hours: 35 },
  { id: 6, name: "Pablo Ticona", role: "Data", city: "La Paz", status: "Active", hours: 44 },
  { id: 7, name: "Valeria Rojas", role: "Product", city: "Tarija", status: "On vacation", hours: 0 },
  { id: 8, name: "Diego Vargas", role: "Development", city: "Oruro", status: "Active", hours: 39 },
  { id: 9, name: "Camila Salazar", role: "Data", city: "La Paz", status: "Inactive", hours: 8 },
  { id: 10, name: "Javier Limachi", role: "Design", city: "Potosí", status: "Active", hours: 33 },
  { id: 11, name: "Noemí Apaza", role: "Development", city: "La Paz", status: "Active", hours: 40 },
];

const gridColumns = [
  { key: "name", header: "Name", sortable: true, render: (r: (typeof people)[number]) => <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 700 }}><UiAvatar name={r.name} size="sm" />{r.name}</span> },
  { key: "role", header: "Role", sortable: true },
  { key: "city", header: "City" },
  { key: "status", header: "Status", sortable: true, render: (r: (typeof people)[number]) => <UiBadge size="sm" tone={r.status === "Active" ? "success" : r.status === "On vacation" ? "warning" : "neutral"}>{r.status}</UiBadge> },
  { key: "hours", header: "Hours", sortable: true, align: "right" as const },
];

export const dataLayoutDocs: UiDocEntry[] = [
  /* ============ DATOS ============ */
  {
    id: "chart",
    name: "Chart",
    category: "data",
    description: "Bar, line, area, donut and pie charts built with SVG. With tooltip, legend and palette colors.",
    thumb: <div style={{ width: 230 }}><UiChart type="bar" height={140} showGrid={false} data={months.map((l, i) => ({ label: l, value: [3, 5, 4, 7, 6, 9, 8][i] }))} /></div>,
    sections: [
      {
        title: "Bars",
        layout: "wide",
        node: <UiChart type="bar" data={months.map((label, i) => ({ label, value: [32, 48, 41, 66, 58, 84, 77][i] }))} />,
      },
      {
        title: "Multiple series (lines)",
        layout: "wide",
        node: (
          <UiChart
            type="line"
            labels={months}
            series={[
              { name: "Visits", data: [120, 180, 150, 240, 210, 320, 290] },
              { name: "Purchases", data: [20, 35, 30, 52, 47, 80, 71], tone: "accent" },
            ]}
          />
        ),
      },
      {
        title: "Area",
        layout: "wide",
        node: <UiChart type="area" labels={months} series={[{ name: "Revenue", data: [12, 19, 15, 28, 24, 36, 33], tone: "secondary" }]} />,
      },
      {
        title: "Grouped bars",
        layout: "wide",
        node: (
          <UiChart
            type="bar"
            labels={["Q1", "Q2", "Q3", "Q4"]}
            series={[
              { name: "2025", data: [40, 55, 48, 70] },
              { name: "2026", data: [52, 68, 61, 92], tone: "secondary" },
            ]}
          />
        ),
      },
      {
        title: "Donut and pie",
        node: (
          <>
            <UiChart
              type="donut"
              centerLabel="Visits"
              data={[
                { label: "Organic", value: 540 },
                { label: "Social", value: 320 },
                { label: "Direct", value: 210 },
                { label: "Email", value: 130, tone: "warning" },
              ]}
            />
            <UiChart type="pie" data={[{ label: "Yes", value: 62 }, { label: "No", value: 25 }, { label: "Maybe", value: 13, tone: "accent" }]} />
          </>
        ),
      },
    ],
    props: [
      ["type", '"bar" | "line" | "area" | "donut" | "pie"', '"bar"', "Chart type."],
      ["data", "{ label, value, tone? }[]", "—", "A single series."],
      ["series / labels", "{ name, data[], tone? }[] / string[]", "—", "Multiple series (bars, lines, area)."],
      ["height", "number", "260", "Chart height in px."],
      ["showGrid / showLegend / curved", "boolean", "true / auto / true", "Grid, legend and smooth lines."],
      ["centerLabel / formatValue", "ReactNode / fn", "— / compact", "Center text of the donut and number formatting."],
    ],
  },
  {
    id: "stat",
    name: "Stat / KPI",
    category: "data",
    description: "Highlighted metric with change indicator and a mini trend chart.",
    sections: [
      {
        title: "Metrics",
        node: (
          <>
            <div style={{ width: 250 }}>
              <UiStat label="Revenue" value="$48,200" delta={12.4} deltaLabel="vs. last month" icon={<UiIcon name="chart" size={18} />} trend={[3, 5, 4, 7, 6, 9, 11]} />
            </div>
            <div style={{ width: 250 }}>
              <UiStat label="Active users" value="2.841" delta={-3.2} deltaLabel="this week" tone="secondary" icon={<UiIcon name="user" size={18} />} trend={[9, 8, 8, 7, 8, 6, 6]} />
            </div>
            <div style={{ width: 250 }}>
              <UiStat label="Errors" value="14" delta={-40} positiveIsGood={false} deltaLabel="fewer errors = better" tone="accent" icon={<UiIcon name="alert-triangle" size={18} />} />
            </div>
          </>
        ),
      },
    ],
    props: [
      ["label / value", "ReactNode", "—", "Metric name and value."],
      ["delta / deltaLabel", "number | string", "—", "Change (the sign decides whether it goes up or down) and its explanation."],
      ["positiveIsGood", "boolean", "true", "If going down is good, set it to false: the colors are inverted."],
      ["icon / tone", "ReactNode / UiTone", '— / "primary"', "Icon and color."],
      ["trend", "number[]", "—", "Mini trend chart."],
      ["bordered", "boolean", "true", "With or without a box."],
    ],
  },
  {
    id: "timeline",
    name: "Timeline",
    category: "data",
    description: "Vertical timeline for histories, orders or activity logs.",
    sections: [
      {
        title: "History",
        layout: "wide",
        node: (
          <div style={{ maxWidth: 460 }}>
            <UiTimeline
              items={[
                { title: "Order confirmed", time: "10:12", description: "We received your payment.", icon: <UiIcon name="check" size={14} strokeWidth={3} />, tone: "success" },
                { title: "Preparing shipment", time: "11:40", description: "We’re packing your products.", tone: "primary" },
                { title: "Delay on the route", time: "14:05", description: "There are roadblocks near your area.", icon: <UiIcon name="alert-triangle" size={14} />, tone: "warning" },
                { title: "Estimated delivery", time: "Tomorrow", tone: "secondary" },
              ]}
            />
          </div>
        ),
      },
      {
        title: "Time below the title",
        layout: "wide",
        node: (
          <div style={{ maxWidth: 420 }}>
            <UiTimeline
              timePosition="inline"
              items={[
                { title: "Ana created the project", time: "3 days ago", tone: "primary" },
                { title: "Luis uploaded 4 files", time: "2 days ago", tone: "accent" },
                { title: "Version 1.0 was released", time: "Yesterday", tone: "success" },
              ]}
            />
          </div>
        ),
      },
    ],
    props: [
      ["items", "UiTimelineItem[]", "—", "{ title, time, description, icon, tone, content }."],
      ["timePosition", '"side" | "inline"', '"side"', "Time on the left or below the title."],
    ],
  },
  {
    id: "calendar",
    name: "Calendar",
    category: "data",
    description: "Monthly calendar with marked events, keyboard navigation (arrows, PageUp/PageDown) and limits.",
    sections: [
      {
        title: "With events",
        node: (
          <UiCalendar
            defaultValue={new Date(2026, 9, 25)}
            markers={[
              { date: "2026-10-12", tone: "primary", label: "Meeting" },
              { date: "2026-10-12", tone: "accent", label: "Delivery" },
              { date: "2026-10-20", tone: "success", label: "Launch" },
              { date: "2026-10-31", tone: "warning", label: "Month-end close" },
            ]}
          />
        ),
      },
      {
        title: "Allowed range and Sunday first",
        node: <UiCalendar weekStartsOn={0} defaultMonth={new Date(2026, 9, 1)} min={new Date(2026, 9, 8)} max={new Date(2026, 9, 24)} />,
      },
    ],
    props: [
      ["value / defaultValue", "Date | null", "null", "Selected date."],
      ["onChange", "(date: Date) => void", "—", "Called when a day is picked."],
      ["markers", "{ date, tone, label }[]", "—", "Event dots."],
      ["min / max", "Date", "—", "Allowed days."],
      ["weekStartsOn / locale", "0 | 1 / string", "1 / \"en-US\"", "First day of the week and language."],
    ],
  },
  {
    id: "descriptions",
    name: "Descriptions / DefinitionList",
    category: "data",
    description: "Detail list (label + value) for user profiles, orders or settings.",
    sections: [
      {
        title: "Profile card",
        layout: "wide",
        node: (
          <UiDescriptions
            title="Order details"
            columns={2}
            items={[
              { label: "Customer", value: "Ana Quispe" },
              { label: "Status", value: <UiBadge tone="success">Delivered</UiBadge> },
              { label: "City", value: "La Paz" },
              { label: "Total", value: "$342.50" },
              { label: "Notes", value: "Leave with the doorman between 9:00 AM and 12:00 PM.", span: 2 },
            ]}
          />
        ),
      },
      {
        title: "Bordered and vertical",
        layout: "wide",
        node: (
          <UiDescriptions
            bordered
            layout="vertical"
            columns={3}
            items={[
              { label: "Plan", value: "Pro" },
              { label: "Cycle", value: "Annual" },
              { label: "Renews", value: "12/03/2027" },
            ]}
          />
        ),
      },
    ],
    props: [
      ["items", "{ label, value, span? }[]", "—", "Label/value pairs."],
      ["title", "ReactNode", "—", "Title."],
      ["columns", "1 | 2 | 3", "2", "Columnas."],
      ["layout / bordered", '"horizontal" | "vertical" / boolean', '"horizontal" / false', "Layout and box."],
    ],
  },
  {
    id: "datagrid",
    name: "DataGrid",
    category: "data",
    description: "Advanced table: sort by column, search, select rows and paginate.",
    thumb: (
      <div style={{ width: 230, border: "1px solid var(--ui-border)", borderRadius: 12, overflow: "hidden", background: "var(--ui-surface)", fontSize: 11 }}>
        {["Name ▲", "Ana Quispe", "Luis Mamani", "Rosa Choque"].map((t, i) => (
          <div key={t} style={{ padding: "7px 12px", borderTop: i ? "1px solid var(--ui-border)" : 0, background: i === 0 ? "var(--ui-surface2)" : undefined, fontWeight: i === 0 ? 800 : 600, color: i === 0 ? "var(--ui-muted)" : undefined }}>{t}</div>
        ))}
      </div>
    ),
    sections: [
      {
        title: "With search, sorting, selection and pagination",
        layout: "wide",
        note: "Click a header to sort. Type in the search box to filter.",
        node: <UiDataGrid searchable selectable pageSize={5} columns={gridColumns} rows={people} />,
        code: `const columns = [
  {
    key: "name", header: "Name", sortable: true,
    render: (r) => <><UiAvatar name={r.name} size="sm" /> {r.name}</>,
  },
  { key: "role", header: "Role", sortable: true },
  { key: "city", header: "City" },
  {
    key: "status", header: "Status", sortable: true,
    render: (r) => <UiBadge tone={r.status === "Active" ? "success" : "neutral"}>{r.status}</UiBadge>,
  },
  { key: "hours", header: "Hours", sortable: true, align: "right" },
];

const rows = [
  { id: 1, name: "Ana Quispe", role: "Design", city: "La Paz", status: "Active", hours: 38 },
  { id: 2, name: "Luis Mamani", role: "Development", city: "El Alto", status: "On vacation", hours: 0 },
  // …
];

<UiDataGrid searchable selectable pageSize={5} columns={columns} rows={rows} />`,
      },
      {
        title: "Compact and striped",
        layout: "wide",
        node: <UiDataGrid dense striped pageSize={4} columns={gridColumns.slice(0, 3)} rows={people} />,
        code: `<UiDataGrid dense striped pageSize={4} columns={columns.slice(0, 3)} rows={rows} />`,
      },
    ],
    props: [
      ["columns", "UiDataGridColumn[]", "—", "{ key, header, sortable, align, width, render(row) }."],
      ["rows / rowKey", "object[] / string", '— / "id"', "Data and unique field."],
      ["searchable", "boolean", "false", "Global search box."],
      ["selectable / onSelectionChange", "boolean / (keys) => void", "false", "Checkboxes to select rows."],
      ["pageSize", "number", "6", "Rows per page."],
      ["toolbar / dense / striped / empty", "—", "—", "Extra content and appearance."],
    ],
  },

  /* ============ LAYOUT ============ */
  {
    id: "container",
    name: "Container",
    category: "layout",
    description: "Centered container with a maximum width so content doesn’t stretch on large screens.",
    sections: [
      {
        title: "Sizes",
        layout: "stack",
        node: (
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
            {(["sm", "md", "lg"] as const).map((s) => (
              <UiContainer key={s} size={s} padding={0}>
                <UiBox p={12} bg="primary-soft" radius="md" color="primary-strong" style={{ textAlign: "center", fontWeight: 700, fontSize: 13 }}>size="{s}"</UiBox>
              </UiContainer>
            ))}
          </div>
        ),
        code: `<UiContainer size="md">\n  <h1>Centered content</h1>\n</UiContainer>\n\n<UiContainer size="xl" padding={32} as="main">\n  …\n</UiContainer>`,
      },
    ],
    props: [
      ["size", '"sm" | "md" | "lg" | "xl" | "full"', '"lg"', "Max width (640 / 860 / 1100 / 1320 px)."],
      ["padding", "number", "24", "Side spacing in px."],
      ["as", "ElementType", '"div"', "HTML tag (main, section…)."],
    ],
  },
  {
    id: "grid",
    name: "Grid",
    category: "layout",
    description: "Grid: fixed or automatic columns based on a minimum width. On mobile it becomes one column.",
    sections: [
      {
        title: "Fixed columns",
        layout: "wide",
        node: (
          <UiGrid columns={3} gap={12}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <UiBox key={n} p={16} bg="primary-soft" radius="md" style={{ textAlign: "center", fontWeight: 800, color: "var(--ui-primary-strong)" }}>{n}</UiBox>
            ))}
          </UiGrid>
        ),
        code: `<UiGrid columns={3} gap={12}>\n  <UiBox p={16} bg="primary-soft" radius="md">1</UiBox>\n  <UiBox p={16} bg="primary-soft" radius="md">2</UiBox>\n  <UiBox p={16} bg="primary-soft" radius="md">3</UiBox>\n  …\n</UiGrid>`,
      },
      {
        title: "Automatic and with large cells",
        layout: "wide",
        node: (
          <UiGrid columns={4} gap={12}>
            <UiGridItem span={2}><UiBox p={20} bg="secondary-soft" radius="md" h="100%" style={{ fontWeight: 800 }}>span 2</UiBox></UiGridItem>
            <UiBox p={20} bg="accent-soft" radius="md">1</UiBox>
            <UiBox p={20} bg="accent-soft" radius="md">2</UiBox>
            <UiBox p={20} bg="surface2" radius="md">3</UiBox>
            <UiGridItem span={3}><UiBox p={20} bg="primary-soft" radius="md" style={{ fontWeight: 800 }}>span 3</UiBox></UiGridItem>
          </UiGrid>
        ),
      },
      {
        title: "Arranges itself (minChildWidth)",
        layout: "wide",
        node: (
          <UiGrid minChildWidth={150} gap={12}>
            {["One", "Two", "Three", "Four", "Five"].map((t) => (
              <UiBox key={t} p={18} border radius="md" bg="surface" style={{ textAlign: "center", fontWeight: 700 }}>{t}</UiBox>
            ))}
          </UiGrid>
        ),
      },
    ],
    props: [
      ["columns", "number", "auto", "Fixed columns. If omitted, they arrange themselves."],
      ["minChildWidth", "number", "240", "Minimum width of each child in auto mode."],
      ["gap / rowGap", "number | string", "16", "Spacing."],
      ["collapse", "boolean", "true", "On mobile it becomes a single column."],
      ["GridItem: span, rowSpan", "number", "—", "How many columns or rows it spans."],
    ],
  },
  {
    id: "stack",
    name: "Stack / Flex",
    category: "layout",
    description: "Stacks items in a column (Stack) or row (Flex) with spacing, alignment and dividers.",
    sections: [
      {
        title: "Stack (column)",
        node: (
          <UiStack gap={10} style={{ width: 240 }}>
            <UiBox p={12} bg="primary-soft" radius="md">One</UiBox>
            <UiBox p={12} bg="secondary-soft" radius="md">Two</UiBox>
            <UiBox p={12} bg="accent-soft" radius="md">Three</UiBox>
          </UiStack>
        ),
      },
      {
        title: "Flex (row) with alignment",
        layout: "wide",
        node: (
          <UiFlex gap={12} align="center" justify="space-between" wrap>
            <UiBox p={12} bg="primary-soft" radius="md">Left</UiBox>
            <UiBox p={24} bg="secondary-soft" radius="md">Center</UiBox>
            <UiBox p={12} bg="accent-soft" radius="md">Right</UiBox>
          </UiFlex>
        ),
      },
    ],
    props: [
      ["direction", '"column" | "row"', 'Stack: "column" · Flex: "row"', "Direction."],
      ["gap", "number | string", "12", "Spacing."],
      ["align / justify", "CSS", "—", "Alignment on both axes."],
      ["wrap", "boolean", "false", "Allows wrapping onto a new line."],
      ["divider", "ReactNode", "—", "Inserted between each child."],
    ],
  },
  {
    id: "box",
    name: "Box",
    category: "layout",
    description: "Generic box with spacing shortcuts, palette color, border, radius and shadow.",
    sections: [
      {
        title: "Shortcuts",
        node: (
          <>
            <UiBox p={18} bg="surface" border radius="lg" shadow="md">With shadow</UiBox>
            <UiBox p={18} bg="primary" color="primary-ink" radius="lg">Primary color</UiBox>
            <UiBox p={18} bg="accent-soft" color="accent-ink" radius="full" px={26}>Pill</UiBox>
            <UiBox p={18} bg="secondary-soft" color="secondary-ink" radius="sm" border>Border and radius</UiBox>
          </>
        ),
      },
    ],
    props: [
      ["p / px / py", "number | string", "—", "Relleno."],
      ["m / mx / my", "number | string", "—", "Margen."],
      ["bg / color", "string", "—", 'Palette color name: "surface", "primary-soft", "accent"…'],
      ["radius / border / shadow", '"none"|"sm"|"md"|"lg"|"full" / boolean / "sm"|"md"|"lg"', "—", "Shape and depth."],
      ["w / h / as", "—", "—", "Size and HTML tag."],
    ],
  },
  {
    id: "aspectratio",
    name: "AspectRatio",
    category: "layout",
    description: "Keeps a fixed aspect ratio (16:9, 1:1…) for images, videos or maps.",
    sections: [
      {
        title: "Ratios",
        node: (
          <>
            <div style={{ width: 220 }}>
              <UiAspectRatio ratio={16 / 9} rounded>
                <UiBox bg="primary" color="primary-ink" h="100%" style={{ display: "grid", placeItems: "center", fontWeight: 800 }}>16 : 9</UiBox>
              </UiAspectRatio>
            </div>
            <div style={{ width: 140 }}>
              <UiAspectRatio ratio={1} rounded>
                <UiBox bg="secondary-soft" color="secondary-ink" h="100%" style={{ display: "grid", placeItems: "center", fontWeight: 800 }}>1 : 1</UiBox>
              </UiAspectRatio>
            </div>
            <div style={{ width: 120 }}>
              <UiAspectRatio ratio={3 / 4} rounded>
                <UiBox bg="accent-soft" color="accent-ink" h="100%" style={{ display: "grid", placeItems: "center", fontWeight: 800 }}>3 : 4</UiBox>
              </UiAspectRatio>
            </div>
          </>
        ),
      },
    ],
    props: [
      ["ratio", "number", "16 / 9", "Width divided by height."],
      ["rounded", "boolean", "false", "Rounded corners."],
      ["children", "ReactNode", "—", "The content stretches to fill the box."],
    ],
  },
  {
    id: "spacer",
    name: "Spacer",
    category: "layout",
    description: "Fixed or flexible space: with no size it pushes everything else to the sides.",
    sections: [
      {
        title: "Fixed and flexible",
        layout: "wide",
        node: (
          <UiFlex align="center" gap={0} style={{ width: "100%", maxWidth: 480, padding: 10, border: "1px solid var(--ui-border)", borderRadius: 14, background: "var(--ui-surface)" }}>
            <strong>Aurora</strong>
            <UiSpacer />
            <UiButton variant="ghost" size="sm">Sign in</UiButton>
            <UiSpacer size={8} />
            <UiButton size="sm">Sign me up</UiButton>
          </UiFlex>
        ),
      },
    ],
    props: [
      ["size", "number", "—", "Size in px. If omitted, it takes all the free space."],
      ["axis", '"horizontal" | "vertical"', '"horizontal"', "Direction of the fixed space."],
    ],
  },
];
