import Image from "next/image";
import { FileText, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { TechStack } from "@/components/tech-stack";
import { education, experience, profile, projects, type Entry } from "@/lib/content";

const LINKEDIN_PATH =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z";

function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const links = [
  { label: "GitHub", href: profile.github, icon: <BrandIcon path={siGithub.path} /> },
  { label: "LinkedIn", href: profile.linkedin, icon: <BrandIcon path={LINKEDIN_PATH} /> },
  { label: "Email", href: `mailto:${profile.email}`, icon: <Mail className="size-4" aria-hidden /> },
  { label: "Resume", href: profile.resume, icon: <FileText className="size-4" aria-hidden /> },
];

function Hero() {
  return (
    <section
      id="about"
      aria-label="About"
      className="grid scroll-mt-24 gap-6 pb-16 pt-6 sm:grid-cols-[13rem_1fr] sm:gap-12 sm:pb-20 sm:pt-20"
    >
      <Image
        src="/rahul.webp"
        alt="Rahul Chandran speaking at a podium"
        width={560}
        height={560}
        preload
        className="portrait-in size-24 rounded-2xl object-cover shadow-[0_12px_32px_-16px_rgba(20,23,26,0.35)] sm:size-52"
      />
      <div>
        <h1 className="text-balance text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl">
          {profile.headline.split(" ").map((word, i) => (
            <span key={i}>
              <span className="word-in" style={{ animationDelay: `${i * 45}ms` }}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>
        <div className="fade-in mt-6 space-y-4 leading-relaxed sm:text-[1.0625rem] text-muted" style={{ animationDelay: "0.55s" }}>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="rise-in -ml-1.5 mt-5 flex flex-wrap sm:-ml-3 sm:mt-7 sm:gap-x-1" style={{ animationDelay: "0.7s" }}>
          {links.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className="flex min-h-11 items-center gap-1.5 rounded-full px-1.5 text-sm sm:gap-2 sm:px-3 sm:text-[0.9375rem] font-medium transition-colors hover:bg-wash hover:text-accent"
              >
                {icon}
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <h2 className="mb-8 text-sm font-medium text-muted">{children}</h2>
    </Reveal>
  );
}

function EntryBlock({ entry }: { entry: Entry }) {
  return (
    <Reveal>
      <article>
        <header className="flex items-center gap-3.5 border-b border-line pb-4">
          {entry.logo ? (
            <Image src={entry.logo} alt="" width={40} height={40} className="size-10 shrink-0 rounded-lg border border-line object-contain p-1" />
          ) : (
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg bg-wash font-medium text-accent">
              {entry.initials}
            </span>
          )}
          <h3 className="text-2xl font-medium tracking-[-0.02em] sm:text-[1.75rem]">{entry.org}</h3>
        </header>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-semibold">{entry.title}</span>
          <span className="font-mono text-[0.8125rem] text-muted">{entry.meta}</span>
        </p>
        {entry.summary && <p className="mt-2 leading-relaxed text-muted">{entry.summary}</p>}
        {entry.points && (
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-accent">
            {entry.points.map(({ lead, text, href }) => (
              <li key={lead} className="pl-1.5">
                <strong className="font-semibold text-ink">
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
                      {lead}
                    </a>
                  ) : (
                    lead
                  )}
                </strong>
                : {text}
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  );
}

export default function Page() {
  return (
    <>
      <main id="main" className="mx-auto max-w-[53rem] px-6">
        <Hero />
        <TechStack />
        <section id="experience" className="py-16 sm:py-20">
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-16">
            {experience.map((e) => (
              <EntryBlock key={e.org} entry={e} />
            ))}
          </div>
        </section>
        <section id="projects" className="py-16 sm:py-20">
          <SectionTitle>Projects</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06} className={p.image ? "sm:col-span-2" : undefined}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>
        <section id="education" className="py-16 sm:py-20">
          <SectionTitle>Education</SectionTitle>
          {education.map((e) => (
            <EntryBlock key={e.org} entry={e} />
          ))}
        </section>
      </main>
      <footer className="mx-auto flex max-w-[53rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 pb-32 pt-8 text-sm text-muted md:pb-12">
        <p>© 2026 {profile.name}</p>
        <a href={`mailto:${profile.email}`} className="text-link py-2">
          {profile.email}
        </a>
      </footer>
    </>
  );
}
