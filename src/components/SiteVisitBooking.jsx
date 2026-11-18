import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Phone, User, Mail, Car, CheckCircle2, Shield, ArrowRight, Sparkles, MessageCircle } from 'lucide-react';

export default function SiteVisitBooking({ preselectedService, prefilledMessage = '', onSubmitSuccess }) {
  const [inquiryType, setInquiryType] = useState(preselectedService || 'New 2 BHK Builder Flat');
  const [needCabPickup, setNeedCabPickup] = useState(true);
  
  // Contact info
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  useEffect(() => {
    if (preselectedService) {
      const matchingInquiry = [
        ['1 BHK', 'New 1 BHK Builder Flat'],
        ['2 BHK', 'New 2 BHK Builder Flat'],
        ['3 BHK', 'New 3 BHK Luxury Flat'],
        ['Commercial', 'New Commercial Shop'],
      ].find(([keyword]) => preselectedService.includes(keyword));
      setInquiryType(matchingInquiry?.[1] || 'General Builder Project Advisory');
      setMessage([prefilledMessage, `Requested service: ${preselectedService}`].filter(Boolean).join('\n'));
    } else if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [preselectedService, prefilledMessage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const generatedId = 'RSH-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(generatedId);
    setIsSubmitted(true);
    const inquiry = [
      `Hello RS Housing Reality, I am ${fullName}.`,
      `Inquiry: ${inquiryType}.`,
      `Phone: ${phone}.`,
      email && `Email: ${email}.`,
      message && `Details: ${message}.`,
      `Free pickup requested: ${needCabPickup ? 'Yes' : 'No'}.`,
      `Reference: ${generatedId}.`,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/917420894346?text=${encodeURIComponent(inquiry)}`, '_blank', 'noopener,noreferrer');
    if (onSubmitSuccess) {
      onSubmitSuccess({
        bookingId: generatedId,
        inquiryType,
        fullName,
        phone
      });
    }
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 bg-cream-50 relative text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Owners Contact Info & Value Prop */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-300">
              <MapPin className="w-4 h-4 text-amber-700" /> Charholi (Bk) Property Advisory Desk
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-950 leading-tight">
              Get in Touch With <span className="gold-gradient-text">RS Housing Reality</span>
            </h2>
            <p className="text-slate-900 text-sm sm:text-base font-semibold leading-relaxed">
              Looking to buy a new builder flat or commercial shop in Charholi Budruk? Reach out directly to firm founders Rahul Kashid & Sachin Shinde for builder project comparisons and free site visit escorts.
            </p>

            {/* Direct Owners Contact Cards */}
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-300 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-900 block">Co-Founder & Senior Consultant</span>
                  <h4 className="text-base font-extrabold text-slate-950">Rahul Kashid</h4>
                  <a href="tel:9960139916" className="text-sm font-extrabold text-amber-700 hover:underline flex items-center gap-1 mt-0.5">
                    <Phone className="w-3.5 h-3.5" /> +91 99601 39916
                  </a>
                </div>
                <a
                  href="tel:9960139916"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold px-3 py-2 rounded-lg"
                >
                  Call Now
                </a>
              </div>

              <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-300 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-900 block">Co-Founder & Property Advisor</span>
                  <h4 className="text-base font-extrabold text-slate-950">Sachin Shinde</h4>
                  <a href="tel:9764629032" className="text-sm font-extrabold text-amber-700 hover:underline flex items-center gap-1 mt-0.5">
                    <Phone className="w-3.5 h-3.5" /> +91 97646 29032
                  </a>
                </div>
                <a
                  href="tel:9764629032"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold px-3 py-2 rounded-lg"
                >
                  Call Now
                </a>
              </div>
            </div>

            {/* Email & Office Card */}
            <div className="p-5 bg-slate-950 text-white rounded-2xl border border-amber-500/40 space-y-3 shadow-xl">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400" />
                <div>
                  <span className="text-[10px] text-slate-300 uppercase font-bold block">Official Firm Email</span>
                  <a href="mailto:rshousingreality@gmail.com" className="text-sm font-extrabold text-amber-300 hover:underline">
                    rshousingreality@gmail.com
                  </a>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-300" />
                  <span className="text-xs text-slate-200 font-medium">General Desk: <strong className="text-white font-extrabold">7420894346</strong></span>
                </div>
                <a
                  href="https://wa.me/917420894346?text=Hello%20RS%20Housing%20Reality,%20I%20want%20to%20buy%20a%20new%20builder%20flat%20in%20Charholi."
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-fresh border border-slate-300">
              
              {!isSubmitted ? (
                <div>
                  <div className="mb-6 space-y-1 text-left">
                    <h3 className="text-xl font-extrabold font-serif text-slate-950">New Builder Flat Inquiry</h3>
                    <p className="text-xs text-slate-900 font-semibold">Fill out your requirements below and firm founders will contact you with matched builder projects.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1 text-left">
                      <label className="text-xs font-extrabold uppercase text-slate-950">Property Configuration Required in Charholi (Bk)</label>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-400 rounded-xl p-3 text-sm text-slate-950 font-extrabold focus:outline-none focus:border-amber-600"
                      >
                        <option value="New 1 BHK Builder Flat">Buy New 1 BHK Builder Flat</option>
                        <option value="New 2 BHK Builder Flat">Buy New 2 BHK Builder Flat</option>
                        <option value="New 3 BHK Builder Flat">Buy New 3 BHK Luxury Flat</option>
                        <option value="New Commercial Shop">Buy New Commercial Shop / Office</option>
                        <option value="General Builder Project Advisory">General Builder Project Advisory</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                      <div>
                        <label className="text-xs font-extrabold uppercase text-slate-950">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sachin Kulkarni"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-400 rounded-xl p-3 text-sm text-slate-950 font-extrabold focus:outline-none focus:border-amber-600"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-extrabold uppercase text-slate-950">Mobile Number (+91) *</label>
                        <input
                          type="tel"
                          required
                          placeholder="9960139916"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-400 rounded-xl p-3 text-sm text-slate-950 font-extrabold focus:outline-none focus:border-amber-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-xs font-extrabold uppercase text-slate-950">Email Address</label>
                      <input
                        type="email"
                        placeholder="name@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-400 rounded-xl p-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600"
                      />
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-xs font-extrabold uppercase text-slate-950">Target Budget & Specific Preferences</label>
                      <textarea
                        rows={3}
                        placeholder="Specify target budget (e.g. ₹45 Lakhs), possession timeline, or preferred area in Charholi (Bk)..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-400 rounded-xl p-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600"
                      />
                    </div>

                    {/* Free Chauffeur Option */}
                    <div className="p-3.5 bg-slate-100 rounded-xl border border-slate-300 flex items-center justify-between text-xs text-slate-950 font-extrabold">
                      <label className="flex items-center gap-2 cursor-pointer font-extrabold">
                        <input
                          type="checkbox"
                          checked={needCabPickup}
                          onChange={(e) => setNeedCabPickup(e.target.checked)}
                          className="w-4 h-4 accent-amber-600 rounded"
                        />
                        <span>Request Free Doorstep Chauffeur Pickup for Charholi Site Visits</span>
                      </label>
                      <Car className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold py-3.5 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Submit Inquiry to Rahul Kashid & Sachin Shinde</span>
                    </button>
                  </form>
                </div>
              ) : (
                /* Success Confirmation State */
                <div className="text-center py-6 space-y-6">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-extrabold text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                      INQUIRY CONFIRMED: #{bookingId}
                    </span>
                    <h3 className="text-2xl font-extrabold font-serif text-slate-950">Inquiry Received Successfully!</h3>
                  <p className="text-slate-900 text-sm max-w-md mx-auto font-semibold">
                      Thank you, <strong className="text-slate-950">{fullName}</strong>. Your inquiry has been prepared in WhatsApp for the RS Housing Reality team. Send the WhatsApp message to complete your request.
                    </p>
                  </div>

                  <div className="bg-cream-50 p-4 rounded-2xl border border-cream-200 max-w-sm mx-auto text-left text-xs space-y-1.5 text-slate-900 font-semibold">
                    <div className="flex justify-between">
                      <span className="text-slate-900">Requirement:</span>
                      <span className="font-extrabold text-slate-950">{inquiryType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-900">Firm Email:</span>
                      <span className="font-extrabold text-slate-950">rshousingreality@gmail.com</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-900">Owners Phone:</span>
                      <span className="font-extrabold text-amber-800">9960139916 / 9764629032</span>
                    </div>
                  </div>

                  <button
                    onClick={resetForm}
                    className="bg-slate-950 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs hover:bg-slate-900 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
