"use client";

import { UiButton, UiIconButton } from "../actions";
import { UiAvatar, UiBadge } from "../containers";
import {
  UiAlert,
  UiBanner,
  UiProgressBar,
  UiProgressCircle,
  UiSpinner,
  useUiToast,
} from "../feedback";
import {
  UiBreadcrumbs,
  UiCommandPalette,
  UiNavbar,
  UiPagination,
  UiSidebar,
  UiStepper,
} from "../navigation";
import { UiIcon } from "../UiIcon";
import type { UiDocEntry } from "./types";

/** Demo de toasts (usa el hook useUiToast, por eso tiene su propio código). */
function ToastDemo() {
  const { toast } = useUiToast();
  return (
    <>
      <UiButton
        onClick={() =>
          toast({
            title: "Changes saved",
            description: "Your profile was updated successfully.",
            tone: "success",
          })
        }
      >
        Success
      </UiButton>
      <UiButton
        variant="outline"
        onClick={() =>
          toast({
            title: "New version available",
            description: "Reload to update.",
            tone: "info",
          })
        }
      >
        Info
      </UiButton>
      <UiButton
        variant="outline"
        onClick={() =>
          toast({
            title: "Low battery",
            tone: "warning",
            description: "Plug in the charger.",
          })
        }
      >
        Warning
      </UiButton>
      <UiButton
        variant="danger"
        onClick={() =>
          toast({
            title: "Could not send",
            description: "Check your connection and try again.",
            tone: "danger",
          })
        }
      >
        Error
      </UiButton>
      <UiButton
        variant="secondary"
        onClick={() =>
          toast({
            kind: "snackbar",
            title: "Message archived",
            action: { label: "Undo", onClick: () => toast("Message restored") },
          })
        }
      >
        Snackbar
      </UiButton>
    </>
  );
}

const toastCode = `// 1. Envuelve tu app una sola vez (dentro de <UiTheme>)
<UiToastProvider position="bottom-right">
  <App />
</UiToastProvider>

// 2. En cualquier componente
function Save() {
  const { toast } = useUiToast();

  return (
    <UiButton
      onClick={() =>
        toast({
          title: "Changes saved",
          description: "Your profile was updated successfully.",
          tone: "success", // info | success | warning | danger | neutral
        })
      }
    >
      Save
    </UiButton>
  );
}

// Snackbar con acción
toast({
  kind: "snackbar",
  title: "Message archived",
  action: { label: "Undo", onClick: () => {} },
});`;

const commands = [
  {
    id: "new",
    label: "Create project",
    group: "Actions",
    icon: <UiIcon name="plus" size={18} />,
    shortcut: "N",
  },
  {
    id: "search",
    label: "Search files",
    group: "Actions",
    icon: <UiIcon name="search" size={18} />,
    keywords: ["encontrar"],
  },
  {
    id: "share",
    label: "Share link",
    group: "Actions",
    icon: <UiIcon name="share" size={18} />,
  },
  {
    id: "home",
    label: "Go to home",
    group: "Navigate",
    icon: <UiIcon name="home" size={18} />,
  },
  {
    id: "set",
    label: "Open settings",
    group: "Navigate",
    icon: <UiIcon name="settings" size={18} />,
    shortcut: ",",
  },
  {
    id: "theme",
    label: "Change theme",
    group: "Navigate",
    icon: <UiIcon name="moon" size={18} />,
    keywords: ["oscuro", "claro"],
  },
];

const sideItems = [
  { id: "h", heading: "Main" },
  { id: "home", label: "Home", icon: <UiIcon name="home" size={19} /> },
  {
    id: "chart",
    label: "Reports",
    icon: <UiIcon name="chart" size={19} />,
    badge: 3,
  },
  {
    id: "proy",
    label: "Projects",
    icon: <UiIcon name="folder" size={19} />,
    children: [
      { id: "p1", label: "Website" },
      { id: "p2", label: "Mobile app" },
    ],
  },
  { id: "h2", heading: "Account" },
  {
    id: "msg",
    label: "Messages",
    icon: <UiIcon name="mail" size={19} />,
    badge: 12,
  },
  { id: "set", label: "Settings", icon: <UiIcon name="settings" size={19} /> },
];

