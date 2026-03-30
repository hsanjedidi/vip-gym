import Navbar from "@/components/Navbar";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";
import heroInterior from "@/assets/hero-gym-interior.jpg";

const Abonnements = () => {
  return (
    <div className="min-h-screen pt-16">
      <Navbar />
<div className="relative h-[80vh] flex items-center overflow-hidden bg-black">
  {/* Image de fond avec un zoom léger pour l'effet premium */}
  <img 
    src={heroInterior} 
    alt="Salle de sport de luxe" 
    className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[10s] ease-out hover:scale-100" 
  />
  
  {/* Overlay Gradient : Plus profond en bas pour faire ressortir le texte */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

  <div className="relative z-10 container mx-auto px-6 lg:px-12">
    <div className="max-w-3xl border-l-2 border-yellow-400 pl-8 py-4">
      
      {/* Surtitre discret */}
      <span className="text-yellow-400 uppercase tracking-[0.3em] text-xs font-bold mb-4 block">
        L'Excellence à votre portée
      </span>

      {/* Titre avec Serif ou Sans-serif ultra-bold */}
      <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-6 leading-tight">
        Nos <span className="font-extrabold italic">Abonnements</span>
      </h1>

      {/* Description raffinée */}
      <p className="text-gray-300 font-light text-lg md:text-xl max-w-xl leading-relaxed mb-8">
        Découvrez une expérience fitness sur-mesure. Des équipements de pointe et un accompagnement d'élite dans nos clubs exclusifs.
      </p>

      {/* Call to action optionnel pour le look "Luxe" */}
      <div className="flex gap-4">
        <button className="bg-white text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-white transition-all duration-300">
          Explorer les offres
        </button>
      </div>
      
    </div>
  </div>

  {/* Élément décoratif : Ligne fine de scroll ou de design */}
  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
    <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent"></div>
  </div>
</div>
      <PricingSection />
      <Footer />
    </div>
  );
};

export default Abonnements;
