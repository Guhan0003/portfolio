import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Loader2, MessageCircle, Send } from "lucide-react";
import { Reveal } from "./ui";

const EMAIL = "guhan0003@gmail.com"; // TODO: switch to hello@<your-domain> once the domain is bought
const WHATSAPP = "918608708985"; // country code + number, no "+" or spaces
const WA_TEXT = "Hi Guhan, let's discuss, let's meet, let's plan something together!";
const WA_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WA_TEXT)}`;

// Free key from web3forms.com. Set PUBLIC_WEB3FORMS_KEY as a build variable.
// If it's missing, the form falls back to opening the visitor's email app.
const FORM_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;

const links = [
  { label: "GitHub", href: "https://github.com/Guhan0003" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/guhan0003/" },
];

type Status = "idle" | "sending" | "sent" | "error" | "mailto";

const field =
  "w-full border-0 border-b border-paper/25 bg-transparent px-0 py-3 text-paper placeholder:text-paper/35 transition focus:border-signal focus:outline-none focus:ring-0";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // honeypot: bots fill this, people can't see it
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!FORM_KEY) {
      const body = `${message}\n\n— ${name || "Someone"} (${email})`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry from " + (name || email))}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: `Portfolio enquiry from ${name || email}`,
          from_name: "Portfolio contact form",
          name, email, message,
          replyto: email,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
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
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          {/* left: pitch + quick contact */}
          <div>
            <Reveal>
              <p className="mb-6 font-mono text-xs tracking-[0.2em] text-signal uppercase">Plate V — Get in touch</p>
              <h2 className="font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-tight">
                Have something to <em className="text-signal">build</em>? Let's open a pore.
              </h2>
              <p className="mt-8 max-w-lg text-lg text-paper/70">
                Taking on freelance projects from January 2027. Tell me what you're making and I'll reply within a day.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-3">
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 font-medium text-ink transition hover:brightness-110">
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={`mailto:${EMAIL}?subject=Project%20enquiry`} className="inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 font-medium text-ink transition hover:bg-signal hover:text-paper">
                Email me
              </a>
              <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-5 py-3.5 font-mono text-sm transition hover:bg-paper/10">
                {copied ? <Check className="h-4 w-4 text-signal" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : EMAIL}
              </button>
            </Reveal>
          </div>

          {/* right: message form */}
          <Reveal delay={0.15}>
            <form onSubmit={submit} className="rounded-2xl border border-paper/15 bg-paper/[0.04] p-7 backdrop-blur-sm md:p-9">
              <h3 className="font-serif text-3xl">Send me a message</h3>
              <p className="mt-2 text-sm text-paper/60">It lands straight in my inbox, and I'll reply to the email you give.</p>

              <div className="mt-8 space-y-6">
                <label className="block">
                  <span className="font-mono text-[11px] tracking-widest text-paper/50 uppercase">Name</span>
                  <input name="name" type="text" autoComplete="name" maxLength={80} placeholder="Your name" className={field} />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] tracking-widest text-paper/50 uppercase">Email *</span>
                  <input name="email" type="email" required autoComplete="email" maxLength={120} placeholder="you@company.com" className={field} />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] tracking-widest text-paper/50 uppercase">Message *</span>
                  <textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="What are you building, and when do you need it?" className={`${field} resize-y`} />
                </label>
                {/* honeypot: hidden from people */}
                <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-signal px-8 py-4 font-medium text-paper transition hover:brightness-110 disabled:opacity-60"
              >
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />}
                {status === "sending" ? "Sending…" : "Send message"}
              </button>

              <p role="status" aria-live="polite" className="mt-5 min-h-6 text-sm">
                {status === "sent" && <span className="text-[#7be3a0]">Thanks! Your message is in, and I'll reply within a day.</span>}
                {status === "mailto" && <span className="text-paper/70">Opening your email app with the message ready to send.</span>}
                {status === "error" && (
                  <span className="text-signal">
                    Couldn't send that. Please try again, or message me on WhatsApp or at {EMAIL}.
                  </span>
                )}
              </p>
            </form>
          </Reveal>
        </div>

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
