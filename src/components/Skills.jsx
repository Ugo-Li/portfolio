import { skillLevels, skills } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

const icons = {
  lang: "💻",
  web: "🌐",
  net: "🛰️",
  db: "🗄️",
  tools: "🧰",
};

function Level({ value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1" role="img" aria-label={`Niveau : ${skillLevels[value - 1]}`}>
        {skillLevels.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-5 rounded-full ${i < value ? "bg-electric" : "bg-line dark:bg-slate-700"}`}
          />
        ))}
      </div>
      <span className="hidden font-mono text-[0.7rem] text-muted dark:text-slate-300 sm:inline">
        {skillLevels[value - 1]}
      </span>
    </div>
  );
}

export default function Skills() {
  const all = skills.categories.flatMap((c) => c.items);
  const strong = all.filter((s) => s.level >= 3).map((s) => s.name);
  const stats = [
    { value: all.length, label: "Compétences" },
    { value: skills.categories.length, label: "Domaines" },
    { value: strong.length, label: "Niveau « À l'aise » ou plus" },
  ];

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
      {/* Chiffres clés */}
      <ul className="mb-8 grid grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <Reveal
            as="li"
            key={s.label}
            delay={i * 60}
            className="rounded-xl border border-line bg-paper p-5 text-center dark:border-slate-700 dark:bg-night"
          >
            <p className="text-3xl font-extrabold text-electric">{s.value}</p>
            <p className="mt-1 text-xs text-muted dark:text-slate-300">{s.label}</p>
          </Reveal>
        ))}
      </ul>

      {/* Points forts */}
      {strong.length > 0 && (
        <Reveal className="mb-8 rounded-xl border border-electric/30 bg-lilac/40 p-5 dark:bg-night">
          <p className="font-mono text-xs uppercase tracking-wider text-electric">Mes points forts</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {strong.map((n) => (
              <li
                key={n}
                className="rounded-full border border-electric/30 bg-white px-3 py-1 text-sm font-medium text-night dark:bg-night-2 dark:text-paper"
              >
                {n}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      {/* Catégories */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.categories.map((cat, i) => (
          <Reveal
            key={cat.id}
            delay={i * 60}
            className="rounded-xl border border-line bg-paper p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-electric/40 dark:border-slate-700 dark:bg-night"
          >
            <h3 className="flex items-center gap-2 font-semibold text-night dark:text-paper">
              <span aria-hidden="true">{icons[cat.id] || "⭐"}</span>
              {cat.title}
              <span className="ml-auto rounded-full bg-lilac px-2 py-0.5 font-mono text-[0.65rem] text-electric">
                {cat.items.length}
              </span>
            </h3>
            <ul className="mt-5 space-y-4">
              {cat.items.map((s) => (
                <li key={s.name} className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm text-ink dark:text-paper">{s.name}</span>
                  <Level value={s.level} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.72rem] text-muted dark:text-slate-300">
        {skillLevels.map((l, i) => (
          <span key={l}>
            {i + 1}/4 — {l}
          </span>
        ))}
      </p>
    </Section>
  );
}
