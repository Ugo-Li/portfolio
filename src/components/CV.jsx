import { profile, experiences, projects } from "../data/portfolio";

const PHONE = "07 82 89 11 55";

const skills = [
  ["Réseaux", "Câblage, adressage IP, Packet Tracer"],
  ["Systèmes", "Windows, Linux (Debian), VirtualBox, VMware"],
  ["Développement", "PHP, Python, C++, HTML"],
  ["Bases de données", "SQL, MySQL, phpMyAdmin"],
  ["Outils", "Git, VS Code, WampServer, Arduino"],
];

const languages = [
  ["Français", "langue maternelle"],
  ["Anglais", "scolaire, je me débrouille"],
  ["Chinois", "je comprends en partie"],
];

const interests = ["Montage de PC et hardware", "Réseaux", "Cybersécurité", "Jeux vidéo"];

const school = "IRIS, école supérieure d’informatique, Paris";

// "Stage — développement web" devient "Développement web"
const shortTitle = (title) => {
  const text = title.replace(/^Stage — /, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
};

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
        <header className="cv-header">
          <img src={photo} alt={`Portrait de ${profile.firstName} ${profile.lastName}`} className="cv-photo" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          <div>
            <h1>{profile.firstName} {profile.lastName}</h1>
            <p className="cv-role">Étudiant en 1re année de BTS SIO</p>
            <p className="cv-search">Je cherche un stage du 24 mai au 25 juin 2027</p>
          </div>
        </header>

        <div className="cv-body">
          <div className="cv-main">
            <section className="cv-block">
              <h2>Profil</h2>
              <p>Je suis en première année de BTS SIO à l’IRIS, après un bac pro CIEL. Je m’intéresse aux réseaux, à la cybersécurité et au matériel. Je me sens plutôt orienté vers l’option SISR, sans avoir encore choisi. Je cherche un stage pour mettre en pratique ce que j’apprends.</p>
            </section>

            <section className="cv-block">
              <h2>Formation</h2>
              <ul className="cv-list">
                <li>
                  <p className="cv-row"><strong>BTS SIO, 1re année (en cours)</strong><span>Depuis 2026</span></p>
                  <p className="cv-sub">{school}</p>
                  <p className="cv-detail">Formation initiale, diplôme prévu en 2028</p>
                </li>
                <li>
                  <p className="cv-row"><strong>Bac pro CIEL, mention assez bien</strong><span>2023 – 2026</span></p>
                  <p className="cv-sub">{school}</p>
                </li>
                <li>
                  <p className="cv-row"><strong>Brevet des collèges, mention bien</strong><span>2023</span></p>
                  <p className="cv-sub">Collège Jacques Decour</p>
                </li>
              </ul>
            </section>

            <section className="cv-block">
              <h2>Stages</h2>
              <ul className="cv-list">
                {done.map((e) => (
                  <li key={e.id}>
                    <p className="cv-row"><strong>{shortTitle(e.title)}</strong><span>{e.start.slice(-4)}, {e.duration}</span></p>
                    <p className="cv-sub">{e.company}{e.location ? `, ${e.location}` : ""}</p>
                    <ul className="cv-missions">{e.missions.slice(0, 2).map((m) => <li key={m}>{m}</li>)}</ul>
                  </li>
                ))}
              </ul>
            </section>

            <section className="cv-block">
              <h2>Projets</h2>
              <ul className="cv-list">
                {projects.items.map((p) => (
                  <li key={p.id}><p><strong>{p.name}</strong></p><p className="cv-sub">{p.tech.join(", ")}</p></li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="cv-side">
            <section className="cv-block">
              <h2>Contact</h2>
              <ul className="cv-facts">
                <li><strong>Téléphone</strong><a href="tel:+33782891155">{PHONE}</a></li>
                <li><strong>E-mail</strong><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                <li><strong>Ville</strong>{profile.location}</li>
                <li><strong>Portfolio</strong><a href="https://ugo-li.github.io/portfolio/">ugo-li.github.io/portfolio</a></li>
                <li><strong>GitHub</strong><a href={profile.github}>github.com/Ugo-Li</a></li>
                <li><strong>LinkedIn</strong><a href={profile.linkedin}>in/ugo-li-84778335b</a></li>
              </ul>
            </section>

            <section className="cv-block">
              <h2>Compétences</h2>
              <ul className="cv-facts">{skills.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}</ul>
            </section>

            <section className="cv-block">
              <h2>Langues</h2>
              <ul className="cv-facts">{languages.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}</ul>
            </section>

            <section className="cv-block">
              <h2>Centres d’intérêt</h2>
              <ul className="cv-facts cv-facts-tight">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
