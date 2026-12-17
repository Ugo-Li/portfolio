import Reveal from "./Reveal";
import { navLinks } from "../data/portfolio";

export function SectionMarker({ id, dark = false }) {
  const position = navLinks.findIndex((link) => link.id === id);
  if (position < 0) return null;

  return (
    <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] ${dark ? "text-violet" : "text-electric"}`}>
      <span>{String(position + 1).padStart(2, "0")}</span>
      <span className={`h-px w-8 ${dark ? "bg-violet/60" : "bg-electric/50"}`} aria-hidden="true" />
      <span>{navLinks[position].label}</span>
    </p>
  );
}

export default function Section({ id, title, intro, sample, tone = "paper", children }) {
  const bg = tone === "white" ? "bg-white dark:bg-night-2" : tone === "dark" ? "bg-night text-paper" : "bg-paper dark:bg-night";
  const dark = tone === "dark";

  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={`${bg} border-t ${dark ? "border-white/10" : "border-line dark:border-slate-700"}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionMarker id={id} dark={dark} />
            {sample && <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-coral/30 bg-coral/10 px-2.5 py-0.5 font-mono text-[0.7rem] text-coral"><span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />Contenu d'exemple — à remplacer</p>}
          </div>
          <div className="md:col-span-8">
            <h2 id={`${id}-titre`} className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
            {intro && <p className={`mt-3 max-w-2xl leading-relaxed ${dark ? "text-paper/70" : "text-muted dark:text-slate-300"}`}>{intro}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
