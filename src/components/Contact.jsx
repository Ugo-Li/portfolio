import { useState } from "react";
import { profile } from "../data/portfolio";
import { Check, Github, Linkedin, Mail } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const empty = { name: "", email: "", subject: "", message: "" };

function Field({ id, label, error, textarea, ...props }) {
  const Comp = textarea ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <Comp
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-erreur` : undefined}
        className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition-[border-color,box-shadow] focus:outline-none focus:ring-4 ${
          error
            ? "border-coral focus:ring-coral/15"
            : "border-line focus:border-electric focus:ring-electric/10"
        } ${textarea ? "min-h-36 resize-y" : ""}`}
        {...props}
      />
      {error && (
        <p id={`${id}-erreur`} className="mt-1.5 text-xs text-coral">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | mailto
  const [copied, setCopied] = useState(false);

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined });
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Merci d'indiquer votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = "Adresse e-mail invalide.";
    if (form.message.trim().length < 10) err.message = "Votre message doit faire au moins 10 caractères.";
    return err;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;

    // Envoi via Formspree si un identifiant est configuré
    if (profile.formspreeId) {
      setStatus("sending");
      try {
        const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error();
        setStatus("success");
        setForm(empty);
      } catch {
        setStatus("error");
      }
      return;
    }

    // Sinon : ouverture du client mail de l'utilisateur
    const subject = encodeURIComponent(form.subject || "Contact depuis le portfolio");
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible : on ignore */
    }
  };

  const links = [
    { label: "GitHub", href: profile.github, icon: Github, text: profile.github.replace(/^https?:\/\/(www\.)?/, "") },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, text: profile.linkedin.replace(/^https?:\/\/(www\.)?/, "") },
  ];

  return (
    <Section
      id="contact"
      index={7}
      label="Contact"
      title="Travaillons ensemble"
      intro="Une proposition de stage, d'alternance, ou simplement une question ? Je réponds rapidement."
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
              <Mail width={16} height={16} /> E-mail
            </p>
            <a href={`mailto:${profile.email}`} className="link-underline mt-2 inline-block break-all font-semibold text-night">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-3 flex items-center gap-1.5 font-mono text-xs text-electric hover:text-electric-dark"
            >
              {copied ? (<><Check width={14} height={14} /> Copié</>) : "Copier l'adresse"}
            </button>
            <span className="sr-only" aria-live="polite">{copied ? "Adresse copiée" : ""}</span>
          </div>

          {links.map(({ label, href, icon: Icon, text }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-line bg-white p-5 transition-colors hover:border-electric/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-night text-paper transition-colors group-hover:bg-electric">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-night">{label}</span>
                <span className="block truncate font-mono text-xs text-muted">{text}</span>
              </span>
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <form onSubmit={onSubmit} noValidate className="rounded-xl border border-line bg-paper p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Nom" autoComplete="name" value={form.name} onChange={update} error={errors.name} placeholder="Jeanne Martin" />
              <Field id="email" label="E-mail" type="email" autoComplete="email" value={form.email} onChange={update} error={errors.email} placeholder="jeanne@entreprise.fr" />
            </div>
            <div className="mt-5">
              <Field id="subject" label="Objet (facultatif)" value={form.subject} onChange={update} placeholder="Proposition de stage" />
            </div>
            <div className="mt-5">
              <Field id="message" label="Message" textarea value={form.message} onChange={update} error={errors.message} placeholder="Bonjour…" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-lg bg-night px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-electric disabled:cursor-wait disabled:opacity-60"
              >
                {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
              </button>

              <p aria-live="polite" className="text-sm">
                {status === "success" && <span className="text-mint">Message envoyé, merci !</span>}
                {status === "error" && <span className="text-coral">Erreur d'envoi. Écrivez-moi directement par e-mail.</span>}
                {status === "mailto" && <span className="text-muted">Votre messagerie s'est ouverte avec le message prérempli.</span>}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}