import Reveal from "./Reveal";

/** Gabarit commun à toutes les sections : numéro, titre, introduction. */
export default function Section({ id, index, label, title, intro, sample, tone = "paper", children }) {
  const bg = tone === "white" ? "bg-white" : tone === "dark" ? "bg-night text-paper" : "bg-paper";
  const dark = tone === "dark";

  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={`${bg} border-t ${dark ? "border-white/10" : "border-line"}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] ${dark ? "text-violet" : "text-electric"}`}>
              <span>{String(index).padStart(2, "0")}</span>
              <span className={`h-px w-8 ${dark ? "bg-violet/60" : "bg-electric/50"}`} aria-hidden="true" />
              <span>{label}</span>
            </p>
            {sample && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-coral/30 bg-coral/10 px-2.5 py-0.5 font-mono text-[0.7rem] text-coral">
                <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
                Contenu d'exemple — à remplacer
              </p>
            )}
          </div>
          <div className="md:col-span-8">
            <h2 id={`${id}-titre`} className="text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h2>
            {intro && (
              <p className={`mt-3 max-w-2xl leading-relaxed ${dark ? "text-paper/70" : "text-muted"}`}>{intro}</p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}