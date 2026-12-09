import React from 'react';
import { Building2, FileSearch, MapPin, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { consultancyInfo } from '../data/properties';

export default function TrustCraftsmanship() {
  const pillars = [
    {
      icon: Building2,
      title: 'Curated Builder Projects',
      description:
        'RS Housing Realty works as a residential real-estate consultancy showcasing builder developments across Pune, helping you evaluate configurations and project layouts clearly.',
    },
    {
      icon: FileSearch,
      title: 'Transparent Documentation Review',
      description:
        'We share supplied brochures, unit plans, cost sheets, and MahaRERA registration numbers upfront so you can verify details directly with the developer and official RERA portal.',
    },
    {
      icon: MapPin,
      title: 'Coordinated Site Visits',
      description:
        'Schedule guided site visits in Charholi and along the Pune–Nashik Highway (Moshi) directly with Rahul Kashid & Sachin Shinde to inspect locations and sample units.',
    },
  ];

  return (
    <section id="about-us" className="py-16 sm:py-20 bg-mesh-fresh border-t border-slate-200/80 text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-amber-800 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-200">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700" /> About RS Housing Realty
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-950">
            Your Residential Property Consultancy in Pune
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            RS Housing Realty connects homebuyers with residential projects from partner builders in Pune, presenting clear project specifications, supplied cost sheets, and direct site-visit support.
          </p>
        </div>

        {/* 3 Factual Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-fresh text-left space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-950">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Leadership & Direct Contact Cards */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-amber-500/30 shadow-xl space-y-6 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Consultancy Leadership &amp; Advisory Desk
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-white">
                Speak Directly With Rahul Kashid &amp; Sachin Shinde
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Call or message on WhatsApp to confirm current unit availability, clarify configuration details, or schedule a site visit for Mangalam Momento or the Charholi residential project.
              </p>
            </div>
            <a
              href={`https://wa.me/${consultancyInfo.primaryContact.whatsappNumber}?text=${encodeURIComponent(
                'Hello RS Housing Realty, I would like to know more about the residential projects showcased on your website.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap self-start md:self-center"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Desk ({consultancyInfo.primaryContact.phone})</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {consultancyInfo.founders.map((founder) => (
              <div
                key={founder.name}
                className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider block">
                    {founder.role}
                  </span>
                  <h4 className="text-lg font-extrabold text-white">{founder.name}</h4>
                  <span className="text-xs text-slate-300 font-semibold block">
                    +91 {founder.phone}
                  </span>
                </div>
                <a
                  href={founder.telHref}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {founder.phone}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
