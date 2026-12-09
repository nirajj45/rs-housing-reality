import React, { useState } from 'react';
import {
  MapPin,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Phone,
  MessageCircle,
  Calendar,
  Building2,
  Layers,
  Sparkles,
  Image as ImageIcon,
  Navigation,
  Eye,
  Info,
} from 'lucide-react';
import { propertiesData } from '../data/properties';

export default function ProjectDetailSection({
  selectedProjectId,
  onSelectProject,
  onOpenFloorPlan,
  onOpenBrochure,
  onOpenConsultation,
}) {
  const project =
    propertiesData.find((p) => p.id === selectedProjectId) || propertiesData[0];
  const isMangalam = project.id === 'mangalam-momento';

  const [pricingView, setPricingView] = useState('cost-sheet'); // 'cost-sheet' | 'whatsapp'
  const [showCostSheetImage, setShowCostSheetImage] = useState(false);

  return (
    <section
      id="project-details"
      className={`py-16 sm:py-20 transition-colors ${
        isMangalam
          ? 'bg-momento-sand/50 text-slate-950'
          : 'bg-cream-50 text-slate-950'
      }`}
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
                      ? item.id === 'mangalam-momento'
                        ? 'bg-momento-espresso text-momento-champagne shadow-sm'
                        : 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.id === 'mangalam-momento'
                    ? 'Mangalam Momento'
                    : 'Charholi 2 & 3 BHK'}
                </button>
              );
            })}
          </div>
        </div>

        {/* MANGALAM MOMENTO DETAILED VIEW */}
        {isMangalam ? (
          <div className="space-y-12">
            {/* 1. Hero Identity Banner (Mangalam Momento dark brown + champagne + peach palette) */}
            <div className="bg-momento-espresso text-momento-champagne rounded-3xl overflow-hidden shadow-2xl border border-momento-copper/30">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 text-left">
                  <div className="space-y-3">
                    <span className="inline-block bg-momento-peach text-momento-espresso text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight">
                      {project.name}
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-momento-peach tracking-wide">
                      {project.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-momento-champagne/90 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-white/15">
                    <div className="flex items-start gap-2 text-xs text-momento-champagne/90">
                      <MapPin className="w-4 h-4 text-momento-peach mt-0.5 flex-shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg font-mono text-white">
                        <ShieldCheck className="w-3.5 h-3.5 text-momento-peach" />
                        RERA: {project.reraNumber}
                      </span>
                      <a
                        href={project.reraUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-momento-peach hover:underline font-bold"
                      >
                        Verify on MahaRERA <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => onOpenBrochure(project)}
                      className="bg-momento-peach hover:bg-momento-copper text-momento-espresso font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Download Brochure (PDF)</span>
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
                      <Calendar className="w-4 h-4 text-momento-peach" />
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

            {/* 2. Project Overview Highlights */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-5 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950">
                  Project Overview &amp; Highlights
                </h4>
                <span className="text-xs font-semibold text-slate-600">
                  Developers: {project.developer}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.highlights.map((hl, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-momento-sand/40 border border-momento-copper/20 text-xs sm:text-sm font-semibold text-slate-900"
                  >
                    <CheckCircle2 className="w-4 h-4 text-momento-copper mt-0.5 flex-shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Configurations & Cost Sheet (Strictly Separated Sources) */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-6 text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-momento-copper">
                    Configurations &amp; Pricing Reference
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950">
                    Supplied Cost Sheet &amp; Configuration Sources
                  </h4>
                </div>

                <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
                  <button
                    onClick={() => setPricingView('cost-sheet')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                      pricingView === 'cost-sheet'
                        ? 'bg-momento-espresso text-white'
                        : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    Supplied Cost Sheet
                  </button>
                  <button
                    onClick={() => setPricingView('whatsapp')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                      pricingView === 'whatsapp'
                        ? 'bg-momento-espresso text-white'
                        : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    WhatsApp Brief List
                  </button>
                </div>
              </div>

              {/* Explicit Source Discrepancy Notice */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
                <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold">
                    Configuration Mapping Pending Confirmation
                  </p>
                  <p className="leading-relaxed">
                    The supplied WhatsApp brief, brochure unit plans, and cost-sheet image differ on certain carpet areas (specifically <strong>799 sq. ft.</strong> and <strong>931 sq. ft.</strong>, as well as availability of <strong>787</strong>, <strong>841</strong>, and <strong>911 sq. ft.</strong>). Both sources are shown separately below without altering either record; please confirm exact unit availability and final pricing before booking.
                  </p>
                </div>
              </div>

              {pricingView === 'cost-sheet' ? (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-momento-espresso text-white px-5 py-3.5 rounded-2xl">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-momento-peach font-bold block">
                        Source: Supplied Cost-Sheet Image
                      </span>
                      <span className="text-sm font-bold">
                        {project.costSheet.offerTitle} • Booking Amount: {project.costSheet.bookingAmount}
                      </span>
                    </div>
                    <button
                      onClick={() => setShowCostSheetImage(!showCostSheetImage)}
                      className="bg-momento-peach hover:bg-momento-copper text-momento-espresso text-xs font-extrabold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{showCostSheetImage ? 'Hide' : 'View'} Cost-Sheet Image</span>
                    </button>
                  </div>

                  {showCostSheetImage && (
                    <div className="rounded-2xl overflow-hidden border border-slate-300 bg-slate-50 p-3">
                      <img
                        src={project.costSheet.sourceImage}
                        alt="Supplied Mangalam Momento Cost Sheet"
                        className="w-full max-w-2xl mx-auto rounded-xl object-contain"
                      />
                    </div>
                  )}

                  {/* Cost Sheet Mobile Cards (< md) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
                    {project.costSheet.rows.map((row, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl border border-slate-200 bg-momento-sand/30 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-slate-950">
                            {row.configuration}
                          </span>
                          <span className="text-xs font-bold bg-momento-espresso text-momento-champagne px-2.5 py-1 rounded-lg">
                            {row.carpetAreaSqFt} sq. ft.
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-200/80">
                          <div>
                            <span className="text-[10px] uppercase text-slate-500 block font-bold">
                              Market Price
                            </span>
                            <span className="text-slate-600 line-through font-semibold">
                              {row.marketPrice}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase text-slate-500 block font-bold">
                              Offer Price
                            </span>
                            <span className="text-emerald-700 font-extrabold text-sm">
                              {row.offerPrice}
                            </span>
                          </div>
                        </div>
                        <div className="text-xs font-bold text-amber-800">
                          Total Saving: {row.totalSaving}
                        </div>
                        <p className="text-[11px] text-slate-600 leading-snug">
                          {row.status}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Cost Sheet Table (md+) */}
                  <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead className="bg-slate-900 text-white">
                        <tr>
                          <th className="py-3.5 px-4 font-bold">Cost-Sheet Label</th>
                          <th className="py-3.5 px-4 font-bold">Carpet (sq. ft.)</th>
                          <th className="py-3.5 px-4 font-bold">Market Price</th>
                          <th className="py-3.5 px-4 font-bold">Offer Price</th>
                          <th className="py-3.5 px-4 font-bold">Total Saving</th>
                          <th className="py-3.5 px-4 font-bold">Source Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {project.costSheet.rows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-momento-sand/30">
                            <td className="py-3.5 px-4 font-extrabold text-slate-950">
                              {row.configuration}
                            </td>
                            <td className="py-3.5 px-4 font-bold text-slate-800">
                              {row.carpetAreaSqFt}
                            </td>
                            <td className="py-3.5 px-4 text-slate-600 line-through">
                              {row.marketPrice}
                            </td>
                            <td className="py-3.5 px-4 font-extrabold text-emerald-700">
                              {row.offerPrice}
                            </td>
                            <td className="py-3.5 px-4 font-bold text-amber-800">
                              {row.totalSaving}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600">
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Cost Sheet Terms */}
                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
                    <h5 className="text-sm font-extrabold text-slate-950 uppercase tracking-wider">
                      Cost-Sheet Terms &amp; Additional Charges (Developer Reference)
                    </h5>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-slate-700">
                      {project.costSheet.terms.map((term, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-momento-copper mt-1.5 flex-shrink-0" />
                          <span>{term}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200 italic">
                      {project.costSheet.disclaimer}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 font-medium">
                    Configurations listed in the WhatsApp marketing brief (no prices were supplied in that brief):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.whatsappConfigurations.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-base font-extrabold text-slate-950">
                            {item.configuration}
                          </span>
                          <span className="text-sm font-bold text-momento-espresso bg-momento-champagne px-2.5 py-0.5 rounded-lg">
                            {item.carpetAreaSqFt} sq. ft.
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">{item.priceNote}</p>
                        {item.conflictNote && (
                          <p className="text-[11px] font-semibold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-lg">
                            Note: {item.conflictNote}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 4. Amenities (Categorized from Brochure + Renders) */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-6 text-left">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-momento-copper">
                  Official Brochure Amenities
                </span>
                <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950">
                  Lifestyle &amp; Recreation Zones
                </h4>
              </div>

              {/* Categorized Text Lists */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {project.amenities.map((group, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-momento-sand/40 border border-momento-copper/20 space-y-3"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-momento-copper block">
                        {group.brochureZone}
                      </span>
                      <h5 className="text-base font-serif font-extrabold text-slate-950">
                        {group.category}
                      </h5>
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-800 font-medium">
                      {group.items.map((am, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-momento-copper mt-0.5 flex-shrink-0" />
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Floor Plans & Unit Plans */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-momento-copper">
                    Brochure Blueprints &amp; Layouts
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950">
                    Unit Plans, Wing Floor Plates &amp; Master Layout
                  </h4>
                </div>
                <span className="text-xs text-slate-600 font-medium">
                  Click any plan to view full dimensions &amp; layout
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {project.floorPlans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => onOpenFloorPlan(project, plan)}
                    className="group text-left bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-momento-copper overflow-hidden transition-all shadow-sm hover:shadow-md flex flex-col"
                  >
                    <div className="aspect-[16/11] bg-white border-b border-slate-200 overflow-hidden p-2">
                      <img
                        src={plan.image}
                        alt={plan.title}
                        className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform"
                      />
                    </div>
                    <div className="p-4 space-y-1.5 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-momento-copper block">
                        {plan.configuration}
                      </span>
                      <h5 className="text-sm font-extrabold text-slate-950 group-hover:text-momento-espresso">
                        {plan.title}
                      </h5>
                      <p className="text-xs font-bold text-slate-700">
                        Total Area: {plan.totalCarpetSqFt}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {plan.carpetBreakdown}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Developer Credentials (Strictly Attributed to Developer) */}
            <div className="bg-momento-espresso text-white rounded-3xl p-6 sm:p-8 border border-momento-copper/30 space-y-5 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-momento-peach">
                    Developer-Provided Credentials
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-white">
                    {project.developer}
                  </h4>
                </div>
                <span className="text-[11px] text-momento-champagne/80 max-w-md">
                  {project.developerCredentials.note}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {project.developerCredentials.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-white/10 border border-white/15 rounded-2xl p-4"
                  >
                    <div className="text-2xl sm:text-3xl font-serif font-extrabold text-momento-peach">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-momento-champagne mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* CHARHOLI RESIDENTIAL PROJECT DETAILED VIEW (ONLY SUPPLIED & CONFIRMED FACTS) */
          <div className="space-y-8">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 text-left space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-2">
                  <span className="inline-block bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                    {project.category} • Provisional Title
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
                    {project.name}
                  </h3>
                  <p className="text-sm text-amber-300 font-semibold">
                    {project.tagline}
                  </p>
                </div>

                <div className="bg-amber-500 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl">
                  Limited Spot Booking Offer Available
                </div>
              </div>

              <p className="text-sm text-slate-200 max-w-3xl leading-relaxed">
                {project.description}
              </p>

              {/* Supplied Overview Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { label: 'Location', value: 'Charholi, Pune' },
                  { label: 'Project Area', value: '2.5 Acres' },
                  { label: 'Layout', value: 'Gated Project' },
                  { label: 'Structure', value: '2 Wings • 21 Floors' },
                  { label: 'Elevators', value: '4 High-Speed Lifts' },
                  { label: 'Road Access', value: '60m Wide Road-Touch' },
                ].map((spec, idx) => (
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
                  <span>Call {project.contact.name} ({project.contact.phone})</span>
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

            {/* Configuration & All-Inclusive Pricing */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                    Supplied Pricing
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 mt-1">
                    Configurations &amp; All-Inclusive Prices
                  </h4>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-slate-900 text-white text-xs">
                      <tr>
                        <th className="py-3 px-4 font-bold">Configuration</th>
                        <th className="py-3 px-4 font-bold">Area</th>
                        <th className="py-3 px-4 font-bold">All-Inclusive Price</th>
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

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Includes covered car parking and 4 high-speed lifts across 2 wings (21 floors). Limited spot booking offer available — contact {project.contact.name} ({project.contact.role}) at{' '}
                    <a href={project.contact.telHref} className="font-bold text-amber-800 underline">
                      {project.contact.phone}
                    </a>{' '}
                    for confirmation.
                  </span>
                </div>
              </div>

              {/* Connectivity */}
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5" /> Supplied Landmarks
                  </span>
                  <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-slate-950 mt-1">
                    Charholi Project Connectivity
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

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                  <span>
                    Official project name, developer name, MahaRERA registration number, floor plans, possession timeline, and site photographs have not yet been supplied and will be published upon confirmation.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
