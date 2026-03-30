import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// On ajoute Scrollbar et Parallax pour le côté "spécial"
import { Pagination, Autoplay, FreeMode, Scrollbar, Parallax } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import "swiper/css/scrollbar";

import musculationImg from "@/assets/musculation.jpg";
import cardioImg from "@/assets/cardio.jpg";
import crosstrainingImg from "@/assets/crosstraining.jpg";
import coursImg from "@/assets/cours-collectifs.jpg";
import boxingImg from "@/assets/boxing.jpg";
import { Link } from "react-router-dom";

const spaces = [
  { title: "Musculation",  image: musculationImg, path: "/activites/musculation" },
  { title: "Cardio Training", image: cardioImg, path: "/activites/cardio" },
  { title: "Cross Training", image: crosstrainingImg, path: "/activites/crossing" },
  { title: "Cours Collectifs", image: coursImg, path: "/activites/cours-collectifs" },
  { title: "Boxing", image: boxingImg, path: "/activites/boxing" },
];

const SpacesSection = () => {
  return (
    <section id="espaces" className="section-dark bg-white py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <p className="text-primary font-heading text-sm uppercase tracking-[0.3em] mb-2">
              Inclus
            </p>
            <h2 className="text-4xl md:text-6xl font-black mb-4 text-black tracking-tighter">
              NOS ESPACES
            </h2>
            <p className="text-muted-foreground font-body text-sm md:text-base border-l-2 border-primary pl-4">
              Dépasse-toi dans des salles dernière génération entièrement équipées.
            </p>
          </div>
          
          {/* Le bouton est déplacé ici pour un look plus "Gallery" */}
       
        </div>

        <Swiper
          modules={[Pagination, Autoplay, FreeMode, Scrollbar, Parallax]}
          parallax={true}
          spaceBetween={30}
          slidesPerView={1.2}
          grabCursor={true}
          speed={1000}
          scrollbar={{
            draggable: true,
            dragSize: 100,
            hide: false,
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 2.8 },
          }}
          className="!overflow-visible pb-20"
        >
          {spaces.map((space) => (
            <SwiperSlide key={space.title}>
              <Link
                to={space.path}
                className="group relative block overflow-hidden rounded-2xl aspect-[3/4] w-full bg-neutral-900"
              >
                {/* Effet Parallaxe sur l'image */}
                <div className="absolute inset-0 w-[120%] h-full" data-swiper-parallax="20%">
                    <img
                        src={space.image}
                        alt={space.title}
                        className="w-full h-full object-cover opacity-70 transition-transform duration-1000 group-hover:scale-110 group-hover:opacity-100"
                    />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 
                    className="text-2xl md:text-3xl font-black text-white mb-2 uppercase italic tracking-tighter"
                    data-swiper-parallax="-100"
                  >
                    {space.title}
                  </h3>
             
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* --- CSS CUSTOM POUR LA SCROLLBAR "SPÉCIALE" --- */}
      <style dangerouslySetInnerHTML={{ __html: `
        .swiper-scrollbar {
          height: 2px !important;
          background: rgba(0,0,0,0.1) !important;
          width: 50% !important;
          margin: 0 auto !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 40px !important;
        }
        .swiper-scrollbar-drag {
          background: #d4af37 !important; /* Ou ta couleur primary */
          height: 4px !important;
          top: -1px !important;
        }
        .swiper-pagination-bullet-active {
            background: #d4af37 !important;
        }
      `}} />
    </section>
  );
};

export default SpacesSection;