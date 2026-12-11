import { about, profile } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";
import Tag from "./Tag";

export default function About() {
  const initials = `${profile.firstName[0] ?? ""}${profile.lastName[0] ?? ""}`;

  return (
    <Section
      id="a-propos"
      index={1}
      label="À propos"
      title="Mon parcours, en quelques lignes"
      sample={about.sample}
      tone="white"
    >
      <div className="grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          {profile.photo ? (
            <img
              src={profile.photo}
              alt={`Portrait de ${profile.firstName} ${profile.lastName}`}
              className="aspect-[4/5] w-full max-w-xs rounded-xl border border-line object-cover"
              loading="lazy"
            />
          ) : (
            <div className="grid aspect-[4/5] w-full max-w-xs place-items-center rounded-xl border border-dashed border-line bg-paper">
              <div className="text-center">
                <span className="font-mono text-4xl font-medium text-night/80">{initials}</span>
                <p className="mt-2 font-mono text-[0.7rem] text-muted">photo → profile.photo</p>
              </div>
            </div>
          )}
        </Reveal>

        <div className="space-y-10 md:col-span-8">
          <Reveal className="space-y-4 leading-relaxed text-ink">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <Reveal className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-electric">Motivations</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink">{about.motivations}</p>
            </div>
            <div className="rounded-xl border border-line bg-paper p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-electric">Objectifs</h3>
              <ol className="mt-3 space-y-2 text-sm text-ink">
                {about.goals.map((g, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-mono text-xs text-violet">{String(i + 1).padStart(2, "0")}</span>
                    {g}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal>
            <h3 className="mb-3 text-sm font-semibold text-night">Centres d'intérêt en informatique</h3>
            <div className="flex flex-wrap gap-2">
              {about.interests.map((it) => (
                <Tag key={it} tone="violet">{it}</Tag>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}