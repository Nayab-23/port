"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ExperienceItem } from "@/data/portfolio";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

type ExperienceCarouselProps = {
  items: ExperienceItem[];
};

const selectorClass =
  "rounded-[1rem] border px-4 py-3 text-left transition-colors";

const controlClass =
  "inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] font-medium text-white/72 transition-colors hover:bg-white/[0.08] hover:text-white";

export function ExperienceCarousel({ items }: ExperienceCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const activeItem = items[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) => (current === 0 ? items.length - 1 : current - 1));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === items.length - 1 ? 0 : current + 1));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3">
        <div className="grid gap-3 md:grid-cols-3 lg:flex-1">
          {items.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={`${item.company}-${item.dates}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`${selectorClass} ${
                  isActive
                    ? "border-white/14 bg-white/[0.08] text-white"
                    : "border-white/10 bg-white/[0.02] text-white/54 hover:bg-white/[0.04] hover:text-white/80"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] font-medium uppercase tracking-[0.18em] ${
                    isActive ? "text-white/58" : "text-white/38"
                  }`}
                >
                  {item.dates}
                </span>
                <span className="mt-1.5 block text-[14px] font-semibold tracking-[-0.03em] sm:text-[15px]">
                  {item.company}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={`${activeItem.company}-${activeItem.role}`}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.21, 1, 0.35, 1] }}
          className="rounded-[1.35rem] border border-white/10 bg-[#232b31] p-5 shadow-[0_16px_40px_rgba(8,12,16,0.28)] sm:p-6 lg:p-7"
        >
          <div className="grid gap-7 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
                Role
              </p>
              <h3 className="mt-3 font-mono text-[1.7rem] font-semibold tracking-[-0.05em] text-white sm:text-[1.95rem]">
                {activeItem.role}
              </h3>
              <p className="mt-2.5 text-base font-medium text-white/78">
                {activeItem.company}
              </p>
              <p className="mt-1.5 text-sm text-white/50">{activeItem.location}</p>
              <p className="mt-1 text-sm text-white/50">{activeItem.dates}</p>

              <div className="mt-6">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
                  Technologies
                </p>
                <p className="mt-3 text-[13px] leading-6 text-white/62">
                  {activeItem.technologies.join(" · ")}
                </p>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
                Key Achievements
              </p>
              <ul className="mt-3 space-y-3 pl-[1.125rem] text-[15px] leading-7 text-white/72">
                {activeItem.achievements.map((achievement) => (
                  <li key={achievement} className="list-disc">
                    {achievement}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  className={controlClass}
                  aria-label="Previous experience"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className={controlClass}
                  aria-label="Next experience"
                >
                  Next
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
