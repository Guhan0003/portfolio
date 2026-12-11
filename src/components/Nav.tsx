export default function Nav() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 flex items-center justify-between bg-paper/75 px-6 py-4 backdrop-blur-md md:px-14">
      <a href="#top" className="font-serif text-2xl">Guhan S<span className="text-signal">.</span></a>
      <div className="hidden items-center gap-9 font-mono text-xs tracking-widest uppercase md:flex">
        <a href="#work" className="transition hover:text-signal">Work</a>
        <a href="#services" className="transition hover:text-signal">Services</a>
        <a href="#experience" className="transition hover:text-signal">Experience</a>
        <a href="#contact" className="transition hover:text-signal">Contact</a>
      </div>
      <a href="#contact" className="rounded-full bg-ink px-5 py-2 font-mono text-xs tracking-widest text-paper uppercase transition hover:bg-signal">
        Hire me
      </a>
    </nav>
  );
}
