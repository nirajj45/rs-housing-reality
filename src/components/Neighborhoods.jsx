import React, { useState } from 'react';
import { MapPin, Navigation, AlertCircle } from 'lucide-react';
import { connectivityLocationsData } from '../data/neighborhoods';

export default function Neighborhoods() {
  const [activeId, setActiveId] = useState(connectivityLocationsData[0].id);
  const activeLocation =
    connectivityLocationsData.find((loc) => loc.id === activeId) ||
    connectivityLocationsData[0];

  return (
    <section id="connectivity" className="py-16 sm:py-20 bg-mesh-fresh text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-200">
            <Navigation className="w-3.5 h-3.5 text-amber-700" /> Location &amp; Landmarks
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-950">
            Connectivity &amp; Nearby Landmarks
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Landmark distances below are presented strictly as supplied in the Charholi project brief and the official Mangalam Momento brochure.
          </p>
        </div>

        {/* Location Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {connectivityLocationsData.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveId(loc.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeId === loc.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {loc.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-fresh">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            <div className={activeLocation.mapImage ? 'lg:col-span-7 space-y-6' : 'lg:col-span-12 space-y-6'}>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" /> {activeLocation.subtitle}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-slate-950">
                  {activeLocation.title}
                </h3>
                <p className="text-sm text-slate-700 font-medium leading-relaxed">
                  {activeLocation.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeLocation.landmarks.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border flex items-start justify-between gap-3 ${
                      item.note
                        ? 'bg-amber-50 border-amber-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className="text-xs sm:text-sm font-extrabold text-slate-950 block">
                        {item.landmark}
                      </span>
                      <span className="text-[10px] uppercase font-bold text-slate-500">
                        {item.category}
                      </span>
                      {item.note && (
                        <span className="text-[11px] text-amber-900 flex items-start gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                          <span>{item.note}</span>
                        </span>
                      )}
                    </div>
                    <span className="bg-white text-amber-800 text-xs font-extrabold px-2.5 py-1 rounded-lg border border-slate-200 whitespace-nowrap">
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {activeLocation.mapImage && (
              <div className="lg:col-span-5 space-y-3">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
                  <img
                    src={activeLocation.mapImage}
                    alt="Mangalam Momento location map from official brochure"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Location map extracted from the official Mangalam Momento brochure (illustrative map, not to scale).
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
