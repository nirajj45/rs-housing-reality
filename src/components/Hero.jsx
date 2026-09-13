import React, { useState } from 'react';
import { Search, MapPin, Home, IndianRupee, ShieldCheck, Award, CheckCircle2, Phone, Mail, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero({ onOpenConsultation }) {
  const [propertyCategory, setPropertyCategory] = useState('New 2 BHK');
  const [budgetFilter, setBudgetFilter] = useState('35L-55L');

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    onOpenConsultation({ category: propertyCategory, budget: budgetFilter });
  };

  return (
    <section className="relative min-h-[85vh] bg-mesh-fresh flex flex-col justify-between pt-10 pb-16 overflow-hidden text-slate-900">
      {/* Decorative Vibrant Blur Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 w-full my-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headline & Direct Owner Hotline */}
          <div className="lg:col-span-7 space-y-6 text-left animate-slide-up">
            
            {/* Animated Location Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-slate-300 backdrop-blur-md px-4 py-1.5 rounded-full text-slate-900 text-xs sm:text-sm font-extrabold shadow-sm hover:border-amber-500 transition-colors">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>CHARHOLI (BK), PUNE BUILDER FLAT BUYER CONSULTANCY</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.15]">
              Buy Your New Builder Flat in <span className="gold-gradient-text">Charholi (Bk), Pune</span>.
            </h1>

            {/* Subheadline - Dark High Contrast */}
            <p className="text-base sm:text-lg text-slate-900 font-medium leading-relaxed max-w-2xl">
              Dedicated local consultancy helping homebuyers compare, evaluate, and purchase 1, 2 & 3 BHK new flats directly from builders in Charholi Budruk, Pune with 100% legal due diligence.
            </p>

            {/* Direct Owners Quick Call Panel - High Contrast */}
            <div className="p-5 bg-white/95 backdrop-blur-md rounded-3xl border border-slate-300 shadow-fresh space-y-4 hover:shadow-fresh-hover transition-all">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Direct Founder Advisory Hotline
                </span>
                <span className="text-[10px] bg-emerald-100 text-emerald-900 font-extrabold px-2.5 py-0.5 rounded-full border border-emerald-300">
                  Charholi Specialists
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:9960139916"
                  className="flex items-center justify-between bg-slate-50 hover:bg-amber-50 p-3.5 rounded-2xl border border-slate-300 hover:border-amber-500 transition-all group shadow-2xs"
                >
                  <div>
                    <span className="text-xs text-slate-900 block font-bold">Rahul Kashid</span>
                    <span className="text-sm font-extrabold text-slate-950 group-hover:text-amber-700">+91 99601 39916</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                </a>

                <a
                  href="tel:9764629032"
                  className="flex items-center justify-between bg-slate-50 hover:bg-amber-50 p-3.5 rounded-2xl border border-slate-300 hover:border-amber-500 transition-all group shadow-2xs"
                >
                  <div>
                    <span className="text-xs text-slate-900 block font-bold">Sachin Shinde</span>
                    <span className="text-sm font-extrabold text-slate-950 group-hover:text-amber-700">+91 97646 29032</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs pt-2 border-t border-slate-200 text-slate-900 font-bold">
                <span>General Desk: <strong className="text-slate-950 font-extrabold">7420894346</strong></span>
                <a href="mailto:rshousingreality@gmail.com" className="text-amber-700 hover:text-amber-800 font-extrabold flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-amber-600" /> rshousingreality@gmail.com
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: High-Converting Property Inquiry Widget */}
          <div className="lg:col-span-5 animate-slide-up">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-fresh border border-slate-300 hover:border-amber-500 transition-all">
              <div className="space-y-2 mb-6 text-left">
                <span className="text-xs text-amber-800 font-extrabold uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                  New Flat Buyer Assistance Desk
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-950 pt-1">
                  Looking to Buy a New Builder Flat in Charholi?
                </h3>
                <p className="text-slate-900 text-xs font-semibold leading-relaxed">
                  Get unbiased builder project comparisons, floor plan layout checks, and genuine price negotiation directly from Rahul Kashid & Sachin Shinde.
                </p>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-extrabold text-slate-950 uppercase tracking-wider">
                    Configuration Required:
                  </label>
                  <select
                    value={propertyCategory}
                    onChange={(e) => setPropertyCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-400 rounded-xl p-3 text-slate-950 text-xs font-extrabold focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                  >
                    <option value="New 1 BHK">New 1 BHK Builder Flat</option>
                    <option value="New 2 BHK">New 2 BHK Smart Luxury Flat</option>
                    <option value="New 3 BHK">New 3 BHK Premium Suite</option>
                    <option value="New Commercial Shop">New Builder Commercial Shop</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-extrabold text-slate-950 uppercase tracking-wider">
                    Target Budget Range:
                  </label>
                  <select
                    value={budgetFilter}
                    onChange={(e) => setBudgetFilter(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-400 rounded-xl p-3 text-slate-950 text-xs font-extrabold focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                  >
                    <option value="Under 35L">Under ₹35 Lakhs</option>
                    <option value="35L-55L">₹35 Lakhs - ₹55 Lakhs</option>
                    <option value="55L-80L">₹55 Lakhs - ₹80 Lakhs</option>
                    <option value="80L+">₹80 Lakhs +</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold py-3.5 rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2 border border-amber-400/40 group"
                >
                  <Search className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>Request Free Builder Project Callback</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Real Statistics Counter Banner - Crisp High Contrast */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-4 z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-2xl p-6 border border-slate-300 shadow-fresh">
          <div className="text-center md:text-left border-r border-slate-200 last:border-0 pr-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 font-serif">20+</div>
            <div className="text-xs text-slate-900 uppercase tracking-wider font-extrabold mt-1">Builder Deals Closed in Year 1</div>
          </div>
          <div className="text-center md:text-left border-r border-slate-200 last:border-0 pr-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-serif">Charholi (Bk)</div>
            <div className="text-xs text-slate-900 uppercase tracking-wider font-extrabold mt-1">Exclusive Location Focus</div>
          </div>
          <div className="text-center md:text-left border-r border-slate-200 last:border-0 pr-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-serif">100%</div>
            <div className="text-xs text-slate-900 uppercase tracking-wider font-extrabold mt-1">RERA Sanction Verified</div>
          </div>
          <div className="text-center md:text-left">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 font-serif">Direct</div>
            <div className="text-xs text-slate-900 uppercase tracking-wider font-extrabold mt-1">Founder Consultation</div>
          </div>
        </div>
      </div>
    </section>
  );
}
