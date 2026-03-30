import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Abonnements from "./pages/Abonnements.tsx";
import Activites from "./pages/Activites.tsx";
import NosClubs from "./pages/NosClubs.tsx";
import LevelUp from "./pages/LevelUp.tsx";
import NotFound from "./pages/NotFound.tsx";
import Contact from "./pages/Contact.tsx";
import Musculation from "./pages/ActivitiesSubRoutes/Musculation.tsx";
import Crossing from "./pages/ActivitiesSubRoutes/Crossing.tsx";
import CardioTraining from "./pages/ActivitiesSubRoutes/Cardio.tsx";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/abonnements" element={<Abonnements />} />
          <Route path="/activites" element={<Activites />} />
          <Route path="/nos-clubs" element={<NosClubs />} />
          <Route path="/level-up" element={<LevelUp />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/activites/musculation" element={<Musculation />} />
          <Route path="/activites/crossing" element={<Crossing />} />
          <Route path="/activites/cardio" element={<CardioTraining />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
