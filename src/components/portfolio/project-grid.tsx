import type { ProjectItem } from "@/data/portfolio";
import { hasConfiguredValue } from "@/lib/portfolio-links";
import { FadeIn } from "./fade-in";

type ProjectGridProps = {
  items: ProjectItem[];
};

export function ProjectGrid({ items }: ProjectGridProps) {
  return (
    <div className="grid gap-3.5 md:grid-cols-2">
      {items.map((project, index) => {
        const visibleActions = project.actions.filter((action) =>
          hasConfiguredValue(action.href),
        );

        return (
          <FadeIn key={project.name} delay={index * 0.05}>
            <article className="flex h-full flex-col rounded-[1.2rem] border border-white/10 bg-[#2a3339] p-5">
              <h3 className="text-base font-semibold tracking-[-0.03em] text-white sm:text-[1.05rem]">
                {project.name}
              </h3>
              <p className="mt-3 text-[14px] leading-6 text-white/68 sm:text-[15px] sm:leading-7">
                {project.description}
              </p>

              <p className="mt-4 text-[12px] font-medium text-white/48">
                {project.stack.join(" · ")}
              </p>

              {visibleActions.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {visibleActions.map((action) => (
                    <a
                      key={`${project.name}-${action.label}`}
                      href={action.href}
                      className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] font-medium text-white/78 transition-colors hover:bg-white/[0.08] hover:text-white"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {action.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          </FadeIn>
        );
      })}
    </div>
  );
}
