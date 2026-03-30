import Navbar from "@/components/Navbar";
import SpacesSection from "@/components/SpacesSection";
import Footer from "@/components/Footer";
import heroInterior from "@/assets/hero-gym-interior.jpg";

const Activites = () => {
  return (
    <div className="min-h-screen pt-16">
      <Navbar />
<div className="relative h-[80vh] flex items-center overflow-hidden bg-black">
  {/* Image de fond avec effet de zoom subtil au chargement */}
  <img 
    src={heroInterior} 
    alt="Nos activités" 
    className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[10s] ease-out hover:scale-100" 
  />
  
  {/* Overlay Gradient profond pour l'élégance et la lisibilité */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

  <div className="relative z-10 container mx-auto px-6 lg:px-12">
    {/* Bordure d'accentuation sur le côté (ici en amber-500 pour le côté "Gold") */}
    <div className="max-w-3xl border-l-2 border-yellow-400 pl-8 py-4">
      
      {/* Surtitre en majuscules espacées */}
      <span className="text-yellow-400 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
        Performance & Design
      </span>

      {/* Titre avec jeu de graisses (Font-light vs Font-extrabold) */}
      <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-6 leading-tight">
        Activités & <span className="font-extrabold italic text-yellow-400">Options</span>
      </h1>

      {/* Description aérée */}
      <p className="text-gray-300 font-light text-lg md:text-xl max-w-xl leading-relaxed mb-8">
        Découvre tous nos espaces d'entraînement conçus pour te permettre d'atteindre tes objectifs avec une précision absolue.
      </p>

      {/* Bouton d'appel à l'action style Minimaliste/Luxe */}
      <div className="flex gap-4">
        <button className="bg-white text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-white transition-all duration-300">
          Explorer les espaces
        </button>
      </div>
      
    </div>
  </div>

  {/* Ligne décorative verticale en bas de section */}
  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
    <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent"></div>
  </div>
</div>
      <SpacesSection />
      <Footer />
    </div>
  );
};

export default Activites;
