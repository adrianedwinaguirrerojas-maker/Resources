import { UiButton, UiIconButton } from "../actions";
import {
  UiAccordion,
  UiAvatar,
  UiAvatarGroup,
  UiBadge,
  UiCard,
  UiCardContent,
  UiCardFooter,
  UiCardHeader,
  UiCardMedia,
  UiClose,
  UiDivider,
  UiDrawer,
  UiEmptyState,
  UiExpandableCard,
  UiList,
  UiModal,
  UiPopover,
  UiSkeleton,
  UiTable,
  UiTabs,
  UiTooltip,
} from "../containers";
import { UiInput } from "../inputs";
import { UiStack } from "../layout";
import { UiStat } from "../dataviz";
import { UiIcon } from "../UiIcon";
import type { UiDocEntry } from "./types";

const rows = [
  { id: 1, name: "Ana Quispe", role: "Design", status: "Active", hours: 38 },
  {
    id: 2,
    name: "Luis Mamani",
    role: "Development",
    status: "On vacation",
    hours: 0,
  },
  {
    id: 3,
    name: "Rosa Choque",
    role: "Product",
    status: "Active",
    hours: 41,
  },
  {
    id: 4,
    name: "Mateo Flores",
    role: "Development",
    status: "Inactive",
    hours: 12,
  },
];

const tableColumns = [
  { key: "name", header: "Name" },
  { key: "role", header: "Role" },
  {
    key: "status",
    header: "Status",
    render: (r: (typeof rows)[number]) => (
      <UiBadge
        tone={
          r.status === "Active"
            ? "success"
            : r.status === "On vacation"
              ? "warning"
              : "neutral"
        }
        size="sm"
      >
        {r.status}
      </UiBadge>
    ),
  },
  { key: "hours", header: "Hours", align: "right" as const },
];

