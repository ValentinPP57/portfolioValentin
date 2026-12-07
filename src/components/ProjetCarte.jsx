import { tagsAffiches, lignesTerminal } from '../lib/projets';

// Mini terminal affiché dans le cadre quand le projet n'a pas d'image
const MiniTerminal = ({ projet }) => (
  <div className="w-full h-full bg-[#0d0d0d] px-4 py-3 font-mono text-xs leading-relaxed text-left">
    <div className="flex gap-1.5 mb-2">
      <span className="w-2 h-2 rounded-full bg-neutral-700" />
      <span className="w-2 h-2 rounded-full bg-neutral-700" />
      <span className="w-2 h-2 rounded-full bg-neutral-700" />
    </div>
    {lignesTerminal(projet).map((ligne, i) => (
      <div key={i} className="truncate text-accent">
        <span className="text-neutral-500">{ligne.slice(0, 1)}</span>{ligne.slice(1)}
      </div>
    ))}
  </div>
);

const ProjetCarte = ({ projet, onOuvrir }) => {
  const image = projet.images && projet.images.length > 0 ? projet.images[0] : null;
  const tags = tagsAffiches(projet);

  return (
    <button type="button" onClick={() => onOuvrir(projet)}
      className="group relative w-full bg-lightCard dark:bg-darkCard rounded-3xl p-3 pb-5 border border-slate-300/70 dark:border-neutral-800 shadow-md dark:shadow-2xl text-center hover:-translate-y-1.5 hover:border-accent/50 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
      {projet.pinned && (
        <span className="absolute -top-2 -right-2 text-lg z-10" aria-label="Projet épinglé">📌</span>
      )}

      {/* cadre de l'image */}
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-neutral-800">
        {image ? (
          <img src={image} alt={projet.title} className="w-full h-full object-contain object-center p-2" />
        ) : (
          <MiniTerminal projet={projet} />
        )}
        {projet.shortDesc && (
          <div className="absolute inset-0 bg-black/85 flex items-center justify-center p-4 text-sm text-neutral-200 font-sans opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
            {projet.shortDesc}
          </div>
        )}
      </div>

      <div className="pt-3 px-1">
        <span className="block text-xs text-slate-400 dark:text-neutral-500 font-mono">{projet.date}</span>
        <h4 className="text-lg font-bold mt-1 mb-1 text-slate-900 dark:text-white">{projet.title}</h4>
        <p className="text-accent text-xs font-mono truncate">{tags.join(' | ') || " "}</p>
      </div>
    </button>
  );
};

export default ProjetCarte;
