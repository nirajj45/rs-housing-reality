import React, { useState } from 'react';
import { Image as ImageIcon, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { propertiesData } from '../data/properties';

export default function VirtualTours() {
  const mangalam = propertiesData.find((p) => p.id === 'mangalam-momento');
  const galleryItems = mangalam?.images?.gallery || [];
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (galleryItems.length === 0) return null;

  const current = galleryItems[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % galleryItems.length);
  };

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-white border-y border-slate-200/80 text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-momento-espresso text-xs font-extrabold uppercase tracking-widest bg-momento-champagne px-3.5 py-1 rounded-full border border-momento-copper/30">
            <ImageIcon className="w-3.5 h-3.5 text-momento-copper" /> Official Brochure Visuals
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-slate-950">
            Mangalam Momento — Project Visual Gallery
          </h2>
          <p className="text-slate-600 text-xs sm:text-base font-medium leading-relaxed">
            Browse exterior tower renders and amenity visuals extracted directly from the official Mangalam Momento brochure. All visuals shown are artistic impressions.
          </p>
        </div>

        {/* Selector Pills: single horizontal scroll row on mobile, centered wrap on desktop */}
        <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-2 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {galleryItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex-shrink-0 ${
                selectedIndex === idx
                  ? 'bg-momento-espresso text-momento-champagne shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Main Image Viewer */}
        <div className="bg-momento-espresso rounded-3xl overflow-hidden shadow-xl border border-momento-copper/30">
          <div className="relative aspect-[16/10] sm:aspect-[2/1] max-h-[540px] w-full bg-momento-espresso flex items-center justify-center">
            <img
              src={current.image}
              alt={`${current.title} — Mangalam Momento artistic impression`}
              className="w-full h-full object-cover"
            />
            <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />

            {/* Artistic Impression Tag */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-slate-950/85 text-momento-champagne text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/15">
              Artistic Impression
            </div>

            {/* Prev / Next Controls */}
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex gap-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-full bg-slate-950/80 hover:bg-slate-900 text-white border border-white/20 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Desktop Overlay Caption */}
            <div className="hidden sm:block absolute bottom-6 left-6 max-w-xl bg-slate-950/85 backdrop-blur-md p-5 rounded-2xl border border-white/15 text-white text-left space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-momento-peach block">
                {current.category} ({selectedIndex + 1} / {galleryItems.length})
              </span>
              <h3 className="text-xl font-bold font-serif">{current.title}</h3>
              <p className="text-xs text-slate-200 leading-relaxed">{current.caption}</p>
            </div>
          </div>

          {/* Mobile Caption Below Image (unobstructed photo) */}
          <div className="sm:hidden p-4 bg-momento-espresso text-white text-left space-y-1 border-t border-white/10">
            <span className="text-[10px] font-bold uppercase tracking-wider text-momento-peach block">
              {current.category} ({selectedIndex + 1} / {galleryItems.length})
            </span>
            <h3 className="text-base font-bold font-serif">{current.title}</h3>
            <p className="text-xs text-momento-champagne/90 leading-relaxed">{current.caption}</p>
          </div>
        </div>

        {/* Charholi Visuals Note */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-slate-700 text-left">
          <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <span>
            <strong>Note regarding the Charholi Residential Project:</strong> Project photographs and brochure renders for the Charholi 2 &amp; 3 BHK development have not yet been supplied and are intentionally omitted here rather than using generic stock imagery.
          </span>
        </div>
      </div>
    </section>
  );
}
