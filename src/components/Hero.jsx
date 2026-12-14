import { education, experiences, profile, projects, skills } from "../data/portfolio";
import { ArrowRight, Download } from "./Icons";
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
      className="w-full max-w-md rounded-xl border border-night-2 bg-night shadow-[0_30px_70px_-30px_rgba(14,26,47,0.7)] ring-1 ring-white/5"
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

// Chiffres clés, calculés à partir des données du portfolio
const stats = [
  { value: projects.items.length, label: "projets réalisés", href: "#/projets" },
  { value: experiences.items.filter((e) => !e.upcoming).length, label: "stages effectués", href: "#/experiences" },
  { value: profile.languages.length, label: "langues parlées", href: "#/a-propos" },
];

export default function Hero() {
  return (
    <section id="accueil" aria-label="Accueil" className="hero-bg bg-paper pb-20 pt-14 md:pb-28 md:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          {profile.availability && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              {profile.availability}
            </p>
          )}

          <p className="font-mono text-sm text-electric">Bonjour, je suis</p>
          <h1 className="mt-2 text-5xl font-extrabold leading-[1.05] tracking-tight text-night sm:text-6xl">
            {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-ink">{profile.tagline}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#/projets"
              className="group inline-flex items-center gap-2 rounded-lg bg-night px-5 py-3 text-sm font-semibold text-paper shadow-[0_12px_30px_-14px_rgba(14,26,47,0.7)] transition-colors duration-200 hover:bg-electric"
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
              className="inline-flex items-center gap-2 rounded-lg border border-night/15 bg-white/70 px-5 py-3 text-sm font-semibold text-night transition-colors duration-200 hover:border-electric hover:text-electric"
            >
              Me contacter
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="flex justify-center lg:col-span-5 lg:justify-end">
          <Terminal />
        </Reveal>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-5 sm:px-8 md:mt-24">
        <ul className="grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={200 + i * 80}>
              <a
                href={s.href}
                className="card-lift group flex items-center justify-between rounded-xl border border-line bg-white/80 p-5 backdrop-blur-sm"
              >
                <span>
                  <span className="block text-3xl font-extrabold tracking-tight text-night">{s.value}</span>
                  <span className="mt-1 block text-sm text-muted">{s.label}</span>
                </span>
                <ArrowRight className="text-muted transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-electric" />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
