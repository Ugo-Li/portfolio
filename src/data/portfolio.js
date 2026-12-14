export const profile = {
  firstName: "Ugo",
  lastName: "Li",
  role: "Étudiant en BTS SIO",
  tagline: "Étudiant en BTS SIO, passionné par l'informatique et les nouvelles technologies.",
  intro:
    "Issu d'un bac pro Cybersécurité, Informatique et Réseaux, j'aime relever des défis techniques, du réseau au matériel en passant par le code.",
  photo: null,              // plus tard : placer la photo dans /public puis écrire "photo.jpg"
  cv: null,                 // déposer le CV dans /public/cv.pdf puis écrire : cv: "cv.pdf"
  email: "ugoli208@gmail.com",
  github: "https://github.com/Ugo-Li",
  linkedin: "https://www.linkedin.com/in/ugo-li-84778335b/",
  location: "Levallois-Perret, France",
  availability: "Recherche un stage / une alternance",
  languages: ["Français", "Anglais", "Chinois"],
  formspreeId: "",
};

export const about = {
  sample: false,
  paragraphs: [
    "Après un baccalauréat professionnel CIEL (Cybersécurité, Informatique et réseaux, Électronique) obtenu en 2026 avec mention assez bien, j'ai poursuivi mes études en BTS SIO au sein de la même école, IRIS — École supérieure d'informatique.",
    "Je suis actuellement en première année. Je découvre à la fois le développement et les réseaux avant de choisir ma spécialité : je penche plutôt pour l'option SISR, mais l'option SLAM m'intéresse aussi.",
  ],
  motivations:
    "Ce qui me plaît dans l'informatique, ce sont les défis que pose le métier, son utilité concrète pour les organisations et le matériel (hardware).",
  goals: [
    "Obtenir mon BTS SIO",
    "Trouver une alternance ou un stage pour progresser en entreprise",
    "Choisir ma spécialité entre SISR et SLAM",
  ],
  interests: ["Hardware et montage de PC", "Réseaux", "Cybersécurité", "Jeux vidéo", "Intelligence artificielle", "Langues : français, anglais, chinois"],
};

export const education = {
  sample: false,
  bts: {
    title: "BTS SIO — Services Informatiques aux Organisations",
    school: "IRIS — École supérieure d'informatique",
    city: "Paris",
    years: "2026 — 2028",
    option: null,
    level: "1re année",
    description:
      "Diplôme Bac+2 qui forme aux métiers de l'informatique en entreprise : support utilisateur, gestion de patrimoine informatique, cybersécurité, puis spécialisation en développement (SLAM) ou en infrastructure (SISR).",
  },
  options: {
    SISR: {
      title: "Solutions d'Infrastructure, Systèmes et Réseaux",
      points: ["Administration de systèmes Windows et Linux", "Conception et maintenance de réseaux", "Virtualisation et services réseau", "Sécurisation des infrastructures"],
    },
    SLAM: {
      title: "Solutions Logicielles et Applications Métiers",
      points: ["Développement d'applications web et logicielles", "Conception de bases de données", "Programmation orientée objet", "Tests, documentation et maintenance"],
    },
  },
  previous: [
    {
      title: "Baccalauréat professionnel CIEL — mention assez bien",
      school: "IRIS — École supérieure d'informatique",
      years: "2023 — 2026",
      description: "Cybersécurité, Informatique et réseaux, Électronique : réseaux, Linux, électronique (Arduino) et premières notions de sécurité informatique.",
    },
    {
      title: "Diplôme national du brevet — mention bien",
      school: "Collège Jacques Decour",
      years: "2019 — 2023",
      description: "",
    },
  ],
};

/* 1 = Notions · 2 = Intermédiaire · 3 = À l'aise · 4 = Avancé */
export const skillLevels = ["Notions", "Intermédiaire", "À l'aise", "Avancé"];

export const skills = {
  sample: false,
  categories: [
    { id: "lang", title: "Langages de programmation", items: [
      { name: "Python", level: 1 },
      { name: "PHP", level: 2 },
      { name: "C++", level: 1 },
    ] },
    { id: "web", title: "Développement web", items: [
      { name: "HTML", level: 2 },
    ] },
    { id: "net", title: "Systèmes et réseaux", items: [
      { name: "Câblage réseau", level: 3 },
      { name: "Adressage IP", level: 3 },
      { name: "Cisco Packet Tracer", level: 3 },
      { name: "Windows", level: 2 },
      { name: "Linux (Debian)", level: 2 },
    ] },
    { id: "db", title: "Bases de données", items: [
      { name: "SQL", level: 2 },
      { name: "MySQL", level: 2 },
      { name: "phpMyAdmin", level: 2 },
    ] },
    { id: "tools", title: "Outils informatiques", items: [
      { name: "VS Code", level: 3 },
      { name: "WampServer", level: 3 },
      { name: "Git / GitHub", level: 2 },
      { name: "VirtualBox", level: 2 },
      { name: "VMware", level: 2 },
      { name: "Arduino", level: 1 },
    ] },
  ],
};

