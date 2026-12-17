import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import { SectionMarker } from "./Section";

const interests = ["Réseaux", "Cybersécurité", "Hardware", "Développement web"];

const quick = [
  { label: "Formation", value: "BTS SIO, 1re année" },
  { label: "École", value: "IRIS, Paris 17e" },
  { label: "Prochain stage", value: "24 mai au 25 juin 2027" },
  { label: "Ville", value: "Levallois-Perret" },
];

const card = "rounded-xl border border-line dark:border-slate-700 bg-white dark:bg-night-2";

export default function Hero() {
  return (
    <section id="accueil" aria-label="Accueil" className="hero-bg bg-paper dark:bg-night pb-16 pt-14 md:pb-20 md:pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionMarker id="accueil" />
        <Reveal className="mt-6 w-full">
          <p className="mb-3 text-sm font-medium text-muted dark:text-slate-300">BTS SIO · 1re année · IRIS, Paris 17e</p>
          <h1 className="text-5xl font-bold leading-tight tracking-tight text-night dark:text-paper sm:text-6xl">Bonjour, je suis {profile.firstName} {profile.lastName}.</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink dark:text-paper">Je suis étudiant en BTS SIO en formation initiale. Si une entreprise souhaite me prendre en alternance, le rythme est de trois jours en entreprise et deux jours à l’école.</p>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted dark:text-slate-300">Après un bac professionnel Cybersécurité, Informatique et Réseaux, je poursuis ma formation à l’IRIS. Je m’intéresse aux réseaux, à la cybersécurité, au matériel et au développement web.</p>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted dark:text-slate-300">J’habite à Levallois-Perret. Mon anglais est scolaire et je comprends partiellement le chinois.</p>
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink dark:text-paper" aria-label="Centres d’intérêt">{interests.map((interest, index) => <span key={interest}>{index > 0 && <span className="mr-4 text-muted" aria-hidden="true">·</span>}{interest}</span>)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#/projets" className="inline-flex items-center rounded-md bg-night px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-electric">Voir mes projets</a>
            <a href="#/cv" className="inline-flex items-center rounded-md border border-line dark:border-slate-700 px-5 py-3 text-sm font-semibold text-night dark:text-paper transition-colors hover:border-electric hover:text-electric">Consulter mon CV</a>
            <a href="#/contact" className="inline-flex items-center rounded-md border border-line dark:border-slate-700 px-5 py-3 text-sm font-semibold text-night dark:text-paper transition-colors hover:border-electric hover:text-electric">Me contacter</a>
          </div>
          <p className="mt-6 flex gap-5 text-sm"><a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-muted underline underline-offset-4 hover:text-electric">GitHub<span className="sr-only"> (nouvel onglet)</span></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted underline underline-offset-4 hover:text-electric">LinkedIn<span className="sr-only"> (nouvel onglet)</span></a></p>
        </Reveal>

        <Reveal delay={100} className="mt-12">
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {quick.map((q) => (
              <div key={q.label} className={`${card} p-5`}>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted dark:text-slate-300">{q.label}</dt>
                <dd className="mt-2 font-semibold text-night dark:text-paper">{q.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
