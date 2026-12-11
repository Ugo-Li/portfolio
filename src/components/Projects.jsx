import { useMemo, useState } from "react";
import { projects } from "../data/portfolio";
import { External, Github } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";
import Tag from "./Tag";

function Cover({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Capture d'écran du projet ${project.name}`}
        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        loading="lazy"
      />
    );
  }
  // Visuel de remplacement sobre tant qu'il n'y a pas de capture
  return (
    <div className="relative grid aspect-[16/10] w-full place-items-center bg-night" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <span className="relative font-mono text-sm text-paper/70">
        <span className="text-violet">./</span>{project.slug}
      </span>
    </div>
  );
}

export default function Projects() {
  const categories = useMemo(
    () => ["Tous", ...new Set(projects.items.map((p) => p.category))],
    []
  );
  const [filter, setFilter] = useState("Tous");
  const list = filter === "Tous" ? projects.items : projects.items.filter((p) => p.category === filter);

  return (
    <Section
      id="projets"
      index={4}
      label="Projets"
      title="Projets réalisés"
      intro="Projets de formation, situations professionnelles et projets personnels."
      sample={projects.sample}
    >
      {categories.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                filter === c
                  ? "border-night bg-night text-paper"
                  : "border-line bg-white text-muted hover:border-night/30 hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal
            as="article"
            key={p.id}
            delay={i * 60}
            className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-[box-shadow,border-color] duration-300 hover:border-night/20 hover:shadow-[0_18px_40px_-24px_rgba(14,26,47,0.35)]"
          >
            <div className="overflow-hidden border-b border-line">
              <Cover project={p} />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-violet">{p.category}</p>
              <h3 className="mt-1.5 text-lg font-bold text-night">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>

              {p.objectives?.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-ink">Objectifs</p>
                  <ul className="mt-1.5 space-y-1">
                    {p.objectives.map((o) => (
                      <li key={o} className="flex gap-2 text-sm text-muted">
                        <span className="text-electric" aria-hidden="true">›</span>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm font-semibold">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-night transition-colors hover:text-electric">
                    <Github width={16} height={16} />
                    Code source
                    <span className="sr-only">de {p.name} (nouvel onglet)</span>
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-electric transition-colors hover:text-electric-dark">
                    <External width={16} height={16} />
                    Voir le projet
                    <span className="sr-only">{p.name} (nouvel onglet)</span>
                  </a>
                )}
                {!p.github && !p.demo && (
                  <span className="font-mono text-xs font-normal text-muted">Code non publié</span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}