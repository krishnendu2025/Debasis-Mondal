import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { COMPANY_INFO, TOUR_PACKAGES } from '../data/tours';

interface InquirySectionProps {
  preselectedPackage: string;
}

export function InquirySection({ preselectedPackage }: InquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(
    preselectedPackage || TOUR_PACKAGES[0].title
  );
  const [travelMonth, setTravelMonth] = useState('Next Available Month');
  const [travelers, setTravelers] = useState('4');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    phone: string;
    pkg: string;
    month: string;
    travelers: string;
    notes: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedPackage) {
      setSelectedPackage(preselectedPackage);
      setSubmittedSummary(null);
    }
  }, [preselectedPackage]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const cleanedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter your full name so we can address your quote.');
      return;
    }

    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit Indian mobile or WhatsApp number.');
      return;
    }

    setSubmittedSummary({
      name: cleanedName,
      phone: digitsOnly,
      pkg: selectedPackage,
      month: travelMonth,
      travelers,
      notes: notes.trim(),
    });
  }

  const whatsappQueryText = submittedSummary
    ? encodeURIComponent(
        `Namaskar ${COMPANY_INFO.founder} (${COMPANY_INFO.name}),\n` +
          `Name: ${submittedSummary.name}\n` +
          `Phone: ${submittedSummary.phone}\n` +
          `Tour Interest: ${submittedSummary.pkg}\n` +
          `Preferred Month: ${submittedSummary.month}\n` +
          `Travelers: ${submittedSummary.travelers}\n` +
          (submittedSummary.notes ? `Notes: ${submittedSummary.notes}` : '')
      )
    : '';

  return (
    <section id="contact" className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-amber-700 uppercase mb-2">
                Direct Booking & Enquiry Desk
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
                Speak directly with our Baidyabati office
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Share your destination, tentative dates, and group size. Founder {COMPANY_INFO.founder} will prepare a transparent day-by-day quotation.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              <a
                href={COMPANY_INFO.telLink}
                className="p-5 flex items-start gap-4 hover:bg-slate-50 transition-colors"
              >
                <Phone className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Phone & WhatsApp</p>
                  <p className="font-mono text-base font-semibold text-slate-950 tabular-nums mt-0.5">
                    {COMPANY_INFO.phoneFormatted}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="p-5 flex items-start gap-4 hover:bg-slate-50 transition-colors"
              >
                <Mail className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">Email Address</p>
                  <p className="text-sm font-semibold text-slate-950 truncate mt-0.5">
                    {COMPANY_INFO.email}
                  </p>
                </div>
              </a>

              <div className="p-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Office Location</p>
                  <p className="text-sm font-semibold text-slate-950 mt-0.5">
                    {COMPANY_INFO.officeLocation}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Hooghly, West Bengal · Founder: {COMPANY_INFO.founder}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              {submittedSummary ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-slate-950">
                        Trip request ready to send
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Thank you, {submittedSummary.name}. Click below to send this itinerary summary directly to {COMPANY_INFO.founder} on WhatsApp or email for immediate confirmation.
                      </p>
                    </div>
                  </div>

                  <dl className="bg-slate-50 border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Tour Package / Circuit</dt>
                      <dd className="font-semibold text-slate-950 mt-0.5">{submittedSummary.pkg}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Callback Mobile</dt>
                      <dd className="font-mono font-semibold text-slate-950 tabular-nums mt-0.5">
                        {submittedSummary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Travel Window</dt>
                      <dd className="font-medium text-slate-900 mt-0.5">{submittedSummary.month}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Travelers</dt>
                      <dd className="font-mono font-medium text-slate-900 tabular-nums mt-0.5">
                        {submittedSummary.travelers} Guests
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`${COMPANY_INFO.whatsappLink}?text=${whatsappQueryText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send on WhatsApp ({COMPANY_INFO.phoneDisplay})</span>
                    </a>

                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `Tour Enquiry: ${submittedSummary.pkg}`
                      )}&body=${whatsappQueryText}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 px-3 py-2 cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      Request a Custom Tour Quote
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Family holidays, senior pilgrimage tours, or group bus charters.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 text-sm text-rose-900 bg-rose-50 border border-rose-200 rounded-lg"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Anirban Mukherjee"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Mobile / WhatsApp Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 9836350388"
                        className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-package"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Destination or Tour Package
                    </label>
                    <select
                      id="inquiry-package"
                      value={selectedPackage}
                      onChange={(e) => setSelectedPackage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15"
                    >
                      {TOUR_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.title}>
                          {pkg.title} ({pkg.duration})
                        </option>
                      ))}
                      <option value="Custom All-India / Group Charter Tour">
                        Custom All-India / Group Charter Tour
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-month"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Preferred Travel Window
                      </label>
                      <select
                        id="inquiry-month"
                        value={travelMonth}
                        onChange={(e) => setTravelMonth(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15"
                      >
                        <option value="Next Available Month">Next Available Month</option>
                        <option value="Winter Holiday (Dec – Jan)">Winter Holiday (Dec – Jan)</option>
                        <option value="Spring Season (Feb – Apr)">Spring Season (Feb – Apr)</option>
                        <option value="Summer Hills (May – Jun)">Summer Hills (May – Jun)</option>
                        <option value="Puja / Autumn (Oct – Nov)">Puja / Autumn (Oct – Nov)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-travelers"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Number of Travelers
                      </label>
                      <input
                        id="inquiry-travelers"
                        type="number"
                        min={1}
                        max={100}
                        value={travelers}
                        onChange={(e) => setTravelers(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Special Requirements (Optional)
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Senior citizen hotel ground-floor preference, train/flight assistance, vegetarian/Jain meals, or pickup from Baidyabati / Howrah..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/15 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Direct desk response via WhatsApp or phone call.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-slate-950 hover:bg-amber-700 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Prepare Tour Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
