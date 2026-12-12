"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Work", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolledDown, setScrolledDown] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolledDown(latest > previous && latest > 150);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const hidden = scrolledDown && !menuOpen;

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="flex w-full max-w-5xl items-center justify-between rounded-full border border-white/10 bg-[#0a0f0d]/90 px-6 py-3 shadow-lg backdrop-blur-md"
        >
          <Link href="/" className="font-serif text-xl tracking-tight text-text transition-colors hover:text-emerald-400">
            Pallav Kafle.
          </Link>

          <div className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-medium text-white/70 transition-colors hover:text-white">
                {link.name}
              </Link>
            ))}
            <Link href="/resume" className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-400 transition-all hover:bg-emerald-400/20">
              Resume
            </Link>
          </div>

          <div className="flex items-center gap-4 lg:hidden">
            <Link href="/resume" className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
              Resume
            </Link>
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-label="Toggle menu" className="text-white/70 hover:text-white">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 bg-[#0a0f0d]/95 backdrop-blur-lg lg:hidden"
          >
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="font-serif text-3xl text-white/80 transition-colors hover:text-emerald-400">
                {link.name}
              </Link>
            ))}
            <Link href="/resume" onClick={() => setMenuOpen(false)} className="mt-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-6 py-2 text-emerald-400">
              Resume
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}