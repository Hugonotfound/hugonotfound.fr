// Tout le contenu du site est ici : modifier ce fichier suffit pour mettre le CV à jour.

export const contact = {
  email: "contact@hugonotfound.fr",
  linkedin: "https://www.linkedin.com/in/hugopoisot/",
  github: "https://github.com/Hugonotfound",
  // Fichier à remplacer dans public/ quand le CV change.
  cv: "/cv-hugo-poisot.pdf",
};

export const experiences = [
  {
    id: "metavisio",
    company: "Metavisio – Thomson Computing",
    role: "Chef de projet SAV",
    period: "Octobre 2024 – aujourd’hui",
    results: [
      { value: "3 jours", label: "de délai de traitement (TAT) atteint" },
      { value: "4,7/5", label: "de satisfaction client" },
      { value: "0 interruption", label: "pendant la migration du logiciel SAV" },
    ],
    missions: [
      {
        title: "Migration du logiciel de gestion SAV",
        text: "Recueil des besoins, choix de la nouvelle solution, planification du déploiement et formation des collaborateurs.",
      },
      {
        title: "Gestion opérationnelle du SAV",
        text: "Suivi des litiges, organisation des réparations et gestion des stocks informatiques.",
      },
      {
        title: "Optimisation des flux internes",
        text: "Automatisation des tâches courantes pour réduire le temps de traitement des dossiers.",
      },
    ],
  },
  {
    id: "getcockpit",
    company: "Getcockpit.io",
    role: "Développeur full stack",
    period: "Février 2023 – mai 2024",
    missions: [
      {
        title: "Pilotage fonctionnel du back-office",
        text: "Gestion du backlog, rédaction des user stories et coordination avec le Product Owner sur les priorités métiers.",
      },
      {
        title: "Refonte d’une application web",
        text: "Structuration du projet selon les principes Clean Architecture et DDD, pour fiabiliser et pérenniser l’écosystème technique.",
      },
      {
        title: "Guidelines techniques",
        text: "Mise en place de règles communes qui facilitent l’intégration et la montée en compétence des équipes.",
      },
    ],
  },
  {
    id: "societe-generale",
    company: "Société Générale",
    role: "Développeur full stack",
    period: "Septembre 2022 – février 2023",
    missions: [
      {
        title: "Pilotage d’un projet de développement",
        text: "Gestion des tâches dans Jira, animation des rituels agiles et rédaction des user stories avec les Product Owners.",
      },
      {
        title: "Application de monitoring budgétaire",
        text: "Livraison d’un outil qui centralise le suivi des KPIs et automatise la génération de rapports.",
      },
    ],
  },
];

export const skills = [
  {
    title: "Gestion de projet",
    items: [
      "Agile / Scrum",
      "Cycle en V",
      "Gestion de backlog",
      "User stories",
      "Pilotage d’équipes",
      "Suivi de planning",
      "Conduite du changement",
      "Jira",
      "Trello",
      "Confluence",
      "Notion",
    ],
  },
  {
    title: "Développement",
    items: [
      "HTML / CSS",
      "TypeScript",
      "Python",
      "Node.js",
      "React",
      "Angular",
      "Bootstrap",
      "Tailwind",
      "Intégration d’API",
      "Scripts d’automatisation",
      "Clean Architecture",
    ],
  },
  {
    title: "Outils transverses",
    items: ["Git", "Figma", "Docker", "CI/CD", "Azure", "AWS", "GCP", "n8n", "Suite Office"],
  },
];

export const education = [
  {
    id: "epitech",
    title: "Expert en technologies de l’information",
    school: "Epitech, Paris",
    period: "2018 – 2023",
    text: "Pilotage de projets IT : planification, suivi de KPIs, delivery applicatif. Projets en C et C++. Anglais : TEPITECH 780/900 (équivalent TOEIC).",
  },
  {
    id: "laval",
    title: "Certificat en technologies de l’information",
    school: "Université Laval, Canada",
    period: "2021 – 2022",
    text: "Études de cas en gestion de projet IT : risques, délais, coûts et qualité, dans un contexte international.",
  },
  {
    id: "bac",
    title: "Bac pro Systèmes électroniques et numériques",
    school: "Lycée Clément Ader, Tournan-en-Brie",
    period: "2016 – 2018",
    text: "Installation, maintenance et dépannage de parcs informatiques. Administration systèmes et réseaux.",
  },
];

export const projects = [
  {
    title: "Optimisation des flux routiers par IA",
    context: "Projet Epitech",
    text: "Développement d’une application qui s’appuie sur l’IA pour optimiser la circulation routière.",
    stack: "React, Express",
  },
  {
    title: "Poisot Optique",
    context: "Site vitrine",
    text: "Site d’un opticien, avec présentation des services et prise de rendez-vous.",
    stack: "React, TypeScript, Tailwind",
  },
];

// Barres du planning, de la plus récente à la plus ancienne. Dates au format [année, mois].
// `end: null` signifie « toujours en cours ».
export const timeline = [
  { target: "metavisio", label: "Metavisio", kind: "project", start: [2024, 10], end: null, period: "10/2024 – aujourd’hui" },
  { target: "getcockpit", label: "Getcockpit.io", kind: "both", start: [2023, 2], end: [2024, 5], period: "02/2023 – 05/2024" },
  { target: "societe-generale", label: "Société Générale", kind: "both", start: [2022, 9], end: [2023, 2], period: "09/2022 – 02/2023" },
  { target: "laval", label: "Université Laval", kind: "study", start: [2021, 8], end: [2022, 8], period: "08/2021 – 08/2022" },
  { target: "epitech", label: "Epitech", kind: "study", start: [2018, 9], end: [2023, 8], period: "09/2018 – 08/2023" },
  { target: "bac", label: "Bac pro SEN", kind: "study", start: [2016, 9], end: [2018, 6], period: "2016 – 2018" },
];
