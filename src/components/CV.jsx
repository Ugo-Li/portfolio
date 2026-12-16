import { profile, experiences, projects } from "../data/portfolio";

const PHONE = "07 82 89 11 55";
const skillGroups = [
  { title: "Réseaux", items: ["Câblage réseau", "Adressage IP", "Packet Tracer"] },
  { title: "Systèmes", items: ["Windows", "Linux / Debian", "VirtualBox", "VMware"] },
  { title: "Développement", items: ["PHP", "Python", "C++", "HTML"] },
  { title: "Données & outils", items: ["SQL / MySQL", "phpMyAdmin", "Git / GitHub", "VS Code", "WampServer", "Arduino"] },
];
function Block({ title, children }) { return <section className="cv-block"><h2 className="cv-title">{title}</h2>{children}</section>; }
function SideBlock({ title, children }) { return <section className="cv-side-block"><h2 className="cv-side-title">{title}</h2>{children}</section>; }
export default function CV() {
  const done = experiences.items.filter((e) => !e.upcoming);
  const photo = `${import.meta.env.BASE_URL}photo.jpg`;
  return <div className="cv-page-wrap">
    <div className="cv-toolbar no-print"><a href="#/" className="cv-btn cv-btn-ghost">← Retour au portfolio</a><button type="button" className="cv-btn" onClick={() => window.print()}>Imprimer / Enregistrer en PDF</button></div>
    <article className="cv-sheet" id="cv-sheet">
      <aside className="cv-side">
        <img src={photo} alt={`Portrait de ${profile.firstName} ${profile.lastName}`} className="cv-photo" onError={(e) => { e.currentTarget.style.display = "none"; }} />
        <SideBlock title="Contact"><ul className="cv-contact"><li><span>Téléphone</span>{PHONE}</li><li><span>E-mail</span>{profile.email}</li><li><span>Ville</span>{profile.location}</li><li><span>GitHub</span>github.com/Ugo-Li</li><li><span>LinkedIn</span>linkedin.com/in/ugo-li-84778335b</li><li><span>Portfolio</span>ugo-li.github.io/portfolio</li></ul></SideBlock>
        <SideBlock title="Compétences">{skillGroups.map((g) => <div key={g.title} className="cv-skill-group"><p className="cv-skill-title">{g.title}</p><div className="cv-chips">{g.items.map((i) => <span key={i} className="cv-chip">{i}</span>)}</div></div>)}</SideBlock>
        <SideBlock title="Langues"><ul className="cv-side-list"><li>Français <em>Langue maternelle</em></li><li>Anglais <em>Niveau scolaire, je me débrouille</em></li><li>Chinois <em>Compréhension partielle</em></li></ul></SideBlock>
        <SideBlock title="Centres d’intérêt"><ul className="cv-side-list"><li>Hardware & montage PC</li><li>Réseaux et cybersécurité</li><li>Intelligence artificielle</li><li>Jeux vidéo</li></ul></SideBlock>
      </aside>
      <div className="cv-main">
        <header className="cv-header"><p className="cv-kicker">Curriculum vitæ</p><h1>{profile.firstName} <span>{profile.lastName}</span></h1><p className="cv-role">BTS SIO 1re année</p><p className="cv-rhythm">Formation initiale · Si alternance : {profile.alternanceRhythm}</p></header>
        <Block title="Profil"><p>Étudiant en première année de BTS SIO à l’IRIS Paris, après un bac professionnel CIEL obtenu avec mention assez bien. Curieux des systèmes, des réseaux et du développement, je souhaite mettre en pratique mes acquis et progresser au sein d’une équipe informatique.</p></Block>
        <Block title="Formation"><ul className="cv-timeline"><li><p className="cv-row"><strong>BTS SIO — 1re année</strong><span className="cv-date">2026 — 2028</span></p><p className="cv-sub">IRIS — École supérieure d’informatique, Paris</p></li><li><p className="cv-row"><strong>Bac professionnel CIEL · mention assez bien</strong><span className="cv-date">2023 — 2026</span></p><p className="cv-sub">IRIS — École supérieure d’informatique, Paris</p></li><li><p className="cv-row"><strong>Diplôme national du brevet · mention bien</strong><span className="cv-date">2023</span></p><p className="cv-sub">Collège Jacques Decour</p></li></ul></Block>
        <Block title="Expériences"><ul className="cv-timeline cv-experiences">{done.map((e) => <li key={e.id}><p className="cv-row"><strong>{e.company}</strong><span className="cv-date">{e.start.slice(-4)}</span></p><p className="cv-sub">{e.title}{e.location ? ` · ${e.location}` : ""}</p><p className="cv-detail">{e.missions[0]}</p></li>)}</ul></Block>
        <Block title="Projets"><ul className="cv-projects">{projects.items.map((p) => <li key={p.id}><strong>{p.name}</strong><span>{p.tech.join(" · ")}</span></li>)}</ul></Block>
      </div>
    </article>
  </div>;
}
