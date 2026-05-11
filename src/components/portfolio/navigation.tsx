"use client";

import { useState } from "react";
import type { NavigationItem, SocialLink } from "@/data/portfolio";
import { SocialLinks } from "./social-links";
import { CloseIcon, MenuIcon } from "./icons";

type NavigationProps = {
  brand: string;
  items: NavigationItem[];
  socialLinks: SocialLink[];
};

const navLinkClass =
  "rounded-md px-2.5 py-1.5 text-[14px] font-medium text-white/72 transition-colors hover:bg-white/[0.08] hover:text-white";

export function Navigation({ brand, items, socialLinks }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => setIsOpen(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          className="text-[15px] font-semibold tracking-[-0.03em] text-white sm:text-base"
          onClick={handleClose}
        >
          {brand}
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {items.map((item) => (
            <a key={item.href} href={item.href} className={navLinkClass}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <SocialLinks links={socialLinks} variant="nav" />
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/18 bg-white/[0.05] text-white md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {isOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#4a5764]/95 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8 lg:px-10">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={navLinkClass}
                onClick={handleClose}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <SocialLinks links={socialLinks} variant="nav" />
            </div>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
