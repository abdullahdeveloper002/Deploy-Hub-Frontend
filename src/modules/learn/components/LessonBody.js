import { Lightbulb } from "lucide-react";
import Rich from "@/modules/learn/components/Rich";

const CODE_BOX = "overflow-x-auto px-4 py-3 font-mono text-[0.8125rem] leading-6 text-foreground";

// The text of a lesson (the block kinds are described in content/index.js).
export default function LessonBody({ blocks }) {
  return (
    // No card: the text reads straight on the page; boxes are for things you use.
    <div className="flex flex-col gap-4 text-[0.9375rem] leading-7 text-fg-muted">
        {blocks.map((block, i) => {
          if (typeof block === "string") {
            return (
              <p key={i} className="text-pretty">
                <Rich text={block} />
              </p>
            );
          }
          if (block.heading) {
            return (
              <h2 key={i} className="mt-3 text-lg font-semibold text-foreground">
                {block.heading}
              </h2>
            );
          }
          if (block.definition) {
            return (
              <div key={i} className="rounded-lg border border-border bg-surface px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-fg">Definition</p>
                <p className="mt-1 text-pretty text-foreground">
                  <Rich text={block.definition} />
                </p>
              </div>
            );
          }
          // The general shape: a green edge sets it apart from the examples.
          if (block.syntax) {
            return (
              <pre key={i} className={`${CODE_BOX} rounded-lg border border-l-4 border-border border-l-brand bg-surface`}>
                {block.syntax}
              </pre>
            );
          }
          if (block.code) {
            return (
              <div key={i} className="overflow-hidden rounded-lg border border-border bg-surface">
                <pre className={CODE_BOX}>{block.code}</pre>
                {block.output && (
                  <div className="border-t border-border bg-muted/60">
                    <p className="px-4 pt-2 text-xs font-medium text-fg-muted">Output</p>
                    <pre className={`${CODE_BOX} pt-1`}>{block.output}</pre>
                  </div>
                )}
              </div>
            );
          }
          if (block.list) {
            return (
              <ul key={i} className="flex list-disc flex-col gap-2 pl-5 marker:text-brand">
                {block.list.map((item, n) => (
                  <li key={n}>
                    <Rich text={item} />
                  </li>
                ))}
              </ul>
            );
          }
          if (block.note) {
            return (
              <div key={i} className="flex gap-3 rounded-lg border border-brand/20 bg-brand-soft px-4 py-3 text-sm leading-6">
                <Lightbulb className="mt-1 shrink-0 text-brand-fg" />
                <p className="min-w-0 text-foreground">
                  <span className="block font-semibold text-brand-fg">Tip</span>
                  <Rich text={block.note} />
                </p>
              </div>
            );
          }
          const [head, ...rows] = block.table;
          return (
            <div key={i} className="overflow-x-auto rounded-lg border border-border bg-surface">
              <table className="w-full text-left text-sm leading-6">
                <thead className="bg-muted/60 text-foreground">
                  <tr>
                    {head.map((cell, n) => (
                      <th key={n} scope="col" className="px-4 py-2 font-medium">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, n) => (
                        <td key={n} className="px-4 py-2">
                          <Rich text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
    </div>
  );
}
