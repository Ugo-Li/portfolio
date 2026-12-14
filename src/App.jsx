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
  const { pathname } = useLocation();
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-16">
        {/* La clé relance l'animation d'apparition à chaque changement de page */}
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <div className="hero-bg">
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <p className="font-mono text-sm text-electric">erreur 404</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-night">Cette page n'existe pas.</h1>
        <p className="mt-3 text-muted">Le lien est peut-être incorrect ou la page a été déplacée.</p>
        <a
          href="#/"
          className="mt-8 inline-flex items-center rounded-lg bg-night px-5 py-3 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-electric"
        >
          Retour à l'accueil
        </a>
      </div>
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
