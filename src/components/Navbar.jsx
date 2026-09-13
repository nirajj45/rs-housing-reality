import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, ChevronRight, MapPin, Award, Mail, Sparkles, MessageCircle } from 'lucide-react';

export default function Navbar({ onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Buyer Services', href: '#services' },
    { name: 'Charholi (Bk) Guide', href: '#charholi-guide' },
    { name: 'Why Consult Us', href: '#why-us' },
    { name: 'Contact Owners', href: '#contact' },
  ];

  return (
    <>
      {/* Top Banner Notice - Fresh Emerald & Gold */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white text-xs py-2.5 px-4 border-b border-amber-500/20 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/30">
              <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" /> Charholi (Bk) Builder Consultancy
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-amber-300 font-medium">20+ Builder Deals Closed in Year 1</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 font-medium">
            <a 
              href="mailto:rshousingreality@gmail.com" 
              className="hover:text-amber-400 transition-colors flex items-center gap-1 text-slate-300"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" /> rshousingreality@gmail.com
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <div className="flex items-center gap-3">
              <a href="tel:9960139916" className="text-white hover:text-amber-400 font-bold flex items-center gap-1">
                <Phone className="w-3 h-3 text-amber-400" /> Rahul: 9960139916
              </a>
              <span className="text-slate-600">|</span>
              <a href="tel:9764629032" className="text-white hover:text-amber-400 font-bold">
                Sachin: 9764629032
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar - Fresh Crisp Light Glass */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-fresh border-b border-slate-200/80 py-3'
            : 'bg-white/80 backdrop-blur-sm border-b border-slate-200/50 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Section */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-white rounded-xl p-1 flex items-center justify-center border border-slate-200 shadow-md group-hover:border-amber-500 group-hover:scale-105 transition-all">
              <img src="/logo.jpg" alt="RS Housing Reality Logo" className="w-full h-full object-contain" />
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-extrabold text-2xl tracking-tight text-slate-900 group-hover:text-amber-600 transition-colors">
                  RS
                </span>
                <span className="text-[10px] font-extrabold tracking-widest text-emerald-700 uppercase bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shadow-2xs">
                  CHARHOLI (BK)
                </span>
              </div>
              <span className="text-[11px] font-bold tracking-widest text-slate-500 uppercase leading-none">
                HOUSING REALITY
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-amber-600 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition-all transform hover:-translate-y-0.5 shadow-md flex items-center gap-2 border border-amber-400/50 group"
            >
              <Calendar className="w-4 h-4 text-slate-950 group-hover:scale-110 transition-transform" />
              <span>Book Builder Advisory</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-800 hover:text-amber-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-semibold text-slate-800 hover:text-amber-600 hover:bg-slate-50 px-3 py-2 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-amber-500" />
              </a>
            ))}
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                <a href="tel:9960139916" className="bg-slate-100 text-slate-900 py-2.5 px-2 rounded-xl text-center border border-slate-200 flex items-center justify-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-amber-600" /> Rahul: 9960139916
                </a>
                <a href="tel:9764629032" className="bg-slate-100 text-slate-900 py-2.5 px-2 rounded-xl text-center border border-slate-200 flex items-center justify-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-amber-600" /> Sachin: 9764629032
                </a>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Free Builder Advisory</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