export const projects = {
  sample: false,
  items: [
    {
      id: "qcm-langues",
      name: "Application web de QCM interactif",
      slug: "qcm-langues",
      category: "Projet de stage",
      image: null, // ex. "projets/qcm.png" (capture d'écran dans /public/projets/)
      description:
        "Application web de QCM conçue et développée pendant mon stage dans un centre de formation en langues. Elle permet d'évaluer le niveau des clients grâce à des questionnaires, des points et un classement. La version publiée sur GitHub est anonymisée (données d'exemple).",
      objectives: [
        "Architecture client/serveur en PHP avec une API et une base de données MySQL",
        "Questions à choix unique ou multiple, avec images",
        "Tableau de bord administrateur pour ajouter, modifier et supprimer les questions",
        "Système de points et classement pour évaluer le niveau des clients",
      ],
      tech: ["PHP", "API", "MySQL", "HTML/CSS", "WampServer"],
      github: "https://github.com/Ugo-Li/QCM-languge",
      demo: null,
    },
    {
      id: "portfolio",
      name: "Portfolio personnel",
      slug: "portfolio",
      category: "Personnel",
      image: null,
      description: "Ce portfolio, conçu pour présenter mon parcours, mes compétences et mes projets.",
      objectives: ["Présenter mon parcours de façon claire", "Découvrir React, Vite et Tailwind CSS", "Déployer automatiquement avec GitHub Actions et GitHub Pages"],
      tech: ["React", "Vite", "Tailwind CSS", "GitHub Pages"],
      github: "https://github.com/Ugo-Li/portfolio",
      demo: "https://ugo-li.github.io/portfolio/",
    },
  ],
};

export const experiences = {
  sample: false,
  items: [
    {
      id: "stage-bts-1",
      title: "Stage de 1re année de BTS SIO",
      company: "Entreprise d'accueil à venir",
      location: "",
      start: "24/05/2027",
      end: "25/06/2027",
      duration: "5 semaines",
      upcoming: true,
      missions: ["À compléter après le stage"],
      skills: [],
    },
    {
      id: "ka-formation",
      title: "Stage — développement d'une application web de QCM",
      company: "K&A Formation",
      location: "Paris 2e",
      start: "27/10/2025",
      end: "20/12/2025",
      duration: "8 semaines",
      missions: [
        "Conception et développement d'une application web de QCM interactif pour un centre de formation",
        "Création d'une architecture client/serveur en PHP et mise en place d'une API",
        "Connexion à une base de données MySQL",
        "Développement d'un tableau de bord administrateur sécurisé",
      ],
      skills: ["PHP", "API", "MySQL", "Sécurité web", "Gestion de projet"],
    },
    {
      id: "accor",
      title: "Stage — découverte de l'informatique en entreprise",
      company: "ACCOR",
      location: "Issy-les-Moulineaux",
      start: "30/06/2025",
      end: "11/07/2025",
      duration: "2 semaines",
      missions: [
        "Découverte de l'organisation de l'entreprise",
        "Initiation aux systèmes informatiques",
        "Sensibilisation aux enjeux de cybersécurité (cyberattaque et cyberdéfense)",
      ],
      skills: ["Cybersécurité", "Fonctionnement d'un service informatique"],
    },
    {
      id: "formacity",
      title: "Stage — développement web",
      company: "Formacity",
      location: "Paris 2e",
      start: "19/05/2025",
      end: "27/06/2025",
      duration: "6 semaines",
      missions: [
        "Développement d'un site web en local",
        "Tests d'injection SQL sur des plateformes d'entraînement avec WampServer",
      ],
      skills: ["PHP", "MySQL", "WampServer", "Sécurité des applications web"],
    },
  ],
};

export const techWatch = {
  sample: false,
  subject: "Le hardware et l'impact de l'intelligence artificielle dans le monde",
  presentation:
    "Je suis régulièrement l'actualité du matériel informatique (composants, montage de PC) et de l'intelligence artificielle, pour comprendre comment ces technologies évoluent et transforment les métiers.",
  tools: [
    { name: "YouTube", usage: "Chaînes spécialisées en informatique et en hardware" },
    { name: "TikTok", usage: "Actualités courtes sur la tech et l'IA" },
  ],
  sources: [
    { title: "Les Numériques — actualité hardware", url: "https://www.lesnumeriques.com/", date: "Source suggérée" },
    { title: "CNIL — Intelligence artificielle", url: "https://www.cnil.fr/fr/intelligence-artificielle", date: "Source suggérée" },
  ],
  synthesis: [
    "Les composants (processeurs, cartes graphiques) évoluent rapidement, en partie pour répondre aux besoins de l'IA.",
    "L'IA est de plus en plus présente dans les outils du quotidien et dans les métiers de l'informatique.",
    "Ces évolutions posent aussi des questions de sécurité, de protection des données et de consommation énergétique.",
  ],
};

export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "a-propos", label: "À propos" },
  { id: "formation", label: "Formation" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Projets" },
  { id: "experiences", label: "Expériences" },
  { id: "veille", label: "Veille" },
  { id: "contact", label: "Contact" },
];
