"use client";

import { useMemo, useState } from "react";

import "./docs.css";
import { UiButton } from "../actions";
import { UiIcon } from "../UiIcon";
import { codeOf, uiNamesIn } from "./serialize";
import type { UiDocEntry } from "./types";

interface Props {
  entry: UiDocEntry;
  /** Import path shown in the code. */
  importFrom?: string;
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function CodeBlock({ code, label = "Code" }: { code: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="uidoc-code">
      <button
        type="button"
        className="uidoc-code__copy"
        onClick={async () => {
          if (await copy(code)) {
            setDone(true);
            setTimeout(() => setDone(false), 1400);
          }
        }}
      >
        <UiIcon name={done ? "check" : "copy"} size={14} />
        {done ? "Copied" : `Copy ${label.toLowerCase()}`}
      </button>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** Component documentation: import, live examples with their code, and props table. */
export default function UiDocumentation({
  entry,
  importFrom = "@resourcess/resources",
}: Props) {
  const [open, setOpen] = useState<Record<number, boolean>>({});

  const codes = useMemo(
    () => entry.sections.map((s) => s.code ?? codeOf(s.node)),
    [entry],
  );

  const importCode = useMemo(() => {
    const names = uiNamesIn(codes.join("\n"));
    const list = names.length ? names : [`Ui${entry.name}`];

    const one = `import { ${list.join(", ")} } from "${importFrom}";
import "@resourcess/resources/dist/index.css";`;

    return one.length <= 84
      ? one
      : `import {
${list.map((n) => `  ${n},`).join("\n")}
} from "${importFrom}";
import "@resourcess/resources/dist/index.css";`;
  }, [codes, entry.name, importFrom]);

  return (
    <article className="uidoc">
      <section className="uidoc-block">
        <div className="uidoc-block__head">
          <h2>Import</h2>
        </div>
        <CodeBlock code={importCode} label="import" />
      </section>

      {entry.sections.map((s, i) => (
        <section className="uidoc-block" key={s.title}>
          <div className="uidoc-block__head">
            <h2>{s.title}</h2>
            <UiButton
              size="sm"
              variant="ghost"
              leftIcon={<UiIcon name="chevron-down" size={14} />}
              aria-expanded={!!open[i]}
              onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
            >
              {open[i] ? "Hide code" : "Show code"}
            </UiButton>
          </div>
          {s.note && <p className="uidoc-note">{s.note}</p>}
          <div
            className={`uidoc-stage is-${s.layout ?? "row"}`}
            style={s.height ? { height: s.height } : undefined}
          >
            {s.node}
          </div>
          {open[i] && <CodeBlock code={codes[i]} />}
        </section>
      ))}

      <section className="uidoc-block">
        <div className="uidoc-block__head">
          <h2>Props</h2>
        </div>
        <div
          className="uidoc-props"
          role="region"
          aria-label={`Props for ${entry.name}`}
          tabIndex={0}
        >
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {entry.props.map(([name, type, def, desc]) => (
                <tr key={name}>
                  <td>
                    <code className="uidoc-prop">{name}</code>
                  </td>
                  <td>
                    <code className="uidoc-type">{type}</code>
                  </td>
                  <td>
                    {def === "—" ? (
                      <span className="uidoc-muted">—</span>
                    ) : (
                      <code>{def}</code>
                    )}
                  </td>
                  <td>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}
