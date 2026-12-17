"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const story = [
  "I'm a computer engineering student at Himalaya College of Engineering in Kathmandu. I chose this field because technology fascinates me, and I enjoy making things.",
  "I started with the MERN stack because it let me build a whole app alone. On TrailMind I worked mostly on the backend and getting things deployed. TaskSight is where I'm learning to build AI features carefully.",
  "Away from the screen I trek, bike and listen to music. I've walked to Annapurna Base Camp and Shey Phoksundo.",
  "I take freelance work and I'm open to internships. If you have something to build, write to me.",
];

const facts = [
  { label: "Location", value: "Kathmandu, Nepal", accent: false },
  { label: "Education", value: "Himalaya College of Engineering", accent: false },
  { label: "Currently building", value: "TaskSight", accent: true },
];

function Slide({
  index,
  count,
  text,
  progress,
  focusMode,
}: {
  index: number;
  count: number;
  text: string;
  progress: MotionValue<number>;
  focusMode: boolean;
}) {
  // 1 when this paragraph is the one in focus, falling to 0 one step away.
  const focus = useTransform(progress, (p) => {
    const s = Math.min(Math.max(p / 0.9, 0), 1);
    const d = Math.abs(s - index / (count - 1)) * (count - 1);
    return 1 - Math.min(d, 1);
  });
  const opacity = useTransform(focus, (f) => 0.35 + 0.65 * f);

  const motionProps = focusMode
    ? { style: { opacity } }
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
      };

  return (
    <motion.article className="lg:w-[680px] lg:shrink-0" {...motionProps}>
      <p className="mb-4 font-mono text-xs tracking-widest text-yellow-400">
        {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
      </p>
      <p className="text-lg leading-relaxed text-slate-200 lg:text-xl">{text}</p>
    </motion.article>
  );
}

export default function About() {
  const outerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const maxX = useRef(0);
  const reduce = useReducedMotion();
  const pinned = !reduce;
  const [isDesktop, setIsDesktop] = useState(false);
  const focusMode = isDesktop && !reduce;

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });
  // The story finishes sliding at 90% of the scroll, then rests for a moment.
  const x = useTransform(scrollYProgress, (p) => -Math.min(p / 0.9, 1) * maxX.current);
  const bar = useTransform(scrollYProgress, [0, 0.9], [0, 1]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const measure = () => {
      const v = viewportRef.current;
      const t = trackRef.current;
      if (!v || !t) return;
      maxX.current = Math.max(0, t.scrollWidth - v.clientWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      ref={outerRef}
      id="about"
      className={`relative px-5 py-16 lg:px-8 ${pinned ? "lg:h-[260vh] lg:py-0" : ""}`}
    >
      <div
        className={`mx-auto w-full max-w-6xl ${
          pinned ? "lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-16" : ""
        }`}
      >
        <SectionHeading
          label="About"
          className="lg:mb-4 lg:shrink-0"
          title={
            <span className="text-text">
              A little <span className="bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">about me.</span>
            </span>
          }
        />

        <div className="grid gap-12 lg:shrink-0 lg:grid-cols-[minmax(240px,300px)_minmax(0,1fr)] lg:items-center lg:gap-16">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-[300px] lg:mx-0 lg:max-w-none"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#1e242c] shadow-2xl shadow-black/40 lg:aspect-auto lg:h-[42vh] lg:max-h-[420px] lg:min-h-[260px] lg:w-full">
              <motion.div style={focusMode ? { scale: imgScale } : undefined} className="absolute inset-0">
                <Image
                  src="/images/about.webp"
                  alt="Pallav Kafle"
                  fill
                  sizes="(min-width: 1024px) 300px, 300px"
                  className="object-cover object-top grayscale-[25%] transition duration-700 hover:grayscale-0"
                />
              </motion.div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14181f]/50 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Story + facts */}
          <div className="min-w-0">
            <div
              ref={viewportRef}
              className={pinned ? "lg:overflow-hidden lg:pb-10 lg:[-webkit-mask-image:linear-gradient(to_right,black_88%,transparent)] lg:[mask-image:linear-gradient(to_right,black_88%,transparent)]" : ""}
            >
              <motion.div
                ref={trackRef}
                style={pinned ? { x } : undefined}
                className={`flex flex-col gap-12 ${pinned ? "max-lg:!transform-none lg:w-max lg:flex-row lg:gap-14 lg:pr-16" : ""}`}
              >
                {story.map((text, i) => (
                  <Slide key={i} index={i} count={story.length} text={text} progress={scrollYProgress} focusMode={focusMode} />
                ))}
              </motion.div>
            </div>

            {pinned && (
              <div aria-hidden="true" className="mt-8 hidden h-px w-full bg-white/10 lg:block">
                <motion.div style={{ scaleX: bar, transformOrigin: "left" }} className="h-px bg-yellow-400" />
              </div>
            )}

            <dl className="mt-8 grid gap-5 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-xs uppercase tracking-widest text-slate-400">{f.label}</dt>
                  <dd className={`mt-1 text-sm ${f.accent ? "text-yellow-400" : "text-slate-200"}`}>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}