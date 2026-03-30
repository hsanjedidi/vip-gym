import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        
        {/* --- Section Logo Centrée --- */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="mb-4"> 
            <img 
              src="/logo1.png" 
              alt="Fitness Park Logo" 
              className="h-64  w-auto object-contain" 
            />
          </div>
          <p className="text-xs text-muted-foreground max-w-[250px]">
            Votre partenaire fitness à Sousse. L'excellence au service de votre corps.
          </p>
        </div>

        {/* --- Grille des liens (3 colonnes sur desktop) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 text-center">
          
          {/* Section Liens Utiles */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-foreground uppercase tracking-wider">
              Liens utiles
            </h4>
            <ul className="space-y-2 text-sm font-body text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Nos abonnements</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Activités</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Events</a></li>
            </ul>
          </div>

          {/* Section Légal */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-foreground uppercase tracking-wider">
              Légal
            </h4>
            <ul className="space-y-2 text-sm font-body text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">CGV</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookies</a></li>
            </ul>
          </div>

          {/* Section Contact */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-foreground uppercase tracking-wider">
              Contact
            </h4>
            <p className="text-sm text-muted-foreground">
              Sousse, Tunisie<br />
              <span className="font-medium text-foreground">contact@vipgym.tn</span>
            </p>
          </div>
        </div>

        {/* Barre de copyright */}
        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground font-body">
          © 2026 Vip Gym Sousse. Tous droits réservés. Design by <span className="font-bold text-foreground">Technoshark</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;