export const navFeedbackDocs: UiDocEntry[] = [
  /* ============ NAVEGACIÓN ============ */
  {
    id: "navbar",
    name: "Navbar",
    category: "navigation",
    description:
      "Top navigation bar with brand, links and actions. On mobile it becomes a hamburger menu.",
    thumb: (
      <div
        style={{
          width: 230,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 12px",
          border: "1px solid var(--ui-border)",
          borderRadius: 12,
          background: "var(--ui-surface)",
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        <b>Marca</b>
        <span style={{ color: "var(--ui-primary)" }}>Home</span>
        <span style={{ color: "var(--ui-muted)" }}>Pricing</span>
        <span style={{ marginLeft: "auto" }}>
          <UiAvatar name="A P" size="xs" />
        </span>
      </div>
    ),
    sections: [
      {
        title: "Navbar",
        layout: "wide",
        note: "Narrow the window to see the hamburger menu.",
        node: (
          <UiNavbar
            brand={
              <>
                <UiIcon name="sparkle" size={20} /> Aurora
              </>
            }
            links={[
              { label: "Home", href: "#", active: true },
              { label: "Products", href: "#" },
              { label: "Pricing", href: "#" },
              { label: "Contact", href: "#" },
            ]}
            actions={
              <>
                <UiButton variant="ghost" size="sm">
                  Sign in
                </UiButton>
                <UiButton size="sm">Create account</UiButton>
              </>
            }
          />
        ),
      },
      {
        title: "Translucent and pinned to the top (sticky + glass)",
        layout: "wide",
        node: (
          <UiNavbar
            glass
            sticky
            brand="My store"
            links={[
              { label: "What’s new", href: "#", active: true },
              { label: "Deals", href: "#" },
            ]}
            actions={
              <UiIconButton
                icon={<UiIcon name="bell" />}
                label="Alerts"
                variant="ghost"
              />
            }
          />
        ),
      },
    ],
    props: [
      ["brand", "ReactNode", "—", "Logo or name."],
      ["links", "UiNavLink[]", "[]", "{ label, href, active, icon, onClick }."],
      ["actions", "ReactNode", "—", "Buttons or avatar on the right."],
      ["sticky", "boolean", "false", "Stays at the top when scrolling."],
      ["glass", "boolean", "false", "Translucent background with blur."],
    ],
  },
  {
    id: "sidebar",
    name: "Sidebar",
    category: "navigation",
    description:
      "Side menu with sections, icons, badges, submenus and collapsed (icons-only) mode.",
    thumb: (
      <div
        style={{
          display: "flex",
          gap: 6,
          flexDirection: "column",
          width: 120,
          padding: 8,
          border: "1px solid var(--ui-border)",
          borderRadius: 12,
          background: "var(--ui-surface)",
          fontSize: 11,
          fontWeight: 700,
        }}
      >
        <span
          style={{
            padding: "5px 8px",
            borderRadius: 8,
            background: "var(--ui-primary-soft-2)",
            color: "var(--ui-primary-strong)",
          }}
        >
          Home
        </span>
        <span style={{ padding: "5px 8px", color: "var(--ui-muted)" }}>
          Reports
        </span>
        <span style={{ padding: "5px 8px", color: "var(--ui-muted)" }}>
          Settings
        </span>
      </div>
    ),
    sections: [
      {
        title: "Side menu",
        layout: "center",
        note: "Try the arrows button to collapse it.",
        node: (
          <div style={{ height: 460 }}>
            <UiSidebar
              defaultActive="chart"
              header={
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <UiIcon name="sparkle" size={20} /> Aurora
                </span>
              }
              items={sideItems}
              footer={
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  <UiAvatar name="Ana Quispe" size="sm" status="online" />
                  Ana Quispe
                </div>
              }
            />
          </div>
        ),
      },
      {
        title: "Collapsed from the start",
        layout: "center",
        node: (
          <div style={{ height: 360 }}>
            <UiSidebar defaultCollapsed items={sideItems} />
          </div>
        ),
      },
    ],
    props: [
      [
        "items",
        "UiSidebarItem[]",
        "—",
        "{ id, label, icon, badge, href, children, heading }.",
      ],
      [
        "active / defaultActive / onSelect",
        "string / fn",
        "first option",
        "Active option.",
      ],
      [
        "collapsed / defaultCollapsed / onCollapsedChange",
        "boolean",
        "false",
        "Icons-only mode.",
      ],
      ["collapsible", "boolean", "true", "Shows the collapse button."],
      ["header / footer", "ReactNode", "—", "Top and bottom areas."],
    ],
  },
  {
    id: "breadcrumbs",
    name: "Breadcrumbs",
    category: "navigation",
    description:
      "Breadcrumbs: show where you are and let you go back. Can collapse when long.",
    sections: [
      {
        title: "Examples",
        layout: "stack",
        node: (
          <>
            <UiBreadcrumbs
              items={[
                {
                  label: "Home",
                  href: "#",
                  icon: <UiIcon name="home" size={15} />,
                },
                { label: "Store", href: "#" },
                { label: "Shoes", href: "#" },
                { label: "Classic loafer" },
              ]}
            />
            <UiBreadcrumbs
              separator="/"
              items={[
                { label: "Docs", href: "#" },
                { label: "Components", href: "#" },
                { label: "Breadcrumbs" },
              ]}
            />
            <UiBreadcrumbs
              maxItems={3}
              items={[
                { label: "Home", href: "#" },
                { label: "Account", href: "#" },
                { label: "Invoices", href: "#" },
                { label: "2026", href: "#" },
                { label: "October" },
              ]}
            />
          </>
        ),
      },
    ],
    props: [
      [
        "items",
        "UiBreadcrumbItem[]",
        "—",
        "{ label, href, icon }. The last one is the current page.",
      ],
      ["separator", "ReactNode", "›", "Symbol between crumbs."],
      [
        "maxItems",
        "number",
        "—",
        'If there are more, the middle ones are hidden behind "…".',
      ],
    ],
  },
  {
    id: "pagination",
    name: "Pagination",
    category: "navigation",
    description:
      "Pagination with smart ellipsis, edge buttons and a simple version.",
    sections: [
      {
        title: "Variants",
        layout: "stack",
        node: (
          <>
            <UiPagination pageCount={10} defaultPage={4} />
            <UiPagination pageCount={24} defaultPage={12} showEdges />
            <UiPagination pageCount={8} defaultPage={2} simple />
            <UiPagination pageCount={6} size="sm" />
          </>
        ),
      },
    ],
    props: [
      ["page / defaultPage", "number", "1", "Current page (starts at 1)."],
      [
        "onChange",
        "(page: number) => void",
        "—",
        "Called when the page changes.",
      ],
      ["pageCount", "number", "—", "Total pages."],
      ["siblings", "number", "1", "Pages visible on each side."],
      [
        "showEdges / simple / size",
        "boolean / boolean / sm|md",
        "false / false / md",
        "First/last, simple version, size.",
      ],
    ],
  },
  {
    id: "stepper",
    name: "Stepper",
    category: "navigation",
    description:
      "Steps in a process: completed, current, pending and with error.",
    sections: [
      {
        title: "Horizontal",
        layout: "wide",
        node: (
          <UiStepper
            defaultCurrent={1}
            steps={[
              { title: "Account", description: "Your details" },
              { title: "Address", description: "Where we ship" },
              { title: "Payment", description: "Method" },
              { title: "Done" },
            ]}
          />
        ),
      },
      {
        title: "Clickable and with error",
        layout: "wide",
        note: "With clickable you can jump between steps.",
        node: (
          <UiStepper
            clickable
            defaultCurrent={2}
            steps={[
              { title: "Home" },
              {
                title: "Review",
                error: true,
                description: "Missing information",
              },
              { title: "Shipping" },
              { title: "End" },
            ]}
          />
        ),
      },
      {
        title: "Vertical",
        node: (
          <UiStepper
            orientation="vertical"
            defaultCurrent={1}
            steps={[
              { title: "Order received", description: "Monday 10:12" },
              { title: "Preparing", description: "We’re packing it" },
              { title: "On the way" },
              { title: "Delivered" },
            ]}
          />
        ),
      },
    ],
    props: [
      ["steps", "UiStep[]", "—", "{ title, description, icon, error }."],
      [
        "current / defaultCurrent",
        "number",
        "0",
        "Current step (starts at 0).",
      ],
      [
        "onChange",
        "(step: number) => void",
        "—",
        "With clickable, when a step is chosen.",
      ],
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Layout."],
      ["clickable", "boolean", "false", "Allows clicking on the steps."],
    ],
  },
  {
    id: "commandpalette",
    name: "CommandPalette",
    category: "navigation",
    description:
      "⌘K-style search and quick actions: filters as you type and is keyboard-driven.",
    thumb: (
      <UiButton
        variant="outline"
        leftIcon={<UiIcon name="command" size={16} />}
      >
        ⌘K
      </UiButton>
    ),
    sections: [
      {
        title: "Command palette",
        note: "Open it with the button or with Ctrl/⌘ + K. Use ↑ ↓ and Enter.",
        node: (
          <UiCommandPalette
            hotkey="k"
            trigger={
              <UiButton
                variant="outline"
                leftIcon={<UiIcon name="search" size={16} />}
                rightIcon={
                  <kbd style={{ fontFamily: "var(--ui-mono)", fontSize: 11 }}>
                    ⌘K
                  </kbd>
                }
              >
                Search…
              </UiButton>
            }
            commands={commands}
          />
        ),
      },
    ],
    props: [
      [
        "commands",
        "UiCommand[]",
        "—",
        "{ id, label, group, icon, shortcut, keywords, disabled, onSelect }.",
      ],
      ["trigger", "ReactElement", "—", "Button that opens it."],
      ["hotkey", "string", "—", 'Key to open it with Ctrl/⌘ ("k").'],
      ["open / defaultOpen / onOpenChange", "—", "false", "State control."],
      ["placeholder / emptyText", "string", "—", "Textos."],
    ],
  },

  /* ============ FEEDBACK ============ */
  {
    id: "alert",
    name: "Alert",
    category: "feedback",
    description:
      "Important in-page message: information, success, warning or error.",
    sections: [
      {
        title: "Tones",
        layout: "stack",
        node: (
          <>
            <UiAlert tone="info" title="Update available">
              A new version is ready to install.
            </UiAlert>
            <UiAlert tone="success" title="All set!">
              Your payment was processed successfully.
            </UiAlert>
            <UiAlert tone="warning" title="Check your details">
              Your card expires next month.
            </UiAlert>
            <UiAlert tone="danger" title="Could not save">
              Check your connection and try again.
            </UiAlert>
          </>
        ),
      },
      {
        title: "With action and close button",
        layout: "stack",
        node: (
          <>
            <UiAlert
              tone="info"
              title="Your trial ends in 3 days"
              action={
                <UiButton size="sm" variant="outline">
                  Choose plan
                </UiButton>
              }
            />
            <UiAlert tone="success" onClose={() => {}}>
              Simple alert, without a title, that can be dismissed.
            </UiAlert>
          </>
        ),
      },
    ],
    props: [
      [
        "tone",
        '"info" | "success" | "warning" | "danger" | "neutral"',
        '"info"',
        "Message type.",
      ],
      ["title / children", "ReactNode", "—", "Title and text."],
      ["icon", "ReactNode | false", "by tone", "Custom icon, or hide it."],
      ["action", "ReactNode", "—", "Button on the right."],
      ["onClose", "() => void", "—", 'Shows the "x" to dismiss it.'],
    ],
  },
  {
    id: "toast",
    name: "Toast / Snackbar",
    category: "feedback",
    description:
      "Brief notification that appears and disappears on its own (pauses on hover). Includes snackbar mode with an action.",
    thumb: (
      <UiBadge tone="success" variant="solid" size="md">
        Saved!
      </UiBadge>
    ),
    sections: [
      {
        title: "Alerts",
        node: <ToastDemo />,
        code: toastCode,
      },
    ],
    props: [
      [
        "UiToastProvider: position, max",
        '"bottom-right" … / number',
        '"bottom-right" / 4',
        "Where they appear and how many at once.",
      ],
      [
        "useUiToast()",
        "{ toast, dismiss }",
        "—",
        "toast(options | text) returns an id; dismiss(id) closes it.",
      ],
      ["title / description", "ReactNode", "—", "Content."],
      [
        "tone",
        '"info" | "success" | "warning" | "danger" | "neutral"',
        '"neutral"',
        "Tipo.",
      ],
      ["duration", "number (ms)", "4500", "0 = does not close automatically."],
      [
        "kind / action",
        '"toast" | "snackbar" / { label, onClick }',
        '"toast"',
        "Compact style and button (Undo).",
      ],
    ],
  },
  {
    id: "progress",
    name: "ProgressBar",
    category: "feedback",
    description:
      "Progress bar (and circular version). Without a value it loads indefinitely.",
    sections: [
      {
        title: "Bars",
        layout: "stack",
        node: (
          <div
            style={{
              width: "100%",
              maxWidth: 420,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <UiProgressBar label="Uploading file" showValue value={64} />
            <UiProgressBar
              label="Striped"
              value={40}
              striped
              tone="secondary"
            />
            <UiProgressBar label="Indeterminate loading" tone="accent" />
            <UiProgressBar size="sm" value={85} tone="success" />
            <UiProgressBar size="lg" value={30} tone="warning" />
          </div>
        ),
      },
      {
        title: "Circular",
        node: (
          <>
            <UiProgressCircle value={72} />
            <UiProgressCircle value={45} tone="secondary" size={80}>
              45
            </UiProgressCircle>
            <UiProgressCircle
              value={100}
              tone="success"
              size={64}
              thickness={7}
            />
          </>
        ),
      },
    ],
    props: [
      [
        "value / max",
        "number",
        "— / 100",
        "Progress. Without value = indeterminate.",
      ],
      ["label / showValue", "ReactNode / boolean", "—", "Text and percentage."],
      ["tone", "UiTone", '"primary"', "Color."],
      [
        "size / striped",
        '"sm" | "md" | "lg" / boolean',
        '"md" / false',
        "Aspecto.",
      ],
      [
        "ProgressCircle: value, size, thickness",
        "number",
        "— / 96 / 9",
        "Circular version.",
      ],
    ],
  },
  {
    id: "spinner",
    name: "Spinner / Loader",
    category: "feedback",
    description: "Loading indicator in 4 styles: ring, dots, bars and pulse.",
    sections: [
      {
        title: "Styles",
        node: (
          <>
            <UiSpinner />
            <UiSpinner variant="dots" tone="secondary" />
            <UiSpinner variant="bars" tone="accent" />
            <UiSpinner variant="pulse" tone="success" />
            <UiSpinner label="Loading data…" size={40} />
          </>
        ),
      },
    ],
    props: [
      ["variant", '"ring" | "dots" | "bars" | "pulse"', '"ring"', "Estilo."],
      ["size", "number", "32", "Size in px."],
      ["tone", "UiTone", '"primary"', "Color."],
      [
        "label",
        "string",
        "—",
        "Text below the spinner (and accessible label).",
      ],
    ],
  },
  {
    id: "banner",
    name: "Banner",
    category: "feedback",
    description:
      "Highlighted full-width banner, such as promotions or system notices.",
    sections: [
      {
        title: "Banners",
        layout: "stack",
        node: (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <UiBanner action={<a href="#">View deals</a>} onClose={() => {}}>
              Deal week! Up to 40% off.
            </UiBanner>
            <UiBanner tone="info">
              Scheduled maintenance on Saturday from 2:00 AM to 4:00 AM.
            </UiBanner>
            <UiBanner tone="warning" action={<a href="#">Renew</a>}>
              Your subscription expires in 2 days.
            </UiBanner>
          </div>
        ),
      },
    ],
    props: [
      [
        "tone",
        '"promo" | "info" | "success" | "warning" | "danger" | "neutral"',
        '"promo"',
        "Style (promo uses a palette gradient).",
      ],
      ["children", "ReactNode", "—", "Mensaje."],
      ["action", "ReactNode", "—", "Link or button."],
      ["onClose", "() => void", "—", 'Shows the "x".'],
    ],
  },
];
