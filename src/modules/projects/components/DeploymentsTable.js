"use client";

import Link from "next/link";
import { LayoutGrid, List, Rocket, SearchX } from "lucide-react";
import { useState } from "react";
import DeploymentCard, { commitSummary, SourceLine } from "@/modules/projects/components/DeploymentCard";
import { StatusBadge } from "@/modules/projects/components/DeploymentStatus";
import ProjectAvatar from "@/modules/projects/components/ProjectAvatar";
import GithubIcon from "@/shared/components/GithubIcon";
import Badge from "@/shared/components/ui/badge";
import { Button, ButtonLink } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { SearchInput } from "@/shared/components/ui/input";
import { EmptyState } from "@/shared/components/ui/layout";
import SegmentedControl from "@/shared/components/ui/segmented";
import { duration, timeAgo } from "@/shared/lib/format";

// The status filter. `value` is also what ?status= in the address can say.
const FILTERS = [
  { value: "all", label: "All", matches: () => true },
  { value: "ready", label: "Ready", matches: (d) => d.status === "ready" },
  { value: "error", label: "Failed", matches: (d) => d.status === "error" },
  { value: "active", label: "In progress", matches: (d) => d.isActive },
];

// Boxes or one line each, the same switch as the project list on Overview.
const LAYOUTS = [
  { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List view", icon: <List />, iconOnly: true },
];

const COLUMNS = [
  { label: "Deployment" },
  { label: "Status" },
  { label: "Source", className: "hidden md:table-cell" },
  { label: "Created", className: "hidden sm:table-cell text-right" },
];

// Every deployment across the user's projects, with a status filter, a search
// box and a grid/list switch. Each row or card opens its project.
export default function DeploymentsTable({ deployments, initialStatus }) {
  const [status, setStatus] = useState(FILTERS.some((f) => f.value === initialStatus) ? initialStatus : "all");
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState("list");

  if (deployments.length === 0) {
    return (
      <EmptyState
        className="min-h-[23.75rem]"
        icon={<Rocket />}
        title="No deployments yet"
      >
        <ButtonLink href="/dashboard/new">
          <GithubIcon />
          Import a repository
        </ButtonLink>
      </EmptyState>
    );
  }

  const search = query.trim().toLowerCase();
  const filter = FILTERS.find((f) => f.value === status);
  const visible = deployments.filter(
    (d) =>
      filter.matches(d) &&
      `${d.projectName} ${d.branch} ${d.commitSha ?? ""} ${d.commitMessage ?? ""}`.toLowerCase().includes(search),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 overflow-x-auto [scrollbar-width:none]">
          <SegmentedControl
            label="Filter by status"
            options={FILTERS.map((f) => ({ value: f.value, label: f.label, count: deployments.filter(f.matches).length }))}
            value={status}
            onChange={setStatus}
          />
        </div>
        <div className="flex items-center gap-2">
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search project or commit…"
            aria-label="Search deployments"
            className="flex-1 sm:w-72 sm:flex-none"
          />
          <SegmentedControl label="Layout" options={LAYOUTS} value={layout} onChange={setLayout} />
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={<SearchX />} title="No deployments match">
          <Button
            onClick={() => {
              setStatus("all");
              setQuery("");
            }}
          >
            Show all deployments
          </Button>
        </EmptyState>
      ) : layout === "grid" ? (
        // As many ~300px columns as fit, so cards fill the row at any screen width.
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18.75rem),1fr))] gap-4">
          {visible.map((d) => (
            <DeploymentCard key={d.id} deployment={d} />
          ))}
        </ul>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Deployments</caption>
              <thead className="border-b border-border bg-muted/50 text-xs text-fg-subtle">
                <tr>
                  {COLUMNS.map((col) => (
                    <th key={col.label} scope="col" className={`px-5 py-2.5 font-medium ${col.className ?? ""}`}>
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visible.map((d) => (
                  <tr key={d.id} className="relative transition-colors hover:bg-muted/50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="max-sm:hidden">
                          <ProjectAvatar name={d.projectName} size="sm" />
                        </span>
                        <div className="min-w-0">
                          <Link
                            href={`/dashboard/projects/${d.projectId}`}
                            className="font-medium text-foreground after:absolute after:inset-0"
                          >
                            {d.projectName}
                          </Link>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-fg-subtle">
                            <code>{d.id.slice(0, 8)}</code>
                            {d.isCurrent && <Badge tone="brand">Current</Badge>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={d.status} />
                      {duration(d.startedAt, d.finishedAt) && (
                        <div className="mt-1 text-xs text-fg-subtle">{duration(d.startedAt, d.finishedAt)}</div>
                      )}
                    </td>
                    <td className="hidden max-w-xs px-5 py-3 md:table-cell">
                      <div className="truncate text-foreground">{commitSummary(d)}</div>
                      <SourceLine deployment={d} className="mt-0.5" />
                    </td>
                    <td className="hidden px-5 py-3 text-right text-fg-subtle sm:table-cell" suppressHydrationWarning>
                      {timeAgo(d.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
