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
  variant?: "solid" | "outline";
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
  variant = "outline",
  strength = 0.22,
  className = "",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 70, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 220, damping: 70, mass: 0.35 });
  const tx = useTransform(sx, (v) => v * 0.18);
  const ty = useTransform(sy, (v) => v * 0.18);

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
  const variantCls =
    variant === "solid"
      ? "bg-text text-background"
      : "border border-white/25 text-text hover:border-transparent focus-visible:border-transparent";
  const fillCls = variant === "solid" ? "bg-emerald-400" : "bg-text";
  const textCls = variant === "solid" ? "" : "group-hover:text-background group-focus-visible:text-background";

  const cls = `group relative inline-flex items-center justify-center overflow-hidden text-sm font-semibold transition-colors duration-500 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 disabled:opacity-50 ${shapeCls} ${variantCls} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[101%] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none ${fillCls}`}
      />
      <motion.span style={{ x: enabled ? tx : 0, y: enabled ? ty : 0 }} className={`relative z-10 transition-colors duration-500 motion-reduce:transition-none ${textCls}`}>
        {children}
      </motion.span>
    </>
  );

  const motionProps = {
    style: { x: enabled ? sx : 0, y: enabled ? sy : 0 },
    whileHover: { scale: enabled ? 1.015 : 1 },
    whileTap: { scale: 0.96 },
    className: cls,
  };

  return (
    <div ref={wrapRef} className="inline-flex">
      {href ? (
        <motion.a href={href} {...motionProps}>{inner}</motion.a>
      ) : (
        <motion.button type={type} disabled={disabled} onClick={onClick} {...motionProps}>{inner}</motion.button>
      )}
    </div>
  );
}