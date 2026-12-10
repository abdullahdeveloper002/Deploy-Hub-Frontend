import { Lightbulb } from "lucide-react";
import Rich from "@/modules/learn/components/Rich";
import { Card } from "@/shared/components/ui/card";

// The text of a lesson (the block kinds are described in data/html.js).
export default function LessonBody({ blocks }) {
  return (
    <Card>
      <div className="flex flex-col gap-4 px-6 py-5 text-[0.9375rem] leading-7 text-fg-muted">
        {blocks.map((block, i) => {
          if (typeof block === "string") {
            return (
              <p key={i} className="max-w-3xl text-pretty">
                <Rich text={block} />
              </p>
            );
          }
          if (block.list) {
            return (
              <ul key={i} className="flex max-w-3xl list-disc flex-col gap-1.5 pl-5 marker:text-brand">
                {block.list.map((item) => (
                  <li key={item}>
                    <Rich text={item} />
                  </li>
                ))}
              </ul>
            );
          }
          if (block.note) {
            return (
              <p key={i} className="flex gap-3 rounded-lg bg-brand-soft px-4 py-3 text-sm leading-6 text-brand-fg">
                <Lightbulb className="mt-1 shrink-0" />
                <span>
                  <Rich text={block.note} />
                </span>
              </p>
            );
          }
          const [head, ...rows] = block.table;
          return (
            <div key={i} className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm leading-6">
                <thead className="bg-muted/60 text-foreground">
                  <tr>
                    {head.map((cell) => (
                      <th key={cell} scope="col" className="px-4 py-2 font-medium">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell) => (
                        <td key={cell} className="px-4 py-2">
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
    </Card>
  );
}
