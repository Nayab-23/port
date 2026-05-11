import type { SocialLink } from "@/data/portfolio";
import { hasConfiguredValue } from "@/lib/portfolio-links";
import {
  GithubIcon,
  HuggingFaceIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";

type SocialLinksProps = {
  links: SocialLink[];
  variant: "nav" | "footer";
  showPlaceholders?: boolean;
};

const iconMap = {
  github: GithubIcon,
  linkedin: LinkedInIcon,
  huggingface: HuggingFaceIcon,
  email: MailIcon,
};

export function SocialLinks({
  links,
  variant,
  showPlaceholders = false,
}: SocialLinksProps) {
  const renderedLinks = showPlaceholders
    ? links
    : links.filter((link) => hasConfiguredValue(link.href));

  if (renderedLinks.length === 0) {
    return null;
  }

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {renderedLinks.map((link) => {
        const Icon = iconMap[link.platform];
        const isConfigured = hasConfiguredValue(link.href);
        const isExternal = link.href.startsWith("http");
        const className =
          variant === "nav"
            ? `inline-flex h-8 w-8 items-center justify-center rounded-md border text-white transition-colors ${
                isConfigured
                  ? "border-white/18 bg-white/[0.06] hover:bg-white/[0.12]"
                  : "cursor-not-allowed border-white/10 bg-white/[0.03] text-white/35"
              }`
            : `inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
                isConfigured
                  ? "text-white/68 hover:text-white"
                  : "cursor-not-allowed text-white/32"
              }`;

        return <li key={link.platform}>{isConfigured ? (
          <a
            href={link.href}
            className={className}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            aria-label={link.label}
          >
            <Icon className="h-4 w-4" />
            {variant === "footer" ? <span>{link.label}</span> : null}
          </a>
        ) : (
          <span aria-disabled="true" className={className}>
            <Icon className="h-4 w-4" />
            {variant === "footer" ? <span>{link.label}</span> : null}
          </span>
        )}</li>;
      })}
    </ul>
  );
}
