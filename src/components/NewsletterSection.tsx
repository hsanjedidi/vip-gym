import { useState } from "react";
import { Mail } from "lucide-react";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="section-dark py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
            Reçois chaque mois nos dernières actus fitness !
          </h2>
          <p className="text-muted-foreground font-body text-sm mb-8">
            Reste informé en t'abonnant à la FP News ! Bons plans, recettes, conseils nutrition, 
            programme d'entraînement, actualités Fitness Park.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mail@mail.fr"
                className="w-full bg-secondary border border-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button type="submit" className="btn-primary rounded-lg text-sm whitespace-nowrap">
              S'abonner
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
