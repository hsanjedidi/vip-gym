import React, { useState } from "react";

const scheduleData = [
  { time: "08:30H", lundi: { name: "GLUTES", womenOnly: true }, mardi: null, mercredi: { name: "WOD STRENGTH", womenOnly: true }, jeudi: { name: "ATF", womenOnly: true }, vendredi: { name: "BODY BALANCE", womenOnly: false }, samedi: null },
  { time: "09:00H", lundi: { name: "SPRINT", womenOnly: false }, mardi: { name: "BODY PUMP", womenOnly: true }, mercredi: null, jeudi: { name: "BODY COMBAT", womenOnly: false }, vendredi: null, samedi: null },
  { time: "09:15H", lundi: null, mardi: null, mercredi: { name: "SPINNING", womenOnly: false }, jeudi: null, vendredi: { name: "BODY ATTACK", womenOnly: true }, samedi: null },
  { time: "09:30H", lundi: { name: "PILATES", womenOnly: true }, mardi: null, mercredi: null, jeudi: null, vendredi: null, samedi: { name: "TABATA", womenOnly: false } },
  { time: "10:00H", lundi: null, mardi: { name: "DANSE ORIENTALE", womenOnly: true }, mercredi: { name: "CARDIO MIX", womenOnly: true }, jeudi: { name: "CYCLING", womenOnly: true }, vendredi: null, samedi: null },
  { time: "10:15H", lundi: null, mardi: null, mercredi: null, jeudi: null, vendredi: null, samedi: { name: "YOGA", womenOnly: false } },
  { time: "17:30H", lundi: { name: "WOD STRENGTH", womenOnly: false }, mardi: { name: "CAF", womenOnly: false }, mercredi: { name: "CIRCUIT TRAINING", womenOnly: false }, jeudi: { name: "BODY ATTACK", womenOnly: false }, vendredi: { name: "PILATES", womenOnly: false }, samedi: null },
  { time: "18:15H", lundi: { name: "BODY ATTACK", womenOnly: false }, mardi: { name: "BODY PUMP", womenOnly: false }, mercredi: { name: "AFRO", womenOnly: false }, jeudi: { name: "DANSE ORIENTALE", womenOnly: true }, vendredi: { name: "BODY PUMP", womenOnly: false }, samedi: null },
  { time: "19:00H", lundi: { name: "ABDO", womenOnly: false }, mardi: { name: "SPRINT", womenOnly: false }, mercredi: { name: "YOGALATES", womenOnly: false }, jeudi: { name: "CROSSFIT", womenOnly: false }, vendredi: { name: "BODY COMBAT", womenOnly: false }, samedi: null },
];

const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

const ScheduleSection = () => {
  const [activeDay, setActiveDay] = useState("Lundi");

  return (
    <section className="bg-[#0f0f0f] text-white py-12 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter">
            PLANNING
          </h2>
          <div className="text-left md:text-right text-[10px] text-gray-400 font-mono space-y-1">
            <p>LUNDI - VENDREDI: 06:00H-23:00H</p>
            <p>SAMEDI: 08:00H-20:00H</p>
            <p>DIMANCHE: 08:00H-18:00H</p>
          </div>
        </div>

        {/* --- VUE MOBILE (Tabs + Liste) --- */}
        <div className="md:hidden">
          {/* Sélecteur de jours coulissant */}
          <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all whitespace-nowrap ${
                  activeDay === day 
                  ? "bg-white text-black" 
                  : "bg-white/5 text-gray-400 border border-white/10"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Liste des cours pour le jour sélectionné */}
          <div className="mt-4 space-y-3">
            {scheduleData.map((row, idx) => {
              const session = row[activeDay.toLowerCase()];
              if (!session) return null;
              return (
                <div 
                  key={idx} 
                  className={`flex items-center p-4 rounded-xl border ${
                    session.womenOnly 
                    ? "bg-pink-900/10 border-pink-500/30" 
                    : "bg-white/5 border-white/10"
                  }`}
                >
                  <span className="text-sm font-mono font-bold text-gray-500 w-20">
                    {row.time}
                  </span>
                  <div className="flex flex-col">
                    <span className={`text-sm font-black uppercase ${session.womenOnly ? "text-pink-500" : "text-white"}`}>
                      {session.name}
                    </span>
                    {session.womenOnly && (
                      <span className="text-[10px] text-pink-400 font-bold uppercase tracking-widest">
                        Femmes uniquement
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- VUE DESKTOP (Tableau classique) --- */}
        <div className="hidden md:block overflow-x-auto border border-white/5 rounded-2xl bg-white/[0.02]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-white/5">
                <th className="p-6 border-b border-white/10"></th>
                {days.map((day) => (
                  <th key={day} className="p-6 text-xs font-black uppercase tracking-[0.2em] border-b border-white/10 text-gray-400">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((row, index) => (
                <tr key={index} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors">
                  <td className="p-6 text-xs font-bold text-gray-600 font-mono">
                    {row.time}
                  </td>
                  {days.map((day) => {
                    const session = row[day.toLowerCase()];
                    return (
                      <td key={day} className="p-2 min-w-[140px]">
                        {session && (
                          <div className={`group relative p-4 rounded-lg text-center transition-all duration-300 cursor-default ${
                            session.womenOnly
                              ? "bg-[#e91e63] text-white shadow-lg shadow-pink-900/20 hover:scale-105"
                              : "bg-white/5 text-gray-300 border border-white/10 hover:border-white/30"
                          }`}>
                            <p className="text-[11px] font-black uppercase leading-tight tracking-tight">
                              {session.name}
                            </p>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer actions */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
             <span className="w-3 h-3 rounded-full bg-[#e91e63]"></span>
             <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
               Cours en rose = Réservé aux femmes
             </p>
          </div>
          <button className="w-full md:w-auto bg-white text-black px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#e91e63] hover:text-white transition-all transform active:scale-95">
            TÉLÉCHARGER LE PLANNING (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;