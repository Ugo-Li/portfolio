import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navLinks, profile } from "../data/portfolio";
const modes = ["light", "dark", "system"];
const modeLabels = { light: "Clair", dark: "Sombre", system: "Système" };
function ThemeControl() {
 const [mode, setMode] = useState(() => { try { return localStorage.getItem("theme") || "system"; } catch { return "system"; } });
 useEffect(() => { const apply = () => { const dark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches); document.documentElement.classList.toggle("dark", dark); }; apply(); const media = window.matchMedia("(prefers-color-scheme: dark)"); if (mode !== "system") return undefined; media.addEventListener("change", apply); return () => media.removeEventListener("change", apply); }, [mode]);
 const cycle = () => { const next = modes[(modes.indexOf(mode) + 1) % modes.length]; setMode(next); try { localStorage.setItem("theme", next); } catch {} };
 return <button onClick={cycle} className="rounded-md border border-line dark:border-slate-700 px-3 py-2 text-xs font-semibold text-ink dark:text-paper hover:border-electric hover:text-electric" aria-label={`Thème actuel : ${modeLabels[mode]}. Changer le thème`}>◐ <span className="hidden xl:inline">{modeLabels[mode]}</span></button>;
}
const path = (id) => (id === "accueil" ? "/" : `/${id}`);
export default function Navbar() {
 const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false); const { pathname } = useLocation();
 useEffect(() => setOpen(false), [pathname]);
 useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 8); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
 const linkClass = ({ isActive }) => `rounded-md px-3 py-2 text-sm transition-colors duration-200 ${isActive ? "bg-electric/10 dark:bg-electric/20 font-semibold text-electric" : "text-ink dark:text-paper hover:bg-night/5 dark:hover:bg-white/10 hover:text-electric"}`;
 return <header className={`fixed inset-x-0 top-0 z-50 border-b bg-paper/85 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "border-line dark:border-slate-700 shadow-[0_8px_30px_-18px_rgba(14,26,47,0.35)]" : "border-transparent"}`}>
  <nav aria-label="Navigation principale" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
   <NavLink to="/" className="flex items-center gap-2.5 font-bold text-night dark:text-paper"><span className="grid h-8 w-8 place-items-center rounded-lg bg-night font-mono text-xs text-paper" aria-hidden="true">&gt;_</span><span>{profile.firstName} <span className="text-gradient">{profile.lastName}</span></span></NavLink>
   <ul className="hidden gap-1 lg:flex">{navLinks.map((l) => <li key={l.id}><NavLink to={path(l.id)} end className={linkClass}>{l.label}</NavLink></li>)}</ul>
   <div className="flex items-center gap-2"><ThemeControl /><button type="button" className="rounded-md p-2 text-night dark:text-paper lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="menu-mobile"><span className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${open ? "translate-y-2 rotate-45" : ""}`} /><span className={`my-1.5 block h-0.5 w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} /><span className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`} /></button></div>
  </nav>
  {open && <ul id="menu-mobile" className="flex flex-col gap-1 border-t border-line dark:border-slate-700 bg-paper dark:bg-night px-5 py-3 sm:px-8 lg:hidden">{navLinks.map((l) => <li key={l.id}><NavLink to={path(l.id)} end className={(s) => `block ${linkClass(s)}`}>{l.label}</NavLink></li>)}</ul>}
 </header>;
}
