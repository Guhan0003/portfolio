import { BrainCircuit, Layers, ShoppingBag, Rocket } from "lucide-react";
import { Reveal, SectionHead, TiltCard } from "./ui";

const services = [
  {
    icon: BrainCircuit,
    name: "AI features & document extraction",
    body: "Turn emails, PDFs and messy documents into clean, structured data. LLM APIs (OpenAI, Gemini, Groq) wired into real workflows, with schemas designed for what happens downstream.",
    tags: ["LLM APIs", "Extraction", "Pipelines"],
  },
  {
    icon: Layers,
    name: "Full-stack web apps",
    body: "React front ends on FastAPI or Django back ends with PostgreSQL. One person owning the schema, the API and the UI means fewer hand-offs and faster delivery.",
    tags: ["React", "FastAPI", "PostgreSQL"],
  },
  {
    icon: ShoppingBag,
    name: "E-commerce & payments",
    body: "Carts, checkout and payment gateways done carefully: signature verification, webhooks, idempotent orders, customer accounts and an admin dashboard to run the shop.",
    tags: ["PayU", "Auth", "Admin"],
  },
  {
    icon: Rocket,
    name: "Cloud, CI/CD & reliability",
    body: "Deploys on AWS with automated tests gating every release, so shipping on a Friday isn't scary. Docker, GitHub Actions and sensible, low-cost infrastructure.",
    tags: ["AWS", "Docker", "GitHub Actions"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-paper-2/60 px-6 py-32 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          plate="Plate III — What I do"
          title={<>Four things I do <em className="text-signal">well</em>.</>}
          kicker="Small teams and founders get one engineer who can take a project from idea to a deployed, tested product."
        />
        <div className="grid gap-6 [perspective:1200px] md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={(i % 2) * 0.1}>
              <TiltCard className="h-full p-8">
                <div className="flex items-start justify-between">
                  <s.icon className="h-8 w-8 text-leaf" strokeWidth={1.4} />
                  <span className="font-mono text-xs tracking-widest text-mute">SP.0{i + 1}</span>
                </div>
                <h3 className="mt-10 font-serif text-3xl leading-tight">{s.name}</h3>
                <p className="mt-4 leading-relaxed text-mute">{s.body}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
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
