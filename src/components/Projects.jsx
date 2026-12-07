import { useState } from 'react';
import { projets } from '../data/projets';
import { projetsAccueil } from '../lib/projets';
import ProjetCarte from './ProjetCarte';
import ProjetModale from './ProjetModale';

// Section Projets de l'accueil : seulement les projets épinglés
const Projects = () => {
  const [projetOuvert, setProjetOuvert] = useState(null);
  const enAvant = projetsAccueil(projets);

  return (
    <section id="projects" className="py-24 transition-colors duration-500 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <h2 className="text-4xl font-bold text-center mb-20 underline decoration-accent underline-offset-8 text-slate-900 dark:text-white">
          Mes Projets
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {enAvant.map((projet) => (
            <ProjetCarte key={projet.id} projet={projet} onOuvrir={setProjetOuvert} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a href={`${import.meta.env.BASE_URL}projets/`}
            className="border-2 border-slate-900 dark:border-white px-8 py-3 rounded-full
            text-slate-900 dark:text-white
            hover:bg-slate-900 hover:text-white
            dark:hover:bg-white dark:hover:text-darkBg
            transition-all duration-300 font-medium inline-block">
            Voir tous mes projets
          </a>
        </div>
      </div>

      {projetOuvert && (
        <ProjetModale key={projetOuvert.id} projet={projetOuvert} onFermer={() => setProjetOuvert(null)} />
      )}
    </section>
  );
};

export default Projects;
