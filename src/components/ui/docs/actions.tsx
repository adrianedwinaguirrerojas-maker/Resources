import { UiButton, UiButtonGroup, UiDropdownMenu, UiFab, UiIconButton, UiLink, UiMenu, UiToolbar, UiToolbarSeparator, type UiMenuItem } from "../actions";
import { UiIcon } from "../UiIcon";
import type { UiDocEntry } from "./types";

const menuItems: UiMenuItem[] = [
  { id: "h1", heading: "File" },
  { id: "new", label: "New project", icon: <UiIcon name="plus" size={16} />, shortcut: "⌘N" },
  { id: "open", label: "Open…", icon: <UiIcon name="folder" size={16} />, shortcut: "⌘O" },
  { id: "dup", label: "Duplicate", icon: <UiIcon name="copy" size={16} />, disabled: true },
  { id: "sep", separator: true },
  { id: "del", label: "Delete", icon: <UiIcon name="trash" size={16} />, danger: true },
];

export const actionDocs: UiDocEntry[] = [
  {
    id: "button",
    name: "Button",
    category: "actions",
    description: "Basic button to trigger an action. 6 variants, 3 sizes, icons and states.",
    sections: [
      {
        title: "Variants",
        node: (
          <>
            <UiButton variant="primary">Primary</UiButton>
            <UiButton variant="secondary">Secondary</UiButton>
            <UiButton variant="outline">Outline</UiButton>
            <UiButton variant="ghost">Ghost</UiButton>
            <UiButton variant="danger">Danger</UiButton>
            <UiButton variant="link">Link</UiButton>
          </>
        ),
      },
      {
        title: "Sizes",
        node: (
          <>
            <UiButton size="sm">Small</UiButton>
            <UiButton size="md">Mediano</UiButton>
            <UiButton size="lg">Large</UiButton>
          </>
        ),
      },
      {
        title: "With icons",
        node: (
          <>
            <UiButton leftIcon={<UiIcon name="plus" size={16} />}>New</UiButton>
            <UiButton variant="outline" rightIcon={<UiIcon name="arrow-right" size={16} />}>Continue</UiButton>
            <UiButton variant="secondary" leftIcon={<UiIcon name="download" size={16} />}>Download</UiButton>
          </>
        ),
      },
      {
        title: "States",
        node: (
          <>
            <UiButton loading>Saving</UiButton>
            <UiButton variant="outline" loading>Loading</UiButton>
            <UiButton disabled>Disabled</UiButton>
            <UiButton variant="outline" disabled>Disabled</UiButton>
          </>
        ),
      },
      {
        title: "Full width and link",
        layout: "stack",
        node: (
          <>
            <UiButton fullWidth size="lg">Create account</UiButton>
            <UiButton variant="outline" href="https://example.com" target="_blank">I’m a link styled as a button</UiButton>
          </>
        ),
      },
    ],
    props: [
      ["variant", '"primary" | "secondary" | "outline" | "ghost" | "danger" | "link"', '"primary"', "Visual style."],
      ["size", '"sm" | "md" | "lg"', '"md"', "Button size."],
      ["loading", "boolean", "false", "Shows a spinner and blocks clicks."],
      ["leftIcon / rightIcon", "ReactNode", "—", "Icon before or after the text."],
      ["fullWidth", "boolean", "false", "Takes up the full available width."],
      ["href", "string", "—", "If provided, it renders as an <a> link."],
      ["disabled", "boolean", "false", "Disables the button."],
    ],
  },
  {
    id: "iconbutton",
    name: "IconButton",
    category: "actions",
    description: "Button that only holds an icon. Always requires a label for screen readers.",
    sections: [
      {
        title: "Variants",
        node: (
          <>
            <UiIconButton icon={<UiIcon name="heart" />} label="Like" variant="primary" />
            <UiIconButton icon={<UiIcon name="share" />} label="Share" variant="secondary" />
            <UiIconButton icon={<UiIcon name="edit" />} label="Edit" variant="outline" />
            <UiIconButton icon={<UiIcon name="settings" />} label="Settings" variant="ghost" />
            <UiIconButton icon={<UiIcon name="trash" />} label="Delete" variant="danger" />
          </>
        ),
      },
      {
        title: "Sizes and shape",
        node: (
          <>
            <UiIconButton icon={<UiIcon name="bell" size={14} />} label="Alerts" size="sm" variant="outline" />
            <UiIconButton icon={<UiIcon name="bell" />} label="Alerts" variant="outline" />
            <UiIconButton icon={<UiIcon name="bell" size={22} />} label="Alerts" size="lg" variant="outline" />
            <UiIconButton icon={<UiIcon name="star" />} label="Favorite" round variant="primary" />
            <UiIconButton icon={<UiIcon name="star" />} label="Loading" round variant="secondary" loading />
          </>
        ),
      },
    ],
    props: [
      ["icon", "ReactNode", "—", "The icon (required)."],
      ["label", "string", "—", "Accessible text and tooltip (required)."],
      ["variant", '"primary" | "secondary" | "outline" | "ghost" | "danger"', '"ghost"', "Visual style."],
      ["size", '"sm" | "md" | "lg"', '"md"', "Size."],
      ["round", "boolean", "false", "Makes it round."],
      ["loading", "boolean", "false", "Shows a spinner."],
    ],
  },
  {
    id: "buttongroup",
    name: "ButtonGroup",
    category: "actions",
    description: "Groups related buttons, either spaced apart or attached as a single piece.",
    sections: [
      {
        title: "Separated",
        node: (
          <UiButtonGroup aria-label="Actions">
            <UiButton variant="outline">Previous</UiButton>
            <UiButton variant="outline">Today</UiButton>
            <UiButton variant="outline">Next</UiButton>
          </UiButtonGroup>
        ),
      },
      {
        title: "Attached",
        node: (
          <>
            <UiButtonGroup attached>
              <UiButton variant="outline">Day</UiButton>
              <UiButton variant="outline">Week</UiButton>
              <UiButton variant="outline">Mes</UiButton>
            </UiButtonGroup>
            <UiButtonGroup attached>
              <UiButton>Save</UiButton>
              <UiButton aria-label="More options" rightIcon={<UiIcon name="chevron-down" size={16} />} />
            </UiButtonGroup>
          </>
        ),
      },
      {
        title: "Vertical",
        node: (
          <UiButtonGroup attached orientation="vertical">
            <UiButton variant="secondary">Top</UiButton>
            <UiButton variant="secondary">Middle</UiButton>
            <UiButton variant="secondary">Bottom</UiButton>
          </UiButtonGroup>
        ),
      },
    ],
    props: [
      ["attached", "boolean", "false", "Attaches the buttons together."],
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Group direction."],
      ["aria-label", "string", "—", "Group name for screen readers."],
    ],
  },
  {
    id: "fab",
    name: "FloatingActionButton",
    aliases: ["Fab"],
    category: "actions",
    description: "Floating action button (FAB) for the main action on a screen.",
    sections: [
      {
        title: "Rounded and extended",
        node: (
          <>
            <UiFab icon={<UiIcon name="plus" size={24} />} aria-label="Add" />
            <UiFab icon={<UiIcon name="edit" size={20} />} label="Compose" />
            <UiFab icon={<UiIcon name="rocket" size={20} />} label="Publish" variant="secondary" />
            <UiFab icon={<UiIcon name="sparkle" size={22} />} variant="accent" aria-label="Magia" />
          </>
        ),
      },
      {
        title: "Fixed on screen",
        note: "With a position other than inline it stays fixed in a corner. Here it is shown inline so it doesn’t cover the page.",
        node: <UiFab icon={<UiIcon name="plus" size={24} />} aria-label="Add" size="lg" />,
        code: `<UiFab\n  icon={<UiIcon name="plus" size={24} />}\n  aria-label="Add"\n  position="bottom-right"\n/>`,
      },
    ],
    props: [
      ["icon", "ReactNode", "—", "Button icon."],
      ["label", "string", "—", "If provided, the button extends to show the text."],
      ["variant", '"primary" | "secondary" | "accent"', '"primary"', "Color."],
      ["size", '"md" | "lg"', '"md"', "Size."],
      ["position", '"inline" | "bottom-right" | "bottom-left" | "bottom-center"', '"inline"', "Where it is pinned on screen."],
    ],
  },
  {
    id: "link",
    name: "Link",
    category: "actions",
    description: "Navigable link with underline styles and support for external links.",
    sections: [
      {
        title: "Styles",
        node: (
          <>
            <UiLink href="#">Normal link</UiLink>
            <UiLink href="#" underline="always">Always underlined</UiLink>
            <UiLink href="#" underline="none">No underline</UiLink>
            <UiLink href="#" tone="muted">Muted</UiLink>
            <UiLink href="https://example.com" external>External</UiLink>
          </>
        ),
      },
    ],
    props: [
      ["href", "string", "—", "Destino."],
      ["external", "boolean", "false", "Opens in a new tab and shows the small arrow."],
      ["underline", '"hover" | "always" | "none"', '"hover"', "When it is underlined."],
      ["tone", '"primary" | "muted" | "inherit"', '"primary"', "Color."],
    ],
  },
  {
    id: "menu",
    name: "Menu",
    category: "actions",
    description: "Option list with keyboard support (↑ ↓ Home End), icons, shortcuts, separators and sections.",
    sections: [
      {
        title: "Menu with sections",
        layout: "center",
        node: <UiMenu aria-label="File" items={menuItems} />,
      },
    ],
    props: [
      ["items", "UiMenuItem[]", "—", "Options: { id, label, icon, shortcut, disabled, danger, separator, heading, href, onSelect }."],
      ["onSelect", "(item) => void", "—", "Called when an option is chosen."],
      ["autoFocus", "boolean", "false", "Focuses the first option on mount."],
    ],
  },
  {
    id: "dropdownmenu",
    name: "DropdownMenu",
    category: "actions",
    description: "Dropdown action menu that opens from a button. Closes with Esc or by clicking outside.",
    sections: [
      {
        title: "From a button",
        node: (
          <>
            <UiDropdownMenu trigger={<UiButton variant="outline" rightIcon={<UiIcon name="chevron-down" size={16} />}>Options</UiButton>} items={menuItems} />
            <UiDropdownMenu
              placement="bottom-end"
              trigger={<UiIconButton icon={<UiIcon name="more-vertical" />} label="More actions" variant="ghost" />}
              items={[
                { id: "e", label: "Edit", icon: <UiIcon name="edit" size={16} /> },
                { id: "s", label: "Share", icon: <UiIcon name="share" size={16} /> },
                { id: "x", separator: true },
                { id: "d", label: "Delete", icon: <UiIcon name="trash" size={16} />, danger: true },
              ]}
            />
          </>
        ),
      },
    ],
    props: [
      ["trigger", "ReactElement", "—", "The button that opens the menu."],
      ["items", "UiMenuItem[]", "—", "The menu options."],
      ["placement", "Placement", '"bottom-start"', "Where it appears (flips automatically if it doesn’t fit)."],
      ["onSelect", "(item) => void", "—", "Called when an option is chosen."],
      ["open / defaultOpen / onOpenChange", "boolean / fn", "false", "Open state control."],
    ],
  },
  {
    id: "toolbar",
    name: "Toolbar",
    category: "actions",
    description: "Action bar: a single Tab to enter and ← → arrows to move between buttons.",
    sections: [
      {
        title: "Formatting bar",
        node: (
          <UiToolbar aria-label="Text formatting">
            <UiIconButton icon={<UiIcon name="bold" />} label="Bold" size="sm" />
            <UiIconButton icon={<UiIcon name="italic" />} label="Italic" size="sm" />
            <UiIconButton icon={<UiIcon name="underline" />} label="Underline" size="sm" />
            <UiToolbarSeparator />
            <UiIconButton icon={<UiIcon name="align-left" />} label="Left" size="sm" />
            <UiIconButton icon={<UiIcon name="align-center" />} label="Center" size="sm" />
            <UiIconButton icon={<UiIcon name="align-right" />} label="Right" size="sm" />
            <UiToolbarSeparator />
            <UiButton size="sm" variant="secondary" leftIcon={<UiIcon name="share" size={14} />}>Share</UiButton>
          </UiToolbar>
        ),
      },
    ],
    props: [
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "Bar direction."],
      ["aria-label", "string", "—", "Toolbar name for screen readers."],
      ["children", "ReactNode", "—", "Buttons, groups and <UiToolbarSeparator />."],
    ],
  },
];
