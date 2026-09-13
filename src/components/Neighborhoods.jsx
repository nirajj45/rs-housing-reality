import React from 'react';
import { charholiAdvantageData } from '../data/neighborhoods';
import { MapPin, Navigation, Clock, Building, Compass, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function Neighborhoods() {
  return (
    <section id="charholi-guide" className="py-20 bg-mesh-fresh text-slate-950 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" /> Charholi (Bk) Location Blueprint
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif text-slate-950">
            Why Invest in <span className="gold-gradient-text">Charholi (Bk), Pune</span>?
          </h2>
          <p className="text-slate-900 text-base font-semibold leading-relaxed">
            Charholi Budruk is Pune's prime growth corridor connecting Alandi, Lohegaon International Airport, PCMC industrial belts, and the upcoming Ring Road corridor.
          </p>
        </div>

        {/* Charholi Advantage Card (High Contrast Fresh Light Style) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-300 shadow-fresh hover:shadow-fresh-hover transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-left">
            
            {/* Left Column: Details & Commute Metrics */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-extrabold text-amber-800 uppercase tracking-widest">
                  NORTH PUNE'S TOP GROWTH NODE
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-slate-950">
                  {charholiAdvantageData.name}
                </h3>
                <p className="text-amber-900 text-sm font-extrabold">
                  "{charholiAdvantageData.tagline}"
                </p>
              </div>

              {/* High Contrast Description Paragraph */}
              <p className="text-slate-950 text-sm sm:text-base leading-relaxed font-semibold">
                {charholiAdvantageData.description}
              </p>

              {/* Key Features */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-950">
                  Charholi (Bk) Growth Drivers:
                </h4>
                <div className="space-y-2">
                  {charholiAdvantageData.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-950 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connectivity Grid - High Contrast */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-950 flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-amber-700" /> Commute Times & Connectivity
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {charholiAdvantageData.connectivity.map((item, idx) => (
                    <div key={idx} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-300 flex justify-between items-center shadow-2xs">
                      <div>
                        <span className="text-xs font-extrabold text-slate-950 block">{item.destination}</span>
                        <span className="text-[10px] text-slate-900 uppercase font-extrabold">{item.mode}</span>
                      </div>
                      <span className="bg-amber-100 text-amber-950 text-xs font-extrabold px-2.5 py-1 rounded-lg border border-amber-300 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-700" /> {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Visual Map Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-300 shadow-2xl h-80 sm:h-[420px]">
                <img
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"
                  alt="Charholi (Bk) Pune"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Location Overlay */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-300 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Compass className="w-5 h-5 text-amber-600 animate-spin-slow" />
                    <div>
                      <span className="text-xs font-extrabold text-slate-950 block">Charholi Budruk Node</span>
                      <span className="text-[10px] text-amber-900 font-mono font-bold">Pimpri-Chinchwad Region</span>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 bg-slate-950 text-white p-4 rounded-2xl border border-amber-500/40 space-y-2 shadow-xl">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amber-400 block">Avg Capital CAGR</span>
                      <span className="text-lg font-serif font-extrabold text-white">8% - 10% p.a.</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amber-400 block">Rental Yield</span>
                      <span className="text-lg font-serif font-extrabold text-emerald-400">4.5% p.a.</span>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 text-xs font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1 transition-colors shadow-md"
                  >
                    <span>Consult Local Charholi Experts</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
