import Image from "next/image";
import { ContactForm } from "@/components/portfolio/contact-form";
import { FadeIn } from "@/components/portfolio/fade-in";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ExternalLinkIcon,
  MapPinIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/portfolio/icons";
import { Navigation } from "@/components/portfolio/navigation";
import { ProjectExplorer } from "@/components/portfolio/project-explorer";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { SocialLinks } from "@/components/portfolio/social-links";
import { portfolioData } from "@/data/portfolio";
import { resolveImageSource } from "@/lib/portfolio-links";

const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-md border border-white/10 bg-[#182126] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#12191d]";

const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[13px] font-medium text-white/76 transition-colors hover:bg-white/[0.08] hover:text-white";

const cardClass =
  "rounded-[1.35rem] border border-white/10 bg-[#20292f]/92 p-5 shadow-[0_16px_40px_rgba(8,12,16,0.18)]";

const heroOrbs = [
  "absolute -left-16 top-28 h-56 w-56 rounded-full bg-[#99d8ff]/14 blur-3xl",
  "absolute right-0 top-16 h-72 w-72 rounded-full bg-[#5f89a4]/14 blur-3xl",
  "absolute bottom-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#9acdf3]/10 blur-3xl",
];

export default function Home() {
  const heroImageSource = resolveImageSource(
    portfolioData.hero.image.src,
    "/profile-placeholder.svg",
  );

  return (
    <>
      <Navigation
        brand={portfolioData.brand}
        items={portfolioData.navigation}
        socialLinks={portfolioData.socialLinks}
      />

      <main className="bg-[#46515d] text-white">
        <section
          id="home"
          className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#8fd2f4_0%,#7aa9c5_22%,#516270_62%,#46515d_100%)] px-5 sm:px-8 lg:px-10"
        >
          <div className="pointer-events-none absolute inset-0">
            {heroOrbs.map((orb) => (
              <div key={orb} className={orb} />
            ))}
            <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0.24),rgba(255,255,255,0))]" />
          </div>

          <div className="mx-auto flex min-h-screen max-w-6xl items-center pb-16 pt-28 sm:pb-20 sm:pt-32">
            <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_20rem] lg:gap-10">
              <div className="max-w-4xl">
                <FadeIn>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#1e2a31]/72">
                    {portfolioData.hero.eyebrow}
                  </p>
                </FadeIn>

                <FadeIn delay={0.04}>
                  <h1 className="mt-4 font-mono text-[3.35rem] font-semibold tracking-[-0.065em] text-[#edf3f7] [text-shadow:0_8px_22px_rgba(20,24,29,0.22)] sm:text-[4.6rem] lg:text-[5.4rem]">
                    {portfolioData.hero.name}
                  </h1>
                </FadeIn>

                <FadeIn delay={0.08}>
                  <p className="mt-5 max-w-3xl text-[1.15rem] leading-8 text-[#f4f8fb] sm:text-[1.28rem]">
                    {portfolioData.hero.headline}
                  </p>
                </FadeIn>

                <FadeIn delay={0.12}>
                  <div className="mt-6 max-w-3xl rounded-[1.35rem] border border-[#1d2328]/20 bg-[#20292f]/88 p-5 shadow-[0_20px_48px_rgba(14,18,22,0.2)] sm:p-6">
                    <p className="text-[15px] leading-7 text-white/72 sm:text-base">
                      {portfolioData.hero.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {portfolioData.hero.facts.map((fact) => (
                        <span
                          key={fact}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] text-white/74"
                        >
                          {fact}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <a
                        href={portfolioData.hero.ctaHref}
                        className={primaryButtonClass}
                      >
                        {portfolioData.hero.ctaLabel}
                        <ArrowRightIcon className="h-4 w-4" />
                      </a>
                      <a
                        href={portfolioData.hero.resumeHref}
                        className={secondaryButtonClass}
                      >
                        {portfolioData.hero.resumeLabel}
                      </a>
                    </div>
                  </div>
                </FadeIn>
              </div>

              <FadeIn delay={0.16}>
                <aside className={`${cardClass} relative overflow-hidden`}>
                  <div className="absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(143,210,244,0.18),rgba(143,210,244,0))]" />
                  <div className="relative">
                    <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border border-white/12 bg-[#aab6bc]/55 shadow-[0_22px_50px_rgba(16,20,24,0.18)]">
                      <Image
                        src={heroImageSource}
                        alt={portfolioData.hero.image.alt}
                        width={410}
                        height={410}
                        priority
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-5 space-y-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/42">
                          Based in
                        </p>
                        <p className="mt-1.5 text-[15px] font-medium text-white/84">
                          {portfolioData.contact.location}
                        </p>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/42">
                          Reach me
                        </p>
                        <div className="mt-2.5 space-y-2.5">
                          <a
                            href={`mailto:${portfolioData.contact.email}`}
                            className="flex items-center gap-2.5 text-[14px] text-white/72 transition-colors hover:text-white"
                          >
                            <MailIcon className="h-4 w-4" />
                            {portfolioData.contact.email}
                          </a>
                          <a
                            href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
                            className="flex items-center gap-2.5 text-[14px] text-white/72 transition-colors hover:text-white"
                          >
                            <PhoneIcon className="h-4 w-4" />
                            {portfolioData.contact.phone}
                          </a>
                          <p className="text-[14px] leading-6 text-white/58">
                            Currently seeking:{" "}
                            <span className="text-white/72">
                              {portfolioData.contact.currentlySeeking}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="pt-1">
                        <SocialLinks
                          links={portfolioData.socialLinks}
                          variant="footer"
                        />
                      </div>
                    </div>
                  </div>
                </aside>
              </FadeIn>
            </div>
          </div>
        </section>

        <section
          id="resume"
          className="scroll-mt-24 bg-[#46515d] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              title={portfolioData.resume.title}
              description={portfolioData.resume.description}
            />

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <FadeIn>
                <article className={cardClass}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                    Experience
                  </p>
                  <div className="mt-4 space-y-4">
                    {portfolioData.resume.experience.map((item) => (
                      <div
                        key={`${item.company}-${item.dates}`}
                        className="rounded-[1.1rem] border border-white/10 bg-black/10 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <h3 className="text-[1.2rem] font-semibold tracking-[-0.04em] text-white">
                              {item.role}
                            </h3>
                            <p className="mt-1 text-[15px] font-medium text-white/78">
                              {item.company}
                            </p>
                            <p className="mt-1 text-sm text-white/50">
                              {item.location}
                            </p>
                            <p className="mt-1 text-sm text-white/50">
                              {item.dates}
                            </p>
                          </div>

                          {item.certificateHref ? (
                            <a
                              href={item.certificateHref}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] font-medium text-white/78 transition-colors hover:bg-white/[0.08] hover:text-white"
                            >
                              Certificate
                              <ExternalLinkIcon className="h-3.5 w-3.5" />
                            </a>
                          ) : null}
                        </div>

                        <p className="mt-4 text-[13px] leading-6 text-white/58">
                          {item.technologies.join(" · ")}
                        </p>
                        <ul className="mt-4 space-y-3 pl-[1.125rem] text-[15px] leading-7 text-white/72">
                          {item.achievements.map((achievement) => (
                            <li key={achievement} className="list-disc">
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              </FadeIn>

              <div className="grid gap-4">
                <FadeIn delay={0.08}>
                  <article className={cardClass}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                      Education
                    </p>
                    <div className="mt-4 space-y-4">
                      {portfolioData.resume.education.map((item) => (
                        <div
                          key={`${item.school}-${item.years}`}
                          className="rounded-[1.1rem] border border-white/10 bg-black/10 p-4"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                            {item.years}
                          </p>
                          <h3 className="mt-2 text-[1.05rem] font-semibold tracking-[-0.03em] text-white">
                            {item.school}
                          </h3>
                          <p className="mt-1 text-sm text-white/50">
                            {item.location}
                          </p>
                          <p className="mt-3 text-[14px] leading-6 text-white/68">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                </FadeIn>

                <FadeIn delay={0.12}>
                  <article className={cardClass}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                      Skills
                    </p>
                    <div className="mt-4 space-y-5">
                      {portfolioData.resume.skillGroups.map((group) => (
                        <div key={group.title}>
                          <h3 className="text-[15px] font-semibold text-white">
                            {group.title}
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                              <span
                                key={`${group.title}-${item}`}
                                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] text-white/70"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-24 bg-[#46515d] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              title={portfolioData.projects.title}
              description={portfolioData.projects.description}
            />
            <FadeIn>
              <ProjectExplorer items={portfolioData.projects.items} />
            </FadeIn>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 bg-[#46515d] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              title={portfolioData.contact.title}
              description={portfolioData.contact.description}
            />

            <div className="grid gap-4 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)]">
              <div className="space-y-4">
                <FadeIn>
                  <article className={cardClass}>
                    <p className="text-base font-semibold tracking-[-0.03em] text-white">
                      Currently Seeking
                    </p>
                    <p className="mt-3 text-[15px] leading-7 text-white/68">
                      {portfolioData.contact.currentlySeeking}
                    </p>
                    <p className="mt-4 text-[15px] leading-7 text-white/68">
                      {portfolioData.contact.openTo}
                    </p>
                  </article>
                </FadeIn>

                <FadeIn delay={0.08}>
                  <article className={cardClass}>
                    <p className="text-base font-semibold tracking-[-0.03em] text-white">
                      Direct Contact
                    </p>
                    <div className="mt-4 space-y-3 text-[15px] text-white/72">
                      <a
                        href={`mailto:${portfolioData.contact.email}`}
                        className="flex items-center gap-2.5 transition-colors hover:text-white"
                      >
                        <MailIcon className="h-4 w-4" />
                        {portfolioData.contact.email}
                      </a>
                      <a
                        href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
                        className="flex items-center gap-2.5 transition-colors hover:text-white"
                      >
                        <PhoneIcon className="h-4 w-4" />
                        {portfolioData.contact.phone}
                      </a>
                      <p className="flex items-center gap-2.5 text-white/58">
                        <MapPinIcon className="h-4 w-4" />
                        {portfolioData.contact.location}
                      </p>
                    </div>
                  </article>
                </FadeIn>

                <FadeIn delay={0.12}>
                  <article className={cardClass}>
                    <p className="text-base font-semibold tracking-[-0.03em] text-white">
                      Find Me Around
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {portfolioData.contact.interests.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] text-white/68"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </FadeIn>
              </div>

              <FadeIn delay={0.14}>
                <article className="rounded-[1.35rem] border border-white/10 bg-[#20292f]/96 p-5 shadow-[0_16px_40px_rgba(8,12,16,0.18)]">
                  <h3 className="text-[1.35rem] font-semibold tracking-[-0.04em] text-white">
                    {portfolioData.contact.formTitle}
                  </h3>
                  <ContactForm
                    email={portfolioData.contact.email}
                    note={portfolioData.contact.note}
                  />
                </article>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#46515d] px-5 py-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-[12px] text-white/48 md:flex-row md:items-center md:justify-between">
          <p>{portfolioData.footer.text}</p>
          <div className="flex flex-wrap items-center gap-3">
            <SocialLinks links={portfolioData.socialLinks} variant="footer" />
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] font-medium text-white/62 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              Top
              <ArrowUpIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
