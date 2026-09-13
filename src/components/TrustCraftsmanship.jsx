import React from 'react';
import { ShieldCheck, UserCheck, Sparkles, Clock, CheckCircle2, Award, Building2, Users, Phone, Mail } from 'lucide-react';

export default function TrustCraftsmanship() {
  const pillars = [
    {
      icon: UserCheck,
      title: "Direct Founder Advisory (Rahul & Sachin)",
      description: "No middlemen or junior sales agents. You consult directly with Rahul Kashid (9960139916) and Sachin Shinde (9764629032) for honest builder deal evaluation.",
      badge: "Direct Founders"
    },
    {
      icon: ShieldCheck,
      title: "100% Clear Title & RERA Verification",
      description: "Every residential flat or commercial shop recommended by RS Housing Reality undergoes strict title deed & MahaRERA due diligence.",
      badge: "Legal Safety"
    },
    {
      icon: Sparkles,
      title: "Best Price Negotiation & Loan Support",
      description: "Our strong developer relations ensure you receive exclusive pricing, zero processing fee home loan offers, and transparent paperwork.",
      badge: "Best Value"
    },
    {
      icon: Clock,
      title: "20+ Builder Deals Closed in Year 1",
      description: "Having successfully assisted over 20+ Pune families in our inaugural year, we are Charholi's fastest-growing local real estate consultancy.",
      badge: "Proven Track Record"
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-mesh-fresh relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 text-amber-700 text-xs font-extrabold uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Charholi's Trusted Advisors
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-slate-900">
            Why Consult <span className="gold-gradient-text">RS Housing Reality</span>
          </h2>
          <p className="text-slate-600 text-base leading-relaxed font-normal">
            We operate exclusively in Charholi Budruk (Bk), Pune. Our localized focus ensures you get accurate builder project pricing, genuine deal terms, and 100% legal protection.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/90 hover:border-amber-400/60 hover:shadow-fresh-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group shadow-fresh"
              >
                <div className="space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-serif text-slate-900 group-hover:text-amber-700 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-emerald-700 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>RS Housing Benchmark</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Leadership Callout Card - Fresh Slate & Gold */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-amber-500/30 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-8">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1 justify-center">
              <Award className="w-4 h-4 text-amber-400" /> FIRM LEADERSHIP & ADVISORY DESK
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white">
              Meet The Founders & Charholi Property Experts
            </h3>
            <p className="text-slate-300 text-sm font-normal">
              Contact our founders directly for honest builder project guidance in Charholi (Bk), Pune.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Rahul Kashid Card */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3 text-center sm:text-left flex flex-col justify-between hover:border-amber-500/50 transition-all">
              <div>
                <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 inline-block mb-2">
                  Co-Founder & Senior Consultant
                </span>
                <h4 className="text-xl font-bold text-white">Rahul Kashid</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">Specialist in New Residential & Commercial Builder Purchases in Charholi (Bk).</p>
              </div>
              <a
                href="tel:9960139916"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all mt-3 shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Call Rahul Kashid: 9960139916</span>
              </a>
            </div>

            {/* Sachin Shinde Card */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3 text-center sm:text-left flex flex-col justify-between hover:border-amber-500/50 transition-all">
              <div>
                <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 inline-block mb-2">
                  Co-Founder & Property Advisor
                </span>
                <h4 className="text-xl font-bold text-white">Sachin Shinde</h4>
                <p className="text-slate-400 text-xs mt-1 leading-relaxed">Specialist in Builder Project Comparisons, Price Negotiation & RERA Checks.</p>
              </div>
              <a
                href="tel:9764629032"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all mt-3 shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Call Sachin Shinde: 9764629032</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
