import { profile, experiences, projects } from "../data/portfolio";

const PHONE = "07 82 89 11 55";
const skills = [
  ["Réseaux", "câblage, adressage IP, Packet Tracer"],
  ["Systèmes", "Windows, Linux (Debian), VirtualBox, VMware"],
  ["Développement", "PHP, Python, C++, HTML"],
  ["Données et outils", "SQL, MySQL, phpMyAdmin, Git, VS Code, WampServer, Arduino"],
];
export default function CV() {
  const done = experiences.items.filter((e) => !e.upcoming);
  const photo = `${import.meta.env.BASE_URL}photo.jpg`;
  return <div className="cv-page-wrap">
    <div className="cv-toolbar no-print"><a href="#/" className="cv-btn cv-btn-ghost">← Retour au portfolio</a><button type="button" className="cv-btn" onClick={() => window.print()}>Imprimer / Enregistrer en PDF</button></div>
    <article className="cv-sheet" id="cv-sheet">
      <header className="cv-header">
        <div>
          <h1>{profile.firstName} {profile.lastName}</h1>
          <p className="cv-role">Étudiant en BTS SIO, 1re année · IRIS Paris</p>
          <p className="cv-lines">{PHONE} · {profile.email}<br />{profile.location}<br />github.com/Ugo-Li · linkedin.com/in/ugo-li-84778335b<br />ugo-li.github.io/portfolio</p>
        </div>
        <img src={photo} alt={`Portrait de ${profile.firstName} ${profile.lastName}`} className="cv-photo" onError={(e) => { e.currentTarget.style.display = "none"; }} />
      </header>

      <section className="cv-block"><h2>Profil</h2><p>Je suis en première année de BTS SIO à l’IRIS, après un bac pro CIEL. Je m’intéresse aux réseaux, à la cybersécurité et au matériel, et je me sens plutôt orienté vers l’option SISR, sans avoir encore choisi. Je cherche un stage pour mettre en pratique ce que j’apprends.</p></section>

      <section className="cv-block"><h2>Formation</h2><ul className="cv-list">
        <li><p className="cv-row"><strong>BTS SIO, 1re année</strong><span>2026 – 2028</span></p><p className="cv-sub">IRIS, école supérieure d’informatique, Paris</p></li>
        <li><p className="cv-row"><strong>Bac pro CIEL, mention assez bien</strong><span>2023 – 2026</span></p><p className="cv-sub">IRIS, école supérieure d’informatique, Paris</p></li>
        <li><p className="cv-row"><strong>Brevet des collèges, mention bien</strong><span>2023</span></p><p className="cv-sub">Collège Jacques Decour</p></li>
      </ul></section>

      <section className="cv-block"><h2>Stages</h2><ul className="cv-list">{done.map((e) => <li key={e.id}><p className="cv-row"><strong>{e.company}{e.location ? `, ${e.location}` : ""}</strong><span>{e.start.slice(-4)}</span></p><p className="cv-sub">{e.title} ({e.duration})</p><p className="cv-detail">{e.missions[0]}</p></li>)}</ul></section>

      <section className="cv-block"><h2>Compétences</h2><ul className="cv-skills">{skills.map(([t, d]) => <li key={t}><strong>{t} :</strong> {d}</li>)}</ul></section>

      <section className="cv-block"><h2>Projets</h2><ul className="cv-skills">{projects.items.map((p) => <li key={p.id}><strong>{p.name} :</strong> {p.tech.join(", ")}</li>)}</ul></section>

      <section className="cv-block"><h2>Langues et centres d’intérêt</h2><ul className="cv-skills"><li><strong>Langues :</strong> français (langue maternelle), anglais (scolaire, je me débrouille), chinois (je comprends en partie)</li><li><strong>Intérêts :</strong> montage de PC et hardware, réseaux, cybersécurité, jeux vidéo</li></ul></section>
    </article>
  </div>;
}
