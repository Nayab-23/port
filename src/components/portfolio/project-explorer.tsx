"use client";

import { useState } from "react";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";
import { hasConfiguredValue } from "@/lib/portfolio-links";
import { ExternalLinkIcon } from "./icons";

type ProjectExplorerProps = {
  items: ProjectItem[];
};

type FilterOption = "all" | ProjectCategory;

const filterLabels: Record<FilterOption, string> = {
  all: "All",
  software: "Software",
  hardware: "Hardware",
};

export function ProjectExplorer({ items }: ProjectExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [activeSlug, setActiveSlug] = useState(items[0]?.slug ?? "");

  const filteredItems = items.filter((item) =>
    activeFilter === "all" ? true : item.category === activeFilter,
  );

  const activeProject =
    filteredItems.find((item) => item.slug === activeSlug) ?? filteredItems[0];

  return (
    <div className="rounded-[1.7rem] border border-white/10 bg-[#20292f] p-4 shadow-[0_20px_48px_rgba(10,14,18,0.2)] sm:p-5 lg:p-6">
      <div className="flex flex-wrap gap-2">
        {(["all", "software", "hardware"] as const).map((filter) => {
          const count =
            filter === "all"
              ? items.length
              : items.filter((item) => item.category === filter).length;
          const isActive = filter === activeFilter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[12px] font-medium transition-colors sm:text-[13px] ${
                isActive
                  ? "border-[#7fd0ff]/40 bg-[#7fd0ff]/14 text-white"
                  : "border-white/10 bg-white/[0.03] text-white/68 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {filterLabels[filter]}
              <span className="rounded-full bg-black/18 px-2 py-0.5 text-[11px] text-white/70">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="grid gap-2 xl:max-h-[31rem] xl:overflow-y-auto xl:pr-1">
          {filteredItems.map((project) => {
            const isActive = project.slug === activeProject?.slug;

            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => setActiveSlug(project.slug)}
                className={`rounded-[1.15rem] border p-4 text-left transition-colors ${
                  isActive
                    ? "border-[#7fd0ff]/35 bg-[#7fd0ff]/12 text-white"
                    : "border-white/10 bg-white/[0.02] text-white/64 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/42">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-[15px] font-semibold tracking-[-0.03em] sm:text-base">
                      {project.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-white/48">
                    {project.tag}
                  </span>
                </div>
                <p className="mt-3 text-[13px] leading-6 text-white/58">
                  {project.summary}
                </p>
              </button>
            );
          })}
        </div>

        {activeProject ? (
          <article className="rounded-[1.35rem] border border-white/10 bg-[#11191e]/72 p-5 xl:max-h-[31rem] xl:overflow-y-auto">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8ccff6]">
                  {activeProject.category}
                </p>
                <h3 className="mt-2 text-[1.55rem] font-semibold tracking-[-0.05em] text-white sm:text-[1.8rem]">
                  {activeProject.name}
                </h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-7 text-white/70">
                  {activeProject.description}
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/52">
                {activeProject.tag}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeProject.stack.map((item) => (
                <span
                  key={`${activeProject.slug}-${item}`}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] text-white/68"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/38">
                  Highlights
                </p>
                <ul className="mt-3 space-y-3 pl-[1.125rem] text-[15px] leading-7 text-white/72">
                  {activeProject.highlights.map((highlight) => (
                    <li key={highlight} className="list-disc">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/38">
                  Summary
                </p>
                <p className="mt-3 text-[14px] leading-6 text-white/62">
                  {activeProject.summary}
                </p>

                {activeProject.actions.some((action) =>
                  hasConfiguredValue(action.href),
                ) ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeProject.actions
                      .filter((action) => hasConfiguredValue(action.href))
                      .map((action) => (
                        <a
                          key={`${activeProject.slug}-${action.label}`}
                          href={action.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] font-medium text-white/78 transition-colors hover:bg-white/[0.08] hover:text-white"
                        >
                          {action.label}
                          <ExternalLinkIcon className="h-3.5 w-3.5" />
                        </a>
                      ))}
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        ) : null}
      </div>
    </div>
  );
}
