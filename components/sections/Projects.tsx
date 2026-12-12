"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects, type Project, type ProjectFeature } from "@/lib/data/projects";

const statusStyle: Record<ProjectFeature["status"], string> = {
  Done: "border-slate-400/30 bg-slate-400/10 text-yellow-300",
  "In progress": "border-amber-300/30 bg-amber-300/10 text-amber-200",
  Planned: "border-slate-400/20 bg-white/5 text-slate-300",
};

function Gallery({ project, size }: { project: Project; size: "row" | "modal" }) {
  const { images } = project;
  const isPhone = project.type === "Mobile app";
  const [index, setIndex] = useState(0);
  const count = images.length;

  const frame = isPhone
    ? size === "row"
      ? "h-[420px] aspect-[9/19.5]"
      : "h-[min(58vh,520px)] aspect-[9/19.5]"
    : "aspect-[16/10] w-full";

  if (count === 0) {
    return (
      <div className={`mx-auto flex items-center justify-center rounded-2xl border border-dashed border-slate-400/20 text-sm text-slate-400 ${isPhone ? "h-[420px] aspect-[9/19.5]" : "aspect-[16/10] w-full"}`}>
        Screenshots coming
      </div>
    );
  }

  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const current = images[index];
  const sizes = isPhone ? "260px" : size === "row" ? "(min-width:1024px) 560px, 92vw" : "(min-width:1024px) 440px, 90vw";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`relative mx-auto overflow-hidden bg-[#14181f] ${frame} ${isPhone ? "rounded-[2rem] border-[6px] border-slate-400/20" : "rounded-2xl border border-slate-400/20"}`}>
        {!isPhone && (
          <div className="absolute inset-x-0 top-0 z-10 flex h-6 items-center gap-1.5 border-b border-slate-400/20 bg-[#14181f] px-3" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
        )}
        <Image key={current.src} src={current.src} alt={current.alt} fill sizes={sizes} className={`object-contain ${isPhone ? "" : "pt-6"}`} />
        {count > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-slate-200 hover:text-black">
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-slate-200 hover:text-black">
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      <p className="font-mono text-xs text-slate-300" aria-live="polite">
        {index + 1} / {count} <span className="sr-only">{current.alt}</span>
      </p>

      {size === "modal" && count > 1 && (
        <div className="flex max-w-full gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show screenshot ${i + 1}: ${image.alt}`}
              aria-current={i === index}
              className={`relative shrink-0 overflow-hidden rounded-md border ${isPhone ? "h-16 w-8" : "h-10 w-16"} ${i === index ? "border-yellow-400" : "border-slate-400/20 opacity-60 hover:opacity-100"}`}
            >
              <Image src={image.src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-yellow-400">{title}</h3>
      <div className="text-sm leading-relaxed text-slate-300 md:text-base">{children}</div>
    </div>
  );
}

function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"build" | "behaves">("build");

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const nodes = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-slate-400/20 bg-[#14181f] outline-none [scrollbar-width:thin]"
      >
        <div className="sticky top-0 z-30 flex items-start justify-between gap-4 border-b border-slate-400/20 bg-[#14181f]/95 px-6 py-5 backdrop-blur">
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-widest text-slate-300">
              {project.status} &middot; {project.type}
            </p>
            <h2 id="project-title" className="font-serif text-3xl text-text md:text-4xl">{project.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close case study" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-400/20 text-slate-300 transition hover:bg-white/10">
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-10 p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
          <div className="space-y-8">
            <Block title="Overview">{project.summary}</Block>
            <Block title="The problem">{project.problem}</Block>
            <Block title="My part">{project.myPart}</Block>
            {project.learned && <Block title="What I learned">{project.learned}</Block>}

            <div>
              <div className="mb-5 flex gap-2" role="group" aria-label="Case study sections">
                {([["build", "What I built"], ["behaves", "How it behaves"]] as const).map(([key, label]) => (
                  <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)} className={`rounded-full border px-4 py-1.5 text-sm transition ${tab === key ? "border-yellow-400 bg-slate-400/10 text-yellow-300" : "border-slate-400/20 text-slate-300 hover:text-white"}`}>
                    {label}
                  </button>
                ))}
              </div>

              {tab === "build" ? (
                <div className="space-y-6">
                  <ul className="grid gap-3">
                    {project.features.map((f) => (
                      <li key={f.name} className="rounded-2xl border border-slate-400/20 bg-white/[0.03] p-4">
                        <div className="mb-1 flex items-center justify-between gap-3">
                          <h4 className="font-medium text-text">{f.name}</h4>
                          <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${statusStyle[f.status]}`}>{f.status}</span>
                        </div>
                        <p className="text-sm text-slate-300">{f.what}</p>
                        <p className="mt-1 text-sm text-slate-300"><span className="text-slate-300">How:</span> {f.how}</p>
                      </li>
                    ))}
                  </ul>
                  <Block title="How it is built">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <span key={s} className="rounded-md border border-slate-400/20 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{s}</span>
                      ))}
                    </div>
                  </Block>
                  {project.limits.length > 0 && (
                    <Block title="Limits">
                      <ul className="list-disc space-y-1 pl-5">
                        {project.limits.map((l) => (<li key={l}>{l}</li>))}
                      </ul>
                    </Block>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <Block title="Code vs AI">{project.behaves.codeVsAi}</Block>
                  <Block title="When it fails">{project.behaves.failure}</Block>
                  <Block title="Trade-off">{project.behaves.tradeoff}</Block>
                </div>
              )}
            </div>

            {project.credits && <p className="text-sm text-slate-300">{project.credits}</p>}

            {(project.repo || project.liveDemo) && (
              <div className="flex flex-wrap gap-3 border-t border-slate-400/20 pt-6">
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-400/20 px-5 py-2.5 text-sm text-text transition hover:bg-white/10">
                    GitHub <ArrowUpRight size={16} />
                  </a>
                )}
                {project.liveDemo && (
                  <a href={project.liveDemo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-yellow-300">
                    Live demo <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Gallery project={project} size="modal" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Row({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const flip = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
    >
      <div className={flip ? "lg:order-2" : ""}>
        <Gallery project={project} size="row" />
      </div>
      <div>
        <div className="mb-4 flex items-center gap-3">
          <span className="rounded-full border border-slate-400/30 bg-slate-400/10 px-3 py-1 font-mono text-xs text-yellow-200">{project.status}</span>
          <span className="font-mono text-xs uppercase tracking-widest text-slate-300">{project.type}</span>
        </div>
        <h3 className="font-serif text-4xl text-text md:text-5xl">{project.title}</h3>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300">{project.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="rounded-md border border-slate-400/20 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{s}</span>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <button type="button" onClick={() => onOpen(project)} className="group inline-flex items-center gap-2 text-sm font-medium text-text">
            <span className="border-b border-white/40 pb-0.5 transition-colors group-hover:border-slate-300/50 group-hover:text-white">View case study</span>
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="text-sm text-slate-300 underline underline-offset-4 hover:text-white">GitHub</a>
          )}
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noreferrer" className="text-sm text-yellow-300 underline underline-offset-4 hover:text-white">Live demo</a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);
  const visible = projects.filter((p) => p.visible);
  const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six"];
  const countWord = words[visible.length] ?? String(visible.length);

  return (
    <section id="projects" className="relative z-10 px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Work"
          title={<span className="text-text">Selected <span className="bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">work.</span></span>}
          subtitle={`${countWord} project${visible.length === 1 ? "" : "s"}: what they do, and how I built them.`}
        />
        <div className="mt-12 flex flex-col gap-24">
          {visible.map((project, i) => (
            <Row key={project.slug} project={project} index={i} onOpen={setActive} />
          ))}
        </div>
      </div>
      <AnimatePresence>{active && <Modal key={active.slug} project={active} onClose={close} />}</AnimatePresence>
    </section>
  );
}