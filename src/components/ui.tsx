import { useEffect, useRef, type ReactNode } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ plate, title, kicker }: { plate: string; title: ReactNode; kicker?: string }) {
  return (
    <Reveal className="mb-16 max-w-3xl">
      <p className="mb-5 font-mono text-xs tracking-[0.2em] text-signal uppercase">{plate}</p>
      <h2 className="font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.95] tracking-tight">{title}</h2>
      {kicker && <p className="mt-6 max-w-xl text-lg text-mute">{kicker}</p>}
    </Reveal>
  );
}

/** Counts up to `to` when scrolled into view. */
export function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, {
      duration: 1.8,
      ease,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix; },
    });
    return () => c.stop();
  }, [inView, to, suffix, decimals]);
  return <span ref={ref}>{(0).toFixed(decimals)}{suffix}</span>;
}

/** Card that tilts in 3D towards the pointer and carries a moving highlight. */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const glow = useTransform([mx, my], ([x, y]) => `radial-gradient(420px circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgba(255,77,46,0.16), transparent 60%)`);

  return (
    <motion.div
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - b.left) / b.width);
        my.set((e.clientY - b.top) / b.height);
      }}
      onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-paper/70 backdrop-blur-sm ${className}`}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
