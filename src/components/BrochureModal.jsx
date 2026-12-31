import React, { useState } from 'react';
import { X, Download, FileText, ExternalLink, Phone, MessageCircle, Info } from 'lucide-react';
import { consultancyInfo } from '../data/properties';

export default function BrochureModal({ property, onClose }) {
  const [downloadTriggered, setDownloadTriggered] = useState(false);

  if (!property) return null;

  const hasBrochure = Boolean(property.brochurePdf);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex justify-between items-center border-b border-amber-500/30 text-left">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
              Project Brochure
            </span>
            <h3 className="text-xl font-bold font-serif">{property.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white transition-colors"
            aria-label="Close brochure modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-5 text-left">
          {hasBrochure ? (
            <>
              <div className="p-4 bg-momento-sand/60 rounded-2xl border border-momento-copper/30 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-momento-espresso text-momento-peach flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950">
                    Official {property.name} Brochure (PDF)
                  </h4>
                  <p className="text-xs text-slate-600">
                    Includes master layout, Wing A &amp; B floor plates, unit plans, specifications, and location map.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={property.brochurePdf}
                  download="Mangalam-Momento-Brochure.pdf"
                  onClick={() => setDownloadTriggered(true)}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Brochure</span>
                </a>
                <a
                  href={property.brochurePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-amber-400" />
                  <span>Open in New Tab</span>
                </a>
              </div>

              {downloadTriggered && (
                <p className="text-xs text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                  Your browser download for the {property.name} PDF brochure has been triggered.
                </p>
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3 text-xs text-slate-700">
                <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <span>
                  An official PDF brochure for <strong>{property.name}</strong> has not been supplied yet. Contact RS Housing Realty through our office contact numbers to request project documentation when released by the builder.
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={property.contact?.telHref || consultancyInfo.primaryContact.telHref}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {consultancyInfo.primaryContact.phone}</span>
                </a>
                <a
                  href={property.contact?.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Request via WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
