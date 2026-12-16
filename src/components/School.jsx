import { education, profile } from "../data/portfolio";
import Reveal from "./Reveal";
import Section from "./Section";

const domains = [
  { icon: "💻", title: "Informatique", text: "Spécialité de l’école" },
  { icon: "🔒", title: "Cybersécurité", text: "Protection des systèmes" },
  { icon: "🌐", title: "Développement", text: "Solutions numériques" },
  { icon: "🎓", title: "Bac au Mastère", text: "Plusieurs niveaux" },
];

const strengths = [
  "Formations spécialisées en informatique",
  "Projets pratiques et professionnalisation",
  "Possibilité de suivre certaines formations en alternance",
  "Intervenants issus du secteur professionnel",
];

const formations = [
  { level: "BTS", title: "BTS SIO SLAM", text: "Développement d’applications, programmation et bases de données.", items: ["Développement logiciel", "Programmation web", "Bases de données"] },
  { level: "BTS", title: "BTS SIO SISR", text: "Administration des systèmes, des réseaux et des infrastructures.", items: ["Administration systèmes", "Gestion des réseaux", "Sécurité informatique"] },
  { level: "Bac Pro", title: "Bac Pro CIEL", text: "Informatique, réseaux, électronique et cybersécurité.", items: ["Cybersécurité", "Réseaux informatiques", "Maintenance"] },
  { level: "Bachelor", title: "Développement Web", text: "Conception et développement d’applications web modernes.", items: ["HTML, CSS et JavaScript", "PHP et bases de données", "Applications web"] },
  { level: "Bachelor", title: "Systèmes et DevOps", text: "Infrastructures, automatisation, virtualisation et cloud.", items: ["Linux et Windows", "Virtualisation", "Cloud et DevOps"] },
  { level: "Mastère", title: "Expert IT et cybersécurité", text: "Sécurité des infrastructures, systèmes et réseaux.", items: ["Audit de sécurité", "Protection des infrastructures", "Gestion des risques IT"] },
];

const VIDEO_ID = "yhCh6bdtHec";

const card = "rounded-xl border border-line dark:border-slate-700 bg-white dark:bg-night-2";
const tag = "inline-block rounded-full bg-lilac px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-wider text-electric";

export default function School() {
  const { bts } = education;
  return (
    <Section id="ecole" index={10} label="École" title="Mon école : IRIS Paris" intro="Présentation de mon école, des formations proposées et de l’organisation de mon alternance." tone="paper">
      {/* Présentation */}
      <div className="grid gap-5 md:grid-cols-5">
        <Reveal className={`${card} p-7 md:col-span-3`}>
          <span className={tag}>Notre établissement</span>
          <h3 className="mt-4 text-3xl font-extrabold leading-tight text-night">Bienvenue à <span className="text-electric">l’école IRIS</span> Paris 17e</h3>
          <p className="mt-4 leading-relaxed text-muted">IRIS est une école supérieure privée spécialisée dans les métiers de l’informatique, du numérique, du développement et de la cybersécurité. Un environnement tourné vers l’innovation, la pratique et la professionnalisation.</p>
          <p className="mt-3 leading-relaxed text-muted">La pédagogie met l’accent sur la pratique, les projets concrets et la proximité avec le monde professionnel.</p>
          <p className="mt-5 text-sm font-medium text-ink">📍 6-8 Impasse des 2 Cousins, 75017 Paris</p>
        </Reveal>
        <Reveal delay={100} className={`${card} p-7 md:col-span-2`}>
          <span className={tag}>Ma formation</span>
          <h3 className="mt-4 text-xl font-bold text-night">{bts.school}</h3>
          <p className="mt-2 font-semibold text-ink">{bts.title}</p>
          <p className="mt-1 text-sm text-muted">{bts.level} · {bts.years}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{bts.description}</p>
        </Reveal>
      </div>

      {/* Vidéo */}
      <Reveal className={`${card} mt-5 p-7`}>
        <span className={tag}>Visite du campus</span>
        <h3 className="mt-4 text-2xl font-bold text-night">Découvrez l’IRIS en vidéo</h3>
        <p className="mt-2 text-sm text-muted">Découvrez le campus, les espaces de travail et l’environnement étudiant de l’école.</p>
        <div className="mt-5 aspect-video w-full overflow-hidden rounded-lg border border-line dark:border-slate-700 bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
            title="Visite des locaux de l’école IRIS Paris"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="mt-3 text-xs text-muted">
          Vidéo de présentation du campus IRIS Paris.{" "}
          <a className="font-semibold text-electric underline" href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} target="_blank" rel="noopener noreferrer">Voir sur YouTube</a>
        </p>
      </Reveal>

      {/* Domaines */}
      <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
        {domains.map((d, i) => (
          <Reveal as="li" key={d.title} delay={i * 60} className={`${card} card-lift p-5 text-center`}>
            <span className="text-2xl" aria-hidden="true">{d.icon}</span>
            <p className="mt-2 font-bold text-night">{d.title}</p>
            <p className="text-xs text-muted">{d.text}</p>
          </Reveal>
        ))}
      </ul>

      {/* Points forts */}
      <Reveal className={`${card} mt-5 p-7`}>
        <span className={tag}>À propos de l’IRIS</span>
        <h3 className="mt-4 text-2xl font-bold text-night">Une école spécialisée dans les métiers de l’informatique</h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {strengths.map((s) => (
            <li key={s} className="flex items-center gap-3 rounded-lg border border-line dark:border-slate-700 px-4 py-3 text-sm text-ink">
              <span className="text-electric" aria-hidden="true">✓</span>{s}
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Formations */}
      <div className="mt-12 text-center">
        <span className={tag}>Nos domaines</span>
        <h3 className="mt-3 text-2xl font-bold text-night">Les formations proposées à l’IRIS</h3>
        <p className="mt-2 text-sm text-muted">Des parcours orientés vers les métiers de l’informatique et des nouvelles technologies.</p>
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {formations.map((f, i) => (
          <Reveal as="li" key={f.title} delay={i * 60} className={`${card} card-lift flex flex-col p-6`}>
            <span className={`${tag} self-start`}>{f.level}</span>
            <p className="mt-3 font-bold text-night">{f.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            <ul className="mt-4 space-y-1 border-t border-line dark:border-slate-700 pt-4 text-sm text-ink">
              {f.items.map((it) => <li key={it}><span className="text-electric">✓</span> {it}</li>)}
            </ul>
          </Reveal>
        ))}
      </ul>

      {/* Rythme */}
      <Reveal className="mt-12 rounded-xl bg-[#0e1a2f] p-7 text-white">
        <span className="font-mono text-xs uppercase tracking-wider text-violet">Rythme d’alternance</span>
        <p className="mt-4 text-3xl font-extrabold leading-tight text-white">{profile.alternanceRhythm}</p>
        <div className="mt-6 flex gap-2" aria-hidden="true">
          {["Entreprise", "Entreprise", "Entreprise", "École", "École"].map((day, i) => (
            <span key={i} className={`grid h-12 flex-1 place-items-center rounded-md font-mono text-[0.7rem] text-white ${i < 3 ? "bg-[#2f5bea]" : "bg-white/15"}`}>{day}</span>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/70">Une semaine type, selon l’organisation convenue.</p>
      </Reveal>
    </Section>
  );
}
