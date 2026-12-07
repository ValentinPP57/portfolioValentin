import { describe, it, expect } from 'vitest';
import { projets } from '../data/projets';
import {
  TYPES,
  dateVersNombre,
  trierProjets,
  filtrerProjets,
  tagsAffiches,
  tagsDuType,
  compterParType,
  projetsAccueil,
  lignesTerminal,
} from './projets';

const ids = (liste) => liste.map((p) => p.id);

describe('dateVersNombre', () => {
  it('convertit un mois et une année en nombre triable', () => {
    expect(dateVersNombre('Novembre 2026')).toBe(202611);
  });
  it('ignore la casse et les accents du mois', () => {
    expect(dateVersNombre('décembre 2025')).toBe(202512);
    expect(dateVersNombre('FEVRIER 2026')).toBe(202602);
  });
  it('renvoie 0 pour une date vide ou illisible', () => {
    expect(dateVersNombre('')).toBe(0);
    expect(dateVersNombre(undefined)).toBe(0);
    expect(dateVersNombre('bientôt')).toBe(0);
  });
});

describe('trierProjets', () => {
  it('met les épinglés en tête, du plus récent au plus ancien', () => {
    expect(ids(trierProjets(projets)).slice(0, 3)).toEqual([17, 5, 4]);
  });
  it('envoie les projets sans date à la fin', () => {
    const tries = trierProjets(projets);
    expect(tries[tries.length - 1].id).toBe(7);
  });
  it('départage deux projets du même mois par id décroissant', () => {
    const nonEpingles = projets.map((p) => ({ ...p, pinned: false }));
    expect(ids(trierProjets(nonEpingles)).slice(0, 3)).toEqual([20, 19, 18]);
  });
  it('ne modifie pas la liste reçue', () => {
    const avant = ids(projets);
    trierProjets(projets);
    expect(ids(projets)).toEqual(avant);
  });
});

describe('filtrerProjets', () => {
  const nbEpitech = projets.filter((p) => p.type === 'epitech').length;

  it('trouve une techno sans tenir compte des accents ni de la casse', () => {
    const res = ids(filtrerProjets(projets, { type: 'epitech', recherche: 'SECURITE' }));
    expect(res).toContain(4);
    expect(res).toContain(17);
  });
  it('ne filtre rien quand la recherche ne contient que des espaces', () => {
    expect(filtrerProjets(projets, { type: 'epitech', recherche: '   ' })).toHaveLength(nbEpitech);
  });
  it('combine le tag et la recherche', () => {
    expect(ids(filtrerProjets(projets, { type: 'epitech', tag: 'IA', recherche: 'veille' }))).toEqual([18]);
  });
  it('ne garde que le type demandé', () => {
    expect(filtrerProjets(projets, { type: 'perso' })).toEqual([]);
    expect(ids(filtrerProjets(projets, { type: 'pro' }))).toEqual([7]);
  });
  it('trouve plusieurs mots quel que soit leur ordre', () => {
    const res = ids(filtrerProjets(projets, { type: 'epitech', recherche: 'data python' }));
    expect(res).toContain(9);
    expect(res).toContain(10);
  });
  it('renvoie le résultat trié', () => {
    expect(ids(filtrerProjets(projets, { type: 'epitech' })).slice(0, 3)).toEqual([17, 5, 4]);
  });
});

describe('tags', () => {
  it('retire les tags redondants avec les onglets et les tags vides', () => {
    expect(tagsAffiches({ tags: ['Epitech', 'Web', ''] })).toEqual(['Web']);
    expect(tagsAffiches({ tags: ['Pro', 'Unity'] })).toEqual(['Unity']);
  });
  it('classe les tags d’un onglet du plus fréquent au moins fréquent', () => {
    const tags = tagsDuType(projets, 'epitech');
    expect(tags[0]).toBe('IA');
    expect(tags[1]).toBe('Web');
    expect(tags).not.toContain('Epitech');
    expect(new Set(tags).size).toBe(tags.length);
  });
});

describe('compterParType', () => {
  it('compte les projets de chaque onglet', () => {
    expect(compterParType(projets)).toEqual({ epitech: 18, pro: 1, perso: 0 });
  });
});

describe('projetsAccueil', () => {
  it('renvoie les épinglés triés', () => {
    expect(ids(projetsAccueil(projets))).toEqual([17, 5, 4]);
  });
  it('renvoie les 3 plus récents quand rien n’est épinglé', () => {
    expect(ids(projetsAccueil(projets.map((p) => ({ ...p, pinned: false }))))).toEqual([20, 19, 18]);
  });
});

describe('lignesTerminal', () => {
  it('génère des lignes par défaut à partir du titre', () => {
    expect(lignesTerminal({ title: 'Hack & Juice' })).toEqual(['$ cd hack-&-juice', '> README.md']);
  });
  it('utilise les lignes du projet quand elles existent', () => {
    expect(lignesTerminal({ title: 'X', terminal: ['$ a', '> b'] })).toEqual(['$ a', '> b']);
  });
});

describe('données', () => {
  it('a des ids uniques', () => {
    expect(new Set(ids(projets)).size).toBe(projets.length);
  });
  it('n’utilise que des types connus', () => {
    projets.forEach((p) => expect(TYPES).toContain(p.type));
  });
  it('donne un titre à chaque projet', () => {
    projets.forEach((p) => expect(p.title.trim()).not.toBe(''));
  });
  it('épingle Hack & Juice, Shifters et SentinelX', () => {
    expect(ids(projets.filter((p) => p.pinned)).sort((a, b) => a - b)).toEqual([4, 5, 17]);
  });
});
