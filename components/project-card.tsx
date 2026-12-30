"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";

function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  // Wide cards move further at their edges, so they get a smaller angle.
  const max = Math.min(3, 1100 / r.width);
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
  el.style.setProperty("--rx", `${(0.5 - y / r.height) * max}deg`);
  el.style.setProperty("--ry", `${(x / r.width - 0.5) * max}deg`);
}

function level(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export function ProjectCard({ project }: { project: Project }) {
  const { name, tagline, text, tech, year, pill, link, image } = project;
  const Tag = link ? "a" : "div";

  return (
    <Tag
      {...(link ? { href: link.href, target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerMove={tilt}
      onPointerLeave={level}
      className={`card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white hover:shadow-[0_18px_40px_-18px_rgba(20,23,26,0.2)] ${image ? "sm:flex-row" : ""}`}
    >
      <span aria-hidden="true" className="card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex min-w-0 flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium leading-6 tracking-[-0.01em]">{name}</h3>
          {link && (
            <span className="relative grid h-6 shrink-0 justify-items-end overflow-hidden text-sm leading-6">
              <span className="col-start-1 row-start-1 flex items-center gap-1 text-muted transition-transform duration-300 group-hover:-translate-y-full group-focus-visible:-translate-y-full">
                {year}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
              <span className="col-start-1 row-start-1 flex translate-y-full items-center gap-1 whitespace-nowrap font-medium text-accent transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                {link.label}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </span>
            </span>
          )}
        </div>
        {pill && (
          <p className="mt-2 self-start rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">{pill}</p>
        )}
        <p className="mt-3 leading-snug">{tagline}</p>
        <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{text}</p>
        <p className="mt-5 font-mono text-xs leading-relaxed text-muted">{tech.join(" · ")}</p>
      </div>
      {image && (
        <div className="relative order-first aspect-[4/3] overflow-hidden border-b border-line sm:order-last sm:aspect-auto sm:w-[46%] sm:border-b-0 sm:border-l">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="size-full object-cover object-left transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}
    </Tag>
  );
}
