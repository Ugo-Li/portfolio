import { techWatch } from "../data/portfolio";
import { External } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function TechWatch() {
  return (
    <Section
      id="veille"
      index={6}
      label="Veille technologique"
      title={techWatch.subject}
      intro={techWatch.presentation}
      sample={techWatch.sample}
      tone="dark"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Outils */}
        <Reveal className="rounded-xl border border-white/10 bg-night-2 p-6 lg:col-span-4">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-violet">Outils utilisés</h3>
          <ul className="mt-5 space-y-4">
            {techWatch.tools.map((t) => (
              <li key={t.name}>
                <p className="font-semibold text-paper">{t.name}</p>
                <p className="text-sm text-paper/60">{t.usage}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Sources */}
        <Reveal delay={80} className="rounded-xl border border-white/10 bg-night-2 p-6 lg:col-span-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-violet">Sources et articles consultés</h3>
          <ul className="mt-5 divide-y divide-white/10">
            {techWatch.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-3.5"
                >
                  <span>
                    <span className="block text-paper transition-colors group-hover:text-violet">{s.title}</span>
                    <span className="font-mono text-[0.7rem] text-paper/45">{s.date}</span>
                  </span>
                  <External className="shrink-0 text-paper/40 transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet" />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Synthèse */}
        <Reveal delay={120} className="rounded-xl border border-violet/30 bg-violet/[0.08] p-6 sm:p-8 lg:col-span-12">
          <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-violet">Synthèse</h3>
          <ol className="mt-5 grid gap-6 md:grid-cols-3">
            {techWatch.synthesis.map((point, i) => (
              <li key={i}>
                <span className="font-mono text-2xl font-medium text-violet/70">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-sm leading-relaxed text-paper/85">{point}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}