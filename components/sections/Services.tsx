"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

const services = [
  { title: "Websites and portfolios", text: "Fast, responsive sites built with Next.js and Tailwind, ready to deploy on your own domain." },
  { title: "Full-stack web apps", text: "Apps with login, dashboards and a real API behind them, built on the MERN stack." },
  { title: "AI features for your product", text: "Natural-language input and Q&A over your own data, with a human approving what the AI changes." },
  { title: "Android apps", text: "Native apps in Kotlin and Jetpack Compose, connected to a backend." },
  { title: "REST APIs and backends", text: "Node and Express services with validation, authentication and MongoDB." }
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Services"
          title={<span className="text-text">What I can <span className="bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">build for you.</span></span>}
          subtitle="I take freelance work. Here is what I can help with."
        />
        <ul className="mt-10 divide-y divide-slate-400/20 border-y border-slate-400/20">
          {services.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group grid gap-2 py-6 transition-all duration-300 hover:pl-3 md:grid-cols-[70px_1fr_1.2fr] md:items-baseline md:gap-8"
            >
              <span className="font-mono text-xs text-yellow-400">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-serif text-2xl text-text transition-colors group-hover:text-white md:text-3xl">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300 md:text-base">{s.text}</p>
            </motion.li>
          ))}
        </ul>
        <div className="mt-10">
          <MagneticButton href="#contact" variant="solid" shape="pill">Start a project</MagneticButton>
        </div>
      </div>
    </section>
  );
}