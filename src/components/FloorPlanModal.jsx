import React from 'react';
import { X, LayoutGrid, Maximize2, Check, Download, Calendar } from 'lucide-react';

export default function FloorPlanModal({ property, onClose, onBookVisit }) {
  if (!property) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-navy-950 text-white p-6 flex justify-between items-center border-b border-gold-500/30">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-gold-400 uppercase tracking-widest">
              ARCHITECTURAL BLUEPRINT & SPECS
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif">{property.title}</h3>
            <p className="text-xs text-slate-300">{property.location}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-navy-900 text-slate-300 hover:text-white hover:bg-navy-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Visual Floor plan Schematic Simulation */}
            <div className="bg-navy-900 rounded-2xl p-6 border border-navy-700 text-white relative min-h-[260px] flex flex-col justify-between">
              <div className="flex justify-between items-center border-b border-navy-800 pb-3">
                <span className="text-xs font-bold text-gold-400 uppercase">{property.floorPlan?.type || '2D Structural Layout'}</span>
                <span className="text-[10px] bg-gold-500/20 text-gold-300 px-2 py-0.5 rounded font-mono">MIVAN MONOLITHIC</span>
              </div>

              {/* Grid SVG floorplan visual representation */}
              <div className="my-4 border border-dashed border-gold-500/40 rounded-xl p-4 bg-navy-950/60 grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-navy-900/80 rounded border border-navy-700">
                  <span className="text-[10px] text-slate-400 uppercase block">Grand Living</span>
                  <span className="text-xs font-bold text-white">24'6" x 14'0"</span>
                </div>
                <div className="p-3 bg-navy-900/80 rounded border border-navy-700">
                  <span className="text-[10px] text-slate-400 uppercase block">Master Suite</span>
                  <span className="text-xs font-bold text-gold-400">16'0" x 13'6"</span>
                </div>
                <div className="p-3 bg-navy-900/80 rounded border border-navy-700">
                  <span className="text-[10px] text-slate-400 uppercase block">Guest Bedroom</span>
                  <span className="text-xs font-bold text-white">13'0" x 11'6"</span>
                </div>
                <div className="p-3 bg-navy-900/80 rounded border border-navy-700">
                  <span className="text-[10px] text-slate-400 uppercase block">Sky Balcony</span>
                  <span className="text-xs font-bold text-emerald-400">18'0" x 6'6"</span>
                </div>
              </div>

              <div className="flex justify-between text-[11px] text-slate-400 pt-2 border-t border-navy-800">
                <span>Carpet Area: {property.carpetArea}</span>
                <span>Ceiling Height: 11 Ft Clear</span>
              </div>
            </div>

            {/* Room Dimensions Table */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold font-serif text-navy-900 uppercase tracking-wider">
                Room Dimensions Breakdown
              </h4>
              <div className="space-y-2">
                {property.floorPlan?.specs?.map((spec, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2.5 bg-cream-50 rounded-lg border border-cream-200 text-xs">
                    <span className="font-semibold text-navy-900">{spec.label}</span>
                    <span className="font-mono font-bold text-gold-600 bg-white px-2 py-0.5 rounded border border-slate-200">{spec.area}</span>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Zero Space Wastage Ergonomic Architectural Design</span>
              </div>
            </div>

          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="text-xs text-slate-500">
            RERA ID: <strong className="text-navy-900">{property.reraId}</strong>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                onClose();
                onBookVisit(property);
              }}
              className="w-full sm:w-auto bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Site Visit For This Floor Plan</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
