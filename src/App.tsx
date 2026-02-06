import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import BPharm from "./pages/academics/BPharm";
import DPharm from "./pages/academics/DPharm";
import AcademicCalendar from "./pages/academics/Calendar";
import Examinations from "./pages/academics/Examinations";
import Faculty from "./pages/Faculty";
import GrievanceRedressal from "./pages/grievance/Redressal";
import AntiRagging from "./pages/grievance/AntiRagging";
import ICC from "./pages/grievance/ICC";
import AdmissionProcess from "./pages/admissions/Process";
import Eligibility from "./pages/admissions/Eligibility";
import Fees from "./pages/admissions/Fees";
import Prospectus from "./pages/admissions/Prospectus";
import Placement from "./pages/Placement";
import { GalleryInfrastructure, GalleryLaboratories, GalleryEvents } from "./pages/Gallery";
import Alumni from "./pages/Alumni";
import WhyTims from "./pages/WhyTims";
import LifeAtTims from "./pages/LifeAtTims";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />

          {/* Academics */}
          <Route path="/academics/bpharm" element={<BPharm />} />
          <Route path="/academics/dpharm" element={<DPharm />} />
          <Route path="/academics/calendar" element={<AcademicCalendar />} />
          <Route path="/academics/examinations" element={<Examinations />} />

          {/* Faculty */}
          <Route path="/faculty" element={<Faculty />} />

          {/* Grievance */}
          <Route path="/grievance/redressal" element={<GrievanceRedressal />} />
          <Route path="/grievance/anti-ragging" element={<AntiRagging />} />
          <Route path="/grievance/icc" element={<ICC />} />

          {/* Admissions */}
          <Route path="/admissions/process" element={<AdmissionProcess />} />
          <Route path="/admissions/eligibility" element={<Eligibility />} />
          <Route path="/admissions/fees" element={<Fees />} />
          <Route path="/admissions/prospectus" element={<Prospectus />} />

          {/* Placement */}
          <Route path="/placement" element={<Placement />} />

          {/* Gallery */}
          <Route path="/gallery/infrastructure" element={<GalleryInfrastructure />} />
          <Route path="/gallery/laboratories" element={<GalleryLaboratories />} />
          <Route path="/gallery/events" element={<GalleryEvents />} />

          {/* Other Pages */}
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/why-tims" element={<WhyTims />} />
          <Route path="/life-at-tims" element={<LifeAtTims />} />
          <Route path="/contact" element={<Contact />} />

          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
