import React from 'react';
import { MapPin, Phone, Mail, Award, ShieldCheck, ChevronRight, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white border-t border-amber-500/30 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center border border-amber-400">
                <img src="/logo.jpg" alt="RS Housing Reality" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-extrabold text-xl tracking-tight text-white">
                  RS HOUSING REALITY
                </span>
                <span className="text-[10px] font-extrabold tracking-widest text-amber-400 uppercase">
                  CHARHOLI (BK) BUILDER CONSULTANCY
                </span>
              </div>
            </div>

            <p className="text-slate-200 text-xs sm:text-sm font-medium leading-relaxed">
              RS Housing Reality is Charholi Budruk's premier real estate consultancy firm. Founded by Rahul Kashid & Sachin Shinde, we assist homebuyers in buying new flats and commercial shops directly from builders in Charholi (Bk), Pune.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-white">
              <span className="flex items-center gap-1 text-amber-400 font-extrabold">
                <Award className="w-4 h-4 text-amber-400" /> 20+ Builder Deals Closed in Year 1
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1 text-emerald-400 font-extrabold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% RERA & Title Verified
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="text-sm font-extrabold font-serif uppercase tracking-wider text-amber-400">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-white font-semibold">
              {[
                { name: 'About Firm', href: '#about' },
                { name: 'Buyer Services', href: '#services' },
                { name: 'Charholi (Bk) Guide', href: '#charholi-guide' },
                { name: 'Why Consult Us', href: '#why-us' },
                { name: 'Contact Owners', href: '#contact' },
              ].map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-amber-500" />
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Builder Services in Charholi */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-sm font-extrabold font-serif uppercase tracking-wider text-amber-400">
              Builder Buyer Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-100 font-semibold">
              {[
                'New 1 BHK Builder Flat Purchases',
                'New 2 BHK Builder Flat Purchases',
                'New 3 BHK Luxury Flat Purchases',
                'New Commercial Shop & Office Bookings',
                'Unbiased Side-by-Side Builder Project Comparison',
                'RERA Sanction Check & Zero-Fee Bank Loans'
              ].map((service, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-amber-500 flex-shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Owners & Office Contact */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-sm font-extrabold font-serif uppercase tracking-wider text-amber-400">
              Firm Leadership & Contact
            </h4>
            <div className="space-y-3 text-xs text-white font-semibold">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-100 font-semibold">
                  RS Housing Reality Office, Charholi Budruk (Bk), Pune, Maharashtra 412105
                </span>
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="text-white font-extrabold flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Rahul Kashid: <a href="tel:9960139916" className="text-amber-400 hover:underline">9960139916</a></span>
                </div>
                <div className="text-white font-extrabold flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Sachin Shinde: <a href="tel:9764629032" className="text-amber-400 hover:underline">9764629032</a></span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="mailto:rshousingreality@gmail.com" className="text-amber-300 font-extrabold hover:underline">
                  rshousingreality@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a
                  href="https://wa.me/917420894346?text=Hello%20RS%20Housing%20Reality,%20I%20want%20to%20buy%20a%20new%20builder%20flat%20in%20Charholi."
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 font-extrabold hover:underline"
                >
                  General Desk / WhatsApp: 7420894346
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* MahaRERA Advisory Disclosure - High Contrast */}
        <div className="py-6 border-b border-slate-800 space-y-2 text-[11px] text-slate-200 leading-relaxed text-left font-medium">
          <p>
            <strong className="text-white font-extrabold">Advisory Disclosure:</strong> RS Housing Reality operates as a real estate consultancy and channel partner firm exclusively in Charholi Budruk (Bk), Pune, assisting buyers in acquiring new properties directly from builders. MahaRERA project registration verification available at <a href="https://maharera.mahaonline.gov.in" target="_blank" rel="noreferrer" className="text-amber-400 font-bold underline">maharera.mahaonline.gov.in</a>.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-200 font-medium">
          <div>
            © {new Date().getFullYear()} RS HOUSING REALITY. All Rights Reserved. Charholi Budruk (Bk), Pune.
          </div>
          <div className="flex gap-6">
            <a href="mailto:rshousingreality@gmail.com" className="text-amber-400 font-bold hover:underline">
              rshousingreality@gmail.com
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
