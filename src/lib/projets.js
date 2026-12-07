// Fonctions de tri, de recherche et de filtrage des projets

export const TYPES = ["epitech", "pro", "perso"];
export const NB_TAGS_VISIBLES = 7;

const MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];

// Tags qui répètent juste le nom de l'onglet
const TAGS_ONGLETS = ["Epitech", "Pro", "Perso"];

// minuscules et sans accents
export const normaliser = (texte = "") =>
  texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// "Novembre 2026" -> 202611, date vide ou illisible -> 0
export const dateVersNombre = (date) => {
  const [mois, annee] = normaliser(date).trim().split(/\s+/);
  const indexMois = MOIS.indexOf(mois);
  const an = Number(annee);
  if (indexMois === -1 || !an) return 0;
  return an * 100 + indexMois + 1;
};

// épinglés d'abord, puis du plus récent au plus ancien
export const trierProjets = (liste) =>
  [...liste].sort((a, b) =>
    Number(!!b.pinned) - Number(!!a.pinned) ||
    dateVersNombre(b.date) - dateVersNombre(a.date) ||
    b.id - a.id
  );

export const tagsAffiches = (projet) =>
  projet.tags.filter((tag) => tag && tag.trim() !== "" && !TAGS_ONGLETS.includes(tag));

export const filtrerProjets = (liste, { type, tag = null, recherche = "" }) => {
  // chaque mot doit être trouvé, dans n'importe quel ordre
  const mots = normaliser(recherche).split(/\s+/).filter(Boolean);
  return trierProjets(
    liste.filter((p) => {
      if (p.type !== type) return false;
      if (tag && !p.tags.includes(tag)) return false;
      const texte = normaliser([p.title, p.shortDesc, p.longDesc, ...p.tags].join(" "));
      return mots.every((mot) => texte.includes(mot));
    })
  );
};

// tags d'un onglet, du plus fréquent au moins fréquent
export const tagsDuType = (liste, type) => {
  const compte = {};
  liste
    .filter((p) => p.type === type)
    .flatMap(tagsAffiches)
    .forEach((tag) => { compte[tag] = (compte[tag] || 0) + 1; });
  return Object.keys(compte).sort((a, b) => compte[b] - compte[a] || a.localeCompare(b));
};

export const compterParType = (liste) =>
  Object.fromEntries(TYPES.map((type) => [type, liste.filter((p) => p.type === type).length]));

// projets montrés sur l'accueil : les épinglés, sinon les 3 plus récents
export const projetsAccueil = (liste) => {
  const epingles = liste.filter((p) => p.pinned);
  return epingles.length > 0 ? trierProjets(epingles) : trierProjets(liste).slice(0, 3);
};

export const lignesTerminal = (projet) =>
  projet.terminal ?? [`$ cd ${normaliser(projet.title).replace(/\s+/g, "-")}`, "> README.md"];