export const containerDocs: UiDocEntry[] = [
  {
    id: "card",
    name: "Card",
    category: "containers",
    description:
      "Container card with parts (Header, Media, Content, Footer) and variants: basic, media, action, stats, interactive and expandable.",
    thumb: (
      <UiCard variant="elevated" style={{ width: 210 }}>
        <UiCardMedia ratio={2.2} />
        <UiCardHeader title="Card" subtitle="With image" />
      </UiCard>
    ),
    sections: [
      {
        title: "Basic",
        node: (
          <UiCard style={{ width: 300 }}>
            <UiCardHeader
              title="Project summary"
              subtitle="Updated today"
            />
            <UiCardContent>
              A simple card to group related information with a
              soft border.
            </UiCardContent>
          </UiCard>
        ),
      },
      {
        title: "Surface variants",
        node: (
          <>
            <UiCard variant="outlined" style={{ width: 220 }}>
              <UiCardContent>Outlined</UiCardContent>
            </UiCard>
            <UiCard variant="elevated" style={{ width: 220 }}>
              <UiCardContent>Elevated</UiCardContent>
            </UiCard>
            <UiCard variant="filled" style={{ width: 220 }}>
              <UiCardContent>Filled</UiCardContent>
            </UiCard>
          </>
        ),
      },
      {
        title: "With image (media card)",
        node: (
          <UiCard variant="elevated" style={{ width: 300 }}>
            <UiCardMedia gradient="mixed" ratio={16 / 9}>
              <UiBadge tone="accent" variant="solid">
                New
              </UiBadge>
            </UiCardMedia>
            <UiCardHeader
              title="Fall launch"
              subtitle="3 min read"
            />
            <UiCardContent>
              Discover this season’s highlights.
            </UiCardContent>
          </UiCard>
        ),
      },
      {
        title: "With actions (action card)",
        node: (
          <UiCard style={{ width: 320 }}>
            <UiCardHeader
              leading={<UiAvatar name="Ana Quispe" />}
              title="Ana Quispe"
              subtitle="Designer"
              action={
                <UiIconButton
                  icon={<UiIcon name="more-vertical" />}
                  label="More options"
                  size="sm"
                />
              }
            />
            <UiCardContent>Shared a new prototype with you.</UiCardContent>
            <UiCardFooter>
              <UiButton variant="ghost" size="sm">
                Dismiss
              </UiButton>
              <UiButton size="sm">View prototype</UiButton>
            </UiCardFooter>
          </UiCard>
        ),
      },
      {
        title: "Stats (stats card)",
        node: (
          <UiCard style={{ width: 260 }}>
            <UiStat
              bordered={false}
              label="Monthly sales"
              value="$24,800"
              delta={12.5}
              deltaLabel="vs. September"
              icon={<UiIcon name="chart" size={18} />}
              trend={[4, 6, 5, 8, 7, 11, 13]}
            />
          </UiCard>
        ),
      },
      {
        title: "Interactive (click or link)",
        node: (
          <>
            <UiCard interactive onClick={() => {}} style={{ width: 240 }}>
              <UiCardHeader
                title="Click anywhere on the card"
                subtitle="Works with Enter and Space"
              />
            </UiCard>
            <UiCard href="#" style={{ width: 240 }}>
              <UiCardHeader
                title="Link card"
                subtitle="Renders as an <a>"
              />
            </UiCard>
          </>
        ),
      },
      {
        title: "Expandable",
        layout: "wide",
        node: (
          <UiStack style={{ maxWidth: 420 }}>
            <UiExpandableCard
              title="Order details"
              subtitle="#10482"
              defaultOpen
              leading={<UiIcon name="file" size={20} />}
            >
              Three products · standard shipping · arrives Thursday.
            </UiExpandableCard>
            <UiExpandableCard
              title="Return policy"
              subtitle="Tap to read"
            >
              You have 30 days to return any unused product.
            </UiExpandableCard>
          </UiStack>
        ),
      },
    ],
    props: [
      [
        "variant",
        '"outlined" | "elevated" | "filled"',
        '"outlined"',
        "Card surface.",
      ],
      ["interactive", "boolean", "false", "Lifts on hover."],
      [
        "href / onClick",
        "string / fn",
        "—",
        "The whole card becomes clickable.",
      ],
      [
        "CardHeader",
        "title, subtitle, leading, action",
        "—",
        "Header with avatar and button.",
      ],
      [
        "CardMedia",
        "src, alt, ratio, gradient, children",
        "—",
        "Image or gradient with an aspect ratio.",
      ],
      [
        "CardFooter",
        'align: "start" | "end" | "between"',
        '"end"',
        "Footer with actions.",
      ],
      [
        "ExpandableCard",
        "title, subtitle, leading, open, defaultOpen, onOpenChange",
        "—",
        "Card that expands.",
      ],
    ],
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "containers",
    description:
      "Sections that expand and collapse. Navigation with ↑ ↓ Home End.",
    sections: [
      {
        title: "One at a time (single)",
        layout: "wide",
        node: (
          <UiAccordion
            defaultValue={["a"]}
            items={[
              {
                id: "a",
                title: "How do I change the palette?",
                content:
                  'Wrap your app in <UiTheme palette="sunset">. There are 5 palettes with light and dark mode.',
              },
              {
                id: "b",
                title: "Does it work with the keyboard?",
                content:
                  "Yes: all interactive components can be used with Tab, arrows, Enter and Esc.",
              },
              {
                id: "c",
                title: "Disabled option",
                content: "Cannot be opened.",
                disabled: true,
              },
            ]}
          />
        ),
      },
      {
        title: "Multiple open and separated",
        layout: "wide",
        node: (
          <UiAccordion
            type="multiple"
            variant="separated"
            defaultValue={["x", "y"]}
            items={[
              {
                id: "x",
                title: "Shipping",
                icon: <UiIcon name="rocket" size={18} />,
                content: "We deliver nationwide in 3 to 5 days.",
              },
              {
                id: "y",
                title: "Payments",
                icon: <UiIcon name="lock" size={18} />,
                content: "We accept QR, card and bank transfer.",
              },
              {
                id: "z",
                title: "Support",
                icon: <UiIcon name="mail" size={18} />,
                content: "Email us at support@example.com.",
              },
            ]}
          />
        ),
      },
    ],
    props: [
      [
        "items",
        "UiAccordionItem[]",
        "—",
        "Sections: { id, title, content, icon, disabled }.",
      ],
      ["type", '"single" | "multiple"', '"single"', "One open or several."],
      ["value / defaultValue", "string[]", "[]", "Open ids."],
      [
        "onChange",
        "(value: string[]) => void",
        "—",
        "Called when opened or closed.",
      ],
      ["variant", '"default" | "separated"', '"default"', "Estilo."],
    ],
  },
  {
    id: "modal",
    name: "Modal",
    aliases: ["Dialog"],
    category: "containers",
    description:
      "Pop-up window (Dialog) with focus trap, Esc, click outside and scroll lock.",
    thumb: (
      <UiButton variant="outline" leftIcon={<UiIcon name="folder" size={16} />}>
        Open modal
      </UiButton>
    ),
    sections: [
      {
        title: "Confirmation",
        node: (
          <UiModal
            trigger={<UiButton>Open modal</UiButton>}
            title="Save changes?"
            description="If you leave now you’ll lose anything you haven’t saved."
            size="sm"
            footer={
              <>
                <UiClose>
                  <UiButton variant="ghost">Cancel</UiButton>
                </UiClose>
                <UiClose>
                  <UiButton>Save</UiButton>
                </UiClose>
              </>
            }
          >
            You can keep editing and save later.
          </UiModal>
        ),
      },
      {
        title: "With form",
        node: (
          <UiModal
            trigger={<UiButton variant="outline">Invite someone</UiButton>}
            title="Invite the team"
            footer={
              <>
                <UiClose>
                  <UiButton variant="ghost">Close</UiButton>
                </UiClose>
                <UiClose>
                  <UiButton leftIcon={<UiIcon name="mail" size={16} />}>
                    Send invitation
                  </UiButton>
                </UiClose>
              </>
            }
          >
            <UiStack>
              <UiInput
                label="Email"
                type="email"
                placeholder="name@company.com"
                leftIcon={<UiIcon name="mail" size={18} />}
              />
              <UiInput
                label="Message (optional)"
                placeholder="Join our project!"
              />
            </UiStack>
          </UiModal>
        ),
      },
    ],
    props: [
      [
        "trigger",
        "ReactElement",
        "—",
        "Button that opens it (or use open / onOpenChange).",
      ],
      [
        "open / defaultOpen / onOpenChange",
        "boolean / fn",
        "false",
        "State control.",
      ],
      ["title / description", "ReactNode", "—", "Heading."],
      [
        "footer",
        "ReactNode",
        "—",
        "Footer buttons. Use <UiClose> to close.",
      ],
      ["size", '"sm" | "md" | "lg"', '"md"', "Maximum width."],
      [
        "closeOnOverlay / closeOnEsc / showClose",
        "boolean",
        "true",
        "Close shapes.",
      ],
    ],
  },
  {
    id: "drawer",
    name: "Drawer",
    category: "containers",
    description:
      "Side panel (or top / bottom) that slides in from a screen edge.",
    thumb: (
      <UiButton variant="outline" leftIcon={<UiIcon name="menu" size={16} />}>
        Open panel
      </UiButton>
    ),
    sections: [
      {
        title: "Sides",
        node: (
          <>
            <UiDrawer
              trigger={<UiButton variant="outline">Right</UiButton>}
              title="Filters"
              description="Refine the results."
              footer={
                <UiClose>
                  <UiButton>Apply</UiButton>
                </UiClose>
              }
            >
              <UiStack>
                <UiInput label="Keyword" placeholder="Search…" />
                <UiInput label="City" placeholder="La Paz" />
              </UiStack>
            </UiDrawer>
            <UiDrawer
              side="left"
              trigger={<UiButton variant="outline">Left</UiButton>}
              title="Menu"
            >
              Side menu content.
            </UiDrawer>
            <UiDrawer
              side="bottom"
              trigger={<UiButton variant="outline">Bottom</UiButton>}
              title="Share"
            >
              Ideal for options on mobile.
            </UiDrawer>
            <UiDrawer
              side="top"
              trigger={<UiButton variant="outline">Top</UiButton>}
              title="Warning"
            >
              A panel that drops down from the top.
            </UiDrawer>
          </>
        ),
      },
    ],
    props: [
      [
        "side",
        '"left" | "right" | "top" | "bottom"',
        '"right"',
        "Where it appears from.",
      ],
      [
        "trigger / open / defaultOpen / onOpenChange",
        "—",
        "—",
        "Same as Modal.",
      ],
      [
        "title / description / footer",
        "ReactNode",
        "—",
        "Panel content.",
      ],
    ],
  },
  {
    id: "popover",
    name: "Popover",
    category: "containers",
    description:
      "Floating content anchored to a button. Closes with Esc or by clicking outside.",
    sections: [
      {
        title: "Examples",
        node: (
          <>
            <UiPopover
              title="Your plan"
              trigger={
                <UiButton
                  variant="outline"
                  rightIcon={<UiIcon name="chevron-down" size={16} />}
                >
                  View plan
                </UiButton>
              }
            >
              <UiStack gap={10}>
                <span>You used 7 of 10 projects this month.</span>
                <UiClose>
                  <UiButton size="sm">Upgrade plan</UiButton>
                </UiClose>
              </UiStack>
            </UiPopover>
            <UiPopover
              placement="bottom-end"
              width={240}
              trigger={
                <UiIconButton
                  icon={<UiIcon name="info" />}
                  label="Information"
                  variant="outline"
                />
              }
            >
              Brief help that doesn’t need a full window.
            </UiPopover>
          </>
        ),
      },
    ],
    props: [
      ["trigger", "ReactElement", "—", "Element that opens the popover."],
      ["title", "ReactNode", "—", "Optional title."],
      [
        "placement",
        "Placement",
        '"bottom-start"',
        "Position (flips automatically if it doesn’t fit).",
      ],
      ["width", "number", "280", "Width in px."],
      [
        "open / defaultOpen / onOpenChange",
        "—",
        "false",
        "State control.",
      ],
    ],
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "containers",
    description:
      "Informative text on hover or keyboard focus.",
    sections: [
      {
        title: "Positions",
        node: (
          <>
            <UiTooltip content="Top" placement="top">
              <UiButton variant="outline">Top</UiButton>
            </UiTooltip>
            <UiTooltip content="Bottom" placement="bottom">
              <UiButton variant="outline">Bottom</UiButton>
            </UiTooltip>
            <UiTooltip content="To the left" placement="left">
              <UiButton variant="outline">Left</UiButton>
            </UiTooltip>
            <UiTooltip content="To the right" placement="right">
              <UiButton variant="outline">Right</UiButton>
            </UiTooltip>
            <UiTooltip content="Save changes (⌘S)">
              <UiIconButton
                icon={<UiIcon name="check" />}
                label="Save"
                variant="primary"
              />
            </UiTooltip>
          </>
        ),
      },
    ],
    props: [
      ["content", "ReactNode", "—", "Tooltip text."],
      [
        "children",
        "ReactElement",
        "—",
        "Element it attaches to (a single child).",
      ],
      ["placement", "Placement", '"top"', "Position."],
      ["delay", "number (ms)", "120", "Wait before showing."],
    ],
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "containers",
    description:
      "Content tabs: underline, pills or boxed. Arrows, Home and End to move.",
    sections: [
      {
        title: "Underline",
        layout: "wide",
        node: (
          <UiTabs
            defaultValue="resumen"
            items={[
              {
                id: "resumen",
                label: "Summary",
                content:
                  "Project overview, with the most important things first.",
              },
              {
                id: "actividad",
                label: "Activity",
                badge: 3,
                content: "You have 3 unread updates.",
              },
              {
                id: "ajustes",
                label: "Settings",
                icon: <UiIcon name="settings" size={16} />,
                content: "Configure name, permissions and notifications.",
              },
              { id: "x", label: "Locked", disabled: true, content: "" },
            ]}
          />
        ),
      },
      {
        title: "Pills and boxed",
        layout: "stack",
        node: (
          <>
            <UiTabs
              variant="pills"
              defaultValue="a"
              items={[
                { id: "a", label: "All", content: "All the items." },
                { id: "b", label: "Active", content: "Active only." },
                { id: "c", label: "Archived", content: "Archived." },
              ]}
            />
            <UiTabs
              variant="boxed"
              defaultValue="b"
              items={[
                { id: "a", label: "Day", content: "Daily view." },
                { id: "b", label: "Week", content: "Weekly view." },
                { id: "c", label: "Mes", content: "Monthly view." },
              ]}
            />
          </>
        ),
      },
      {
        title: "Vertical",
        layout: "wide",
        node: (
          <UiTabs
            orientation="vertical"
            defaultValue="perfil"
            items={[
              {
                id: "perfil",
                label: "Profile",
                icon: <UiIcon name="user" size={16} />,
                content: "Your account data.",
              },
              {
                id: "seg",
                label: "Security",
                icon: <UiIcon name="lock" size={16} />,
                content: "Password and two-step verification.",
              },
              {
                id: "notif",
                label: "Alerts",
                icon: <UiIcon name="bell" size={16} />,
                content: "Which emails you want to receive.",
              },
            ]}
          />
        ),
      },
    ],
    props: [
      [
        "items",
        "UiTabItem[]",
        "—",
        "Tabs: { id, label, content, icon, badge, disabled }.",
      ],
      ["value / defaultValue", "string", "primera", "Active tab."],
      ["onChange", "(id: string) => void", "—", "Called when it changes."],
      ["variant", '"underline" | "pills" | "boxed"', '"underline"', "Estilo."],
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Layout.",
      ],
      ["fullWidth", "boolean", "false", "Distributes the width across tabs."],
    ],
  },
  {
    id: "table",
    name: "Table",
    category: "containers",
    description:
      "Simple data table: striped rows, hover, compact, sticky header and custom cells.",
    sections: [
      {
        title: "Basic table",
        layout: "wide",
        node: <UiTable caption="Team" columns={tableColumns} rows={rows} />,
        code: `const columns = [
  { key: "name", header: "Name" },
  { key: "role", header: "Role" },
  {
    key: "status", header: "Status",
    render: (r) => <UiBadge tone={r.status === "Active" ? "success" : "neutral"} size="sm">{r.status}</UiBadge>,
  },
  { key: "hours", header: "Hours", align: "right" },
];

const rows = [
  { id: 1, name: "Ana Quispe", role: "Design", status: "Active", hours: 38 },
  { id: 2, name: "Luis Mamani", role: "Development", status: "On vacation", hours: 0 },
  // …
];

<UiTable caption="Team" columns={columns} rows={rows} />`,
      },
      {
        title: "Compact and striped",
        layout: "wide",
        node: <UiTable dense striped columns={tableColumns} rows={rows} />,
        code: `<UiTable dense striped columns={columns} rows={rows} />`,
      },
      {
        title: "No data",
        layout: "wide",
        node: (
          <UiTable
            columns={tableColumns}
            rows={[]}
            empty="There are no people on the team yet."
          />
        ),
        code: `<UiTable columns={columns} rows={[]} empty="There are no people on the team yet." />`,
      },
    ],
    props: [
      [
        "columns",
        "UiTableColumn[]",
        "—",
        "{ key, header, align, width, render(row, i) }.",
      ],
      ["rows", "object[]", "—", "Data rows."],
      ["rowKey", "string", '"id"', "Unique field of each row."],
      [
        "striped / hoverable / dense",
        "boolean",
        "— / true / false",
        "Aspecto.",
      ],
      [
        "stickyHeader / maxHeight",
        "boolean / number",
        "—",
        "Sticky header with vertical scroll.",
      ],
      ["caption / empty", "ReactNode", "—", "Title and message when there is no data."],
    ],
  },
  {
    id: "list",
    name: "List",
    category: "containers",
    description:
      "List of items with icon or avatar, description and right-aligned content.",
    sections: [
      {
        title: "List",
        layout: "wide",
        node: (
          <div style={{ maxWidth: 420 }}>
            <UiList
              items={[
                {
                  id: "1",
                  title: "Ana Quispe",
                  description: "Designer · online",
                  leading: <UiAvatar name="Ana Quispe" status="online" />,
                  trailing: (
                    <UiBadge tone="success" size="sm">
                      Active
                    </UiBadge>
                  ),
                },
                {
                  id: "2",
                  title: "Luis Mamani",
                  description: "Developer",
                  leading: <UiAvatar name="Luis Mamani" status="away" />,
                  onClick: () => {},
                },
                {
                  id: "3",
                  title: "Rosa Choque",
                  description: "Product",
                  leading: <UiAvatar name="Rosa Choque" />,
                  selected: true,
                  onClick: () => {},
                },
                {
                  id: "4",
                  title: "Disabled item",
                  leading: <UiIcon name="lock" size={20} />,
                  disabled: true,
                  onClick: () => {},
                },
              ]}
            />
          </div>
        ),
      },
    ],
    props: [
      [
        "items",
        "UiListItem[]",
        "—",
        "{ id, title, description, leading, trailing, href, onClick, selected, disabled }.",
      ],
      ["divided", "boolean", "true", "Line between rows."],
      [
        "interactive",
        "boolean",
        "false",
        "Highlights rows on hover.",
      ],
    ],
  },
  {
    id: "avatar",
    name: "Avatar",
    category: "containers",
    description:
      "User image or initials, with status and groups. Colors come from the palette.",
    sections: [
      {
        title: "Initials with palette colors",
        node: (
          <>
            <UiAvatar name="Ana Quispe" />
            <UiAvatar name="Luis Mamani" />
            <UiAvatar name="Rosa Choque" />
            <UiAvatar name="Mateo Flores" />
            <UiAvatar name="Sofía Condori" />
            <UiAvatar />
          </>
        ),
      },
      {
        title: "Sizes, shape and status",
        node: (
          <>
            <UiAvatar name="Ana Quispe" size="xs" />
            <UiAvatar name="Ana Quispe" size="sm" />
            <UiAvatar name="Ana Quispe" size="lg" status="online" />
            <UiAvatar
              name="Luis Mamani"
              size="lg"
              shape="rounded"
              status="busy"
            />
            <UiAvatar name="Rosa Choque" size="xl" status="away" />
          </>
        ),
      },
      {
        title: "Group (AvatarGroup)",
        node: (
          <UiAvatarGroup max={4}>
            <UiAvatar name="Ana Quispe" />
            <UiAvatar name="Luis Mamani" />
            <UiAvatar name="Rosa Choque" />
            <UiAvatar name="Mateo Flores" />
            <UiAvatar name="Sofía Condori" />
            <UiAvatar name="Pablo Ticona" />
          </UiAvatarGroup>
        ),
      },
    ],
    props: [
      [
        "src",
        "string",
        "—",
        "Image. If it fails or is missing, initials are shown.",
      ],
      ["name", "string", "—", "Name: initials, color and accessible text."],
      ["size", '"xs" | "sm" | "md" | "lg" | "xl" | number', '"md"', "Size."],
      ["shape", '"circle" | "rounded"', '"circle"', "Forma."],
      [
        "status",
        '"online" | "away" | "busy" | "offline"',
        "—",
        "Status dot.",
      ],
      ["AvatarGroup: max, size", "number", "4", "How many show before the +N."],
    ],
  },
  {
    id: "badge",
    name: "Badge",
    category: "containers",
    description:
      "Numeric or status indicator: label, counter attached to an icon, or a dot.",
    sections: [
      {
        title: "Labels",
        node: (
          <>
            <UiBadge>Primary</UiBadge>
            <UiBadge tone="secondary">Secondary</UiBadge>
            <UiBadge tone="accent">Accent</UiBadge>
            <UiBadge tone="success">Active</UiBadge>
            <UiBadge tone="warning">Pending</UiBadge>
            <UiBadge tone="danger">Error</UiBadge>
            <UiBadge tone="info">Info</UiBadge>
            <UiBadge tone="neutral">Neutral</UiBadge>
          </>
        ),
      },
      {
        title: "Styles",
        node: (
          <>
            <UiBadge variant="soft" tone="success">
              Soft
            </UiBadge>
            <UiBadge variant="solid" tone="success">
              Solid
            </UiBadge>
            <UiBadge variant="outline" tone="success">
              Outline
            </UiBadge>
            <UiBadge size="sm" tone="info">
              Small
            </UiBadge>
          </>
        ),
      },
      {
        title: "Counter attached to an element",
        node: (
          <>
            <UiBadge
              count={4}
              tone="danger"
              anchor={
                <UiIconButton
                  icon={<UiIcon name="bell" />}
                  label="Alerts"
                  variant="outline"
                />
              }
            />
            <UiBadge
              count={128}
              max={99}
              tone="primary"
              anchor={
                <UiIconButton
                  icon={<UiIcon name="mail" />}
                  label="Emails"
                  variant="outline"
                />
              }
            />
            <UiBadge
              dot
              pulse
              tone="success"
              anchor={<UiAvatar name="Ana Quispe" />}
            />
          </>
        ),
      },
      {
        title: "Status dot",
        node: (
          <>
            <UiBadge dot tone="success">
              Online
            </UiBadge>
            <UiBadge dot tone="warning">
              Away
            </UiBadge>
            <UiBadge dot tone="danger" pulse>
              Live
            </UiBadge>
          </>
        ),
      },
    ],
    props: [
      [
        "children / count / max",
        "ReactNode / number",
        "— / — / 99",
        "Text or number (shows 99+ when it exceeds the maximum).",
      ],
      [
        "tone",
        '"neutral" | "primary" | "secondary" | "accent" | "success" | "warning" | "danger" | "info"',
        '"primary"',
        "Color.",
      ],
      ["variant", '"soft" | "solid" | "outline"', '"soft"', "Estilo."],
      ["dot / pulse", "boolean", "false", "Dot (with optional pulse)."],
      [
        "anchor",
        "ReactNode",
        "—",
        "Element the badge attaches to at the corner.",
      ],
    ],
  },
  {
    id: "skeleton",
    name: "Skeleton",
    category: "containers",
    description: "Animated placeholder while content loads.",
    sections: [
      {
        title: "Shapes",
        layout: "wide",
        node: (
          <div
            style={{
              display: "flex",
              gap: 16,
              alignItems: "flex-start",
              maxWidth: 420,
            }}
          >
            <UiSkeleton variant="circle" width={52} height={52} />
            <div style={{ flex: 1 }}>
              <UiSkeleton lines={3} />
            </div>
          </div>
        ),
      },
      {
        title: "Loading card",
        layout: "wide",
        node: (
          <UiCard style={{ maxWidth: 320 }}>
            <UiSkeleton variant="rect" height={140} />
            <UiCardContent>
              <UiStack gap={10}>
                <UiSkeleton width="60%" />
                <UiSkeleton lines={2} />
                <UiSkeleton variant="rounded" height={38} width={120} />
              </UiStack>
            </UiCardContent>
          </UiCard>
        ),
      },
    ],
    props: [
      ["variant", '"text" | "circle" | "rect" | "rounded"', '"text"', "Forma."],
      ["width / height", "number | string", "—", "Size."],
      ["lines", "number", "1", "Text lines (the last one is shorter)."],
    ],
  },
  {
    id: "divider",
    name: "Divider",
    category: "containers",
    description: "Horizontal or vertical visual separator, with optional text.",
    sections: [
      {
        title: "Horizontal",
        layout: "wide",
        node: (
          <div style={{ maxWidth: 420 }}>
            <UiDivider />
            <UiDivider label="or continue with" spacing={18} />
            <UiDivider dashed />
          </div>
        ),
      },
      {
        title: "Vertical",
        node: (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              height: 28,
            }}
          >
            <span>Home</span>
            <UiDivider orientation="vertical" />
            <span>Products</span>
            <UiDivider orientation="vertical" dashed />
            <span>Contact</span>
          </div>
        ),
      },
    ],
    props: [
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Direction.",
      ],
      ["label", "ReactNode", "—", "Text in the center of the line."],
      ["dashed", "boolean", "false", "Dotted line."],
      ["spacing", "number", "0", "Surrounding space in px."],
    ],
  },
  {
    id: "emptystate",
    name: "EmptyState",
    category: "containers",
    description:
      "Empty or no-results state: explains what happened and offers an action.",
    sections: [
      {
        title: "No results",
        layout: "wide",
        node: (
          <UiEmptyState
            icon={<UiIcon name="search" size={30} />}
            title="No results found"
            description="Try different words or remove a filter."
            action={
              <>
                <UiButton variant="outline">Clear filters</UiButton>
                <UiButton leftIcon={<UiIcon name="plus" size={16} />}>
                  Create new
                </UiButton>
              </>
            }
          />
        ),
      },
      {
        title: "Compact",
        layout: "wide",
        node: (
          <UiEmptyState
            compact
            title="No notifications"
            description="You’re all caught up."
          />
        ),
      },
    ],
    props: [
      ["icon", "ReactNode", "folder", "Illustrative icon."],
      ["title", "ReactNode", "—", "Title (required)."],
      ["description", "ReactNode", "—", "Explanation."],
      ["action", "ReactNode", "—", "Action buttons."],
      ["compact", "boolean", "false", "Version with less space."],
    ],
  },
];
