import { Check } from "lucide-react";

const plans = [
  {
    name: "3 mois",
    price: "480",
    features: ["Accès à 1 club", "Musculation & Cardio", "Accès 6h-23h"],
    popular: false,
  },
  {
    name: "6 mois",
    price: "780",

    features: ["Accès à tous les clubs", "Tous les espaces inclus", "Cours collectifs illimités", "Application mobile"],
    popular: true,
  },
  {
    name: "12 mois",
    price: "1380",
    features: [
      "Accès à tous les clubs",
      "Tous les espaces inclus",
      "Cours collectifs illimités",
      "Coaching personnalisé",
      "Espace bien-être",
      "Invités inclus",
    ],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="abonnements" className="section-darker py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-center">Nos abonnements</h2>
        <p className="text-muted-foreground font-body text-center max-w-xl mx-auto mb-12 text-sm md:text-base">
          Choisis l'abonnement qui te correspond et commence à t'entraîner dès maintenant.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-6 md:p-8 border transition-transform hover:scale-105 ${
                plan.popular
                  ? "border-primary bg-gradient-to-b from-primary/10 to-card scale-105"
                  : "border-border bg-secondary"
              }`}
            >
              {plan.popular && (
                <span className="inline-block bg-primary text-primary-foreground font-heading text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                  Populaire
                </span>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold font-heading text-primary">{plan.price}DT</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm font-body">
                    <Check size={16} className="text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`block text-center font-heading uppercase font-bold tracking-wider py-3 rounded-lg transition-all ${
                  plan.popular
                    ? "btn-primary w-full"
                    : "btn-outline-light w-full"
                }`}
              >
                Je m'inscris
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
