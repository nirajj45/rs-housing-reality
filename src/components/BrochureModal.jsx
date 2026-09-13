import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2, ShieldCheck, Mail, Phone, User } from 'lucide-react';

export default function BrochureModal({ property, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  if (!property) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setDownloaded(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="bg-navy-950 text-white p-6 flex justify-between items-center border-b border-gold-500/30">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-gold-400 uppercase tracking-widest">
              OFFICIAL DIGITAL BROCHURE & PRICING
            </span>
            <h3 className="text-xl font-bold font-serif">{property.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-navy-900 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {!downloaded ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-900">E-Brochure & Specification Sheet</h4>
                  <p className="text-xs text-slate-500">Includes master layout, floorplans, price list, & payment plans.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-500">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm text-navy-900 focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-500">Mobile Number (+91) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="98220 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm text-navy-900 focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-500">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm text-navy-900 focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-bold py-3.5 rounded-xl text-xs shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Instant Download Brochure (PDF)</span>
              </button>
            </form>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold font-serif text-navy-900">Brochure Download Initiated!</h4>
              <p className="text-xs text-slate-600">
                We have also sent a high-resolution PDF brochure copy for <strong className="text-navy-900">{property.title}</strong> to <strong className="text-navy-900">{email}</strong>.
              </p>
              <button
                onClick={onClose}
                className="bg-navy-900 text-white font-bold px-6 py-2 rounded-xl text-xs"
              >
                Close Window
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
