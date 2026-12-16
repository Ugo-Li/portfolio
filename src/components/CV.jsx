import { profile, experiences, projects } from "../data/portfolio";

const PHONE = "07 82 89 11 55";

const skillGroups = [
  { title: "Réseaux", items: ["Câblage réseau", "Adressage IP", "Cisco Packet Tracer"] },
  { title: "Systèmes", items: ["Windows", "Linux (Debian)", "VirtualBox", "VMware"] },
  { title: "Développement", items: ["PHP", "Python", "C++", "HTML"] },
  { title: "Bases de données", items: ["SQL", "MySQL", "phpMyAdmin"] },
  { title: "Outils", items: ["Git / GitHub", "VS Code", "WampServer", "Arduino"] },
];

function Block({ title, children }) {
  return (
    <section className="cv-block">
      <h2 className="cv-title">{title}</h2>
      {children}
    </section>
  );
}

function SideBlock({ title, children }) {
  return (
    <section className="cv-side-block">
      <h2 className="cv-side-title">{title}</h2>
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
      <article className="cv-sheet" id="cv-sheet">
        <aside className="cv-side">
          <img src={photo} alt={`Portrait de ${profile.firstName} ${profile.lastName}`} className="cv-photo" onError={(e) => { e.currentTarget.style.display = "none"; }} />

          <SideBlock title="Contact">
            <ul className="cv-contact">
              <li><span>Tél.</span>{PHONE}</li>
              <li><span>E-mail</span>{profile.email}</li>
              <li><span>Adresse</span>{profile.location}</li>
              <li><span>GitHub</span>github.com/Ugo-Li</li>
              <li><span>LinkedIn</span>linkedin.com/in/ugo-li-84778335b</li>
              <li><span>Portfolio</span>ugo-li.github.io/portfolio</li>
            </ul>
          </SideBlock>

          <SideBlock title="Compétences">
            {skillGroups.map((g) => (
              <div key={g.title} className="cv-skill-group">
                <p className="cv-skill-title">{g.title}</p>
                <div className="cv-chips">
                  {g.items.map((i) => <span key={i} className="cv-chip">{i}</span>)}
                </div>
              </div>
            ))}
          </SideBlock>

          <SideBlock title="Langues">
            <ul className="cv-side-list">
              <li>Français <em>Langue maternelle</em></li>
              <li>Anglais <em>Niveau scolaire, je me débrouille</em></li>
              <li>Chinois <em>Compréhension partielle</em></li>
            </ul>
          </SideBlock>

          <SideBlock title="Centres d'intérêt">
            <ul className="cv-side-list">
              <li>Hardware et montage de PC</li>
              <li>Réseaux</li>
              <li>Cybersécurité</li>
              <li>Intelligence artificielle</li>
              <li>Jeux vidéo</li>
            </ul>
          </SideBlock>
        </aside>

        <div className="cv-main">
          <header className="cv-header">
            <h1>{profile.firstName} <span className="cv-name-grad">{profile.lastName}</span></h1>
            <p className="cv-role">Étudiant en BTS SIO — 1re année</p>
            <p className="cv-rhythm">Recherche une alternance · {profile.alternanceRhythm}</p>
          </header>

          <Block title="Profil">
            <p>
              Étudiant en 1re année de BTS SIO à l'IRIS (Paris 17e), titulaire d'un bac pro CIEL (Cybersécurité, Informatique et Réseaux, Électronique). Je découvre le développement et les réseaux avant de choisir mon option. Passionné de hardware et d'informatique, je recherche une alternance pour progresser en entreprise.
            </p>
          </Block>

          <Block title="Formation">
            <ul className="cv-timeline">
              <li>
                <p className="cv-row"><strong>BTS SIO — 1re année</strong><span className="cv-date">2026 — 2028</span></p>
                <p className="cv-sub">IRIS, École supérieure d'informatique, Paris</p>
              </li>
              <li>
                <p className="cv-row"><strong>Bac pro CIEL, mention assez bien</strong><span className="cv-date">2023 — 2026</span></p>
                <p className="cv-sub">IRIS, École supérieure d'informatique, Paris</p>
              </li>
              <li>
                <p className="cv-row"><strong>Diplôme national du brevet, mention bien</strong><span className="cv-date">2023</span></p>
                <p className="cv-sub">Collège Jacques Decour</p>
              </li>
            </ul>
          </Block>

          <Block title="Expériences professionnelles">
            <ul className="cv-timeline">
              {done.map((e) => (
                <li key={e.id}>
                  <p className="cv-row"><strong>{e.company}</strong><span className="cv-date">{e.start} → {e.end}</span></p>
                  <p className="cv-sub">{e.title}</p>
                  <ul className="cv-list">{e.missions.map((m) => <li key={m}>{m}</li>)}</ul>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Projets">
            <ul className="cv-timeline">
              {projects.items.map((p) => (
                <li key={p.id}>
                  <p className="cv-row"><strong>{p.name}</strong></p>
                  <p className="cv-sub">{p.tech.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </article>
    </div>
  );
}
