
import Sidebar from "../components/Sidebar";
// REAL version installed in node_modules (not the version specified in package.json with ^)
import installed from "@resourcess/resources/package.json";
import "./style.css";

type Kind = "new" | "fix" | "api" | "same" | "base" | "limit";

type Item = {
  kind: Kind;
  title: string;
  description: string;
};

type Group = {
  heading: string;
  items: Item[];
};

type VersionData = {
  version: string;
  date: string;
  summary: string;
  groups: Group[];
};

const PACKAGE_NAME = "@resourcess/resources";
const currentVersion = installed.version;

const KIND_LABEL: Record<Kind, string> = {
  new: "New",
  fix: "Fixed",
  api: "API",
  same: "Unchanged",
  base: "Included",
  limit: "Limitation",
};

/* ---------------------------------------------------------
   Real data comparing the packages published on npm:
   1.0.0 (Dec 4, 2026) → 1.0.6 (Dec 12, 2026)
   --------------------------------------------------------- */

const previous: VersionData = {
  version: "1.0.0",
  date: "Dec 4, 2026",
  summary:
    "Initial release: the entire library was available, but some elements had configuration errors.",
  groups: [
    {
      heading: "What was included",
      items: [
        {
          kind: "base",
          title: "3,712 typed exports",
          description:
            "Icons, flags, brands, maps, backgrounds, loaders, filters, and templates, with TypeScript autocomplete support.",
        },
        {
          kind: "base",
          title: "Single CSS file",
          description:
            "dist/index.css containing the styles for all resources.",
        },
        {
          kind: "base",
          title: "Installation and updates with npm",
          description:
            "There was no update command in the documentation, but the package could still be updated using npm's native npm update command.",
        },
      ],
    },
    {
      heading: "Issues",
      items: [
        {
          kind: "limit",
          title: "Incorrect package names in commands",
          description:
            "The documentation displayed «npm install vanilla-ui-gsap» instead of the actual package name (15 occurrences).",
        },
        {
          kind: "limit",
          title: "Non-working imports",
          description:
            "Generated imports used «page» and «page/dist/index.css» (13 occurrences).",
        },
        {
          kind: "limit",
          title: "Missing update command",
          description:
            "The documentation did not include a command to copy and update the package.",
        },
      ],
    },
  ],
};

const current: VersionData = {
  version: currentVersion,
  date: "Dec 12, 2026",
  summary:
    "The same library, now with corrected code and an update command available in every resource.",
  groups: [
    {
      heading: "New Features",
      items: [
        {
          kind: "new",
          title: "Update block with copy button",
          description:
            "Each resource documentation now includes the «npm update @resourcess/resources» command (12 new occurrences).",
        },
        {
          kind: "new",
          title: "updateCode / update props",
          description:
            "All imports now use @resourcess/resources.",
        },
      ],
    },
    {
      heading: "Fixes",
      items: [
        {
          kind: "fix",
          title: "Installation with the correct package name",
          description:
            "All commands now use «npm install @resourcess/resources».",
        },
        {
          kind: "fix",
          title: "Corrected imports",
          description:
            "Snippets now use «@resourcess/resources» and «@resourcess/resources/dist/index.css».",
        },
      ],
    },
    {
      heading: "Import Changes",
      items: [
        {
          kind: "api",
          title: "IconDocumentation without importPath",
          description:
            "This prop was removed: imports now directly use @resourcess/resources.",
        },
      ],
    },
  ],
};

// npm release history
const releases = [
  { version: "1.0.0", date: "Dec 4" },
  { version: "1.0.1", date: "Dec 9" },
  { version: "1.0.2", date: "Dec 11" },
  { version: "1.0.3", date: "Dec 12" },
  { version: "1.0.4", date: "Dec 12" },
  { version: "1.0.5", date: "Dec 12" },
  { version: "1.0.6", date: "Dec 12" },
];

function Panel({
  data,
  label,
  variant,
}: {
  data: VersionData;
  label: string;
  variant: "old" | "new";
}) {
  return (
    <article className={`version-panel version-panel--${variant}`}>
      <header className="version-panel-head">
        <div className="version-panel-top">
          <span className="version-badge">{label}</span>
          <time>{data.date}</time>
        </div>
        <h2>v{data.version}</h2>
        <p>{data.summary}</p>
      </header>

      {data.groups.map((group) => (
        <section className="version-group" key={group.heading}>
          <h3>{group.heading}</h3>

          <ul>
            {group.items.map((item) => (
              <li key={item.title}>
                <div className="version-item-top">
                  <strong>{item.title}</strong>
                  <em className={`version-chip version-chip--${item.kind}`}>
                    {KIND_LABEL[item.kind]}
                  </em>
                </div>
                <span>{item.description}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}

export default function VersionPage() {
  return (
    <div className="version-layout">
      <Sidebar />

      <main className="version-container">
        <header className="version-hero">
          <span className="version-label">Version</span>
          <code className="version-package">{PACKAGE_NAME}</code>
          <h1 className="version-big">v{currentVersion}</h1>
          <p>Currently installed version in this project.</p>

          <ol className="version-timeline" aria-label="Version history">
            {releases.map((r) => (
              <li
                key={r.version}
                className={
                  r.version === currentVersion ? "is-current" : undefined
                }
                aria-current={r.version === currentVersion ? "true" : undefined}
              >
                <span className="version-dot" aria-hidden="true" />
                <strong>{r.version}</strong>
                <small>{r.date}</small>
              </li>
            ))}
          </ol>
        </header>

        <div className="version-compare">
          <Panel data={previous} label="Previous" variant="old" />
          <Panel data={current} label="Current" variant="new" />
        </div>
      </main>
    </div>
  );
}
