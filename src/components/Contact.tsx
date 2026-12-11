import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Reveal } from "./ui";

const EMAIL = "guhan0003@gmail.com"; // TODO: switch to hello@<your-domain> once the domain is bought
const links = [
  { label: "GitHub", href: "https://github.com/Guhan0003" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/guhan0003/" },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-ink px-6 pt-32 pb-10 text-paper md:px-12">
      {/* expanding pore */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -bottom-40 h-[560px] w-[560px] rounded-full border border-paper/10">
        <div className="absolute inset-12 rounded-full border border-paper/10" />
        <div className="absolute inset-28 rounded-full border border-signal/40" />
        <div className="absolute inset-52 rounded-full bg-signal/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-6 font-mono text-xs tracking-[0.2em] text-signal uppercase">Plate V — Get in touch</p>
          <h2 className="max-w-4xl font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] tracking-tight">
            Have something to <em className="text-signal">build</em>? Let's open a pore.
          </h2>
          <p className="mt-8 max-w-lg text-lg text-paper/70">
            Taking on freelance projects from January 2027. Tell me what you're making and I'll reply within a day.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-4">
          <a href={`mailto:${EMAIL}?subject=Project%20enquiry`} className="group inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 font-medium text-ink transition hover:bg-signal hover:text-paper">
            Email me <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-4 font-mono text-sm transition hover:bg-paper/10">
            {copied ? <Check className="h-4 w-4 text-signal" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : EMAIL}
          </button>
        </Reveal>

        <footer className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-xs tracking-widest text-paper/50 uppercase">
          <span>© 2026 Guhan S. — Hand-built with Astro, React &amp; Three.js</span>
          <div className="flex gap-6">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="transition hover:text-signal">{l.label}</a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
