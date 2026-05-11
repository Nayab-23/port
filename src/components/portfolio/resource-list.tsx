import type { ResourceItem } from "@/data/portfolio";
import { hasConfiguredValue } from "@/lib/portfolio-links";
import { FadeIn } from "./fade-in";

type ResourceListProps = {
  items: ResourceItem[];
};

export function ResourceList({ items }: ResourceListProps) {
  return (
    <div className="grid gap-3.5 md:grid-cols-2">
      {items.map((item, index) => (
        <FadeIn key={item.title} delay={index * 0.05}>
          {hasConfiguredValue(item.link) ? (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="block rounded-[1.2rem] transition-colors hover:bg-white/[0.03]"
            >
              <article className="flex h-full flex-col rounded-[1.2rem] border border-white/10 bg-[#2a3339] p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold tracking-[-0.03em] text-white">
                    {item.title}
                  </h3>
                  <span className="inline-flex shrink-0 rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/48">
                    {item.status}
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-6 text-white/68 sm:text-[15px] sm:leading-7">
                  {item.description}
                </p>
              </article>
            </a>
          ) : (
            <article className="flex h-full flex-col rounded-[1.2rem] border border-white/10 bg-[#2a3339] p-5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-base font-semibold tracking-[-0.03em] text-white">
                  {item.title}
                </h3>
                <span className="inline-flex shrink-0 rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/48">
                  {item.status}
                </span>
              </div>
              <p className="mt-3 text-[14px] leading-6 text-white/68 sm:text-[15px] sm:leading-7">
                {item.description}
              </p>
            </article>
          )}
        </FadeIn>
      ))}
    </div>
  );
}
