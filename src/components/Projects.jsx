import React, { useRef, useEffect, useState } from 'react';

const Projects = () => {
  // scroll pour les 3 catégories
  const scrollEpitech = useRef(null);
  const scrollPro = useRef(null);
  const scrollPerso = useRef(null);

  const [ProjetSelectionne, setProjetSelectionne] = useState(null);
  const [indexImages, setindexImages] = useState(0);
  
  // etat des tags et filtres
  const [activeTagEpitech, setActiveTagEpitech] = useState(null);
  const [activeTagPro, setActiveTagPro] = useState(null);
  const [activeTagPerso, setActiveTagPerso] = useState(null);
  const [FiltresEpitech, setFiltresEpitech] = useState(false);
  const [FiltresPro, setFiltresPro] = useState(false);
  const [FiltresPerso, setFiltresPerso] = useState(false);

  // Liste projets
  const listeProjets = [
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
      title: "Stage à ACREOS",
      date: "",
      shortDesc: "Stage d'une semaine dans l'entreprise ACREOS",
      longDesc: "",
      tags: ["Pro", "Modélisation", "Unity"],
      category: "Stage",
      type: "pro", 
      images: []
    },

    // projets Perso
    {
      id: 8,
      title: "",
      date: "",
      shortDesc: "",
      longDesc: "",
      tags: [""],
      category: "",
      type: "perso", 
      images: []
    },
  ];

  // Séparation par catégories
  const tousEpitech = listeProjets.filter(p => p.type === "epitech");
  const tousPro = listeProjets.filter(p => p.type === "pro");
  const tousPerso = listeProjets.filter(p => p.type === "perso");

  // Filtres pour chaque catégories
  const projetsEpitech = activeTagEpitech ? tousEpitech.filter(p => p.tags.includes(activeTagEpitech)) : tousEpitech;
  const projetsPro = activeTagPro ? tousPro.filter(p => p.tags.includes(activeTagPro)) : tousPro;
  const projetsPerso = activeTagPerso ? tousPerso.filter(p => p.tags.includes(activeTagPerso)) : tousPerso;

  // bloque le scroll
  useEffect(() => {
    document.body.style.overflow = ProjetSelectionne ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [ProjetSelectionne]);

  useEffect(() => {
    setindexImages(0);
  }, [ProjetSelectionne]);

  const imageSuivante = (e) => {
    e.stopPropagation();
    setindexImages((prev) => (prev + 1) % ProjetSelectionne.images.length);
  };

  const imagePrecedente = (e) => {
    e.stopPropagation();
    setindexImages((prev) => (prev - 1 + ProjetSelectionne.images.length) % ProjetSelectionne.images.length);
  };

  // scroll horizontal
  const ScrollHorizontal = (ref) => {
    const el = ref.current;
    if (!el) return;
    let isScrolling = false;

    const Molette = (e) => {
      if (e.deltaY === 0 || isScrolling) return;
      const End = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
      const Start = el.scrollLeft <= 5;

      // on scroll si on est pas aux extremités
      if ((e.deltaY > 0 && !End) || (e.deltaY < 0 && !Start)) {
        e.preventDefault();
        e.stopPropagation();
        isScrolling = true;

        // distance du scroll
        const card = el.querySelector('div');
        if (!card) return;
        const cardWidth = card.offsetWidth + 32;
        const direction = e.deltaY > 0 ? 1 : -1;
        el.scrollBy({ left: cardWidth * direction, behavior: "smooth" });
        setTimeout(() => { isScrolling = false; }, 500);
      }
    };

    el.addEventListener("wheel", Molette, { passive: false });
    return () => el.removeEventListener("wheel", Molette);
  };

  useEffect(() => {
    const cleanEpitech = ScrollHorizontal(scrollEpitech);
    const cleanPro = ScrollHorizontal(scrollPro);
    const cleanPerso = ScrollHorizontal(scrollPerso);
    return () => {
      if (cleanEpitech) cleanEpitech();
      if (cleanPro) cleanPro();
      if (cleanPerso) cleanPerso();
    };
  }, [activeTagEpitech, activeTagPro, activeTagPerso]);

  // affichage des trois rangés
  const renderProjectRow = (title, ref, filteredList, fullList, activeTag, setActiveTag, showFilters, setShowFilters) => {
    const tagsCategorie = [...new Set(fullList.flatMap(p => p.tags))].filter(tag => tag && tag.trim() !== "");

    if (fullList.length === 0) return null;

    return (
      <div className="mb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-l-4 border-accent pl-3">
          <h3 className="text-2xl font-semibold text-slate-800 dark:text-neutral-200">
            {title} <span className="text-sm font-normal text-slate-400">({filteredList.length})</span>
          </h3>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`text-xs px-4 py-2 rounded-full font-medium transition-all cursor-pointer border shadow-sm ${
              showFilters || activeTag
                ? "bg-accent/10 border-accent text-accent"
                : "bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-400"
            }`}>
            {activeTag ? `Filtre : ${activeTag} ✕` : showFilters ? "Masquer les filtres" : "Filtrer"}
          </button>
        </div>

        {showFilters && tagsCategorie.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6 p-4 bg-slate-50 dark:bg-neutral-900/50 rounded-2xl border border-slate-100 dark:border-neutral-800/60 animate-fade-in">
            <button
              onClick={() => { setActiveTag(null); setShowFilters(false); }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                !activeTag 
                  ? "bg-slate-900 text-white dark:bg-white dark:text-darkBg"
                  : "bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300"
              }`}>
              Tous
            </button>
            {tagsCategorie.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all border ${
                  activeTag === tag
                    ? "bg-accent border-accent text-white dark:text-darkBg font-bold"
                    : "bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300 hover:border-accent"
                }`}>
                {tag}
              </button>
            ))}
          </div>
        )}

        {filteredList.length === 0 ? (
          <div className="text-sm text-slate-400 dark:text-neutral-500 italic pl-4 py-4">
            Aucun projet ne correspond à ce filtre
          </div>
        ) : (
          <div className="relative group">
            <div ref={ref} tabIndex={0} className="flex overflow-x-auto gap-8 pb-6 px-4 snap-x snap-mandatory custom-scrollbar focus:outline-none">
              {filteredList.map((project) => (
                <div 
                  key={project.id} 
                  onClick={() => setProjetSelectionne(project)}
                  className="min-w-[85%] sm:min-w-[400px] md:min-w-[450px] snap-center bg-lightCard dark:bg-darkCard rounded-[30px] p-8 border border-slate-300/70 dark:border-neutral-800 shadow-md dark:shadow-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                  <span className="text-xs text-slate-400 dark:text-neutral-500 mb-2 font-mono">{project.date}</span>
                  <h4 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">{project.title}</h4>
                  <p className="text-slate-500 dark:text-neutral-400 mb-1 font-light line-clamp-2">{project.shortDesc}</p>
                  <p className="text-accent text-sm mb-6 font-mono">{project.tags.filter(t => t).join(' | ') || "Aucun tag"}</p>
                  <div className="w-full aspect-video bg-slate-100 dark:bg-neutral-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 relative mt-auto">
                    {project.images && project.images.length > 0 ? (
                      <img src={project.images[0]} alt={project.title} className="w-full h-full object-contain object-center p-3" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-neutral-600 font-mono text-xs">
                        [ Pas d'image disponible ]
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-full bg-gradient-to-l from-lightBg dark:from-darkBg to-transparent pointer-events-none md:hidden"></div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 transition-colors duration-500 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <h2 className="text-4xl font-bold text-center mb-20 underline decoration-accent underline-offset-8 text-slate-900 dark:text-white">
          Mes Projets
        </h2>
        {renderProjectRow("Projets Epitech", scrollEpitech, projetsEpitech, tousEpitech, activeTagEpitech, setActiveTagEpitech, FiltresEpitech, setFiltresEpitech)}
        {renderProjectRow("Expériences Professionnelles", scrollPro, projetsPro, tousPro, activeTagPro, setActiveTagPro, FiltresPro, setFiltresPro)}
        {renderProjectRow("Projets Personnels", scrollPerso, projetsPerso, tousPerso, activeTagPerso, setActiveTagPerso, FiltresPerso, setFiltresPerso)}
      </div>

      {/* Carte ouverte */}
      {ProjetSelectionne && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 md:p-8 animate-fade-in" onClick={() => setProjetSelectionne(null)}>
          <div className="bg-white dark:bg-neutral-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[35px] p-6 md:p-12 border border-slate-200 dark:border-neutral-800 shadow-2xl relative transform scale-100 transition-all duration-300 flex flex-col gap-8 custom-scrollbar"
            onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setProjetSelectionne(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 dark:text-neutral-400 hover:text-accent dark:hover:text-accent transition-colors cursor-pointer text-xl font-bold z-10">
              ✕
            </button>
            <div>
              <div className="flex items-center gap-3">
                {ProjetSelectionne.category && (
                  <span className="text-xs uppercase tracking-widest text-accent font-bold px-3 py-1 bg-accent/10 rounded-full">
                    {ProjetSelectionne.category}
                  </span>
                )}
                <span className="text-xs text-slate-400 dark:text-neutral-500 font-mono">
                  {ProjetSelectionne.date}
                </span>
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
                {ProjetSelectionne.title || "Sans titre"}
              </h3>
              <p className="text-accent font-mono text-sm mt-2">{ProjetSelectionne.tags.filter(t => t).join(' | ')}</p>
            </div>
            <div className="w-full h-64 md:h-[500px] shrink-0 bg-slate-100 dark:bg-neutral-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 relative group/carousel shadow-inner flex items-center justify-center">
              {ProjetSelectionne.images && ProjetSelectionne.images.length > 0 ? (<>
                  <img src={ProjetSelectionne.images[indexImages]} alt={`Slide ${indexImages}`} className="w-full h-full object-contain object-center p-4 md:p-6 transition-all duration-300" />
                  {ProjetSelectionne.images.length > 1 && (<>
                      <button onClick={imagePrecedente} className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-lg">❮</button>
                      <button onClick={imageSuivante} className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-lg">❯</button>
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                        {ProjetSelectionne.images.map((_, idx) => (
                          <div key={idx} className={`w-2.5 h-2.5 rounded-full transition-all ${idx === indexImages ? 'bg-accent w-5' : 'bg-white/50'}`} />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="text-slate-400 dark:text-neutral-600 font-mono text-sm">Aucune image disponible</div>
              )}
            </div>
            <div className="text-slate-600 dark:text-neutral-300 space-y-4">
              <h4 className="font-bold text-slate-900 dark:text-white text-xl">À propos du projet :</h4>
              <p className="text-lg leading-relaxed font-light">{ProjetSelectionne.longDesc || "Pas de description pour le moment."}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;