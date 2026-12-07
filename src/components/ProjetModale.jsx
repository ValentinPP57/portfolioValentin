import { useEffect, useState } from 'react';

// Fiche détaillée d'un projet. Le parent l'affiche avec key={projet.id}
// pour que le diaporama reparte de la première image à chaque projet.
const ProjetModale = ({ projet, onFermer }) => {
  const [indexImages, setIndexImages] = useState(0);
  const images = projet.images || [];

  // bloque le scroll de la page et ferme avec Échap
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const Touche = (e) => { if (e.key === 'Escape') onFermer(); };
    window.addEventListener('keydown', Touche);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', Touche);
    };
  }, [onFermer]);

  const imageSuivante = (e) => {
    e.stopPropagation();
    setIndexImages((prev) => (prev + 1) % images.length);
  };

  const imagePrecedente = (e) => {
    e.stopPropagation();
    setIndexImages((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 md:p-8 animate-fade-in" onClick={onFermer}>
      <div className="bg-white dark:bg-neutral-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[35px] p-6 md:p-12 border border-slate-200 dark:border-neutral-800 shadow-2xl relative transform scale-100 transition-all duration-300 flex flex-col gap-8 custom-scrollbar text-left"
        onClick={(e) => e.stopPropagation()}>
        <button onClick={onFermer} aria-label="Fermer"
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-slate-500 dark:text-neutral-400 hover:text-accent dark:hover:text-accent transition-colors cursor-pointer text-xl font-bold z-10">
          ✕
        </button>
        <div>
          <div className="flex items-center gap-3">
            {projet.category && (
              <span className="text-xs uppercase tracking-widest text-accent font-bold px-3 py-1 bg-accent/10 rounded-full">
                {projet.category}
              </span>
            )}
            <span className="text-xs text-slate-400 dark:text-neutral-500 font-mono">
              {projet.date}
            </span>
          </div>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
            {projet.title || "Sans titre"}
          </h3>
          <p className="text-accent font-mono text-sm mt-2">{projet.tags.filter(t => t).join(' | ')}</p>
        </div>
        <div className="w-full h-64 md:h-[500px] shrink-0 bg-slate-100 dark:bg-neutral-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 relative group/carousel shadow-inner flex items-center justify-center">
          {images.length > 0 ? (<>
              <img src={images[indexImages]} alt={`${projet.title} — image ${indexImages + 1}`} className="w-full h-full object-contain object-center p-4 md:p-6 transition-all duration-300" />
              {images.length > 1 && (<>
                  <button onClick={imagePrecedente} aria-label="Image précédente" className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-lg">❮</button>
                  <button onClick={imageSuivante} aria-label="Image suivante" className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-accent transition-colors cursor-pointer text-lg">❯</button>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, idx) => (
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
          <p className="text-lg leading-relaxed font-light">{projet.longDesc || "Pas de description pour le moment."}</p>
        </div>
      </div>
    </div>
  );
};

export default ProjetModale;
