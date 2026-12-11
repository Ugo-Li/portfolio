import { education } from "../data/portfolio";
import { Check } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Education() {
  const { bts, options, previous } = education;

  return (
    <Section
      id="formation"
      index={2}
      label="Formation"
      title="BTS SIO et parcours scolaire"
      intro={bts.description}
      sample={education.sample}
    >
      {/* BTS en cours */}
      <Reveal className="rounded-xl border border-line bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-muted">{bts.years}</p>
            <h3 className="mt-1 text-lg font-bold text-night">{bts.title}</h3>
            <p className="mt-1 text-sm text-muted">{bts.school} · {bts.city}</p>
          </div>
          <span className="rounded-md bg-electric/10 px-2.5 py-1 font-mono text-xs font-medium text-electric">
            {bts.option ? `Option ${bts.option}` : "Option à choisir"}
          </span>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {Object.entries(options).map(([key, opt]) => {
            const chosen = bts.option === key;
            return (
              <div
                key={key}
                className={`rounded-lg border p-5 transition-colors ${
                  chosen ? "border-electric bg-electric/[0.04]" : "border-line bg-paper"
                } ${bts.option && !chosen ? "opacity-60" : ""}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-sm font-medium text-night">{key}</p>
                  {chosen && (
                    <span className="rounded-full bg-electric px-2 py-0.5 text-[0.7rem] font-semibold text-white">
                      Mon option
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold text-ink">{opt.title}</p>
                <ul className="mt-4 space-y-2">
                  {opt.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-muted">
                      <Check width={16} height={16} className={`mt-0.5 shrink-0 ${chosen ? "text-electric" : "text-muted"}`} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Reveal>

      {/* Formations précédentes */}
      <Reveal className="mt-12">
        <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">Avant le BTS</h3>
        <ol className="relative border-l border-line pl-6">
          {previous.map((f) => (
            <li key={f.title} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[1.85rem] top-1.5 h-3 w-3 rounded-full border-2 border-paper bg-violet" aria-hidden="true" />
              <p className="font-mono text-xs text-muted">{f.years}</p>
              <p className="mt-1 font-semibold text-night">{f.title}</p>
              <p className="text-sm text-muted">{f.school}</p>
              {f.description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink">{f.description}</p>}
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}