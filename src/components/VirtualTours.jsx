import React, { useState, useEffect, useMemo } from 'react';
import {
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Info,
  Phone,
  MessageCircle,
} from 'lucide-react';
import {
  propertiesData,
  filterProperties,
  consultancyInfo,
} from '../data/properties';

export default function VirtualTours({
  searchQuery = '',
  selectedConfigFilter = 'ALL',
  selectedProjectId,
  onSelectProject,
}) {
  const matchingProjects = useMemo(
    () => filterProperties(propertiesData, searchQuery, selectedConfigFilter),
    [searchQuery, selectedConfigFilter]
  );

  // Active project in gallery: prefer selectedProjectId if it is in the current search results
  const activeProject = useMemo(() => {
    if (matchingProjects.length === 0) return null;
    return (
      matchingProjects.find((p) => p.id === selectedProjectId) ||
      matchingProjects[0]
    );
  }, [matchingProjects, selectedProjectId]);

  const galleryItems = activeProject?.images?.gallery || [];
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [activeProject?.id]);

  const current = galleryItems[selectedIndex];

  const handlePrev = () => {
    if (galleryItems.length === 0) return;
    setSelectedIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  const handleNext = () => {
    if (galleryItems.length === 0) return;
    setSelectedIndex((prev) => (prev + 1) % galleryItems.length);
  };

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-white border-y border-slate-200/80 text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-200">
            <ImageIcon className="w-3.5 h-3.5 text-amber-700" /> Project Visual Gallery
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-slate-950">
            {activeProject
              ? `Visuals — ${activeProject.name}`
              : 'Project Visual Gallery'}
          </h2>
          <p className="text-slate-600 text-xs sm:text-base font-medium leading-relaxed">
            View photographs and renders for the project matching your search or selection. Select a project tab below to switch visuals.
          </p>
        </div>

        {/* Project Switcher Tabs (filtered by searchQuery) */}
        {matchingProjects.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {matchingProjects.map((project) => {
              const isActive = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject && onSelectProject(project.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-amber-500'
                  }`}
                >
                  {project.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Active Project Gallery OR Honest Empty State */}
        {activeProject && galleryItems.length > 0 && current ? (
          <>
            {/* Image Selector Pills */}
            <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-2 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              {galleryItems.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${
                    selectedIndex === idx
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>

            {/* Main Image Viewer */}
            <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-800">
              <div className="relative aspect-[16/10] sm:aspect-[2/1] max-h-[540px] w-full bg-slate-900 flex items-center justify-center">
                <img
                  src={current.image}
                  alt={`${current.title} — ${activeProject.name}`}
                  className="w-full h-full object-cover"
                />
                <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-slate-950/85 text-amber-300 text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/15">
                  Artistic Impression
                </div>

                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Desktop Overlay Caption */}
                <div className="hidden sm:block absolute bottom-6 left-6 max-w-xl bg-slate-950/85 backdrop-blur-md p-5 rounded-2xl border border-white/15 text-white text-left space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                    {current.category} ({selectedIndex + 1} / {galleryItems.length})
                  </span>
                  <h3 className="text-xl font-bold font-serif">{current.title}</h3>
                  <p className="text-xs text-slate-200 leading-relaxed">{current.caption}</p>
                </div>
              </div>

              {/* Mobile Caption Below Image */}
              <div className="sm:hidden p-4 bg-slate-900 text-white text-left space-y-1 border-t border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                  {current.category} ({selectedIndex + 1} / {galleryItems.length})
                </span>
                <h3 className="text-base font-bold font-serif">{current.title}</h3>
                <p className="text-xs text-slate-200 leading-relaxed">{current.caption}</p>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <Info className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950">
                {activeProject
                  ? `Project Visuals for ${activeProject.name} Are Awaited`
                  : `No Project Visuals for "${searchQuery.trim() || selectedConfigFilter}"`}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                {activeProject
                  ? 'Verified photographs and renders for this project have not yet been supplied. Contact RS Housing Realty directly for site photos or to schedule an in-person site visit.'
                  : 'No listed project currently matches your search filter. Contact RS Housing Realty for upcoming options in this locality.'}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={activeProject?.contact?.telHref || consultancyInfo.primaryContact.telHref}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>
                  Call RS Housing Realty ({activeProject?.contact?.phone || consultancyInfo.primaryContact.phone})
                </span>
              </a>
              <a
                href={
                  activeProject?.contact?.whatsappHref ||
                  `https://wa.me/${consultancyInfo.primaryContact.whatsappNumber}`
                }
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Photos on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
