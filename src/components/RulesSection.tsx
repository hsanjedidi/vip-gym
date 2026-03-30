import { UtilityPole, Shirt, Sparkles, Dumbbell, Users } from "lucide-react";

const rules = [
  {
    icon: <UtilityPole className="w-8 h-8 text-yellow-500" />, 
    text: "Serviette personnelle obligatoire",
  },
  {
    icon: <Shirt className="w-8 h-8 text-yellow-500" />,
    text: "Tenue de sport & chaussures propres obligatoires",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-yellow-500" />,
    text: "Nettoyer le matériel après utilisation",
  },
  {
    icon: <Dumbbell className="w-8 h-8 text-yellow-500" />,
    text: "Ranger les poids & accessoires",
  },
  {
    icon: <Users className="w-8 h-8 text-yellow-500" />,
    text: "Respect du personnel & des adhérents",
  },
];

const RulesSection = () => {
  return (
    <section className="py-16 bg-white text-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 uppercase tracking-wider">
          Règlement <span className="text-yellow-500">Intérieur</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {rules.map((rule, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4 group">
              {/* Le cercle est maintenant gris clair et passe au jaune au survol */}
              <div className="p-6 border-2 border-gray-100 rounded-full flex items-center justify-center group-hover:border-yellow-500 group-hover:bg-yellow-50 transition-all duration-300 shadow-sm">
                {rule.icon}
              </div>
              <p className="text-sm font-bold uppercase px-2 tracking-tight">
                {rule.text}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-16 text-center text-gray-500 italic">
          Merci de contribuer à un environnement propre, sécurisé et respectueux.
        </p>
      </div>
    </section>
  );
};

export default RulesSection;