import Navbar from "@/components/Navbar";
import LevelUpSection from "@/components/LevelUpSection";
import Footer from "@/components/Footer";
import heroInterior from "@/assets/hero-gym-interior.jpg";

const LevelUp = () => {
  return (
    <div className="min-h-screen pt-16">
      <Navbar />
<div className="relative h-[80vh] flex items-center overflow-hidden bg-black">
  {/* Image de fond avec overlay plus sombre pour un aspect mystérieux et sélectif */}
  <img 
    src={heroInterior} 
    alt="Programme de fidélité" 
    className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[10s] ease-out hover:scale-100" 
  />
  
  {/* Dégradé de noir profond */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

  <div className="relative z-10 container mx-auto px-6 lg:px-12">
    <div className="max-w-3xl border-l-2 border-yellow-400 pl-8 py-4">
      
      {/* Surtitre : Concept du programme */}
      <span className="text-yellow-400 uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
        Privilèges Membres
      </span>

      {/* Titre avec jeu de couleurs et typographie élégante */}
      <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-6 leading-tight">
        Events 
      </h1>

      {/* Description : Mise en avant de l'exclusivité */}
     <p className="text-gray-300 font-light text-lg md:text-xl max-w-xl leading-relaxed mb-8">
  Vivez l'exceptionnel au-delà de l'entraînement. Participez à nos événements exclusifs, des masterclasses privées aux rassemblements communautaires prestigieux. <br />
  <span className="text-white font-medium italic">Marquez l'histoire de votre progression dans des lieux d'exception.</span>
</p>

      {/* Action : Rejoindre le programme */}
      <div className="flex gap-4">
        <button className="bg-yellow-400 text-black px-10 py-4 text-sm font-black uppercase tracking-[0.2em] hover:bg-white transition-all duration-500 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
          Découvrir mes avantages
        </button>
      </div>
      
    </div>
  </div>

  {/* Élément décoratif : Cercle de lumière discret en arrière-plan */}
  <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
</div>
      <LevelUpSection />
      <Footer />
    </div>
  );
};

export default LevelUp;
