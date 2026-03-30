import React from 'react';
import { Calendar, Mic2, Users, ArrowRight, MapPin, MonitorPlay } from 'lucide-react';

// IMPORTATION DES COMPOSANTS SWIPER REACT
import { Swiper, SwiperSlide } from 'swiper/react';

// IMPORTATION DES STYLES SWIPER (Obligatoire)
import 'swiper/css';
import 'swiper/css/pagination';

// IMPORTATION DES MODULES SUPPLÉMENTAIRES (pagination)
import { Pagination, A11y } from 'swiper/modules';

// Données d'événements améliorées pour le carrousel
const eventsData = [
  {
    icon: Calendar,
    type: "Workshop",
    location: "Paris / Live",
    title: "Techniques Avancées de UI Design",
    desc: "Perfectionne ta maîtrise de Figma et des principes de design avec des experts du secteur.",
    date: "24 MAI"
  },
  {
    icon: Mic2,
    type: "Masterclass",
    location: "En ligne",
    title: "Le Design Thinking en Start-up",
    desc: "Apprends à appliquer des méthodes d'innovation rapides et efficaces pour tes projets.",
    date: "12 JUIN"
  },
  {
    icon: Users,
    type: "Meetup",
    location: "Lyon / Mixte",
    title: "Rencontre Design & Bières",
    desc: "Échange, partage tes retours d'expérience et élargis ton réseau professionnel.",
    date: "05 JUIL"
  },
  {
    icon: Calendar,
    type: "Workshop",
    location: "Bordeaux / Live",
    title: "Prototypage Interactif avec Protopie",
    desc: "Crée des interactions complexes et réalistes pour tes maquettes mobiles.",
    date: "19 JUIL"
  }
];

const EventsCarousel = () => {
  // Configuration pour les "pagination dots" personnalisés (style de ton image)
  const paginationConfig = {
    clickable: true,
    renderBullet: (index, className) => {
      return `<span class="${className} custom-bullet"></span>`;
    },
  };

  return (
    <section id="events-carousel" className="py-20 md:py-28 bg-card overflow-hidden text-white font-sans">
      <div className="container mx-auto px-4">
        
        {/* EN-TÊTE DE LA SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight tracking-tight">
              Nos Prochains <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Événements</span>
            </h2>
            <p className="text-slate-400 text-lg font-light">
              Inscris-toi à nos sessions exclusives pour booster tes compétences.
            </p>
          </div>
         
          
        </div>

        {/* CONTAINER DU CARROUSEL (Fond sombre de ton image) */}
        <div className="relative bg-[#111] rounded-[2rem] p-6 md:p-10 border border-white/5 shadow-inner-dark overflow-hidden">
          
          {/* Orbe décoratif en fond */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

          {/* LE COMPOSANT SWIPER PRINCIPAL */}
          <Swiper
            modules={[Pagination, A11y]} // Active les modules
            spaceBetween={20} // Espace entre les slides (en px)
            slidesPerView={1.2} // Nombre de slides visibles par défaut (mobile)
            centeredSlides={true} // Centre le slide actif
            pagination={paginationConfig} // Applique la config des dots
            grabCursor={true} // Change le curseur en main au survol
            loop={true} // Boucle infinie
            
            // CONFIGURATION RESPONSIVE (breakpoints)
            breakpoints={{
              640: {
                slidesPerView: 2.2,
                centeredSlides: false,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                centeredSlides: false,
                spaceBetween: 30,
              },
            }}
            
            className="events-swiper !pb-14" // Ajoute du padding en bas pour la pagination
          >
            {eventsData.map((event, index) => (
              <SwiperSlide key={index} className="h-full">
                {/* LA CARTE ÉVÉNEMENT (Slide 1, Slide 2, etc.) */}
                <div className="group bg-[#1a1a1a] rounded-3xl p-8 h-full border border-white/[0.03] hover:border-primary/30 transition-all duration-300 flex flex-col justify-between shadow-lg">
                  
                  <div>
                    {/* Header de la Carte */}
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 border border-primary/20 w-12 h-12 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          <event.icon size={26} strokeWidth={1.5} />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-widest text-slate-500 font-medium">{event.type}</p>
                          <p className="font-semibold text-white">{event.title.split(' ').slice(0,2).join(' ')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-extrabold text-white">{event.date.split(' ')[0]}</p>
                        <p className="text-sm uppercase tracking-wider text-primary font-bold">{event.date.split(' ')[1]}</p>
                      </div>
                    </div>

                    {/* Titre et Description */}
                    <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                      {event.desc}
                    </p>
                  </div>

                  {/* Footer de la Carte */}
                  <div className="mt-auto border-t border-white/5 pt-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      {event.location.includes('Live') ? <MonitorPlay size={16}/> : <MapPin size={16}/>}
                      {event.location}
                    </div>
                    <button className="text-white text-sm font-semibold flex items-center gap-1.5 group/btn">
                      S'inscrire
                      <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>

      {/* STYLES CSS PERSONNALISÉS POUR SWIPER (Pagination dots comme dans ton image) */}
      
    </section>
  );
};

// Icône d'aide supplémentaire pour le bouton s'inscrire
const ChevronRight = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

export default EventsCarousel;