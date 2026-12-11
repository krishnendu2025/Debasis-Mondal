import { Calendar, Check, MapPin, MessageCircle, X } from 'lucide-react';
import { useEffect } from 'react';
import { COMPANY_INFO, type TourPackage } from '../data/tours';

interface ItineraryModalProps {
  tour: TourPackage | null;
  onClose: () => void;
  onBookPackage: (packageTitle: string) => void;
}

export function ItineraryModal({ tour, onClose, onBookPackage }: ItineraryModalProps) {
  useEffect(() => {
    if (!tour) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tour, onClose]);

  if (!tour) return null;

  const whatsappMessage = encodeURIComponent(
    `Namaskar ${COMPANY_INFO.name}, I would like to enquire about the "${tour.title}" (${tour.duration}) package starting at ₹${tour.startingPriceInr.toLocaleString('en-IN')}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="itinerary-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-1">
              <span className="text-amber-700 font-semibold">{tour.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{tour.duration}</span>
              <span aria-hidden="true">·</span>
              <span>Best Season: {tour.bestSeason}</span>
            </div>
            <h3
              id="itinerary-modal-title"
              className="font-display text-2xl font-semibold text-slate-950"
            >
              {tour.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Route & Tariff Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="sm:col-span-2 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                <span>Route & Departure</span>
              </div>
              <p className="text-sm font-medium text-slate-900">{tour.route}</p>
              <p className="text-xs text-slate-500">{tour.departureNote}</p>
            </div>
            <div className="sm:border-l sm:border-slate-200 sm:pl-4 flex flex-col justify-center">
              <span className="text-xs text-slate-500">Indicative Tariff</span>
              <span className="font-mono text-xl font-semibold text-slate-950 tabular-nums">
                ₹{tour.startingPriceInr.toLocaleString('en-IN')}
              </span>
              <span className="text-[11px] text-slate-500">per person (twin sharing)</span>
            </div>
          </div>

          {/* Highlights & Inclusions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-950 mb-3">Journey Highlights</h4>
              <ul className="space-y-2">
                {tour.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-950 mb-3">Included in Package</h4>
              <ul className="space-y-2">
                {tour.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Day by Day Plan */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <h4 className="text-sm font-semibold text-slate-950">Day-by-Day Itinerary</h4>
            </div>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {tour.itinerary.map((step) => (
                <div key={step.day} className="p-4 bg-white flex flex-col sm:flex-row gap-2 sm:gap-5">
                  <span className="font-mono text-xs font-semibold text-amber-700 shrink-0 sm:w-16 pt-0.5 tabular-nums">
                    {step.day}
                  </span>
                  <div>
                    <h5 className="text-sm font-semibold text-slate-950">{step.title}</h5>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Speak directly with Founder {COMPANY_INFO.founder} at{' '}
            <span className="font-mono font-medium text-slate-800 tabular-nums">
              {COMPANY_INFO.phoneDisplay}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`${COMPANY_INFO.whatsappLink}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Quote</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onBookPackage(tour.title);
              }}
              className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-slate-950 hover:bg-amber-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
