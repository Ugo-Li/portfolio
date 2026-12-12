import { experiences } from "../data/portfolio";
import { Pin } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";
import Tag from "./Tag";

export default function Experience() {
  return (
    <Section
      id="experiences"
      index={5}
      label="Expériences"
      title="Stages et expériences professionnelles"
      sample={experiences.sample}
      tone="white"
    >
      {/* Frise chronologique : une ligne verticale relie les stages */}
      <ol className="relative space-y-8 border-l-2 border-line pl-6 sm:pl-10">
        {experiences.items.map((exp, i) => (
          <Reveal as="li" key={exp.id} delay={i * 80} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[33px] top-7 h-4 w-4 rounded-full border-4 border-white sm:-left-[49px] ${
                exp.upcoming ? "bg-violet-400" : "bg-electric"
              }`}
            />
            <div className="grid gap-4 rounded-xl border border-line bg-paper p-6 transition-shadow duration-300 hover:shadow-lg sm:p-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-xs font-medium text-electric">
                    {exp.start} → {exp.end}
                  </p>
                  {exp.upcoming && (
                    <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[0.7rem] font-semibold text-violet-700">
                      À venir
                    </span>
                  )}
                </div>
                <p className="mt-1 inline-block rounded bg-white px-2 py-0.5 font-mono text-[0.7rem] text-muted">
                  {exp.duration}
                </p>
                <h3 className="mt-3 font-bold text-night">{exp.title}</h3>
                <p className="mt-1 text-sm font-semibold text-ink">{exp.company}</p>
                {exp.location && (
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <Pin width={14} height={14} />
                    {exp.location}
                  </p>
                )}
              </div>

              <div className="md:col-span-8 md:border-l md:border-line md:pl-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Missions réalisées</p>
                <ul className="mt-3 space-y-2">
                  {exp.missions.map((m) => (
                    <li key={m} className="flex gap-3 text-sm leading-relaxed text-ink">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>

                {exp.skills.length > 0 && (
                  <>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted">Compétences acquises</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.skills.map((s) => (
                        <Tag key={s} tone="violet">{s}</Tag>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
