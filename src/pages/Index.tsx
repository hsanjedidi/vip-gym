import Navbar from "@/components/Navbar";
import PromoBanner from "@/components/PromoBanner";
import HeroSection from "@/components/HeroSection";
import SpacesSection from "@/components/SpacesSection";
import PricingSection from "@/components/PricingSection";
import ClubsSection from "@/components/ClubsSection";
import LevelUpSection from "@/components/LevelUpSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";
import RulesSection from "@/components/RulesSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <PromoBanner />
      <div className="pt-16">
        <HeroSection />
        <SpacesSection />
        <ClubsSection />
        
        <RulesSection /> {/* Ajout de la section ici */}
       
        <NewsletterSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
