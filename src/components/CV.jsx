import { profile, about, education, experiences, skills, projects } from "../data/portfolio";

const PHONE = "07 82 89 11 55";

function Block({ title, children }) {
  return (
    <section className="cv-block">
      <h2 className="cv-title">{title}</h2>
      {children}
    </section>
  );
}

export default function CV() {
  const done = experiences.items.filter((e) => !e.upcoming);
  const photo = `${import.meta.env.BASE_URL}photo.jpg`;
  return (
    <div className="cv-page-wrap">
      <div className="cv-toolbar no-print">
        <a href="#/" className="cv-btn cv-btn-ghost">← Retour au portfolio</a>
        <button type="button" className="cv-btn" onClick={() => window.print()}>Imprimer / Enregistrer en PDF</button>
      </div>
      <article className="cv-sheet">
        <header className="cv-header">
          <img src={photo} alt="" className="cv-photo" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <div className="cv-head-text">
            <h1>{profile.firstName} {profile.lastName}</h1>
            <p className="cv-role">Étudiant en BTS SIO — option SISR · Recherche une alternance</p>
            <p className="cv-rhythm">Rythme : {profile.alternanceRhythm}</p>
          </div>
          <ul className="cv-contact">
            <li>{profile.location}</li>
            <li>{PHONE}</li>
            <li>{profile.email}</li>
            <li>github.com/Ugo-Li</li>
            <li>linkedin.com/in/ugo-li-84778335b</li>
            <li>ugo-li.github.io/portfolio</li>
          </ul>
        </header>

        <Block title="Profil">
          <p>
            Étudiant en 1re année de BTS SIO à l'IRIS (Paris 17e), titulaire d'un bac pro CIEL (Cybersécurité, Informatique et Réseaux, Électronique). Je m'oriente vers l'option SISR : réseaux, systèmes et sécurité. Passionné de hardware et d'infrastructure, je recherche une alternance pour progresser en entreprise.
          </p>
        </Block>

        <Block title="Formation">
          <ul className="cv-list">
            <li><strong>BTS SIO (option SISR visée)</strong> — IRIS, École supérieure d'informatique, Paris <span className="cv-date">2026 — 2028</span></li>
            <li><strong>Bac pro CIEL, mention assez bien</strong> — IRIS, Paris <span className="cv-date">2023 — 2026</span></li>
            <li><strong>Diplôme national du brevet, mention bien</strong> — Collège Jacques Decour <span className="cv-date">2023</span></li>
          </ul>
        </Block>

        <Block title="Expériences professionnelles">
          {done.map((e) => (
            <div key={e.id} className="cv-exp">
              <p className="cv-exp-head"><strong>{e.company}</strong> — {e.title} <span className="cv-date">{e.start} → {e.end}</span></p>
              <ul className="cv-list">{e.missions.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ))}
        </Block>

        <div className="cv-cols">
          <Block title="Compétences">
            <ul className="cv-list">
              <li><strong>Réseaux :</strong> câblage, adressage IP, Cisco Packet Tracer</li>
              <li><strong>Systèmes :</strong> Windows, Linux (Debian), VirtualBox, VMware</li>
              <li><strong>Développement :</strong> PHP, Python, C++, HTML</li>
              <li><strong>Bases de données :</strong> SQL, MySQL, phpMyAdmin</li>
              <li><strong>Outils :</strong> Git / GitHub, VS Code, WampServer, Arduino</li>
            </ul>
          </Block>
          <Block title="Projets">
            <ul className="cv-list">
              {projects.items.map((p) => <li key={p.id}><strong>{p.name}</strong> — {p.tech.join(", ")}</li>)}
            </ul>
            <h2 className="cv-title cv-title-sub">Langues</h2>
            <p>Français (langue maternelle) · Anglais · Chinois</p>
            <h2 className="cv-title cv-title-sub">Centres d'intérêt</h2>
            <p>Hardware et montage de PC · Réseaux · Cybersécurité · Intelligence artificielle · Jeux vidéo</p>
          </Block>
        </div>
      </article>
    </div>
  );
}
