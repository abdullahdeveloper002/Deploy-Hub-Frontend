"use client";

import { LayoutGrid, List, SearchX } from "lucide-react";
import { useState } from "react";
import ProjectCard, { ProjectRow } from "@/modules/projects/components/ProjectCard";
import CommandSearch from "@/shared/components/CommandSearch";
import Badge from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/layout";
import SegmentedControl from "@/shared/components/ui/segmented";

const LAYOUTS = [
  { value: "grid", label: "Grid view", icon: <LayoutGrid />, iconOnly: true },
  { value: "list", label: "List view", icon: <List />, iconOnly: true },
];

// The project list on the Overview page: filter by name or repository, and
// switch between cards and a compact list.
export default function ProjectsBrowser({ projects }) {
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState("grid");

  const search = query.trim().toLowerCase();
  const visible = projects.filter((p) =>
    `${p.name} ${p.repoFullName} ${p.rootDirectory}`.toLowerCase().includes(search),
  );

  return (
    <section aria-labelledby="projects-heading" className="min-w-0">
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="flex items-center gap-2">
          <h2 id="projects-heading" className="text-base font-semibold text-foreground">
            Projects
          </h2>
          <Badge>{projects.length}</Badge>
        </div>
        {/* On phones the open search gets a row of its own, under the heading. */}
        <div className="ml-auto flex items-center gap-2 has-[[data-open]]:w-full sm:has-[[data-open]]:w-auto">
          <CommandSearch
            value={query}
            onChange={setQuery}
            placeholder="Search projects and pages…"
            label="Search projects, pages and actions"
            openClassName="sm:w-80"
          />
          <SegmentedControl label="Layout" options={LAYOUTS} value={layout} onChange={setLayout} />
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          className="min-h-[17.5rem]"
          icon={<SearchX />}
          title={`No projects match “${query.trim()}”`}
        >
          <Button onClick={() => setQuery("")}>Clear search</Button>
        </EmptyState>
      ) : layout === "grid" ? (
        // As many ~300px columns as fit, so cards fill the row at any screen width.
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18.75rem),1fr))] gap-4">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      ) : (
        // @container: the rows adapt to the list's own width, not the window's.
        <ul className="@container divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface shadow-xs">
          {visible.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      )}
    </section>
  );
}
