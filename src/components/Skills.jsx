import { skillLevels, skills } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

function Level({ value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1" role="img" aria-label={`Niveau : ${skillLevels[value - 1]}`}>
        {skillLevels.map((_, i) => (
          <span key={i} className={`h-1.5 w-5 rounded-full ${i < value ? "bg-electric" : "bg-line"}`} />
        ))}
      </div>
      <span className="hidden font-mono text-[0.7rem] text-muted sm:inline">{skillLevels[value - 1]}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <Section
      id="competences"
      index={3}
      label="Compétences"
      title="Ce que je sais faire aujourd'hui"
      intro="Des niveaux honnêtes, qui évoluent au fil de la formation et des stages."
      sample={skills.sample}
      tone="white"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.categories.map((cat, i) => (
          <Reveal
            key={cat.id}
            delay={i * 60}
            className="rounded-xl border border-line bg-paper p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-electric/40"
          >
            <h3 className="font-semibold text-night">{cat.title}</h3>
            <ul className="mt-5 space-y-4">
              {cat.items.map((s) => (
                <li key={s.name} className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm text-ink">{s.name}</span>
                  <Level value={s.level} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.72rem] text-muted">
        {skillLevels.map((l, i) => (
          <span key={l}>{i + 1}/4 — {l}</span>
        ))}
      </p>
    </Section>
  );
}