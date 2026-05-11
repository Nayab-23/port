import type { CourseworkItem } from "@/data/portfolio";

type CourseworkListProps = {
  title: string;
  items: CourseworkItem[];
};

export function CourseworkList({ title, items }: CourseworkListProps) {
  return (
    <article className="rounded-[1.2rem] border border-white/10 bg-[#2a3339] p-5">
      <h3 className="text-sm font-semibold tracking-[-0.03em] text-white">
        {title}
      </h3>
      <ul className="mt-4 max-h-[21rem] overflow-y-auto pr-1">
        {items.map((item, index) => (
          <li
            key={item.label}
            className={`py-3 text-sm leading-7 text-white/66 sm:text-[15px] ${
              index === 0 ? "" : "border-t border-white/8"
            }`}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </article>
  );
}
