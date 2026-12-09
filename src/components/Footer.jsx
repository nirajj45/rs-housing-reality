import React from 'react';
import { Phone, Mail, ChevronRight, MessageCircle, ExternalLink } from 'lucide-react';
import { consultancyInfo, propertiesData } from '../data/properties';

export default function Footer({ onSelectProject }) {
  return (
    <footer className="bg-slate-950 text-white border-t border-amber-500/30 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center border border-amber-400">
                <img src="/logo.jpg" alt="RS Housing Realty" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-extrabold text-xl tracking-tight text-white">
                  RS Housing Realty
                </span>
                <span className="text-[10px] font-extrabold tracking-widest text-amber-400 uppercase">
                  Pune Residential Consultancy
                </span>
              </div>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Residential property consultancy showcasing partner builder developments in Pune, providing verified source documentation, floor plans, and site-visit coordination.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-sm font-extrabold font-serif uppercase tracking-wider text-amber-400">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-200 font-semibold">
              {[
                { name: 'Projects', href: '#projects' },
                { name: 'Project Details', href: '#project-details' },
                { name: 'Gallery', href: '#gallery' },
                { name: 'Connectivity', href: '#connectivity' },
                { name: 'EMI Calculator', href: '#calculator' },
                { name: 'About Us', href: '#about-us' },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                    <ChevronRight className="w-3 h-3 text-amber-500" />
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Supplied Projects */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-sm font-extrabold font-serif uppercase tracking-wider text-amber-400">
              Featured Projects
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-200 font-semibold">
              {propertiesData.map((project) => (
                <li key={project.id}>
                  <a
                    href="#project-details"
                    onClick={() => onSelectProject && onSelectProject(project.id)}
                    className="hover:text-amber-400 transition-colors flex items-start gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>
                      {project.name}
                      <span className="block text-[11px] text-slate-400 font-normal">
                        {project.shortLocation}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-sm font-extrabold font-serif uppercase tracking-wider text-amber-400">
              Leadership &amp; Contact
            </h4>
            <div className="space-y-2.5 text-xs text-slate-200 font-semibold">
              {consultancyInfo.founders.map((founder) => (
                <div key={founder.name}>
                  <span className="text-slate-400 block text-[11px]">{founder.role}</span>
                  <a
                    href={founder.telHref}
                    className="flex items-center gap-2 text-amber-400 hover:underline font-bold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>
                      {founder.name}: {founder.phone}
                    </span>
                  </a>
                </div>
              ))}
              <a
                href={`mailto:${consultancyInfo.email}`}
                className="flex items-center gap-2 text-slate-200 hover:text-amber-400 pt-1"
              >
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>{consultancyInfo.email}</span>
              </a>
              <a
                href={`https://wa.me/${consultancyInfo.primaryContact.whatsappNumber}?text=${encodeURIComponent(
                  'Hello RS Housing Realty, I would like information on residential projects.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:underline font-bold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp / Sales Desk: {consultancyInfo.primaryContact.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Disclosure */}
        <div className="py-5 border-b border-slate-800 text-[11px] text-slate-300 leading-relaxed text-left space-y-1.5">
          <p>
            <strong className="text-white">Information &amp; RERA Notice:</strong> RS Housing Realty acts as a real-estate consultancy presenting project details supplied by developers and channel materials. Mangalam Momento MahaRERA Registration No.: <span className="font-mono text-white">PR1260002601445</span> — official portal:{' '}
            <a
              href={consultancyInfo.mahareraPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="text-amber-400 underline inline-flex items-center gap-0.5"
            >
              maharera.maharashtra.gov.in <ExternalLink className="w-3 h-3" />
            </a>
            . All prices, areas, offers, and terms are subject to confirmation with the respective developer.
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <div>© {new Date().getFullYear()} RS Housing Realty. Pune, Maharashtra.</div>
          <div>
            <a href={`mailto:${consultancyInfo.email}`} className="text-amber-400 hover:underline">
              {consultancyInfo.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
