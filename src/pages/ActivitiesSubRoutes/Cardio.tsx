import React from 'react';
import { HeartPulse, Zap, Timer, CheckCircle2, ArrowRight, Flame } from 'lucide-react';
import Navbar from '@/components/Navbar';

const CardioTraining = () => {
  const features = [
    {
      title: "Parc Cardio Hi-Tech",
      desc: "Tapis de course, vélos elliptiques et rameurs Matrix dernière génération avec écrans connectés.",
      icon: <HeartPulse className="w-6 h-6" />
    },
    {
      title: "Zone HIIT & Performance",
      desc: "Espaces dédiés au travail fractionné pour brûler un maximum de calories en un minimum de temps.",
      icon: <Flame className="w-6 h-6" />
    },
    {
      title: "Suivi Biométrique",
      desc: "Connectez vos appareils pour suivre votre fréquence cardiaque et vos records en temps réel.",
      icon: <Timer className="w-6 h-6" />
    }
  ];

  const whyPractise = [
    "Améliore considérablement ton endurance cardiovasculaire",
    "Brûle les graisses efficacement et affine ta silhouette",
    "Réduit le stress et libère des endorphines (hormone du bonheur)",
    "Renforce ton cœur et améliore ta circulation sanguine",
    "Augmente ton énergie au quotidien et ton métabolisme"
  ];

  const otherActivities = [
    { title: "Musculation", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=500", link: "/musculation" },
    { title: "Cross Training", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=500", link: "/cross-training" },
    { title: "Yoga & Zen", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500", link: "/yoga" },
    { title: "Boxing Corner", img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=500", link: "/boxing" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-['Outfit'] overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&q=80" 
            alt="Cardio Training" 
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/80 to-[#0a0a0a]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-['Cinzel'] font-bold mb-6 tracking-tighter">
            DEPASSE TES <span className="text-yellow-500">LIMITES</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed uppercase tracking-[0.2em]">
            Endurance • Intensité • Vitalité
          </p>
        </div>
      </section>

      {/* 1. Définition Cardio */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-['Cinzel'] font-bold leading-tight">
              LE <span className="text-yellow-500">CARDIO TRAINING</span> <br/> C'EST QUOI ?
            </h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Le cardio-training regroupe toutes les activités physiques visant à augmenter la fréquence cardiaque. C’est l’outil ultime pour améliorer son souffle, renforcer son système immunitaire et transformer sa condition physique globale.
            </p>
            <div className="flex gap-4">
               <div className="bg-yellow-500/10 border border-yellow-500/20 px-4 py-2 rounded-full text-yellow-500 text-sm font-bold tracking-widest uppercase">Perte de poids</div>
               <div className="bg-yellow-500/10 border border-yellow-500/20 px-4 py-2 rounded-full text-yellow-500 text-sm font-bold tracking-widest uppercase">Endurance</div>
            </div>
          </div>
          <div className="flex-1 relative group">
            <div className="absolute -inset-4 bg-yellow-500/10 blur-2xl rounded-full group-hover:bg-yellow-500/20 transition-all"></div>
            <img 
              src="https://images.unsplash.com/photo-1434682772747-f16d3ea162c3?auto=format&fit=crop&q=80" 
              className="relative rounded-2xl shadow-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
              alt="Cardio Workout"
            />
          </div>
        </div>
      </section>

      {/* 2. Pourquoi pratiquer ? */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-['Cinzel'] font-bold mb-4">LES BÉNÉFICES <span className="text-yellow-500">SUR TON CORPS</span></h2>
          <div className="h-1 w-24 bg-yellow-500 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="relative order-2 lg:order-1">
             <img 
              src="/cardio.jpg" 
              className="rounded-2xl border border-white/10 shadow-2xl"
              alt="Endurance Cardio"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
          </div>
          
          <div className="space-y-6 order-1 lg:order-2">
            {whyPractise.map((item, index) => (
              <div key={index} className="flex items-start gap-4 bg-white/5 p-5 rounded-xl hover:bg-white/10 transition-colors border border-white/5">
                <CheckCircle2 className="text-yellow-500 w-6 h-6 mt-1 flex-shrink-0" />
                <p className="text-gray-200 text-lg">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SCROLL DES AUTRES ACTIVITÉS */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-['Cinzel'] font-bold uppercase tracking-tight">
              Explorer les <span className="text-yellow-500">disciplines</span>
            </h2>
            <p className="text-gray-500 mt-2">Changez de routine pour maximiser vos résultats</p>
          </div>
          <div className="hidden md:block text-gray-500 text-sm italic">
            Faites défiler →
          </div>
        </div>

        {/* Container du Scroll avec Snap */}
        <div className="flex overflow-x-auto gap-6 px-6 pb-8 no-scrollbar snap-x snap-mandatory">
          {otherActivities.map((activity, index) => (
            <div 
              key={index} 
              className="min-w-[280px] md:min-w-[350px] aspect-[4/5] relative rounded-2xl overflow-hidden group snap-center cursor-pointer border border-white/5 hover:border-yellow-500/30 transition-all duration-500"
            >
              <img 
                src={activity.img} 
                alt={activity.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 p-8 w-full">
                <h3 className="text-2xl font-['Cinzel'] font-bold mb-2 uppercase tracking-wide">{activity.title}</h3>
                <div className="flex items-center text-yellow-500 text-sm font-bold opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  DÉCOUVRIR LE CLUB <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/10 blur-[120px] rounded-full"></div>
        <div className="relative z-10">
            <h2 className="text-3xl font-['Cinzel'] mb-8 tracking-widest">PRÊT À BRÛLER LES CALORIES ?</h2>
            <button className="group relative px-8 py-2 overflow-hidden rounded-full bg-yellow-500 font-bold text-black transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10 uppercase tracking-widest">Prendre une séance offerte</span>
            </button>
        </div>
      </section>
    </div>
  );
};

export default CardioTraining;