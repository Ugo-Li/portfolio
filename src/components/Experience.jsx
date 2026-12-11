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
      <ol className="space-y-6">
        {experiences.items.map((exp, i) => (
          <Reveal as="li" key={exp.id} delay={i * 80} className="grid gap-4 rounded-xl border border-line bg-paper p-6 sm:p-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs text-electric">
                {exp.start} → {exp.end}
              </p>
              <p className="mt-1 inline-block rounded bg-white px-2 py-0.5 font-mono text-[0.7rem] text-muted">
                {exp.duration}
              </p>
              <h3 className="mt-3 font-bold text-night">{exp.title}</h3>
              <p className="mt-1 text-sm font-medium text-ink">{exp.company}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <Pin width={14} height={14} />
                {exp.location}
              </p>
            </div>

            <div className="md:col-span-8 md:border-l md:border-line md:pl-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Missions réalisées</p>
              <ul className="mt-3 space-y-2">
                {exp.missions.map((m) => (
                  <li key={m} className="flex gap-3 text-sm leading-relaxed text-ink">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-electric" aria-hidden="true" />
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
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}