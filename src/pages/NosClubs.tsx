import Navbar from "@/components/Navbar";
import ClubsSection from "@/components/ClubsSection";
import Footer from "@/components/Footer";
import heroInterior from "@/assets/hero-gym-interior.jpg";

const NosClubs = () => {
  return (
    <div className="min-h-screen pt-16">
      <Navbar />
      <div className="relative h-[80vh] flex items-center overflow-hidden bg-black">
        {/* Image de fond avec effet Ken Burns (zoom lent) */}
        <img
          src={heroInterior}
          alt="Notre Planning"
          className="absolute inset-0 w-full h-full object-cover scale-110 transition-transform duration-[20s] ease-linear hover:scale-100"
        />

        {/* Overlay sombre avec dégradé progressif pour le contraste */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        <div className="relative z-10 container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl border-l-2 border-yellow-400 pl-8 py-4">
            {/* Surtitre Temporel */}
            <span className="text-yellow-400 uppercase tracking-[0.4em] text-xs font-bold mb-4 block">
              Maîtrisez votre temps
            </span>

            {/* Titre avec alternance de graisses */}
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white mb-6 leading-tight">
              Notre{" "}
              <span className="font-extrabold italic text-yellow-400">
                Planning
              </span>
            </h1>

            {/* Description raffinée */}
            <p className="text-gray-300 font-light text-lg md:text-xl max-w-xl leading-relaxed mb-8">
              Planifiez vos moments d'exception en toute simplicité. Une
              organisation millimétrée pour une expérience sans compromis.
            </p>

            {/* Bouton d'action dynamique */}
            <div className="flex gap-4">
              <button className="group relative overflow-hidden bg-transparent border border-white text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:text-black transition-colors duration-500">
                <span className="relative z-10">Réserver une séance</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Détail esthétique : Numérotation de section ou indicateur de scroll */}
      </div>
      <ClubsSection />
      <Footer />
    </div>
  );
};

export default NosClubs;
