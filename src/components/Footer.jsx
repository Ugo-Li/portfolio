import { navLinks, profile } from "../data/portfolio";
import { ArrowUp, Github, Linkedin, Mail } from "./Icons";

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const link =
    "text-sm text-muted transition-colors hover:text-electric dark:text-slate-300 dark:hover:text-electric";
  const social =
    "grid h-10 w-10 place-items-center rounded-full border border-line text-night transition-colors hover:border-electric hover:text-electric dark:border-slate-700 dark:text-paper dark:hover:border-electric dark:hover:text-electric";

  return (
    <footer className="border-t border-line bg-paper dark:border-slate-700 dark:bg-night">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identité */}
          <div className="md:col-span-5">
            <p className="text-xl font-extrabold text-night dark:text-paper">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="mt-1 text-sm font-medium text-electric">{profile.role}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted dark:text-slate-300">
              {profile.availability}. Rythme d’alternance : {profile.alternanceRhythm}.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation du pied de page" className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-muted dark:text-slate-300">Navigation</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-wider text-muted dark:text-slate-300">Contact</p>
            <div className="mt-4 flex gap-3">
              <a href={`mailto:${profile.email}`} className={social} aria-label="Envoyer un e-mail">
                <Mail />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={social}
                aria-label="GitHub (nouvel onglet)"
              >
                <Github />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={social}
                aria-label="LinkedIn (nouvel onglet)"
              >
                <Linkedin />
              </a>
            </div>
            <p className="mt-4 break-all text-sm text-muted dark:text-slate-300">{profile.email}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-muted dark:border-slate-700 dark:text-slate-300 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName} · Conçu et développé avec React &amp;
            Tailwind CSS
          </p>
          <button
            type="button"
            onClick={toTop}
            className="group inline-flex items-center gap-1.5 font-medium text-night hover:text-electric dark:text-paper"
          >
            Haut de page
            <ArrowUp width={16} height={16} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
