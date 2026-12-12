"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("hero-intro-played") === "true") {
      setHasPlayed(true);
    } else {
      sessionStorage.setItem("hero-intro-played", "true");
    }
  }, []);

  const d = (seconds: number) => (hasPlayed ? 0 : seconds);

  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center pb-12 pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1fr_auto] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: d(1.2), ease: "easeOut" }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
            </span>
            Available for freelance and internships
          </div>
          <h1 className="font-serif text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.9] tracking-tight text-text drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
            Pallav Kafle<span className="text-gold">.</span>
          </h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: d(1.2), delay: d(0.2) }} className="flex justify-start lg:justify-end">
          <div className="relative h-[160px] w-[160px] overflow-hidden rounded-full border border-white/10 shadow-2xl md:h-[240px] md:w-[240px]">
            <Image src="/images/profile.webp" alt="Pallav Kafle" fill priority sizes="240px" className="object-cover object-top grayscale-[20%] transition-all duration-700 hover:grayscale-0" />
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-6xl px-5 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: d(1.2), delay: d(0.4) }} className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-lg text-base leading-relaxed text-white/85 md:text-lg">
            Computer engineering student in Kathmandu. I build web and Android apps, and I&apos;m learning to build AI features that behave.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href="#projects" variant="solid" shape="pill">View work</MagneticButton>
          <a
  href="/resume"
  className="text-sm font-medium text-white/70 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
>
  Resume
</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}