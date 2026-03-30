import React from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin, Twitter, Facebook } from "lucide-react";
import Navbar from '@/components/Navbar';

const Contact = () => {
  return (
    <div className="min-h-screen bg-card text-white font-['Outfit'] overflow-x-hidden pt-24 pb-16 md:py-32 relative">
      <Navbar />

      {/* Barre Social Media Flottante (Visible sur desktop) */}
      <div className="hidden lg:flex flex-col fixed left-8 top-1/2 -translate-y-1/2 gap-6 z-50">
        {[
          { Icon: Instagram, href: "#" },
          { Icon: Linkedin, href: "#" },
          { Icon: Twitter, href: "#" },
          { Icon: Facebook, href: "#" }
        ].map((social, idx) => (
          <a 
            key={idx} 
            href={social.href} 
            className="group relative w-12 h-12 flex items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md hover:border-yellow-500 transition-all duration-500"
          >
            <social.Icon size={18} className="group-hover:text-yellow-500 transition-colors" />
            <span className="absolute left-14 scale-0 group-hover:scale-100 transition-transform bg-yellow-500 text-black text-[10px] font-bold py-1 px-3 rounded-full uppercase tracking-widest whitespace-nowrap">
              Suivez-nous
            </span>
          </a>
        ))}
        <div className="w-[1px] h-20 bg-gradient-to-b from-yellow-500/50 to-transparent mx-auto mt-2"></div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/5 blur-[120px] rounded-full -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-500/5 blur-[100px] rounded-full -z-10"></div>

      <div className="container mx-auto px-6 lg:pl-32">
        
        {/* Header de la page */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-5xl md:text-5xl font-['Cinzel'] font-bold mb-8 tracking-tight">
            Contact <span className="text-yellow-500 italic">Us</span>
          </h1>
          <div className="h-1 w-20 bg-yellow-500 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Une question ? Une idée de collaboration ? Notre équipe d'experts est là pour donner vie à vos ambitions les plus prestigieuses.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Section Infos de Contact */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl h-full">
              <h2 className="text-3xl font-['Cinzel'] font-bold mb-10 text-white tracking-wide">
                Nos <span className="text-yellow-500">Coordonnées</span>
              </h2>
              
              <div className="space-y-10">
                <div className="flex items-center gap-6 group">
                  <div className="bg-yellow-500/10 p-4 rounded-2xl group-hover:bg-yellow-500 transition-all duration-500">
                    <Mail className="text-yellow-500 group-hover:text-black" size={28} />
                  </div>
                  <div>
                    <p className="text-yellow-500/60 text-xs uppercase tracking-[0.2em] font-bold mb-1">Email</p>
                    <p className="text-xl font-medium tracking-wide underline decoration-yellow-500/20">vipgym.sousse@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="bg-yellow-500/10 p-4 rounded-2xl group-hover:bg-yellow-500 transition-all duration-500">
                    <Phone className="text-yellow-500 group-hover:text-black" size={28} />
                  </div>
                  <div>
                    <p className="text-yellow-500/60 text-xs uppercase tracking-[0.2em] font-bold mb-1">Téléphone</p>
                    <p className="text-xl font-medium tracking-wide">+216 20 353 010</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="bg-yellow-500/10 p-4 rounded-2xl group-hover:bg-yellow-500 transition-all duration-500">
                    <MapPin className="text-yellow-500 group-hover:text-black" size={28} />
                  </div>
                  <div>
                    <p className="text-yellow-500/60 text-xs uppercase tracking-[0.2em] font-bold mb-1">Localisation</p>
                    <p className="text-xl font-medium tracking-wide">Hammam Sousse </p>
                  </div>
                </div>
              </div>

              {/* Petit rappel réseaux mobiles */}
              <div className="mt-16 pt-8 border-t border-white/10 flex lg:hidden gap-6">
                {[Instagram, Linkedin, Twitter].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 text-yellow-500">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Formulaire de Contact */}
          <div className="lg:col-span-7 bg-[#0a0a0a] border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-yellow-500/80 ml-1">Nom complet</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Jean Dupont"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all placeholder:text-gray-600 text-white"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-[0.2em] font-bold text-yellow-500/80 ml-1">Email professionnel</label>
                  <input 
                    type="email" 
                    placeholder="jean@prestige.com"
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all placeholder:text-gray-600 text-white"
                  />
                </div>
              </div>

          

              <div className="space-y-3">
                <label className="text-xs uppercase tracking-[0.2em] font-bold text-yellow-500/80 ml-1">Votre message</label>
                <textarea 
                 
                  placeholder="Décrivez votre vision..."
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-all resize-none placeholder:text-gray-600 text-white"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="group relative w-full overflow-hidden bg-yellow-500 px-12 py-5 rounded-full font-bold text-black transition-all hover:scale-[1.01] active:scale-95 shadow-xl shadow-yellow-500/10"
              >
                <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
                  Envoyer la demande
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </span>
              </button>
            </form>
          </div>

          {/* SECTION MAP (Pleine largeur sous les deux colonnes) */}
          <div className="lg:col-span-12 w-full h-[500px] rounded-6xl  ">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2152771500355!2d2.301548815674395!3d48.86738577928859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fdd6306509b%3A0x6b3b5166299f0e6e!2sAv.%20Montaigne%2C%2075008%20Paris!5e0!3m2!1sfr!2sfr!4v1677500000000!5m2!1sfr!2sfr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation Luxe"
            ></iframe>
            {/* Overlay pour garder le style sombre par dessus la map */}
            <div className="absolute inset-0 pointer-events-none border-[12px] border-[#0a0a0a] rounded-3xl"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;