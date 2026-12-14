import { HashRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import TechWatch from "./components/TechWatch";
import Contact from "./components/Contact";

// Remonte en haut de la page à chaque changement de page
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <a
        href="#contenu"
        onClick={(e) => { e.preventDefault(); document.getElementById("contenu")?.focus(); }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-night focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu" tabIndex={-1} className="min-h-screen pt-20 outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center">
      <p className="font-mono text-7xl font-bold text-electric">404</p>
      <h1 className="mt-4 text-2xl font-bold text-night">Cette page n'existe pas.</h1>
      <p className="mt-2 text-muted">L'adresse est peut-être mal saisie, ou la page a été déplacée.</p>
      <a
        href="#/"
        className="mt-8 inline-flex items-center rounded-lg bg-night px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-electric"
      >
        Retour à l'accueil
      </a>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Hero />} />
          <Route path="a-propos" element={<About />} />
          <Route path="formation" element={<Education />} />
          <Route path="competences" element={<Skills />} />
          <Route path="projets" element={<Projects />} />
          <Route path="experiences" element={<Experience />} />
          <Route path="veille" element={<TechWatch />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
