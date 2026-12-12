"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

type Props = {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  shape?: "circle" | "pill";
  variant?: "solid" | "outline"; // kept so existing call sites still compile; both are yellow CTAs now
  strength?: number;
  className?: string;
};

export default function MagneticButton({
  children,
  href,
  type = "button",
  disabled,
  onClick,
  shape = "pill",
  strength = 0.15,
  className = "",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 22, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 220, damping: 22, mass: 0.35 });
  const tx = useTransform(sx, (v) => v * 0.12);
  const ty = useTransform(sy, (v) => v * 0.12);

  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches && !reduced);
  }, [reduced]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!enabled || !el) {
      x.set(0);
      y.set(0);
      return;
    }
    const reset = () => {
      x.set(0);
      y.set(0);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const reach = Math.max(r.width, r.height) * 1.4 + 30;
      if (Math.hypot(dx, dy) < reach) {
        x.set(dx * strength);
        y.set(dy * strength);
      } else {
        reset();
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", reset);
    };
  }, [enabled, strength, x, y]);

  const shapeCls = shape === "circle" ? "h-[140px] w-[140px] rounded-full" : "rounded-full px-7 py-3.5";
  const cls = `group relative isolate inline-flex items-center justify-center overflow-hidden bg-yellow-400 text-sm font-semibold text-[#0F172A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-200 disabled:opacity-50 ${shapeCls} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-[101%] bg-slate-50 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
      />
      <motion.span style={{ x: enabled ? tx : 0, y: enabled ? ty : 0 }} className="relative z-10">
        {children}
      </motion.span>
    </>
  );

  const motionProps = {
    style: { x: enabled ? sx : 0, y: enabled ? sy : 0 },
    whileHover: { scale: enabled ? 1.02 : 1 },
    whileTap: { scale: 0.96 },
    className: cls,
  };

  return (
    <div ref={wrapRef} className="relative isolate z-0 inline-flex">
      {href ? (
        <motion.a href={href} {...motionProps}>{inner}</motion.a>
      ) : (
        <motion.button type={type} disabled={disabled} onClick={onClick} {...motionProps}>{inner}</motion.button>
      )}
    </div>
  );
}