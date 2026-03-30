import heroImg from "@/assets/hero-gym.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
   <picture className="absolute inset-0 w-full h-full">
  {/* Image pour Mobile (format portrait/carré) */}
  <source 
    media="(max-width: 768px)" 
    srcSet="/her.jpg" 
  />
  
  {/* Image par défaut (Desktop) */}
  <img
    src="https://d1nwmbf35sn2fq.cloudfront.net/s3fs-public/2025-10/FP_Header_home%20page_desktop_2880x650_V3.png?VersionId=35Gw7qJbmyefrwem2Hngj2ixyKZ1VIlB"
    alt="Salle de sport Fitness Park"
    className="w-full h-full object-cover"
    width={2880}
    height={650}
  />
</picture>
      <div className="absolute inset-0 bg-background/60" />

      <div className="relative z-10 text-center px-4 animate-fade-in-up">
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold leading-none mb-2">
          Ta salle de sport
        </h1>
        <span className="block text-5xl sm:text-7xl md:text-9xl font-extrabold italic text-foreground leading-none">
          partout
        </span>
        <span className="inline-block mt-2 bg-primary text-primary-foreground font-heading text-3xl sm:text-5xl md:text-7xl font-extrabold italic px-6 py-1 leading-tight">
          en illimité
        </span>

        <p className="mt-6 font-heading text-base sm:text-lg md:text-xl uppercase tracking-widest italic text-foreground/90">
          Entraîne toi de 6h à 23h, 7J/7 et 365 jours/an
        </p>

        <a
          href="#abonnements"
          className="btn-outline-light inline-block mt-8 text-sm sm:text-base"
        >
          Découvrir les abonnements
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
