import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Counter, Reveal, SectionHead, ease } from "./ui";

const stats = [
  { to: 1000, suffix: "+", label: "automated tests" },
  { to: 99, suffix: "%", label: "smaller product photos" },
  { to: 3, suffix: "", label: "ways to sign in" },
];

const nodes = [
  { t: "React + Vite", s: "AWS Amplify" },
  { t: "FastAPI", s: "AWS Lightsail" },
  { t: "PostgreSQL", s: "AWS RDS" },
];

const built = [
  ["Checkout you can trust", "PayU payments with signature checks and webhooks. A retry never double-orders."],
  ["Accounts without passwords", "Google sign-in and one-time codes, plus an admin dashboard."],
  ["Fast pages, tiny images", "7.5 MB photos become ~60 KB WebP, with location data stripped."],
  ["Ships safely", "1,000+ tests run on every push, then the API deploys."],
];

export default function Work() {
  return (
    <section id="work" className="relative px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          plate="Plate II — Case study"
          title={<>A real shop, <em className="text-leaf">solo-built</em> and live.</>}
          kicker="StomatalWorld: a plant shop I designed, built and deployed solo."
        />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* left: browser frame + stats */}
          <Reveal>
            <a href="https://stomatalworld.app" target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-2xl border border-line bg-ink shadow-[0_40px_80px_-30px_rgba(16,40,28,0.5)] transition-transform duration-500 hover:-translate-y-1.5">
              <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                <span className="ml-3 flex-1 rounded bg-paper/10 px-3 py-1 font-mono text-xs text-paper/60">stomatalworld.app</span>
                <ArrowUpRight className="h-4 w-4 text-paper/60 transition group-hover:text-signal" />
              </div>
              <img
                src="/work/stomatalworld.jpg"
                alt="StomatalWorld homepage showing a grid of Philodendron plants with prices"
                width={1800}
                height={1125}
                loading="lazy"
                className="block aspect-[16/10] w-full object-cover object-top"
              />
            </a>

            <dl className="mt-10 grid grid-cols-3 gap-4 md:gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-t border-ink pt-4">
                  <dt className="font-serif text-2xl md:text-5xl"><Counter to={s.to} suffix={s.suffix} /></dt>
                  <dd className="mt-2 text-xs leading-snug text-mute md:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* right: what was built */}
          <div className="space-y-6">
            {built.map(([h, p], i) => (
              <Reveal key={h} delay={i * 0.08}>
                <div className="flex gap-5">
                  <span className="pt-1 font-mono text-xs text-signal">0{i + 1}</span>
                  <div>
                    <h3 className="font-serif text-xl">{h}</h3>
                    <p className="mt-2 leading-relaxed text-mute">{p}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* architecture */}
        <Reveal className="mt-14">
          <p className="mb-6 font-mono text-xs tracking-[0.2em] text-mute uppercase">Fig. 3 — How it fits together</p>
          <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            {nodes.map((n, i) => (
              <div key={n.t} className="flex flex-1 items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.7, ease }}
                  className="flex-1 rounded-xl border border-line bg-paper/60 px-5 py-4"
                >
                  <p className="font-serif text-xl">{n.t}</p>
                  <p className="font-mono text-xs tracking-wider text-mute uppercase">{n.s}</p>
                </motion.div>
                {i < nodes.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.2, duration: 0.6, ease }}
                    className="hidden h-px w-10 origin-left bg-signal md:block"
                  />
                )}
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-xs tracking-wider text-mute uppercase">+ S3 for images · PayU for payments · GitHub Actions for CI/CD</p>
        </Reveal>

        <Reveal className="mt-14">
          <p className="mb-6 font-mono text-xs tracking-[0.2em] text-mute uppercase">Also built</p>
          <a href="https://github.com/Guhan0003/AI-Assist" target="_blank" rel="noreferrer" className="group grid gap-6 rounded-2xl border border-line bg-paper/60 p-8 transition hover:bg-paper md:grid-cols-[1fr_1.4fr] md:items-center">
            <div>
              <h3 className="font-serif text-2xl">AI Assist</h3>
              <p className="mt-1 font-mono text-xs tracking-wider text-mute uppercase">Consistency system</p>
            </div>
            <div>
              <p className="leading-relaxed text-mute">Telegram daily check-ins, streak tracking and personalised AI feedback.</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm text-signal">View on GitHub <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></p>
            </div>
          </a>
        </Reveal>

        <Reveal className="mt-10">
          <a href="https://stomatalworld.app" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-paper transition hover:bg-signal">
            Visit the live site <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
