import { useState } from "react";
import { profile } from "../data/portfolio";
import { Check, Github, Linkedin, Mail } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const card = "rounded-xl border border-line dark:border-slate-700 bg-white dark:bg-night-2";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} };
  const links = [
    { label: "GitHub", href: profile.github, icon: Github, text: profile.github.replace(/^https?:\/\/(www\.)?/, "") },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, text: profile.linkedin.replace(/^https?:\/\/(www\.)?/, "") },
  ];
  return (
    <Section id="contact" index={7} label="Contact" title="Me contacter" intro="Une proposition de stage, d'alternance, ou simplement une question ? Écrivez-moi directement par e-mail.">
      <div className="grid gap-5 lg:grid-cols-5">
        <Reveal className="space-y-4 lg:col-span-3">
          <div className={`${card} p-6`}>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted dark:text-slate-300"><Mail width={16} height={16} /> E-mail</p>
            <a href={`mailto:${profile.email}`} className="link-underline mt-2 inline-block break-all text-lg font-semibold text-night dark:text-paper">{profile.email}</a>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center rounded-md bg-night px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-electric">Écrire un e-mail</a>
              <button type="button" onClick={copyEmail} className="flex items-center gap-1.5 rounded-md border border-line dark:border-slate-700 px-4 py-2 font-mono text-xs text-electric hover:border-electric">{copied ? <><Check width={14} height={14} /> Copié</> : "Copier l'adresse"}</button>
            </div>
            <span className="sr-only" aria-live="polite">{copied ? "Adresse copiée" : ""}</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {links.map(({ label, href, icon: Icon, text }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`${card} group flex items-center gap-4 p-5 transition-colors hover:border-electric/40`}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-night text-paper transition-colors group-hover:bg-electric"><Icon /></span>
                <span className="min-w-0"><span className="block text-sm font-semibold text-night dark:text-paper">{label}</span><span className="block truncate font-mono text-xs text-muted dark:text-slate-300">{text}</span></span>
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100} className={`${card} p-6 lg:col-span-2`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-slate-300">En bref</p>
          <ul className="mt-4 space-y-4 text-sm text-ink dark:text-paper">
            <li><span className="block font-mono text-xs text-muted dark:text-slate-300">Ville</span>{profile.location}</li>
            <li><span className="block font-mono text-xs text-muted dark:text-slate-300">Études</span>BTS SIO 1re année, IRIS Paris 17e</li>
            <li><span className="block font-mono text-xs text-muted dark:text-slate-300">Je cherche</span>Un stage (24 mai au 25 juin 2027), ou une alternance si l'occasion se présente</li>
            <li><span className="block font-mono text-xs text-muted dark:text-slate-300">Réponse</span>Par e-mail, en général sous quelques jours</li>
          </ul>
          <a href="#/cv" className="mt-6 inline-flex items-center text-sm font-semibold text-electric underline underline-offset-4">Consulter mon CV</a>
        </Reveal>
      </div>
    </Section>
  );
}
