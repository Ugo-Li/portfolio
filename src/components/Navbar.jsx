import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navLinks, profile } from "../data/portfolio";

const path = (id) => (id === "accueil" ? "/" : `/${id}`);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]); // ferme le menu mobile après un clic

  // Ajoute une ombre légère dès que la page défile
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
      isActive
        ? "bg-electric/10 font-semibold text-electric"
        : "text-ink hover:bg-night/5 hover:text-electric"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-paper/85 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "border-line shadow-[0_8px_30px_-18px_rgba(14,26,47,0.35)]" : "border-transparent"
      }`}
    >
      <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <NavLink to="/" className="flex items-center gap-2.5 font-bold text-night">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-night font-mono text-xs text-paper" aria-hidden="true">
            &gt;_
          </span>
          <span>
            {profile.firstName} <span className="text-electric">{profile.lastName}</span>
          </span>
        </NavLink>

        <ul className="hidden gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <NavLink to={path(l.id)} end className={linkClass}>{l.label}</NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-md p-2 text-night lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          <span className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`my-1.5 block h-0.5 w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <ul id="menu-mobile" className="flex flex-col gap-1 border-t border-line bg-paper px-5 py-3 sm:px-8 lg:hidden">
          {navLinks.map((l) => (
            <li key={l.id}>
              <NavLink to={path(l.id)} end className={(s) => `block ${linkClass(s)}`}>{l.label}</NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
