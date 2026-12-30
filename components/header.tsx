"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Briefcase, GraduationCap, LayoutGrid, User } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { profile } from "@/lib/content";

const nav = [
  { id: "about", label: "About", Icon: User },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "projects", label: "Projects", Icon: LayoutGrid },
  { id: "education", label: "Education", Icon: GraduationCap },
];

const spring = { type: "spring", stiffness: 420, damping: 36 } as const;

export function Header() {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const lockedUntil = useRef(0);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 8);
      // After a click, keep the chosen link lit while the page glides there.
      if (performance.now() < lockedUntil.current) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const line = window.innerHeight * 0.4;
      const current = atBottom
        ? nav[nav.length - 1]
        : nav.findLast(({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= line);
      setActive((current ?? nav[0]).id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const unlock = () => (lockedUntil.current = 0);
    window.addEventListener("scrollend", unlock);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("scrollend", unlock);
    };
  }, []);

  const choose = (id: string) => {
    // Normally released by scrollend; the time limit covers clicks that don't scroll.
    lockedUntil.current = performance.now() + 2500;
    setActive(id);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
          scrolled ? "border-line bg-white/80 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[53rem] items-center justify-between px-6">
          <a href="#about" onClick={() => choose("about")} className="group flex min-h-11 items-center gap-2.5 font-medium tracking-[-0.01em]">
            <Image
              src="/avatar.webp"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-full transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:scale-110"
            />
            {profile.name}
          </a>
          <nav aria-label="Main" className="-mr-3 hidden md:block">
            <ul className="flex">
              {nav.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => choose(id)}
                    aria-current={active === id ? "location" : undefined}
                    className={`relative block rounded-full px-3 py-1.5 text-sm transition-colors ${active === id ? "text-ink" : "text-muted hover:text-ink"}`}
                  >
                    {active === id && <motion.span layoutId="nav-pill" transition={spring} className="absolute inset-0 rounded-full bg-ink/[0.06]" />}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <nav aria-label="Main" className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 md:hidden">
        <ul className="flex rounded-full border border-line bg-white/90 p-1.5 shadow-[0_12px_32px_-12px_rgba(20,23,26,0.28)] backdrop-blur-md">
          {nav.map(({ id, label, Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => choose(id)}
                aria-label={label}
                aria-current={active === id ? "location" : undefined}
                className={`relative grid h-11 w-14 place-items-center rounded-full transition-colors ${active === id ? "text-white" : "text-muted"}`}
              >
                {active === id && <motion.span layoutId="dock-pill" transition={spring} className="absolute inset-0 rounded-full bg-ink" />}
                <Icon className="relative size-5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </MotionConfig>
  );
}
