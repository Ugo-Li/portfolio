import { profile } from "../data/portfolio";
import { ArrowUp } from "./Icons";

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  return (
    <footer className="border-t border-line dark:border-slate-700 bg-paper dark:bg-night">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted dark:text-slate-300 sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName} · Conçu et développé avec React & Tailwind CSS
        </p>
        <button
          type="button"
          onClick={toTop}
          className="group inline-flex items-center gap-1.5 font-medium text-night dark:text-paper hover:text-electric"
        >
          Haut de page
          <ArrowUp width={16} height={16} className="transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
