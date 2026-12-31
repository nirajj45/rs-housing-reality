import React, { useMemo } from 'react';
import {
  MapPin,
  Building2,
  CheckCircle2,
  ArrowRight,
  Phone,
  FileText,
  Info,
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import { propertiesData, filterProperties } from '../data/properties';

export default function PropertiesGrid({
  searchQuery = '',
  onSearchChange,
  selectedConfigFilter = 'ALL',
  onConfigFilterChange,
  onSelectProject,
  onSelectConsultation,
  onOpenBrochure,
}) {
  const uniqueLocalities = useMemo(() => {
    const locs = propertiesData
      .map((p) => p.locality)
      .filter(Boolean);
    return Array.from(new Set(locs));
  }, []);

  const filteredProjects = useMemo(
    () => filterProperties(propertiesData, searchQuery, selectedConfigFilter),
    [searchQuery, selectedConfigFilter]
  );

  const handleViewDetails = (projectId) => {
    if (onSelectProject) {
      onSelectProject(projectId);
    }
    const el = document.getElementById('project-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const resetFilters = () => {
    if (onSearchChange) onSearchChange('');
    if (onConfigFilterChange) onConfigFilterChange('ALL');
  };

  return (
    <section id="projects" className="py-16 sm:py-20 bg-white border-b border-slate-200/80 text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="text-left space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-200">
              <Building2 className="w-3.5 h-3.5 text-amber-700" /> Ongoing Projects &amp; Listings
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-950">
              {searchQuery.trim()
                ? `Projects Matching "${searchQuery.trim()}"`
                : 'Ongoing Residential Projects in Pune'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
              Browse projects by location. More localities and builder projects will be added here as details are confirmed.
            </p>
          </div>

          <div className="text-xs font-bold text-slate-700 bg-slate-100 px-4 py-2 rounded-xl border border-slate-200 self-start md:self-auto">
            Showing {filteredProjects.length} of {propertiesData.length} Listed Project
            {propertiesData.length === 1 ? '' : 's'}
          </div>
        </div>

        {/* Inline Filter Bar */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          {/* Location Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSearchChange && onSearchChange('')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                !searchQuery.trim()
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-500'
              }`}
            >
              All Locations ({propertiesData.length})
            </button>
            {uniqueLocalities.map((loc) => {
              const active = searchQuery.trim().toLowerCase() === loc.toLowerCase();
              const count = propertiesData.filter(
                (p) => p.locality?.toLowerCase() === loc.toLowerCase()
              ).length;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => onSearchChange && onSearchChange(loc)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-500'
                  }`}
                >
                  {loc} ({count})
                </button>
              );
            })}
          </div>

          {/* Search & Config Controls */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                placeholder="Filter by place or landmark..."
                aria-label="Filter projects by place or landmark"
                className="w-full sm:w-56 bg-white border border-slate-300 rounded-xl pl-8 pr-8 py-2 text-xs font-semibold text-slate-950 focus:outline-none focus:border-amber-600"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange && onSearchChange('')}
                  className="absolute right-2 text-slate-400 hover:text-slate-700"
                  aria-label="Clear filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={selectedConfigFilter}
              onChange={(e) => onConfigFilterChange && onConfigFilterChange(e.target.value)}
              aria-label="Filter by BHK"
              className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-950 focus:outline-none focus:border-amber-600"
            >
              <option value="ALL">All BHKs</option>
              <option value="2 BHK">2 BHK</option>
              <option value="2.5 BHK">2.5 BHK</option>
              <option value="3 BHK">3 BHK</option>
            </select>
          </div>
        </div>

        {/* Project Results Grid OR Empty Location State */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => {
              const isMangalam = project.id === 'mangalam-momento';

              return (
                <article
                  key={project.id}
                  className="rounded-3xl overflow-hidden border shadow-fresh flex flex-col justify-between transition-all duration-300 hover:shadow-fresh-hover bg-slate-50/70 border-slate-200"
                >
                  <div>
                    {/* Card Visual Header */}
                    {project.images.hero ? (
                      <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                        <img
                          src={project.images.hero}
                          alt={`${project.name} exterior render`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                          <span className="bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                            {project.projectStatus || 'Ongoing Project'}
                          </span>
                          <span className="bg-slate-900/90 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full border border-amber-500/30">
                            {project.category}
                          </span>
                        </div>
                        <span className="absolute bottom-3 right-3 bg-slate-950/80 text-white text-[10px] font-semibold px-2.5 py-1 rounded-md">
                          Artistic Impression (Brochure Render)
                        </span>
                      </div>
                    ) : (
                      <div className="relative aspect-[16/10] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-2">
                            <span className="bg-emerald-600 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                              {project.projectStatus || 'Ongoing Project'}
                            </span>
                            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold px-3 py-1 rounded-full">
                              {project.category}
                            </span>
                          </div>
                          <span className="bg-white/10 text-slate-200 text-[11px] font-semibold px-3 py-1 rounded-full">
                            Official Name &amp; Photos Awaited
                          </span>
                        </div>

                        <div className="space-y-3 my-auto py-4">
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                Project Area
                              </span>
                              <span className="text-sm font-bold text-white">2.5 Acres</span>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                Scale
                              </span>
                              <span className="text-sm font-bold text-white">2 Wings • 21 Floors</span>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-3 col-span-2 sm:col-span-1">
                              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                                Access
                              </span>
                              <span className="text-sm font-bold text-amber-300">60m Road-Touch</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-[11px] text-slate-300 flex items-center gap-1.5">
                          <Info className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                          <span>
                            Project photographs and official name are awaiting confirmation; no generic stock photos are used.
                          </span>
                        </p>
                      </div>
                    )}

                    {/* Card Body */}
                    <div className="p-6 sm:p-8 space-y-5 text-left">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                            {project.shortLocation}
                          </span>
                          {project.provisionalName && (
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-800 px-2.5 py-0.5 rounded-full">
                              Provisional Listing Title
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-slate-950">
                          {project.name}
                        </h3>

                        <p className="text-xs sm:text-sm font-semibold text-amber-800">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Key Specs Box */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white rounded-2xl p-4 border border-slate-200">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-500 block">
                            Configurations
                          </span>
                          <span className="text-sm font-extrabold text-slate-950">
                            {project.configurationsSummary}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-500 block">
                            Area Range
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-slate-900">
                            {project.areaRangeLabel || project.areaSummary}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-500 block">
                            Price Reference
                          </span>
                          <span className="text-sm font-extrabold text-amber-700">
                            {project.startingPriceLabel}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {project.startingPriceNote}
                      </p>

                      {project.reraNumber && (
                        <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs">
                          <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            MahaRERA: <strong className="text-slate-950 font-mono">{project.reraNumber}</strong>
                          </span>
                          <a
                            href={project.reraUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-amber-700 hover:underline font-bold inline-flex items-center gap-1"
                          >
                            maharera.maharashtra.gov.in <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )}

                      <ul className="space-y-2 pt-1">
                        {project.highlights.slice(0, 5).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-slate-200/80 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        onClick={() => handleViewDetails(project.id)}
                        className="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all bg-slate-900 hover:bg-slate-800 text-white"
                      >
                        <span>View Project Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() =>
                          onSelectConsultation({
                            projectId: project.id,
                            projectName: project.name,
                          })
                        }
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                      >
                        <span>Enquire Now</span>
                      </button>
                    </div>

                    <div className="space-y-2 pt-1 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={project.contact.telHref}
                          className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-amber-700 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-amber-600" />
                          <span>
                            Office Number: {project.contact.phone}
                          </span>
                        </a>

                        <a
                          href={project.contact.whatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>

                      {project.brochurePdf && (
                        <div>
                          <button
                            onClick={() => onOpenBrochure(project)}
                            className="inline-flex items-center gap-1.5 font-bold text-slate-700 hover:text-amber-700 transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Download Official Brochure (PDF)</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State for Unlisted Locations */
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950">
                No Listed Projects Found for &ldquo;{searchQuery.trim() || selectedConfigFilter}&rdquo;
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We are actively adding more verified builder projects across Pune. Reach out to RS Housing Realty through our office contact numbers for upcoming options in this location, or view all currently listed projects.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors"
              >
                Show All Listed Projects
              </button>
              <button
                type="button"
                onClick={() =>
                  onSelectConsultation({
                    message: searchQuery.trim()
                      ? `Looking for residential property options in: ${searchQuery.trim()}`
                      : '',
                  })
                }
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors"
              >
                Enquire About This Location
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
