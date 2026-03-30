import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Abonnements", href: "/abonnements" },
    { label: "Activités & Options", href: "/activites" },
    { label: "Planing", href: "/nos-clubs" },
    { label: "Events", href: "/level-up" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center">
          <img
            src="/logo1.png"
            alt="Fitness Park Logo"
            className="h-48 w-auto" // Ajustez la hauteur selon vos besoins
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="font-heading text-sm font-bold uppercase tracking-wider text-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="#"
            className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Se connecter
          </Link>
          <Link to="/abonnements" className="btn-primary text-sm">
            Je m'inscris
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border px-4 py-6 space-y-4">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="block font-heading text-sm font-bold uppercase tracking-wider text-foreground hover:text-primary"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/abonnements"
            className="btn-primary text-sm inline-block mt-4"
          >
            Je m'inscris
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
