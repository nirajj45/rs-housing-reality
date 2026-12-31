import React from 'react';
import {
  MapPin,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  FileText,
  Phone,
  MessageCircle,
  Calendar,
  Navigation,
  Info,
} from 'lucide-react';
import { propertiesData } from '../data/properties';

export default function ProjectDetailSection({
  selectedProjectId,
  onSelectProject,
  onOpenBrochure,
  onOpenConsultation,
}) {
  const project =
    propertiesData.find((p) => p.id === selectedProjectId) || propertiesData[0];
  const isMangalam = project.id === 'mangalam-momento';

  return (
    <section
      id="project-details"
      className="py-16 sm:py-20 bg-cream-50 text-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Project Switcher Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800">
              Detailed Project Dossier
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-slate-950 mt-1">
              Project Specifications &amp; Documentation
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {propertiesData.map((item) => {
              const active = item.id === project.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectProject(item.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* MANGALAM MOMENTO DETAILED VIEW */}
        {isMangalam ? (
          <div className="space-y-12">
            {/* 1. Hero Identity Banner (RS Housing Realty brand styling) */}
            <div className="bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 text-left">
                  <div className="space-y-3">
                    <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
                      Partner Project • {project.category}
                    </span>
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-amber-300 tracking-wide">
                      {project.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-white/15">
                    <div className="flex items-start gap-2 text-xs text-slate-200">
                      <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg font-mono text-white">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                        RERA: {project.reraNumber}
                      </span>
                      <a
                        href={project.reraUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-amber-300 hover:underline font-bold"
                      >
                        Verify on MahaRERA <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.contact.telHref}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>RS Housing Realty: {project.contact.phone}</span>
                    </a>
                    <a
                      href={project.contact.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      onClick={() => onOpenBrochure(project)}
                      className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 border border-white/20 transition-colors"
                    >
                      <FileText className="w-4 h-4 text-amber-400" />
                      <span>Brochure (PDF)</span>
                    </button>
                    <button
                      onClick={() =>
                        onOpenConsultation({
                          projectId: project.id,
                          projectName: project.name,
                        })
                      }
                      className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 border border-white/20 transition-colors"
                    >
                      <Calendar className="w-4 h-4 text-amber-400" />
                      <span>Book Site Visit</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px]">
                  <img
                    src={project.images.tower}
                    alt="Mangalam Momento high-rise towers artistic impression"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 bg-slate-950/80 text-white text-[10px] font-semibold px-2.5 py-1 rounded">
                    Artistic Impression (Brochure Render)
                  </span>
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* GENERAL PROJECT DETAILED VIEW (DYNAMIC FOR SKYLINE, NEW GATEWAY, CODENAME FOR EVERYONE, CHARHOLI) */
          <div className="space-y-8">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 text-left space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-2">
                  <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                    {project.projectStatus || 'Ongoing Project'} • {project.category}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm text-amber-300 font-semibold">
                    {project.tagline}
                  </p>
                </div>

                <div className="bg-amber-500 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl">
                  {project.startingPriceLabel}
                </div>
              </div>

              <p className="text-sm text-slate-200 max-w-3xl leading-relaxed">
                {project.description}
              </p>

              {/* Supplied Overview Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {(project.overviewSpecs || [
                  { label: 'Location', value: 'Charholi, Pune' },
                  { label: 'Project Area', value: '2.5 Acres' },
                  { label: 'Layout', value: 'Gated Project' },
                  { label: 'Structure', value: '2 Wings • 21 Floors' },
                  { label: 'Elevators', value: '4 High-Speed Lifts' },
                  { label: 'Road Access', value: '60m Wide Road-Touch' },
                ]).map((spec, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                      {spec.label}
                    </span>
                    <span className="text-sm font-bold text-white mt-0.5 block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={project.contact.telHref}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>RS Housing Realty — Office: {project.contact.phone}</span>
                </a>
                <a
                  href={project.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Site-Visit Enquiry</span>
                </a>
                {project.brochurePdf && (
                  <button
                    onClick={() => onOpenBrochure(project)}
                    className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 border border-white/20 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-amber-400" />
                    <span>Brochure (PDF)</span>
                  </button>
                )}
                <button
                  onClick={() =>
                    onOpenConsultation({
                      projectId: project.id,
                      projectName: project.name,
                    })
                  }
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 border border-white/20 transition-colors"
                >
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Schedule Site Visit</span>
                </button>
              </div>
            </div>

            {/* Configuration & Pricing + Connectivity */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                    Configurations &amp; Pricing
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 mt-1">
                    {project.name} — Unit Options
                  </h4>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-900 text-white text-xs">
                      <tr>
                        <th className="py-3 px-4 font-bold">Configuration</th>
                        <th className="py-3 px-4 font-bold">Carpet Area</th>
                        <th className="py-3 px-4 font-bold">Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {project.configurations.map((cfg, idx) => (
                        <tr key={idx}>
                          <td className="py-3.5 px-4 font-extrabold text-slate-950">
                            {cfg.configuration}
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-700">
                            {cfg.areaSqFt} sq. ft.
                          </td>
                          <td className="py-3.5 px-4 font-extrabold text-emerald-700">
                            {cfg.allInclusivePrice}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {project.tokenOptions && project.tokenOptions.length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    <h5 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                      Token &amp; Booking Benefits
                    </h5>
                    {project.tokenOptions.map((tok, i) => (
                      <div key={i} className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-1">
                        <span className="font-extrabold text-amber-950 block">{tok.name}</span>
                        <span className="text-slate-700 block">{tok.details}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Contact RS Housing Realty (Office Number){' '}
                    <a href={project.contact.telHref} className="font-bold text-amber-800 underline">
                      {project.contact.phone}
                    </a>{' '}
                    for unit availability, floor plans, and site visit scheduling.
                  </span>
                </div>
              </div>

              {/* Connectivity */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5" /> Location &amp; Landmarks
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 mt-1">
                    Connectivity — {project.shortLocation}
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.connectivity.map((item, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 ${
                        item.needsConfirmation
                          ? 'bg-amber-50 border-amber-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <span className="text-xs font-bold text-slate-900">
                        {item.landmark}
                      </span>
                      <span className="text-xs font-extrabold text-amber-800 bg-white px-2.5 py-1 rounded-lg border border-slate-200 text-right">
                        {item.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
