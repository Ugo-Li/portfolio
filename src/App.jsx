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
      <Navbar />
      <main className="min-h-screen pt-20">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <p className="font-mono text-sm opacity-60">erreur 404</p>
      <h1 className="mt-2 text-2xl font-semibold">Cette page n'existe pas.</h1>
      <a href="#/" className="mt-6 inline-block underline">Retour à l'accueil</a>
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