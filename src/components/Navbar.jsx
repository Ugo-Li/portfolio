import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navLinks, profile } from "../data/portfolio";

const path = (id) => (id === "accueil" ? "/" : `/${id}`);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
  setOpen(false); // ferme le menu mobile après un clic
  }, [pathname]);

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm transition-colors ${
      isActive ? "bg-blue-600/10 text-blue-600 font-medium" : "hover:text-blue-600"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#f8f7f4]/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <NavLink to="/" className="font-semibold">
          {profile.firstName} <span className="text-blue-600">{profile.lastName}</span>
        </NavLink>

        <ul className="hidden gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <NavLink to={path(l.id)} end className={linkClass}>{l.label}</NavLink>
            </li>
          ))}
        </ul>

        <button
          className="lg:hidden rounded-md p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          <span className="block h-0.5 w-6 bg-current mb-1.5" />
          <span className="block h-0.5 w-6 bg-current mb-1.5" />
          <span className="block h-0.5 w-6 bg-current" />
        </button>
      </nav>

      {open && (
        <ul className="lg:hidden border-t border-black/5 px-6 py-3 flex flex-col gap-1">
          {navLinks.map((l) => (
            <li key={l.id}>
              <NavLink to={path(l.id)} end className={linkClass}>{l.label}</NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}