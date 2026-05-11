import { FadeIn } from "./fade-in";

type SectionHeadingProps = {
  title: string;
  description?: string;
};

export function SectionHeading({
  title,
  description,
}: SectionHeadingProps) {
  return (
    <FadeIn className="mb-7 text-center sm:mb-8">
      <header className="mx-auto max-w-2xl">
        <h2 className="text-[1.9rem] font-semibold tracking-[-0.05em] text-white sm:text-[2.15rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-2.5 text-[15px] leading-7 text-white/68 sm:text-base">
            {description}
          </p>
        ) : null}
      </header>
    </FadeIn>
  );
}
