"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/lib/data/skills";
import { projects } from "@/lib/data/projects";

function usedIn(skill: string, extra: string[] = []) {
  const fromProjects = projects.filter((p) => p.visible && p.skillsUsed.includes(skill)).map((p) => p.title);
  return [...fromProjects, ...extra];
}

export default function Skills() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [skillIndex, setSkillIndex] = useState(0);
  const paneRef = useRef<HTMLDivElement>(null);

  const group = skillGroups[groupIndex];
  const skill = group.items[skillIndex] ?? group.items[0];
  const places = usedIn(skill.name, skill.extra);

  const selectGroup = (i: number) => {
    setGroupIndex(i);
    setSkillIndex(0);
  };

  // Soft light that follows the cursor. Uses CSS variables, so React does not re-render.
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = paneRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="skills" className="relative z-10 px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Skills"
          title={<span className="text-text">What I build <span className="bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">with.</span></span>}
          subtitle="Pick a group, then a skill, to see where I used it."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-14">
          <nav aria-label="Skill groups" className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
            {skillGroups.map((g, i) => {
              const active = i === groupIndex;
              return (
                <button
                  key={g.category}
                  type="button"
                  onClick={() => selectGroup(i)}
                  aria-current={active}
                  className={`relative shrink-0 rounded-xl px-4 py-3 text-left transition-colors lg:px-5 lg:py-4 ${active ? "text-text" : "text-slate-400 hover:text-slate-300"}`}
                >
                  {active && (
                    <motion.span layoutId="skill-active" className="absolute inset-0 rounded-xl border border-slate-400/30 bg-slate-400/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative flex items-baseline gap-3">
                    <span className="font-mono text-xs text-yellow-400">{String(i + 1).padStart(2, "0")}</span>
                    <span className="whitespace-nowrap font-serif text-xl lg:text-3xl">{g.category}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div
            ref={paneRef}
            onPointerMove={onPointerMove}
            className="group relative min-h-[360px] overflow-hidden rounded-3xl border border-slate-400/20 bg-[#1e242c]/65 p-6 md:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(203,213,225,0.07), transparent 65%)" }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={groupIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-slate-300">{group.blurb}</p>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {group.items.map((s, i) => {
                    const active = i === skillIndex;
                    return (
                      <button
                        key={s.name}
                        type="button"
                        onMouseEnter={() => setSkillIndex(i)}
                        onFocus={() => setSkillIndex(i)}
                        onClick={() => setSkillIndex(i)}
                        aria-pressed={active}
                        className={`border-b-2 pb-1 font-serif text-3xl transition-colors md:text-5xl ${active ? "border-yellow-400 text-text" : "border-transparent text-slate-400 hover:text-slate-300"}`}
                      >
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative mt-10 border-t border-slate-400/20 pt-5" aria-live="polite">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-slate-300">{skill.name} &middot; used in</p>
              <div className="flex flex-wrap gap-2">
                {places.length > 0 ? (
                  places.map((p) => (
                    <span key={p} className="rounded-full border border-slate-400/30 bg-slate-400/10 px-3 py-1 text-sm text-slate-200">{p}</span>
                  ))
                ) : (
                  <span className="text-sm text-slate-300">Everyday tooling</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}