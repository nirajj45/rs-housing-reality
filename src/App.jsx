import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertiesGrid from './components/PropertiesGrid';
import ProjectDetailSection from './components/ProjectDetailSection';
import VirtualTours from './components/VirtualTours';
import Neighborhoods from './components/Neighborhoods';
import RoiEmiCalculator from './components/RoiEmiCalculator';
import TrustCraftsmanship from './components/TrustCraftsmanship';
import SiteVisitBooking from './components/SiteVisitBooking';
import Footer from './components/Footer';
import BrochureModal from './components/BrochureModal';
import FloorPlanModal from './components/FloorPlanModal';
import { X, CheckCircle2, Phone, ArrowUp, MessageCircle } from 'lucide-react';
import { consultancyInfo, propertiesData } from './data/properties';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(propertiesData[0].id);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [consultationDetails, setConsultationDetails] = useState(null);
  const [brochureProject, setBrochureProject] = useState(null);
  const [floorPlanState, setFloorPlanState] = useState(null); // { property, plan }
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 6000);
  };

  const handleOpenConsultation = (details = null) => {
    setConsultationDetails(details || null);
    setIsConsultationModalOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-slate-900 font-sans selection:bg-amber-500 selection:text-white pb-16 md:pb-0">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-amber-500/40 flex items-center gap-3 max-w-sm">
          <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="p-1 hover:text-amber-400"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* Main Content */}
      <main className="flex-grow">
        <Hero
          onOpenConsultation={handleOpenConsultation}
          onSelectProject={(id) => setSelectedProjectId(id)}
        />

        <PropertiesGrid
          onSelectProject={(id) => setSelectedProjectId(id)}
          onSelectConsultation={handleOpenConsultation}
          onOpenBrochure={(project) => setBrochureProject(project)}
        />

        <ProjectDetailSection
          selectedProjectId={selectedProjectId}
          onSelectProject={(id) => setSelectedProjectId(id)}
          onOpenFloorPlan={(property, plan) => setFloorPlanState({ property, plan })}
          onOpenBrochure={(project) => setBrochureProject(project)}
          onOpenConsultation={handleOpenConsultation}
        />

        <VirtualTours />

        <Neighborhoods />

        <RoiEmiCalculator />

        <TrustCraftsmanship />

        <SiteVisitBooking
          preselectedProjectId={consultationDetails?.projectId}
          preselectedConfig={consultationDetails?.configuration}
          prefilledMessage={consultationDetails?.message || ''}
          onActionNotice={(msg) => showToast(msg)}
        />
      </main>

      {/* Footer */}
      <Footer onSelectProject={(id) => setSelectedProjectId(id)} />

      {/* Site Visit / Enquiry Modal */}
      {isConsultationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsConsultationModalOpen(false)}
              className="sticky top-4 float-right mr-4 mt-4 p-2 rounded-full bg-slate-900 text-white hover:text-amber-400 z-10"
              aria-label="Close site visit modal"
            >
              <X className="w-5 h-5" />
            </button>
            <SiteVisitBooking
              preselectedProjectId={consultationDetails?.projectId}
              preselectedConfig={consultationDetails?.configuration}
              prefilledMessage={consultationDetails?.message || ''}
              onActionNotice={(msg) => {
                showToast(msg);
                setIsConsultationModalOpen(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Brochure Download Modal */}
      {brochureProject && (
        <BrochureModal
          property={brochureProject}
          onClose={() => setBrochureProject(null)}
        />
      )}

      {/* Floor Plan Modal */}
      {floorPlanState && (
        <FloorPlanModal
          property={floorPlanState.property}
          plan={floorPlanState.plan}
          onClose={() => setFloorPlanState(null)}
          onBookVisit={(details) => handleOpenConsultation(details)}
        />
      )}

      {/* Mobile Sticky Quick-Action Bar (prevents floating circles overlapping content) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-slate-950/95 backdrop-blur-md border-t border-amber-500/30 px-2 py-2 grid grid-cols-4 gap-1.5 text-[11px] font-bold text-white shadow-2xl">
        <a
          href={consultancyInfo.founders[0].telHref}
          className="flex flex-col items-center justify-center py-1 rounded-lg bg-slate-900 text-amber-300"
        >
          <Phone className="w-3.5 h-3.5 mb-0.5" />
          <span>Rahul</span>
        </a>
        <a
          href={consultancyInfo.founders[1].telHref}
          className="flex flex-col items-center justify-center py-1 rounded-lg bg-slate-900 text-amber-300"
        >
          <Phone className="w-3.5 h-3.5 mb-0.5" />
          <span>Sachin</span>
        </a>
        <a
          href={`https://wa.me/${consultancyInfo.primaryContact.whatsappNumber}?text=${encodeURIComponent(
            'Hello RS Housing Realty, I would like to enquire about residential properties.'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-1 rounded-lg bg-emerald-600 text-white"
        >
          <MessageCircle className="w-3.5 h-3.5 mb-0.5" />
          <span>WhatsApp</span>
        </a>
        <button
          onClick={scrollToTop}
          className="flex flex-col items-center justify-center py-1 rounded-lg bg-amber-500 text-slate-950 font-extrabold"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-3.5 h-3.5 mb-0.5" />
          <span>Top</span>
        </button>
      </div>

      {/* Desktop Floating Quick Contact Buttons */}
      <div className="hidden md:flex fixed bottom-5 left-5 z-30 flex-col gap-2.5">
        <a
          href={`https://wa.me/${consultancyInfo.primaryContact.whatsappNumber}?text=${encodeURIComponent(
            'Hello RS Housing Realty, I would like to enquire about residential properties.'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="bg-emerald-600 text-white p-3 rounded-full shadow-xl border border-emerald-400 hover:scale-105 transition-transform flex items-center justify-center"
          title="WhatsApp RS Housing Realty"
          aria-label="WhatsApp RS Housing Realty"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <a
          href={consultancyInfo.primaryContact.telHref}
          className="bg-slate-900 text-amber-400 p-3 rounded-full shadow-xl border border-amber-500/40 hover:scale-105 transition-transform flex items-center justify-center"
          title={`Call ${consultancyInfo.primaryContact.name}: ${consultancyInfo.primaryContact.phone}`}
          aria-label={`Call ${consultancyInfo.primaryContact.name}`}
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>

      {/* Desktop Scroll to Top */}
      <button
        onClick={scrollToTop}
        className="hidden md:flex fixed bottom-5 right-5 z-30 bg-amber-500 hover:bg-amber-600 text-slate-950 p-3 rounded-full shadow-xl hover:scale-105 transition-transform items-center justify-center font-bold"
        title="Scroll to top"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
