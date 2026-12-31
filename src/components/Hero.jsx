import React from 'react';
import {
  Search,
  MapPin,
  Phone,
  MessageCircle,
  Calendar,
  Building2,
  X,
} from 'lucide-react';
import { consultancyInfo } from '../data/properties';

export default function Hero({
  searchQuery,
  onSearchChange,
  selectedConfigFilter,
  onConfigFilterChange,
  onOpenConsultation,
}) {
  const quickLocations = ['Charholi', 'Moshi', 'Pune-Nashik Highway'];

  const scrollToResults = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    scrollToResults();
  };

  const handleQuickLocation = (loc) => {
    onSearchChange(loc);
    scrollToResults();
  };

  return (
    <section className="relative min-h-[78vh] flex items-center py-16 sm:py-24 overflow-hidden text-white">
      {/* Evening Skyline Background Photo */}
      <img
        src="./images/hero-skyline.jpg"
        alt="Evening city skyline with modern residential towers"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
      />

      {/* Dark Semi-Transparent Overlay for High-Contrast White Typography */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/65 to-slate-950/85"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-slide-up">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 bg-slate-950/60 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-slate-100 text-xs font-semibold tracking-wide shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
            <span>RS Housing Realty — Real-Estate Service Advisor</span>
          </div>

          {/* Bold Main Heading */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-sm">
            Find Your Next Home by{' '}
            <span className="text-amber-400">Location in Pune</span>.
          </h1>

          {/* Eye-Catching Slogan */}
          <p className="inline-block bg-amber-500/20 backdrop-blur-sm border border-amber-400/50 text-amber-200 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-base font-bold tracking-wide shadow-sm">
            {consultancyInfo.slogan}
          </p>

          {/* Crisp Readable Subtitle */}
          <p className="text-sm sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl mx-auto">
            Search ongoing residential projects by locality or landmark. Get verified project details and guided site visits directly with{' '}
            <strong className="text-white font-semibold">RS Housing Realty</strong>.
          </p>

          {/* Clean Search Bar for Properties & Popular Locations */}
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 max-w-4xl mx-auto text-slate-900"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* Place / Location Input */}
              <div className="md:col-span-6 relative flex items-center">
                <Search className="w-4 h-4 text-amber-600 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search place or project (e.g. Charholi, Moshi)..."
                  aria-label="Search by location, landmark, or project name"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-9 py-3 text-sm text-slate-950 font-semibold placeholder:text-slate-500 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-700"
                    aria-label="Clear location search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Configuration Filter */}
              <div className="md:col-span-3">
                <select
                  value={selectedConfigFilter}
                  onChange={(e) => onConfigFilterChange(e.target.value)}
                  aria-label="Filter by home configuration"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
                >
                  <option value="ALL">All Configurations</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="2.5 BHK">2.5 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                </select>
              </div>

              {/* Search CTA */}
              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3 px-5 rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Projects</span>
                </button>
              </div>
            </div>

            {/* Popular Locations */}
            <div className="mt-3 pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="text-slate-600 font-semibold">Popular Locations:</span>
              {quickLocations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => handleQuickLocation(loc)}
                  className={`px-3 py-1 rounded-full font-bold border transition-colors ${
                    searchQuery.toLowerCase() === loc.toLowerCase()
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-100 text-slate-800 border-slate-200 hover:border-amber-500 hover:bg-amber-50'
                  }`}
                >
                  {loc}
                </button>
              ))}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onConfigFilterChange('ALL');
                  }}
                  className="px-3 py-1 rounded-full font-bold text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100"
                >
                  Show All
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Sleek Glassmorphic Direct Advisory Strip */}
        <div className="bg-slate-950/75 backdrop-blur-md rounded-2xl border border-white/15 shadow-xl p-4 sm:p-5 max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-400 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-white">
                  Direct Assistance from RS Housing Realty
                </p>
                <p className="text-[11px] sm:text-xs text-slate-300">
                  Looking for a specific locality in Pune? Call or WhatsApp us for ongoing projects and site visits.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={consultancyInfo.officeTelHref}
                className="bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Office Number: {consultancyInfo.officePhone}</span>
              </a>
              <a
                href={`https://wa.me/${consultancyInfo.whatsappNumber}?text=${encodeURIComponent(
                  'Hello RS Housing Realty, I am looking for residential properties in Pune. Please share ongoing project options.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp: {consultancyInfo.whatsappDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenConsultation(null)}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-3.5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Site Visit</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
