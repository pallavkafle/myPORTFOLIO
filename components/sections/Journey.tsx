"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { GraduationCap, Award, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";

const journeyItems = [
  {
    id: "bachelor",
    type: "education",
    title: "B.E. Computer Engineering",
    provider: "Himalaya College of Engineering, TU",
    date: "Expected 2027",
    description: "Eighth semester, graduating in 2027. The core of the degree has been Data Structures and Algorithms, OOP, Databases, Operating Systems, Networks and AI, with electives in Web Technology, Big Data and Multimedia. I'm a bit obsessed with the tech industry. TrailMind, our final-year project, taught me how to work in a team, handle the pressure of external evaluation, and present our work properly. I'm looking for an internship now.",
    link: null,
    image: null,
  },
  {
    id: "mern-cert",
    type: "certificate",
    title: "MERN Stack",
    provider: "Broadway Infosys",
    date: "Jun - Jul 2025",
    description: "45 hours. Certificate No. B9035930.",
    link: "https://verify.broadwayinfosys.com",
    image: "/images/certs/mern-stack.webp",
  },
  {
    id: "gen-ai-cert",
    type: "certificate",
    title: "Generative AI & LLM",
    provider: "Broadway Infosys",
    date: "Jun - Jul 2026",
    description: "45 hours. Certificate No. B96321000.",
    link: "https://verify.broadwayinfosys.com",
    image: "/images/certs/generative-ai-llm.webp",
  },
  // ==========================================
  // TO ADD A NEW CERTIFICATE LATER:
  // Uncomment and fill this out.
  // ==========================================
  // {
  //   id: "new-cert-id",
  //   type: "certificate",
  //   title: "New Certificate",
  //   provider: "Provider",
  //   date: "Completed",
  //   description: "Short description.",
  //   link: "https://verify-link.com",
  //   image: "/images/certs/new-cert.jpg",
  // },
];

export default function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const reducedMotion = useReducedMotion();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} id="journey" className="relative z-10 mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <SectionHeading
          label="Journey"
          title={<span className="text-text">Learn<span className="bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">ing.</span></span>}
          subtitle="Education and certifications."
        />
      </motion.div>

      {/* Desktop: Clean 3-column Grid with scroll-drawn line */}
      <div className="relative mt-16 hidden md:block">
        {/* Static background line */}
        <div className="absolute top-[24px] left-10 right-10 h-px bg-white/10" />
        {/* Animated line */}
        <motion.div 
          style={{ scaleX: reducedMotion ? 1 : scaleX, transformOrigin: "left" }} 
          className="absolute top-[24px] left-10 right-10 h-px bg-yellow-400" 
        />
        
        <div className="grid gap-12" style={{ gridTemplateColumns: `repeat(${journeyItems.length}, minmax(0, 1fr))` }}>
          {journeyItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-slate-400/30 bg-[#14181f] z-10">
                {item.type === "education" ? <GraduationCap size={20} className="text-yellow-400" /> : <Award size={20} className="text-gold" />}
              </div>
              
              <div className="flex w-full flex-col items-center">
                <span className="font-mono text-sm uppercase tracking-widest text-yellow-400 mb-2">{item.date}</span>
                <h3 className="text-2xl font-serif text-text">{item.title}</h3>
                <p className="mt-1 text-base text-slate-300">{item.provider}</p>
                {item.description && <p className="mt-2 text-sm text-slate-400">{item.description}</p>}

                {/* Big Certificate Image */}
                {item.type === "certificate" && item.image && (
                  <div className="mt-8 w-full aspect-[1.414/1] overflow-hidden rounded-xl border border-slate-400/20 bg-white/5 flex items-center justify-center relative">
                    {item.image ? (
                      <Image src={item.image} alt={`${item.title} certificate`} fill sizes="(min-width: 768px) 360px, 90vw" className="object-contain" />
                    ) : (
                      <span className="font-mono text-sm text-slate-500">Certificate image coming soon</span>
                    )}
                  </div>
                )}
                
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold hover:text-white transition-colors">
                    Verify <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile: Vertical timeline */}
      <div className="relative mt-12 md:hidden pl-6">
        <div className="absolute left-[7px] top-2 bottom-0 w-px bg-white/10" />
        <div className="flex flex-col gap-12">
          {journeyItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[1.65rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-slate-400/30 bg-[#14181f]">
                <div className="h-2 w-2 rounded-full bg-yellow-400" />
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-yellow-400">{item.date}</span>
                <h3 className="text-2xl font-serif text-text">{item.title}</h3>
                <p className="text-base text-slate-300">{item.provider}</p>
                {item.description && <p className="text-sm text-slate-400">{item.description}</p>}
                
                {item.type === "certificate" && item.image && (
                  <div className="mt-4 w-full aspect-[1.414/1] overflow-hidden rounded-xl border border-slate-400/20 bg-white/5 flex items-center justify-center relative">
                    {item.image ? (
                      <Image src={item.image} alt={`${item.title} certificate`} fill sizes="(min-width: 768px) 360px, 90vw" className="object-contain" />
                    ) : (
                      <span className="font-mono text-xs text-slate-500">Certificate image coming soon</span>
                    )}
                  </div>
                )}

                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-gold hover:text-white transition-colors">
                    Verify <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}