import { useEffect } from 'react';
import './App.css';
import Navbar from "./components/Navbar";
import Accueil from "./components/Accueil";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // en arrivant depuis la page Projets avec une ancre (#contact...),
  // on défile jusqu'à la section une fois qu'elle est affichée
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a] transition-colors duration-500 font-mono">
      <Navbar/>
      <main className="text-slate-900 dark:text-white">
        <Accueil/>
        <Projects/>
        <Skills/>
        <Contact/>
      </main>
      <Footer/>
    </div>
  );
}

export default App;