import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal, SectionHead } from "./ui";

const entries = [
  {
    when: "Aug 2026 — Present",
    role: "Freelance Developer",
    org: "StomatalWorld",
    points: [
      "Solo-built a live plant shop on React, FastAPI, PostgreSQL and AWS.",
      "Payments, accounts, admin panel and 1,000+ tests.",
    ],
  },
  {
    when: "Apr — Dec 2026",
    role: "AI/ML Engineer (Intern, then PPO)",
    org: "Elimai.ai",
    points: [
      "Built a document extractor for AI email agents.",
      "Designed the data schema behind downstream workflows.",
      "Added usage tracking and contributed to the Spend Platform.",
    ],
  },
  {
    when: "2023 — Present",
    role: "B.E. Computer Science",
    org: "Kumaraguru College of Technology",
    points: ["Final year, Computer Science."],
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const grow = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          plate="Plate IV — Growth"
          title={<>How I got <em className="text-leaf">here</em>.</>}
        />

        <div ref={ref} className="relative grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <blockquote className="rounded-2xl border border-line bg-paper/70 p-8">
              <p className="font-serif text-xl leading-snug">
                “A meaningful contribution to our AI Email Agents initiative.”
              </p>
              <footer className="mt-6 font-mono text-xs tracking-widest text-mute uppercase">
                Venkatachalam Seviappan · Co-Founder &amp; CTO, Elimai.ai
              </footer>
            </blockquote>
          </Reveal>

          <div className="relative pl-10">
            {/* stem that grows with scroll */}
            <div className="absolute top-2 bottom-2 left-[7px] w-px bg-line" />
            <motion.div className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-signal" style={{ scaleY: grow }} />

            <div className="space-y-10">
              {entries.map((e) => (
                <Reveal key={e.role} className="relative">
                  <span className="absolute top-1 -left-10 h-[15px] w-[15px] rounded-full border-2 border-signal bg-paper" />
                  <p className="font-mono text-xs tracking-[0.18em] text-signal uppercase">{e.when}</p>
                  <h3 className="mt-2 font-serif text-xl">{e.role}</h3>
                  <p className="text-mute">{e.org}</p>
                  <ul className="mt-3 space-y-1.5 leading-relaxed">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3"><span className="text-leaf">—</span>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
