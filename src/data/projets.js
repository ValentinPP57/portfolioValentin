// Liste des projets, partagée par la page d'accueil et la page Projets
export const projets = [
  // Epitech
  {
    id: 1,
    title: "Wading Pool Python",
    date: "Octobre 2025",
    shortDesc: "'Piscine' Python de début d'année à Epitech",
    longDesc: "Au début de ma première année à Epitech, j'ai été plongé dans une 'Piscine' Python. Une Piscine, dans le milieu d'Epitech, c'est un bootcamp dans lequel on réalise des tâches tous les jours. Dans cette piscine Python, j'ai donc réalisé de nombreux exercices pour m'initier à Python.",
    tags: ["Epitech", "Python"],
    category: "Python",
    type: "epitech",
    images: [
      `${import.meta.env.BASE_URL}python.jpeg`
    ]
  },
  {
    id: 2,
    title: "Wading Pool Web",
    date: "Octobre 2025",
    shortDesc: "'Piscine' Web de début d'année à Epitech",
    longDesc: "Après la piscine Python, j'ai enchaîné avec la piscine Web pour apprendre les bases du développement web : HTML, CSS, JavaScript, PHP et MySQL. Elle s'est terminée par un mini-projet en binôme, « Your First Fullstack Website » : transformer le CV statique réalisé la première semaine en un site dynamique sur trois couches (front-end en JavaScript, back-end en PHP, base de données MySQL). Le site devait être responsive, animé, navigable par ancres et réalisé sans aucun framework. Ce projet a aussi été ma première approche du DevOps et du travail en équipe.",
    tags: ["Epitech", "Web", "HTML", "CSS", "Javascript", "PHP", "SQL"],
    category: "Web",
    type: "epitech",
    images: [
      `${import.meta.env.BASE_URL}skills/html.svg`
    ]
  },
  {
    id: 3,
    title: "E-ToDo",
    date: "Novembre 2025",
    shortDesc: "Création d'une application web de gestion de tâches",
    longDesc: "Projet en groupe de 3 : développer de A à Z une application web de gestion de tâches. Nous avons conçu la base de données MySQL (utilisateurs et tâches reliés par une clé étrangère), puis développé une API REST avec Node.js et Express, avec inscription, connexion sécurisée (mots de passe hachés avec bcrypt, authentification par token JWT) et routes protégées pour créer, modifier et supprimer ses tâches. Nous avons ensuite réalisé le front-end, qui propose un thème clair et un thème sombre.",
    tags: ["Epitech", "HTML", "CSS", "Javascript", "SQL", "React"],
    category: "Application web",
    type: "epitech",
    images: [
      `${import.meta.env.BASE_URL}images/etodo/etodo_dark.png`,
      `${import.meta.env.BASE_URL}images/etodo/etodo_light.png`,
    ]
  },
  {
    id: 4,
    pinned: true,
    title: "Hack & Juice",
    date: "Décembre 2025",
    shortDesc: "Capture the flag sur le Juice Shop de l'OWASP",
    longDesc: "Capture The Flag sur OWASP Juice Shop, une boutique en ligne volontairement remplie de failles de sécurité. L'objectif était de jouer le rôle d'un pentesteur : exploiter un maximum de vulnérabilités couvrant le Top 10 de l'OWASP (injections, XSS, contrôle d'accès défaillant, authentification…), avec au minimum 10 challenges de difficulté 3 ou plus par personne. Chaque faille exploitée devait ensuite être documentée dans un rapport décrivant la vulnérabilité, la méthode d'exploitation et le correctif à appliquer.",
    tags: ["Epitech", "Cybersécurité", "OWASP", "Pentest"],
    category: "Cybersécurité",
    type: "epitech",
    images: [
      `${import.meta.env.BASE_URL}images/hackandjuice/hackandjuice.png`,
      `${import.meta.env.BASE_URL}images/hackandjuice/hackandjuice2.png`,
      `${import.meta.env.BASE_URL}images/hackandjuice/hackandjuice3.png`,
    ]
  },
  {
    id: 5,
    pinned: true,
    title: "Hackathon Shifters",
    date: "Janvier 2026",
    shortDesc: "Hackathon pour l'association des Shifters, product design d'une app web",
    longDesc: "Hackathon de product design de 4 jours, en équipe, pour l'association The Shifters. Nous devions imaginer une application web répondant à ses besoins : compréhension du besoin, conception du parcours utilisateur, puis réalisation des maquettes des écrans principaux (accueil, fil d'actualité, profil et tableau de bord analytique), avant de présenter notre solution.",
    tags: ["Epitech", "Web", "Product Design", "Hackathon"],
    category: "Product Design",
    type: "epitech",
    images: [
      `${import.meta.env.BASE_URL}images/shifters/shifters.png`,
      `${import.meta.env.BASE_URL}images/shifters/shiftersfeed.png`,
      `${import.meta.env.BASE_URL}images/shifters/shiftersprofil.png`,
      `${import.meta.env.BASE_URL}images/shifters/shiftersanalytics.png`,
    ]
  },
  {
    id: 6,
    title: "YOWL",
    date: "Janvier 2026",
    shortDesc: "Création du MVP d'un réseau social original",
    longDesc: "Projet de product design en équipe de 4 : imaginer un nouveau réseau social qui répond à un besoin utilisateur précis, puis en livrer un MVP. Nous avons suivi toute la démarche d'une équipe produit : benchmark des solutions existantes, interviews, personas, parcours utilisateur, wireframes, maquettes, prototype testé auprès d'autres étudiants, priorisation des fonctionnalités et pitch final. Le MVP web montre le parcours principal de notre concept, Wivalzi.",
    tags: ["Epitech", "Web", "HTML", "Product Design"],
    category: "Product Design",
    type: "epitech",
    images: [
      `${import.meta.env.BASE_URL}images/yowl/wivalzi.png`,
      `${import.meta.env.BASE_URL}images/yowl/persona_Mike.png`,
      `${import.meta.env.BASE_URL}images/yowl/persona_Charlotte.png`,
    ]
  },
  {
    id: 9,
    terminal: ["$ python train.py", "> retards prédits ✓"],
    title: "Tardis",
    date: "Février 2026",
    shortDesc: "Prédiction des retards de trains SNCF par machine learning",
    longDesc: "Projet de data science en équipe de 3, en conclusion du bootcamp Data. Dans le rôle d'un service d'analyse de données de la SNCF, nous avons nettoyé et exploré un historique de retards de trains, créé de nouvelles variables, puis entraîné un modèle de machine learning capable de prédire les retards. Les résultats sont présentés dans un dashboard interactif développé avec Streamlit, pensé pour aider les voyageurs à mieux planifier leurs trajets.",
    tags: ["Epitech", "Python", "Data", "Machine Learning"],
    category: "Data Science",
    type: "epitech",
    images: []
  },
  {
    id: 10,
    terminal: ["$ python analyse.py", "> 3M commandes lues"],
    title: "NextBuy",
    date: "Mars 2026",
    shortDesc: "Analyse de millions de commandes d'un supermarché en ligne",
    longDesc: "Analyse de données réelles : des millions de commandes passées par des milliers de clients d'un supermarché en ligne. Nous avons formulé des questions business, nettoyé et croisé les différents jeux de données, mené une analyse exploratoire à l'aide de statistiques et de graphiques, puis construit des modèles de machine learning prédictifs. L'objectif : transformer ces données brutes en recommandations concrètes pour augmenter les ventes et améliorer le marketing.",
    tags: ["Epitech", "Python", "Data", "Machine Learning"],
    category: "Data Science",
    type: "epitech",
    images: []
  },
  {
    id: 11,
    terminal: ["$ python resume.py alice.txt", "> fiche générée ✓"],
    title: "Alice in Wonderland",
    date: "Mars 2026",
    shortDesc: "Moteur NLP qui transforme des livres en fiches de lecture",
    longDesc: "Prototype d'outil en ligne de commande qui transforme des livres du projet Gutenberg en « fiches de lecture » grâce au traitement automatique du langage (NLP). Il mesure la richesse du vocabulaire, extrait les thèmes principaux, les personnages et les lieux, résume le livre et recommande des ouvrages similaires. L'accent était mis sur la démarche : comparer plusieurs méthodes pour chaque tâche (par exemple résumé extractif ou abstractif), justifier nos choix et schématiser chaque pipeline.",
    tags: ["Epitech", "Python", "IA", "NLP"],
    category: "Intelligence Artificielle",
    type: "epitech",
    images: []
  },
  {
    id: 12,
    terminal: ["$ python eliza.py", "> Bonjour, je vous écoute"],
    title: "Eliza",
    date: "Avril 2026",
    shortDesc: "Chatbot intelligent répondant à un vrai besoin d'entreprise",
    longDesc: "Conception d'un chatbot basé sur l'IA, pensé comme un produit qu'une entreprise voudrait réellement utiliser ou acheter. Au-delà de la partie technique, il fallait identifier une cible et ses besoins, prouver l'impact business du chatbot à l'aide d'indicateurs (KPI) et d'un calcul du retour sur investissement, et mener une analyse d'impact éthique pour garantir un usage responsable de l'IA.",
    tags: ["Epitech", "IA", "Chatbot", "LLM"],
    category: "Intelligence Artificielle",
    type: "epitech",
    images: []
  },
  {
    id: 13,
    terminal: ["$ docker compose up", "> offres agrégées ✓"],
    title: "Job Aggregator",
    date: "Mai 2026",
    shortDesc: "Projet de fin d'année : plateforme d'agrégation d'offres d'emploi",
    longDesc: "Projet de fin de première année en équipe de 4 : concevoir et livrer une vraie plateforme d'agrégation d'offres d'emploi et de stage. Elle collecte des offres réelles via l'API de WeLoveDevs (partenaire du projet), les normalise, puis aide les utilisateurs à faire leur choix grâce à des fonctionnalités data et IA. La plateforme comprend une interface responsive et accessible (WCAG 2.1 AA), une API REST sécurisée, des rôles utilisateur et administrateur, et une stack complète conteneurisée avec Docker Compose.",
    tags: ["Epitech", "Web", "Docker", "IA", "Data"],
    category: "Application web",
    type: "epitech",
    images: []
  },
  {
    id: 14,
    terminal: ["$ npm run dev", "> alerte secours reçue"],
    title: "Kaiju",
    date: "Septembre 2026",
    shortDesc: "Application métier de coordination des secours après une catastrophe",
    longDesc: "Développement d'une application métier pour coordonner les équipes de secours après une catastrophe de grande ampleur : gestion des permissions, répartition des ressources critiques entre les districts en respectant des contraintes d'allocation, coordination des différents acteurs et suivi de la situation en temps réel. Comme dans une vraie application professionnelle, la fiabilité et l'exactitude des données comptaient autant que la technique.",
    tags: ["Epitech", "Web", "Application métier"],
    category: "Application métier",
    type: "epitech",
    images: []
  },
  {
    id: 15,
    terminal: ["$ prompt --secure", "> mot de code protégé"],
    title: "Codename",
    date: "Octobre 2026",
    shortDesc: "Challenge de prompt engineering autour d'un mot de code secret",
    longDesc: "Challenge compétitif de prompt engineering : concevoir des prompts pour empêcher un LLM de révéler un mot de code secret, ou au contraire pour le lui faire révéler. Ce projet m'a permis de comprendre concrètement comment les grands modèles de langage interprètent les instructions, ainsi que leurs limites et leurs failles de sécurité.",
    tags: ["Epitech", "IA", "LLM", "Cybersécurité"],
    category: "Intelligence Artificielle",
    type: "epitech",
    images: []
  },
  {
    id: 16,
    terminal: ["$ make && ./game", "> niveau 1 chargé"],
    title: "2DGame",
    date: "Octobre 2026",
    shortDesc: "Développement d'un jeu 2D avec une architecture orientée objet",
    longDesc: "Développement en équipe d'un jeu 2D complet en appliquant les principes avancés de la programmation orientée objet. L'objectif n'était pas seulement de livrer un jeu agréable à jouer, mais surtout de construire une architecture propre, maintenable et capable d'évoluer, en respectant les standards d'ingénierie logicielle.",
    tags: ["Epitech", "POO", "Jeu vidéo"],
    category: "Jeu vidéo",
    type: "epitech",
    images: []
  },
  {
    id: 17,
    pinned: true,
    terminal: ["$ tail -f alerts.log", "> 0 intrusion ✓"],
    title: "SentinelX",
    date: "Octobre 2026",
    shortDesc: "Rendre une application web observable et défendable",
    longDesc: "En équipe de 3, mêlant développeurs et analystes en cybersécurité, nous avons rendu une application web existante observable et défendable : instrumentation de l'application, déploiement de plateformes de monitoring et de détection, écriture de règles de sécurité, puis validation de ces règles par des scénarios d'attaque réalistes. Un aperçu complet du cycle de vie de la sécurité opérationnelle (SecOps).",
    tags: ["Epitech", "Cybersécurité", "SecOps", "Monitoring"],
    category: "Cybersécurité",
    type: "epitech",
    images: []
  },
  {
    id: 18,
    terminal: ["$ python persona.py", "> veille du jour prête"],
    title: "Persona",
    date: "Novembre 2026",
    shortDesc: "Assistant IA de veille d'actualités personnalisée",
    longDesc: "Conception en binôme d'un assistant personnel propulsé par l'IA, qui fournit des actualités personnalisées grâce à des workflows automatisés. Le projet combine des LLM, de l'orchestration de workflows, des sources de données externes et des agents intelligents, en prenant en compte la sécurité, la confidentialité des données et les enjeux d'une IA responsable.",
    tags: ["Epitech", "IA", "LLM", "Automatisation"],
    category: "Intelligence Artificielle",
    type: "epitech",
    images: []
  },
  {
    id: 19,
    terminal: ["$ git diff --stat", "> dette technique -40%"],
    title: "CodeWash",
    date: "Novembre 2026",
    shortDesc: "Modernisation d'une application rongée par la dette technique",
    longDesc: "Dans le rôle de consultants en modernisation logicielle, nous avons repris en binôme une application existante pleine de dette technique et de faiblesses d'architecture. Notre mission : stabiliser son comportement, améliorer sa structure, moderniser son code et ajouter de nouvelles fonctionnalités, sans interrompre le service pour ses utilisateurs.",
    tags: ["Epitech", "Refactoring", "Architecture"],
    category: "Génie logiciel",
    type: "epitech",
    images: []
  },
  {
    id: 20,
    terminal: ["$ npm run a11y", "> agent de courses prêt"],
    title: "Flowshopper",
    date: "Décembre 2026",
    shortDesc: "Épicerie en ligne accessible avec un agent IA qui fait les courses",
    longDesc: "Une épicerie en ligne utilisable à la voix, au clavier ou au toucher, accompagnée d'un agent IA qui fait les courses à la place de l'utilisateur : il cherche, compare les produits et remplit le panier à partir du catalogue, sans jamais inventer de produit. Deux équipes travaillaient sur un même produit : l'équipe IA a conçu l'agent (modèles locaux, boucle de vérification, API et flux d'événements en direct), et l'équipe Web a développé la boutique ainsi qu'une interface qui montre ce que fait l'agent et permet à l'utilisateur d'annuler ses actions et de reprendre la main à tout moment.",
    tags: ["Epitech", "Web", "IA", "Accessibilité"],
    category: "Application web",
    type: "epitech",
    images: []
  },

  // Projets Pro
  {
    id: 7,
    terminal: ["$ open unity", "> scene.unity chargée"],
    title: "Stage à ACREOS",
    date: "",
    shortDesc: "Stage d'une semaine dans l'entreprise ACREOS",
    longDesc: "",
    tags: ["Pro", "Modélisation", "Unity"],
    category: "Stage",
    type: "pro", 
    images: []
  },

  // Projets Perso
];
