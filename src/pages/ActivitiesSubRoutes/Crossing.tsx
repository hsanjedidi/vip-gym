import React from 'react';
import { Zap, Timer, Users, CheckCircle2, ArrowRight, Shield } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Link } from 'react-router-dom';

const CrossTraining = () => {
  const features = [
    {
      title: "WOD (Workout of the Day)",
      desc: "Chaque jour un nouvel entraînement varié pour ne jamais tomber dans la routine et choquer ton métabolisme.",
      icon: <Timer className="w-6 h-6" />
    },
    {
      title: "Équipement Athlétique",
      desc: "Kettlebells, barres d'haltérophilie, cordes à sauter, et rack de traction pour une préparation physique complète.",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Esprit de Communauté",
      desc: "Dépasse tes limites entouré de passionnés. L'énergie du groupe est ton meilleur allié pour performer.",
      icon: <Users className="w-6 h-6" />
    }
  ];

  const whyPractise = [
    "Améliore ton endurance cardiovasculaire et respiratoire",
    "Développe une force fonctionnelle utile dans ton quotidien",
    "Brûle un maximum de calories pendant et après l'effort (Afterburn effect)",
    "Gagne en agilité, en équilibre et en coordination",
    "Forge un mental d'acier face à l'intensité"
  ];

  const otherActivities = [
    { title: "Musculation", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=500", link: "/musculation" },
    { title: "Cardio Training", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=500", link: "/cardio" },
    { title: "Boxing Corner", img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=500", link: "/boxing" },
    { title: "Yoga & Zen", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500", link: "/yoga" },
    { title: "Cycling", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=500", link: "/cycling" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-['Outfit'] overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80" 
            alt="Cross Training Intensity" 
            className="w-full h-full object-cover opacity-50 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/80 to-[#0a0a0a]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-['Cinzel'] font-bold mb-6 tracking-tighter">
            L'ÉLITE DU <span className="text-yellow-500">CONDITIONNEMENT</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed uppercase tracking-[0.2em]">
            Agilité • Intensité • Dépassement
          </p>
        </div>
      </section>

      {/* 1. Qu'est-ce que le Cross Training ? */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-5xl font-['Cinzel'] font-bold leading-tight">
              QU'EST-CE QUE LE <br/> <span className="text-yellow-500">CROSS TRAINING ?</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              Le Cross Training est une méthode d'entraînement ultra-complète qui combine l'haltérophilie, la gymnastique et les sports d'endurance. 
            </p>
            <p className="text-gray-400 leading-relaxed">
              Contrairement à la musculation classique, on ne travaille pas un muscle isolé mais des mouvements fonctionnels à haute intensité. C'est le sport ultime pour devenir un athlète polyvalent, prêt à affronter n'importe quel défi physique.
            </p>
            
            {/* Features mini-grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {features.slice(0,2).map((f, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-lg">
                        <span className="text-yellow-500">{f.icon}</span>
                        <span className="text-sm font-bold uppercase tracking-wider">{f.title}</span>
                    </div>
                ))}
            </div>
          </div>
          <div className="flex-1 relative group">
            <div className="absolute -inset-4 bg-yellow-500/10 blur-2xl rounded-full group-hover:bg-yellow-500/20 transition-all"></div>
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80" 
              className="relative rounded-2xl shadow-2xl border border-white/10 hover:border-yellow-500/50 transition-all duration-700"
              alt="Cross Training Box"
            />
          </div>
        </div>
      </section>

      {/* 2. Pourquoi pratiquer ? */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-['Cinzel'] font-bold mb-4">DEVENEZ <span className="text-yellow-500">INARRÊTABLE</span></h2>
          <div className="h-1 w-24 bg-yellow-500 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           <div className="relative order-2 lg:order-1">
             <img 
              src="https://images.unsplash.com/photo-1533681018184-68bd1d883b97?auto=format&fit=crop&q=80" 
              className="rounded-2xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              alt="Bénéfices Cross Training"
            />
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

      {/* --- SECTION : HORIZONTAL SCROLL --- */}
      <section className="py-24 bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-['Cinzel'] font-bold">DÉCOUVRIR <span className="text-yellow-500">AUTRE CHOSE</span></h2>
            <p className="text-gray-500 mt-2">Variez vos plaisirs pour progresser plus vite</p>
          </div>
          <div className="hidden md:block text-gray-500 text-sm italic">
            Faites glisser pour explorer →
          </div>
        </div>

        <div className="flex overflow-x-auto gap-6 px-6 pb-8 no-scrollbar snap-x snap-mandatory">
          {otherActivities.map((activity, index) => (
            <Link 
              to={activity.link}
              key={index} 
              className="min-w-[280px] md:min-w-[350px] aspect-[4/5] relative rounded-2xl overflow-hidden group snap-center cursor-pointer"
            >
              <img 
                src={activity.img} 
                alt={activity.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 p-8 w-full">
                <h3 className="text-2xl font-['Cinzel'] font-bold mb-2">{activity.title}</h3>
                <div className="flex items-center text-yellow-500 text-sm font-bold opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  DÉCOUVRIR <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/10 blur-[120px] rounded-full"></div>
        <div className="relative z-10 px-4">
            <h2 className="text-3xl md:text-4xl font-['Cinzel'] mb-8 tracking-widest">SEREZ-VOUS LE PROCHAIN <span className="text-yellow-500">ATHLÈTE ?</span></h2>
            <button className="group relative px-8 py-2 overflow-hidden rounded-full bg-yellow-500 font-bold text-black transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10 uppercase tracking-widest">Relever le défi</span>
            </button>
        </div>
      </section>
    </div>
  );
};

export default CrossTraining;