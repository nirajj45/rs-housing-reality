import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Calendar,
  ExternalLink,
  Info,
  Copy,
  Check,
} from 'lucide-react';
import { consultancyInfo, propertiesData } from '../data/properties';

export default function SiteVisitBooking({
  preselectedProjectId,
  preselectedConfig,
  prefilledMessage = '',
  onActionNotice,
}) {
  const [interestedProject, setInterestedProject] = useState(
    preselectedProjectId || propertiesData[0].id
  );
  const [preferredConfig, setPreferredConfig] = useState(
    preselectedConfig || '2 BHK'
  );
  const [visitDate, setVisitDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(prefilledMessage);
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProjectId) {
      setInterestedProject(preselectedProjectId);
    }
    if (preselectedConfig) {
      setPreferredConfig(preselectedConfig);
    }
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [preselectedProjectId, preselectedConfig, prefilledMessage]);

  const selectedProjectObj = propertiesData.find((p) => p.id === interestedProject);

  const buildWhatsappPayload = () => {
    const projectLabel = selectedProjectObj
      ? selectedProjectObj.name
      : 'Both Projects / General Enquiry';
    const lines = [
      `Hello RS Housing Realty,`,
      `My name is ${customerName.trim()}.`,
      `Phone: ${phone.trim()}`,
      `Interested Project: ${projectLabel}`,
      `Preferred Configuration: ${preferredConfig}`,
      visitDate ? `Preferred Site Visit Date: ${visitDate}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handlePrepareWhatsapp = (e) => {
    e.preventDefault();
    const summaryText = buildWhatsappPayload();
    const url = `https://wa.me/${consultancyInfo.primaryContact.whatsappNumber}?text=${encodeURIComponent(
      summaryText
    )}`;
    setPreparedSummary(summaryText);
    setPreparedWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    if (onActionNotice) {
      onActionNotice(
        'WhatsApp message opened with your site-visit details. Send the message in WhatsApp to complete your enquiry.'
      );
    }
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-t border-slate-200/80 text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Sales Manager Contact */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 text-amber-900 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-200">
              <MapPin className="w-3.5 h-3.5 text-amber-700" /> Site Visit &amp; Enquiry Desk
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-950 leading-tight">
              Schedule a <span className="gold-gradient-text">Site Visit</span> With RS Housing Realty
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
              Reach out directly via our <strong className="text-slate-950">office contact numbers</strong> to arrange a site visit for any listed project or to explore upcoming residential options across Pune.
            </p>

            {/* Office Contact Numbers Card */}
            <div className="space-y-3">
              <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-500 block">
                    Office Contact
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-950">
                    Office Number
                  </h3>
                  <a
                    href={consultancyInfo.officeTelHref}
                    className="text-sm font-extrabold text-amber-700 hover:underline flex items-center gap-1.5 mt-0.5"
                  >
                    <Phone className="w-3.5 h-3.5" /> +91 {consultancyInfo.officePhone}
                  </a>
                </div>
                <a
                  href={consultancyInfo.officeTelHref}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  Call Now
                </a>
              </div>

              <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-extrabold text-slate-500 block">
                    Instant Messaging
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-950">
                    WhatsApp No.
                  </h3>
                  <a
                    href={`https://wa.me/${consultancyInfo.whatsappNumber}?text=${encodeURIComponent(
                      'Hello RS Housing Realty, I would like to schedule a site visit.'
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-extrabold text-emerald-700 hover:underline flex items-center gap-1.5 mt-0.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> +91 {consultancyInfo.whatsappDisplay}
                  </a>
                </div>
                <a
                  href={`https://wa.me/${consultancyInfo.whatsappNumber}?text=${encodeURIComponent(
                    'Hello RS Housing Realty, I would like to schedule a site visit.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                >
                  WhatsApp
                </a>
              </div>

              <div className="p-4 bg-slate-900 text-white rounded-2xl border border-amber-500/30 space-y-2 text-xs">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                  Official Email
                </span>
                <a
                  href={`mailto:${consultancyInfo.email}`}
                  className="text-amber-300 hover:underline font-semibold flex items-center gap-1.5 min-w-0 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                  <span className="truncate">{consultancyInfo.email}</span>
                </a>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <span>
                This website does not store personal enquiries on a backend server. Submitting the form prepares your enquiry and opens WhatsApp directly to message RS Housing Realty ({consultancyInfo.whatsappDisplay}).
              </span>
            </div>
          </div>

          {/* Right Column: Site Visit Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 shadow-fresh border border-slate-200 text-left space-y-5">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-extrabold font-serif text-slate-950">
                  Site Visit Request (via WhatsApp)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  Fill in your preferences below to open a prefilled WhatsApp message to RS Housing Realty ({consultancyInfo.whatsappDisplay}).
                </p>
              </div>

              <form onSubmit={handlePrepareWhatsapp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="visit-name" className="text-xs font-bold uppercase text-slate-900">
                      Customer Name *
                    </label>
                    <input
                      id="visit-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="visit-phone" className="text-xs font-bold uppercase text-slate-900">
                      Phone Number *
                    </label>
                    <input
                      id="visit-phone"
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="visit-project" className="text-xs font-bold uppercase text-slate-900">
                      Interested Project
                    </label>
                    <select
                      id="visit-project"
                      value={interestedProject}
                      onChange={(e) => setInterestedProject(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600"
                    >
                      {propertiesData.map((project) => (
                        <option key={project.id} value={project.id}>
                          {project.name}
                        </option>
                      ))}
                      <option value="both">Both Projects / Need Guidance</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="visit-config" className="text-xs font-bold uppercase text-slate-900">
                      Preferred Configuration
                    </label>
                    <select
                      id="visit-config"
                      value={preferredConfig}
                      onChange={(e) => setPreferredConfig(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600"
                    >
                      <option value="2 BHK">2 BHK</option>
                      {interestedProject !== 'charholi-residential-project' && (
                        <option value="2.5 BHK">2.5 BHK</option>
                      )}
                      <option value="3 BHK">3 BHK</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="visit-date" className="text-xs font-bold uppercase text-slate-900 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" /> Preferred Visit Date
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 font-semibold focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="visit-message" className="text-xs font-bold uppercase text-slate-900">
                    Optional Message
                  </label>
                  <textarea
                    id="visit-message"
                    rows={3}
                    placeholder="Questions on carpet area, pricing, floor availability, or preferred visit time..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-950 font-medium focus:outline-none focus:border-amber-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open Prefilled Enquiry in WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </form>

              {preparedWhatsappUrl && (
                <div className="p-4 bg-white rounded-2xl border border-emerald-200 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-emerald-800">
                      WhatsApp message prepared (please click Send inside WhatsApp to deliver it).
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1 font-bold text-slate-700 hover:text-slate-950 bg-slate-100 px-2.5 py-1 rounded-lg"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy text'}</span>
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    {preparedSummary}
                  </pre>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedWhatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
                    >
                      Re-open WhatsApp <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={consultancyInfo.primaryContact.telHref}
                      className="font-bold text-amber-800 hover:underline inline-flex items-center gap-1"
                    >
                      Or call Office Number: {consultancyInfo.officePhone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
