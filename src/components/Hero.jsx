import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, ArrowRight, Building2, Calendar, ShieldCheck } from 'lucide-react';
import { consultancyInfo, propertiesData } from '../data/properties';

export default function Hero({ onOpenConsultation, onSelectProject }) {
  const [selectedProjectId, setSelectedProjectId] = useState(propertiesData[0].id);
  const [selectedConfig, setSelectedConfig] = useState('2 BHK');

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const projectObj = propertiesData.find((p) => p.id === selectedProjectId);
    onOpenConsultation({
      projectId: selectedProjectId,
      projectName: projectObj?.name,
      configuration: selectedConfig,
    });
  };

  const handleExploreProject = (id) => {
    if (onSelectProject) {
      onSelectProject(id);
    }
    const el = document.getElementById('project-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-mesh-fresh pt-8 pb-14 sm:pt-12 sm:pb-20 overflow-hidden text-slate-900 border-b border-slate-200/70">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-white border border-slate-300 px-3.5 py-1.5 rounded-full text-slate-900 text-xs font-bold shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
              <span>Pune Residential Property Consultancy — Moshi &amp; Charholi</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.14]">
              Thoughtful Guidance for{' '}
              <span className="gold-gradient-text">2, 2.5 &amp; 3 BHK Homes</span> in Pune.
            </h1>

            <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed max-w-2xl">
              <strong>RS Housing Realty</strong> assists homebuyers in reviewing residential builder projects across Pune with transparent project briefs, floor plans, cost-sheet details, and coordinated site visits.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-3 rounded-xl text-sm transition-all flex items-center gap-2 shadow-sm"
              >
                <Building2 className="w-4 h-4 text-amber-400" />
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => onOpenConsultation(null)}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-5 py-3 rounded-xl text-sm transition-all flex items-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Site Visit</span>
              </button>
            </div>

            {/* Featured Project Visual Preview (Mangalam Momento Brochure Render) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-fresh overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                <div className="sm:col-span-6 relative bg-momento-espresso">
                  <img
                    src="/images/projects/mangalam-momento/mangalam-momento-entrance.jpg"
                    alt="Mangalam Momento grand entrance and residential towers artistic impression"
                    className="w-full h-48 sm:h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-slate-950/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                    Artistic Impression (Brochure Render)
                  </span>
                </div>
                <div className="sm:col-span-6 p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                      Featured Builder Project
                    </span>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
                      Mangalam Momento
                    </h2>
                    <p className="text-xs text-slate-600 font-medium">
                      Moshi / Pune–Nashik Highway • 2, 2.5 &amp; 3 BHK • RERA: PR1260002601445
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleExploreProject('mangalam-momento')}
                      className="text-xs font-bold text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg transition-colors"
                    >
                      View Project Details
                    </button>
                    <button
                      onClick={() => handleExploreProject('charholi-residential-project')}
                      className="text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-2 rounded-lg transition-colors"
                    >
                      Charholi 2 &amp; 3 BHK
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Property & Site Visit Desk */}
          <div className="lg:col-span-5 animate-slide-up">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-fresh border border-slate-200 space-y-6">
              <div className="space-y-2 text-left">
                <span className="inline-block text-[11px] text-amber-900 font-extrabold uppercase tracking-wider bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
                  Property Enquiry &amp; Site Visit Desk
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-950">
                  Request Project Details or a Site Visit
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                  Select a project and preferred home configuration to connect directly with{' '}
                  <strong className="text-slate-900">Rahul Kashid</strong> &amp;{' '}
                  <strong className="text-slate-900">Sachin Shinde</strong>.
                </p>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="hero-project" className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Select Project
                  </label>
                  <select
                    id="hero-project"
                    value={selectedProjectId}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-950 text-sm font-semibold focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                  >
                    {propertiesData.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.name} ({project.shortLocation})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="hero-config" className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Preferred Configuration
                  </label>
                  <select
                    id="hero-config"
                    value={selectedConfig}
                    onChange={(e) => setSelectedConfig(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-950 text-sm font-semibold focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                  >
                    <option value="2 BHK">2 BHK Residence</option>
                    {selectedProjectId === 'mangalam-momento' && (
                      <option value="2.5 BHK">2.5 BHK Residence</option>
                    )}
                    <option value="3 BHK">3 BHK Residence</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Continue to Site Visit Form</span>
                </button>
              </form>

              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {consultancyInfo.founders.map((founder) => (
                    <a
                      key={founder.name}
                      href={founder.telHref}
                      className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span>
                        {founder.name.split(' ')[0]}: {founder.phone}
                      </span>
                    </a>
                  ))}
                </div>
                <a
                  href={`https://wa.me/${consultancyInfo.primaryContact.whatsappNumber}?text=${encodeURIComponent(
                    'Hello RS Housing Realty, I am interested in residential projects showcased on your website. Please share details.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp General Desk ({consultancyInfo.primaryContact.phone})</span>
                </a>
              </div>

              <div className="flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  Project details, brochures, and cost sheets are presented as supplied by developers/RS Housing Realty. Final terms and availability are subject to confirmation.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
