import { BrainCircuit, Layers, ShoppingBag, Rocket } from "lucide-react";
import { Reveal, SectionHead, TiltCard } from "./ui";

const services = [
  {
    icon: BrainCircuit,
    name: "AI features & document extraction",
    body: "Turn documents and messy data into clean, usable output with LLM APIs.",
    tags: ["LLM APIs", "Extraction", "Pipelines"],
  },
  {
    icon: Layers,
    name: "Full-stack web apps",
    body: "React front end, FastAPI or Django back end, PostgreSQL. One person owns it all.",
    tags: ["React", "FastAPI", "PostgreSQL"],
  },
  {
    icon: ShoppingBag,
    name: "E-commerce & payments",
    body: "Checkout, payments, accounts and an admin dashboard, built safely.",
    tags: ["PayU", "Auth", "Admin"],
  },
  {
    icon: Rocket,
    name: "Cloud, CI/CD & reliability",
    body: "AWS deploys with automated tests on every release. Docker and GitHub Actions.",
    tags: ["AWS", "Docker", "GitHub Actions"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-paper-2/60 px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          plate="Plate III — What I do"
          title={<>Four things I do <em className="text-signal">well</em>.</>}
          kicker="One engineer from idea to a deployed, tested product."
        />
        <div className="grid gap-6 [perspective:1200px] md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={(i % 2) * 0.1}>
              <TiltCard className="h-full p-6 md:p-7">
                <div className="flex items-start justify-between">
                  <s.icon className="h-8 w-8 text-leaf" strokeWidth={1.4} />
                  <span className="font-mono text-xs tracking-widest text-mute">SP.0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-serif text-xl leading-snug">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-mute">{s.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] tracking-wider uppercase">{t}</li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
