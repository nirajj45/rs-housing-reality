import React from 'react';
import { Home, Building2, ShieldCheck, Scale, ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react';

export default function PropertiesGrid({ onSelectConsultation }) {
  const services = [
    {
      id: "new-residential-flats",
      icon: Home,
      title: "New Residential Flat Purchases (1, 2 & 3 BHK)",
      tagline: "Assisting Homebuyers in Finding Direct Builder Flats in Charholi (Bk)",
      description: "We help home buyers compare, evaluate, and purchase new under-construction or ready-to-move flats directly from reputable builders across Charholi Budruk. Get honest advice on floor plans, builder credibility, and genuine prices.",
      highlights: [
        "1 BHK, 2 BHK & 3 BHK Builder Flat Options",
        "Direct Builder Deals with Zero Brokerage Bias",
        "Full RERA & Clear Legal Title Due Diligence",
        "Free Doorstep Pickup for Builder Site Visits"
      ],
      badge: "Most Popular",
      badgeColor: "bg-emerald-100 text-emerald-950 border-emerald-300 font-extrabold"
    },
    {
      id: "new-commercial-shops",
      icon: Building2,
      title: "New Commercial Shops & Outlets",
      tagline: "Direct Builder Commercial Booking in Prime Charholi Corridors",
      description: "Looking to buy a new commercial shop or office space directly from developers in Charholi? We connect you with prime road-facing new commercial developments for business or rental investment.",
      highlights: [
        "Main Road & DP Road Facing Commercial Units",
        "Direct Developer Pricing & Payment Plans",
        "High Rental Return Opportunities (5% - 7% Yield)",
        "Complete Agreement & Allotment Documentation Support"
      ],
      badge: "Commercial Desk",
      badgeColor: "bg-amber-100 text-amber-950 border-amber-300 font-extrabold"
    },
    {
      id: "builder-comparison",
      icon: Scale,
      title: "Side-by-Side Builder Project Comparison",
      tagline: "Unbiased Technical & Financial Project Analysis",
      description: "Confused between multiple builder projects in Charholi Budruk? We provide a transparent side-by-side comparison of construction quality, carpet area efficiency, possession dates, and price per sq.ft.",
      highlights: [
        "Comparative Price & Carpet Area Analysis",
        "Construction Quality (MIVAN vs Conventional) Check",
        "Possession Timeline & Milestone Tracking",
        "Builder Past Delivery Track Record Verification"
      ],
      badge: "Unbiased Advisory",
      badgeColor: "bg-blue-100 text-blue-950 border-blue-300 font-extrabold"
    },
    {
      id: "legal-bank-loans",
      icon: ShieldCheck,
      title: "RERA Legal Check & Bank Loan Assistance",
      tagline: "End-to-End Buyer Protection & Financial Support",
      description: "From checking MahaRERA registration details and title clear documents to securing the lowest home loan interest rates with major banks, we manage all paperwork for your new flat purchase.",
      highlights: [
        "100% MahaRERA Registration & Sanction Verification",
        "Home Loan Sanctioning Support with Top Banks",
        "Zero Processing Fee Home Loan Offers",
        "Complete Legal Escort Until Possession Handover"
      ],
      badge: "Buyer Security",
      badgeColor: "bg-indigo-100 text-indigo-950 border-indigo-300 font-extrabold"
    }
  ];

  return (
    <section id="services" className="py-20 bg-mesh-fresh relative text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" /> Dedicated Local Buyer Assistance
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-slate-950">
            How We Assist You in <span className="gold-gradient-text">Buying New Builder Property</span>
          </h2>
          <p className="text-slate-900 text-base font-semibold leading-relaxed">
            RS Housing Reality works exclusively for buyers looking to purchase new flats or commercial shops directly from builders in Charholi Budruk (Bk), Pune.
          </p>
        </div>

        {/* Services 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-8 shadow-fresh border border-slate-300 hover:border-amber-500 hover:shadow-fresh-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-5 text-left">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center border border-amber-300 shadow-xs group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border ${service.badgeColor}`}>
                      {service.badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-extrabold font-serif text-slate-950 group-hover:text-amber-800 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-amber-800 text-xs font-extrabold">
                      "{service.tagline}"
                    </p>
                    <p className="text-slate-900 text-xs sm:text-sm leading-relaxed font-semibold">
                      {service.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 pt-2 border-t border-slate-200">
                    {service.highlights.map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-950 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 mt-0.5 flex-shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200">
                  <button
                    onClick={() => onSelectConsultation({ serviceTitle: service.title })}
                    className="w-full bg-slate-950 hover:bg-amber-600 text-white hover:text-slate-950 font-extrabold py-3.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span>Inquire for {service.title.split(' ')[0]}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct Contact Callout Banner */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-amber-500/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <span className="text-xs font-mono font-extrabold text-amber-400 uppercase tracking-widest flex items-center gap-1.5 justify-center lg:justify-start">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> CHARHOLI (BK) BUILDER BUYER DESK
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-serif">
              Planning to Buy a New Builder Flat in Charholi?
            </h3>
            <p className="text-slate-200 text-sm font-medium leading-relaxed">
              Connect directly with firm founders **Rahul Kashid** and **Sachin Shinde** for unbiased builder comparisons and best project pricing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:9960139916"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              <span>Call Rahul: 9960139916</span>
            </a>
            <a
              href="tel:9764629032"
              className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 border border-slate-700 transition-transform hover:scale-105"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Sachin: 9764629032</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
