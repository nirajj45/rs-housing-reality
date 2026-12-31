import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, ChevronRight, Mail, MessageCircle, Building2 } from 'lucide-react';
import { consultancyInfo } from '../data/properties';

export default function Navbar({ onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Project Details', href: '#project-details' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Connectivity', href: '#connectivity' },
    { name: 'EMI Calculator', href: '#calculator' },
    { name: 'About Us', href: '#about-us' },
  ];

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-slate-900 text-white text-xs py-2.5 px-4 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 bg-amber-500/15 text-amber-300 font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
              <Building2 className="w-3 h-3 text-amber-400" /> Real-Estate Service Advisor
            </span>
            <span className="hidden md:inline text-slate-400">
              2, 2.5 &amp; 3 BHK Builder Projects
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-medium">
            <a
              href={`mailto:${consultancyInfo.email}`}
              className="hover:text-amber-400 transition-colors hidden sm:flex items-center gap-1 text-slate-300"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" /> {consultancyInfo.email}
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={consultancyInfo.officeTelHref}
                className="text-white hover:text-amber-400 font-bold flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Office: {consultancyInfo.officePhone}</span>
              </a>
              <span className="text-slate-600">|</span>
              <a
                href={`https://wa.me/${consultancyInfo.whatsappNumber}?text=${encodeURIComponent(
                  'Hello RS Housing Realty, I would like details on residential projects.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-300 hover:text-emerald-200 font-bold flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp: {consultancyInfo.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-fresh border-b border-slate-200/80 py-3'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-200/60 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-xl p-1 flex items-center justify-center border border-slate-200 shadow-sm group-hover:border-amber-500 transition-all flex-shrink-0">
              <img src="./logo.jpg" alt="RS Housing Realty Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-amber-700 transition-colors truncate">
                RS Housing Realty
              </span>
              <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase leading-none">
                Real-Estate Service Advisor
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-amber-700 transition-colors py-1 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => onOpenConsultation(null)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-sm transition-all shadow-sm flex items-center gap-2 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Site Visit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-800 hover:text-amber-700 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-slate-800 hover:text-amber-700 hover:bg-slate-50 px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-amber-600" />
              </a>
            ))}
            <div className="pt-3 border-t border-slate-200 space-y-2.5">
              <div className="grid grid-cols-1 gap-2 text-xs font-bold">
                <a
                  href={consultancyInfo.officeTelHref}
                  className="bg-slate-100 text-slate-900 py-2.5 px-3 rounded-xl text-center border border-slate-200 flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                  <span>Office Number: {consultancyInfo.officePhone}</span>
                </a>
                <a
                  href={`https://wa.me/${consultancyInfo.whatsappNumber}?text=${encodeURIComponent(
                    'Hello RS Housing Realty, I would like details on residential projects.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-50 text-emerald-900 py-2.5 px-3 rounded-xl text-xs font-bold text-center border border-emerald-200 flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700" /> WhatsApp No.: {consultancyInfo.whatsappDisplay}
                </a>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation(null);
                }}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Site Visit</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
