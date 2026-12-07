import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjetCarte from '../components/ProjetCarte';
import ProjetModale from '../components/ProjetModale';
import { projets } from '../data/projets';
import { TYPES, NB_TAGS_VISIBLES, filtrerProjets, tagsDuType, compterParType } from '../lib/projets';

const ONGLETS = {
  epitech: { label: "EPITECH", vide: "Projets Epitech à venir" },
  pro: { label: "PRO", vide: "Expériences pro à venir" },
  perso: { label: "PERSO", vide: "Projets perso à venir" },
};

const pluriel = (n, mot) => (n > 1 ? `${mot}s` : mot);

const styleTag = (actif) =>
  `px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all border ${
    actif
      ? "bg-accent border-accent text-white dark:text-darkBg font-bold"
      : "bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300 hover:border-accent"
  }`;

const PageProjets = () => {
  const [onglet, setOnglet] = useState("epitech");
  const [tag, setTag] = useState(null);
  const [recherche, setRecherche] = useState("");
  const [tagsDeplies, setTagsDeplies] = useState(false);
  const [projetOuvert, setProjetOuvert] = useState(null);

  const compteurs = compterParType(projets);
  const tags = tagsDuType(projets, onglet);
  const tagsVisibles = tagsDeplies ? tags : tags.slice(0, NB_TAGS_VISIBLES);
  // le tag actif reste visible même quand la liste est repliée
  if (tag && !tagsVisibles.includes(tag)) tagsVisibles.push(tag);
  const resultats = filtrerProjets(projets, { type: onglet, tag, recherche });

  const changerOnglet = (type) => {
    setOnglet(type);
    setTag(null);
    setRecherche("");
    setTagsDeplies(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] transition-colors duration-500 font-mono">
      <Navbar />
      <main className="text-slate-900 dark:text-white pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* En-tête du profil */}
          <header className="text-center mb-8">
            <h1 className="font-mono font-bold text-3xl mb-3">Valentin Peupion</h1>
            <p className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-slate-500 dark:text-neutral-400 mb-2">
              <span><b className="text-slate-900 dark:text-white">{compteurs.epitech}</b> {pluriel(compteurs.epitech, "projet")} Epitech</span>
              <span><b className="text-slate-900 dark:text-white">{compteurs.pro}</b> {pluriel(compteurs.pro, "expérience")} pro</span>
              <span><b className="text-slate-900 dark:text-white">{compteurs.perso}</b> perso</span>
            </p>
            <p className="text-sm text-slate-400 dark:text-neutral-500 font-sans">
              Étudiant en 2ᵉ année de Bachelor · Epitech Nancy
            </p>
          </header>

          {/* Onglets */}
          <div role="tablist" className="flex justify-center gap-10 sm:gap-14 border-t border-slate-200 dark:border-neutral-800 mb-6">
            {TYPES.map((type) => (
              <button key={type} type="button" role="tab" aria-selected={onglet === type}
                onClick={() => changerOnglet(type)}
                className={`-mt-px pt-3 border-t-2 text-sm font-semibold tracking-widest transition-colors cursor-pointer ${
                  onglet === type
                    ? "border-accent text-slate-900 dark:text-white"
                    : "border-transparent text-slate-400 dark:text-neutral-500 hover:text-slate-700 dark:hover:text-neutral-300"
                }`}>
                ▦ {ONGLETS[type].label}
                <span className="ml-1.5 text-xs font-normal text-slate-400 dark:text-neutral-600">{compteurs[type]}</span>
              </button>
            ))}
          </div>

          {compteurs[onglet] === 0 ? (
            <p className="text-center text-slate-400 dark:text-neutral-500 italic py-16">{ONGLETS[onglet].vide}</p>
          ) : (
            <>
              {/* Recherche */}
              <label className="flex items-center gap-2 max-w-md mx-auto mb-4 px-4 py-2.5 rounded-full bg-slate-50 dark:bg-darkCard border border-slate-200 dark:border-neutral-800 focus-within:border-accent transition-colors">
                <span aria-hidden="true">🔍</span>
                <input type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)}
                  placeholder="Rechercher un projet, une techno…" aria-label="Rechercher un projet"
                  className="flex-1 min-w-0 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none" />
              </label>

              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                <button type="button" onClick={() => setTag(null)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all border ${
                    !tag
                      ? "bg-slate-900 border-slate-900 text-white dark:bg-white dark:border-white dark:text-darkBg"
                      : "bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300 hover:border-accent"
                  }`}>
                  Tous
                </button>
                {tagsVisibles.map((t) => (
                  <button key={t} type="button" onClick={() => setTag(tag === t ? null : t)} className={styleTag(tag === t)}>
                    {t}
                  </button>
                ))}
                {tags.length > NB_TAGS_VISIBLES && (
                  <button type="button" onClick={() => setTagsDeplies(!tagsDeplies)} className={styleTag(false)}
                    aria-label={tagsDeplies ? "Masquer des tags" : "Afficher tous les tags"}>
                    {tagsDeplies ? "−" : `+ ${tags.length - NB_TAGS_VISIBLES}`}
                  </button>
                )}
              </div>

              {/* Grille */}
              {resultats.length === 0 ? (
                <p className="text-center text-slate-400 dark:text-neutral-500 italic py-16">
                  Aucun projet ne correspond à ta recherche
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resultats.map((projet) => (
                    <ProjetCarte key={projet.id} projet={projet} onOuvrir={setProjetOuvert} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />

      {projetOuvert && (
        <ProjetModale key={projetOuvert.id} projet={projetOuvert} onFermer={() => setProjetOuvert(null)} />
      )}
    </div>
  );
};

export default PageProjets;
