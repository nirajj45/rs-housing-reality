import React from 'react';
import { X, Calendar, ExternalLink, Info, ShieldCheck } from 'lucide-react';

export default function FloorPlanModal({ property, plan, onClose, onBookVisit }) {
  if (!property || !plan) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-momento-espresso text-white p-5 sm:p-6 flex justify-between items-center border-b border-momento-copper/30 text-left">
          <div className="space-y-1 pr-4">
            <span className="text-[10px] font-mono font-bold text-momento-peach uppercase tracking-widest">
              {property.name} — Brochure Plan
            </span>
            <h3 className="text-lg sm:text-2xl font-bold font-serif">{plan.title}</h3>
            <p className="text-xs text-momento-champagne/80">{plan.configuration} • {plan.totalCarpetSqFt}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-slate-200 hover:text-white hover:bg-white/20 transition-colors flex-shrink-0"
            aria-label="Close floor plan modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Actual Brochure Plan Image */}
            <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-3">
              <img
                src={plan.image}
                alt={`${property.name} ${plan.title}`}
                className="w-full h-auto rounded-xl object-contain"
              />
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 px-1">
                <span>Extracted from official brochure</span>
                <a
                  href={plan.image}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-700 font-bold inline-flex items-center gap-1 hover:underline"
                >
                  Open full image <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Area & Dimensions */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl bg-momento-sand/50 border border-momento-copper/30 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-momento-copper block">
                  Area Summary (From Brochure)
                </span>
                <p className="text-sm font-extrabold text-slate-950">{plan.totalCarpetSqFt}</p>
                <p className="text-xs text-slate-700">{plan.carpetBreakdown}</p>
              </div>

              {plan.specs && plan.specs.length > 0 ? (
                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                    Dimensions Printed on Plan
                  </h4>
                  <div className="space-y-2">
                    {plan.specs.map((spec, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs"
                      >
                        <span className="font-semibold text-slate-900">{spec.label}</span>
                        <span className="font-mono font-bold text-amber-800 bg-white px-2.5 py-0.5 rounded border border-slate-200">
                          {spec.area}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span>
                    Refer to the full floor-plate table inside the plan image above for flat numbers and unit-wise carpet areas.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="text-xs text-slate-600 flex items-center gap-1.5">
            {property.reraNumber && (
              <>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>
                  MahaRERA: <strong className="text-slate-900 font-mono">{property.reraNumber}</strong>
                </span>
              </>
            )}
          </div>
          <button
            onClick={() => {
              onClose();
              onBookVisit({
                projectId: property.id,
                projectName: property.name,
                configuration: plan.configuration,
              });
            }}
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Schedule Site Visit for This Plan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
