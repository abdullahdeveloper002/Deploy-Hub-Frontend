import { ArrowDown, ArrowRight } from "lucide-react";
import { useId } from "react";
import LineChart from "@/modules/learn/components/LineChart";
import Rich from "@/modules/learn/components/Rich";
import { layoutGraph, layoutTree } from "@/modules/learn/lib/diagram";

// The pictures inside a lesson (the block kinds are described in content/index.js).

const MARKED = "border-brand bg-brand-soft text-brand-fg";
const PLAIN = "border-border-strong bg-surface text-foreground";

// Boxes joined by arrows: left to right, or top to bottom on a phone.
function Flow({ steps }) {
  return (
    <ol className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap">
      {steps.map((step, i) => (
        <li key={i} className="flex flex-col items-center gap-2 sm:flex-row">
          {i > 0 && (
            <>
              <ArrowDown aria-hidden className="size-4 text-fg-subtle sm:hidden" />
              <ArrowRight aria-hidden className="hidden size-4 text-fg-subtle sm:block" />
            </>
          )}
          <span className={`rounded-lg border px-3 py-1.5 text-center text-sm leading-6 ${PLAIN}`}>{step}</span>
        </li>
      ))}
    </ol>
  );
}

// A row of boxes with a small label under each: an array, a stack, a queue.
function Cells({ cells, mark = [], under = cells.map((_, i) => i) }) {
  return (
    <div className="overflow-x-auto">
      <ol className="mx-auto flex w-max gap-1">
        {cells.map((cell, i) => (
          <li key={i} className="flex flex-col items-center gap-1">
            <span
              className={`flex h-11 min-w-11 items-center justify-center rounded-md border px-2 font-mono text-sm ${mark.includes(i) ? MARKED : PLAIN}`}
            >
              {cell}
            </span>
            <span className="text-xs text-fg-subtle">{under[i]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Boxes inside boxes, the outside one first: the box model, page structure.
function Layers({ layers: [name, ...inside] }) {
  return (
    <div className={`rounded-lg border p-2 text-center text-sm ${inside.length ? "border-border-strong" : MARKED}`}>
      <p className={inside.length ? "pb-1.5 text-xs text-fg-muted" : "py-3 font-medium"}>{name}</p>
      {inside.length > 0 && <Layers layers={inside} />}
    </div>
  );
}

// One bar per item, all against the same scale, with the number at the tip.
function Bars({ bars, unit = "" }) {
  const max = Math.max(...bars.map(([, value]) => value));
  return (
    <ul className="grid grid-cols-[minmax(0,max-content)_1fr] items-center gap-x-3 gap-y-2 text-sm leading-5">
      {bars.map(([label, value]) => (
        <li key={label} className="contents">
          <span className="max-w-40 text-fg-muted">{label}</span>
          <span className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden
              className="h-4 min-w-0.5 rounded-r bg-brand"
              style={{ width: `${(value / max) * 70}%` }}
            />
            <span className="shrink-0 text-foreground">
              {value.toLocaleString("en-US")} {unit}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

// A caption read aloud, without the backticks around code.
const spoken = (caption) => caption?.replaceAll("`", "");

// An SVG that shrinks to fit, and scrolls sideways before it gets too small to read.
function Drawing({ width, height, label, children }) {
  return (
    <div className="overflow-x-auto">
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${width} ${height}`}
        className="mx-auto block h-auto w-full font-mono"
        style={{ maxWidth: width, minWidth: width * 0.68 }}
      >
        {children}
      </svg>
    </div>
  );
}

const shape = (marked) => (marked ? "fill-brand-soft stroke-brand" : "fill-surface stroke-border-strong");
const ink = (marked) => (marked ? "fill-brand-fg" : "fill-foreground");

function Node({ x, y, width, label, marked, round }) {
  return (
    <>
      <rect x={x - width / 2} y={y - 17} width={width} height={34} rx={round ? 17 : 8} className={shape(marked)} />
      <text x={x} y={y} dy="0.35em" textAnchor="middle" fontSize={14} className={ink(marked)}>
        {label}
      </text>
    </>
  );
}

function Tree({ tree, mark = [], caption }) {
  const { nodes, lines, width, height } = layoutTree(tree);
  return (
    <Drawing width={width} height={height} label={spoken(caption) ?? "Tree diagram"}>
      {lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-fg-faint" />
      ))}
      {nodes.map((node, i) => (
        <Node key={i} {...node} marked={mark.includes(node.label)} />
      ))}
    </Drawing>
  );
}

function Graph({ graph, caption }) {
  const arrow = useId();
  const { nodes, edges, width, height } = layoutGraph(graph);
  return (
    <Drawing width={width} height={height} label={spoken(caption) ?? "Graph diagram"}>
      <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto">
        <path d="M0 0 8 4 0 8Z" className="fill-fg-subtle" />
      </marker>
      {edges.map(({ x1, y1, x2, y2 }, i) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          className="stroke-fg-subtle"
          markerEnd={graph.directed ? `url(#${arrow})` : undefined}
        />
      ))}
      {edges.map(
        ({ x1, y1, x2, y2, weight }, i) =>
          weight !== undefined && (
            <g key={i}>
              <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2} r={10} className="fill-surface" />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} dy="0.35em" textAnchor="middle" fontSize={12} className="fill-fg-muted">
                {weight}
              </text>
            </g>
          ),
      )}
      {nodes.map((node) => (
        <Node key={node.label} {...node} marked={graph.mark?.includes(node.label)} round />
      ))}
    </Drawing>
  );
}

function Picture({ block }) {
  if (block.flow) return <Flow steps={block.flow} />;
  if (block.cells) return <Cells {...block} />;
  if (block.layers) return <Layers layers={block.layers} />;
  if (block.bars) return <Bars {...block} />;
  if (block.tree) return <Tree {...block} />;
  if (block.graph) return <Graph {...block} />;
  return <LineChart {...block.chart} />;
}

export default function Diagram({ block }) {
  return (
    <figure className="min-w-0 rounded-lg border border-border bg-surface p-4 sm:px-6">
      <Picture block={block} />
      {block.caption && (
        <figcaption className="mt-3 text-center text-sm leading-6 text-fg-subtle">
          <Rich text={block.caption} />
        </figcaption>
      )}
    </figure>
  );
}
