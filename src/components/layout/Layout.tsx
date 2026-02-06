import { ReactNode, useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import AdmissionModal from "../AdmissionModal";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [showAdmissionModal, setShowAdmissionModal] = useState(false);

  useEffect(() => {
    // Show modal after a short delay on first visit
    const hasSeenModal = sessionStorage.getItem("tims_admission_modal_shown");
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setShowAdmissionModal(true);
        sessionStorage.setItem("tims_admission_modal_shown", "true");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <AdmissionModal open={showAdmissionModal} onOpenChange={setShowAdmissionModal} />
    </div>
  );
};

export default Layout;
