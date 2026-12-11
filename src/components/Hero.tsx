import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Stoma3D from "./Stoma3D";

const specimens = [
  "Python", "FastAPI", "React", "PostgreSQL", "AWS", "Docker",
  "LLM APIs", "Django", "GitHub Actions", "TypeScript",
];

const codeLines = [
  "async def extract(doc: UploadFile) -> Invoice:            ",
  "    text = await ocr(doc);  fields = llm.parse(text)         ",
  "    return Invoice.model_validate(fields)  # never trust input   ",
  "@router.post('/payu/webhook')  # SHA-512 verified, idempotent    ",
  "SELECT o.id, SUM(i.qty * i.price) FROM orders o JOIN items i ...  ",
  "$ pytest -q  →  1,043 passed in 38.2s                               ",
  "img = to_webp(photo, quality=72)  # 7.5 MB → 60 KB                  ",
  "on: push → test → build → deploy (GitHub Actions)                    ",
];

/** The headline block. Rendered twice: once as-is, once as the "under the microscope" layer. */
function Copy({ xray }: { xray?: boolean }) {
  const d = (n: number) => (xray ? undefined : { animationDelay: `${0.15 + n * 0.12}s` });
  const cls = xray ? "" : "rise";
  return (
    <div className="max-w-2xl">
      <p style={d(0)} className={`${cls} mb-8 font-mono text-xs tracking-[0.2em] uppercase ${xray ? "text-signal" : "text-mute"}`}>
        {xray ? "Fig. 2 — Under the lens" : "Plate I — Guhan S., AI & full-stack engineer"}
      </p>
      <h1 className="font-serif text-[clamp(3.2rem,8.2vw,7.6rem)] leading-[0.92] tracking-tight">
        {xray ? (
          <>
            <span style={d(1)} className={`${cls} block`}>FastAPI,</span>
            <span style={d(2)} className={`${cls} block`}>Postgres, PayU</span>
            <span style={d(3)} className={`${cls} block italic`}>1,000+ tests.</span>
          </>
        ) : (
          <>
            <span style={d(1)} className={`${cls} block`}>I turn ideas</span>
            <span style={d(2)} className={`${cls} block`}>into products</span>
            <span style={d(3)} className={`${cls} block`}>
              that <em className="text-signal">actually</em> ship.
            </span>
          </>
        )}
      </h1>
      <p style={d(4)} className={`${cls} mt-8 max-w-md text-lg leading-relaxed ${xray ? "text-paper/80" : "text-mute"}`}>
        {xray
          ? "Document extraction, LLM pipelines, checkout flows, CI/CD. The unglamorous parts that make it work."
          : "Freelance AI/ML and full-stack engineer. Like a stoma, I take raw input and turn it into something that works."}
      </p>
      <div style={d(5)} className={`${cls} mt-10 flex flex-wrap items-center gap-4`}>
        <a href="#contact" className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium transition ${xray ? "bg-paper text-ink" : "bg-ink text-paper hover:bg-signal"}`}>
          Start a project
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a href="#work" className={`rounded-full border px-7 py-3.5 transition ${xray ? "border-paper/40" : "border-line hover:bg-ink/5"}`}>
          See the work
        </a>
      </div>
    </div>
  );
}

function Callout({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={`pointer-events-none absolute hidden font-mono text-[11px] tracking-wider text-ink uppercase lg:block ${className}`}>
      {children}
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (!matchMedia("(pointer: fine)").matches) return;
    const lens = el.querySelector<HTMLElement>(".lens-layer")!;
    const R = 150;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, inside = false;

    const tick = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      lens.style.setProperty("--lx", `${x}px`);
      lens.style.setProperty("--ly", `${y}px`);
      if (ring.current) ring.current.style.transform = `translate(${x - R}px, ${y - R}px)`;
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = e.clientX - b.left; ty = e.clientY - b.top;
      if (!inside) { x = tx; y = ty; inside = true; }
      lens.style.setProperty("--r", `${R}px`);
      if (ring.current) ring.current.style.opacity = "1";
    };
    const leave = () => {
      inside = false;
      lens.style.setProperty("--r", "0px");
      if (ring.current) ring.current.style.opacity = "0";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const layout = "mx-auto flex min-h-screen w-full max-w-7xl items-start px-6 pt-[calc(40vh+5.5rem)] pb-28 md:px-12 lg:items-center lg:pt-28";

  return (
    <section ref={root} className="relative isolate min-h-screen overflow-hidden">
      {/* 3D specimen */}
      <div className="absolute inset-x-0 top-16 z-0 h-[40vh] lg:inset-y-0 lg:top-0 lg:left-auto lg:h-auto lg:w-[70%] [mask-image:radial-gradient(ellipse_70%_75%_at_58%_50%,black_45%,transparent_100%)]">
        <Stoma3D />
      </div>

      {/* plate furniture */}
      <div className="pointer-events-none absolute inset-6 z-0 hidden rounded-sm border border-line md:block md:inset-8" />
      <Callout className="top-[27%] right-[8%]">
        ← Guard cells<br /><span className="text-mute">validation · payments · tests</span>
      </Callout>
      <Callout className="top-[49%] right-[3%]">
        ← Pore<br /><span className="text-mute">your idea goes in</span>
      </Callout>
      <Callout className="right-[10%] bottom-[22%]">
        ← Output<br /><span className="text-mute">a deployed, working product</span>
      </Callout>
      <Callout className="right-[7%] bottom-[12%]">
        Fig. 1 — <span className="text-signal">Stoma</span>, ×4000. Move your cursor closer.
      </Callout>

      {/* base copy */}
      <div className={`${layout} relative z-10`}>
        <Copy />
      </div>

      {/* microscope layer */}
      <div className="lens-layer pointer-events-none absolute inset-0 z-20 overflow-hidden bg-ink text-paper">
        {/* blueprint grid + code texture, so the lens is never empty */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(236,230,214,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(236,230,214,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <pre aria-hidden className="absolute inset-0 m-0 overflow-hidden p-10 font-mono text-[13px] leading-7 whitespace-pre text-paper/[0.13] select-none">
          {Array.from({ length: 40 }, (_, i) => codeLines[i % codeLines.length]).join("\n")}
        </pre>
        <div className={`${layout} relative`}>
          <Copy xray />
        </div>
      </div>
      <div
        ref={ring}
        className="pointer-events-none absolute top-0 left-0 z-30 hidden h-[300px] w-[300px] rounded-full border border-signal/80 opacity-0 transition-opacity duration-300 lg:block"
      >
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-signal uppercase">×40 lens</span>
      </div>


      {/* specimen index */}
      <div className="absolute inset-x-8 bottom-8 z-10 overflow-hidden border-y border-line py-3 md:inset-x-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max gap-12 font-mono text-xs tracking-widest text-mute uppercase">
          {[...specimens, ...specimens].map((s, i) => (
            <span key={i} className="whitespace-nowrap">
              <span className="text-signal">Sp.{String((i % specimens.length) + 1).padStart(2, "0")}</span> {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
