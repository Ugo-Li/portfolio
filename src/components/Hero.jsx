import { education, profile, skills } from "../data/portfolio";
import { ArrowRight, Download, Pin } from "./Icons";
import Reveal from "./Reveal";

const clean = (s) => s.replace(/^Exemple : /, "");

function Terminal() {
  const option = education.bts.option ? `option ${education.bts.option}` : "option à venir";
  const stack = skills.categories
    .flatMap((c) => c.items)
    .slice(0, 4)
    .map((s) =>
      clean(s.name)
        .toLowerCase()
        .replace(/[()]/g, "")
        .replace(/\s*\/\s*/g, "-")
        .replace(/\s+/g, "-")
    );

  const lines = [
    { cmd: "whoami", out: `${profile.firstName} ${profile.lastName}`.toLowerCase() },
    { cmd: "cat formation.txt", out: `BTS SIO ${education.bts.level ?? ""} — ${option}` },
    { cmd: "ls competences/", out: stack.join("  ") },
  ];

  return (
    <div
      className="w-full max-w-md rounded-xl border border-night-2 bg-night shadow-[0_24px_60px_-30px_rgba(14,26,47,0.6)]"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-coral/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-violet/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint/80" />
        <span className="ml-3 font-mono text-[0.7rem] text-paper/40">~/portfolio — bash</span>
      </div>
      <div className="space-y-3 px-5 py-5 font-mono text-[0.8rem] leading-relaxed">
        {lines.map((l) => (
          <div key={l.cmd}>
            <p className="text-paper/90">
              <span className="text-mint">~</span> <span className="text-violet">$</span> {l.cmd}
            </p>
            <p className="break-words text-paper/55">{l.out}</p>
          </div>
        ))}
        <p className="text-paper/90">
          <span className="text-mint">~</span> <span className="text-violet">$</span> <span className="caret" />
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="accueil" aria-label="Accueil" className="bg-paper pb-20 pt-28 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          {profile.availability && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink">
              <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
              {profile.availability}
            </p>
          )}

          <p className="font-mono text-sm text-electric">Bonjour, je suis</p>
          <h1 className="mt-2 text-4xl font-extrabold leading-[1.1] tracking-tight text-night sm:text-5xl">
            {profile.firstName} <span className="text-electric">{profile.lastName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-ink">{profile.tagline}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#/projets"
              className="group inline-flex items-center gap-2 rounded-lg bg-night px-5 py-3 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-electric"
            >
              Découvrir mes projets
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            {profile.cv && (
              <a
                href={`${import.meta.env.BASE_URL}${profile.cv}`}
                download
                className="group inline-flex items-center gap-2 rounded-lg border border-night/15 bg-white px-5 py-3 text-sm font-semibold text-night transition-colors duration-200 hover:border-electric hover:text-electric"
              >
                <Download className="transition-transform duration-200 group-hover:translate-y-0.5" />
                Télécharger mon CV
              </a>
            )}
            <a
              href="#/contact"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-night underline-offset-4 transition-colors duration-200 hover:text-electric hover:underline"
            >
              Me contacter
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-muted">
            <Pin width={16} height={16} />
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={150} className="flex justify-center lg:col-span-5 lg:justify-end">
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}