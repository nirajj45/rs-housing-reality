import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertiesGrid from './components/PropertiesGrid';
import Neighborhoods from './components/Neighborhoods';
import RoiEmiCalculator from './components/RoiEmiCalculator';
import TrustCraftsmanship from './components/TrustCraftsmanship';
import VirtualTours from './components/VirtualTours';
import Testimonials from './components/Testimonials';
import SiteVisitBooking from './components/SiteVisitBooking';
import Footer from './components/Footer';
import { X, CheckCircle2, Phone, Calendar, ArrowUp, MessageCircle, Mail } from 'lucide-react';

export default function App() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationDetails, setConsultationDetails] = useState(null);

  // Global Toast
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleOpenConsultation = (service = null) => {
    setConsultationDetails(service || null);
    setIsConsultationModalOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-navy-900 font-sans selection:bg-gold-500 selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-navy-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-gold-500/40 flex items-center gap-3 animate-slideUp">
          <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="p-1 hover:text-gold-400">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <Navbar
        onOpenConsultation={() => handleOpenConsultation(null)}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 1. Hero Landing Page */}
        <Hero
          onOpenConsultation={(data) => handleOpenConsultation(data)}
        />

        {/* 2. Charholi (Bk) Property Services & Advisory (Replaces fake property listings) */}
        <PropertiesGrid
          onSelectConsultation={(srv) => handleOpenConsultation(srv)}
        />

        {/* 3. Charholi (Bk) Location Advantage Blueprint */}
        <Neighborhoods />

        {/* 4. Financial EMI & ROI Calculator */}
        <RoiEmiCalculator />

        {/* 5. Why Choose RS Housing Reality & Meet The Owners (Rahul Kashid & Sachin Shinde) */}
        <TrustCraftsmanship />

        {/* 6. Virtual Experience & Showroom Walkthroughs */}
        <VirtualTours />

        {/* 7. Charholi Homeowner & Investor Testimonials */}
        <Testimonials />

        {/* 8. Lead Generation & Direct Contact Section */}
        <SiteVisitBooking
          preselectedService={consultationDetails?.serviceTitle || consultationDetails?.category}
          prefilledMessage={consultationDetails?.budget ? `Target budget: ${consultationDetails.budget}` : ''}
          onSubmitSuccess={(data) => showToast(`Inquiry received for ${data.fullName}! Confirmation ID: ${data.bookingId}`)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Consultation Modal Popup */}
      {isConsultationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsConsultationModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-navy-900 text-white hover:text-gold-400 z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-2">
              <SiteVisitBooking
                preselectedService={consultationDetails?.serviceTitle || consultationDetails?.category}
                prefilledMessage={consultationDetails?.budget ? `Target budget: ${consultationDetails.budget}` : ''}
                onSubmitSuccess={(data) => {
                  showToast(`Inquiry received for ${data.fullName}! Confirmation ID: ${data.bookingId}`);
                  setIsConsultationModalOpen(false);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 left-6 z-30 flex flex-col gap-3">
        <a
          href="https://wa.me/917420894346?text=Hello%20RS%20Housing%20Reality,%20I%20want%20property%20consultation%20in%20Charholi%20(Bk)."
          target="_blank"
          rel="noreferrer"
          className="bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl border border-emerald-400 hover:scale-110 transition-transform flex items-center justify-center"
          title="WhatsApp RS Housing Reality"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <a
          href="tel:9960139916"
          className="bg-navy-900 text-gold-400 p-3.5 rounded-full shadow-2xl border border-gold-500/40 hover:scale-110 transition-transform flex items-center justify-center"
          title="Call Rahul Kashid: 9960139916"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-30 bg-gold-500 text-navy-950 p-3 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center font-bold"
        title="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

    </div>
  );
}
