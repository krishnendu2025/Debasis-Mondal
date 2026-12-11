import { ArrowRight, Compass, PhoneCall } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_INFO, HERO_IMAGE } from '../data/tours';

interface HeroProps {
  onPlanTripClick: () => void;
}

export function Hero({ onPlanTripClick }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Unboxed regional trust line — zero pills */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-5">
                <span className="text-amber-700 font-semibold">
                  {COMPANY_INFO.officeLocation}
                </span>
                <span aria-hidden="true">·</span>
                <span>All-India Family & Pilgrimage Tours</span>
              </div>

              <h1
                className="font-display font-semibold text-slate-950 tracking-tight leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
              >
                Thoughtful Indian journeys, planned from our home desk to yours.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Founded by <span className="font-semibold text-slate-900">{COMPANY_INFO.founder}</span>,{' '}
                <span className="font-semibold text-slate-900">{COMPANY_INFO.name}</span> organizes dependable Himalayan escapes, sacred temple circuits, and private family holidays across India with personal care.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPlanTripClick}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-950 hover:bg-amber-700 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                <span>Plan Your Journey</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#packages"
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Packages
              </a>

              <a
                href={COMPANY_INFO.telLink}
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-slate-700 hover:text-amber-800 transition-colors whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-4 h-4 text-amber-700" aria-hidden="true" />
                <span className="font-mono tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Visual Anchor (16:9 stretched to match left column cleanly) */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-16/9 lg:aspect-auto lg:h-full min-h-[280px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Golden sunrise over Darjeeling tea estates and snow-capped Kanchenjunga Himalayan peaks"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-linear-to-br from-slate-900 to-slate-800 text-slate-100">
                  <Compass className="w-10 h-10 text-amber-400 mb-3" aria-hidden="true" />
                  <p className="font-display text-xl font-semibold">Darjeeling & Kanchenjunga</p>
                  <p className="text-xs text-slate-400 mt-1">All-India Curated Circuits</p>
                </div>
              )}

              {/* Measured bottom gradient scrim for legible photo caption */}
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-amber-300">
                  Featured Departure · Darjeeling & Sikkim
                </p>
                <p className="text-sm text-white/95 font-medium mt-0.5">
                  Private mountain SUVs, heritage stays, and permits managed end-to-end.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column regional & service strip directly below hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Office Location</p>
            <p className="mt-1 text-sm font-semibold text-slate-950">
              {COMPANY_INFO.officeLocation}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Founder & Lead Planner</p>
            <p className="mt-1 text-sm font-semibold text-slate-950">
              {COMPANY_INFO.founder}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Call & WhatsApp Desk</p>
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-mono text-sm font-semibold text-amber-800 hover:underline tabular-nums"
            >
              {COMPANY_INFO.phoneFormatted}
            </a>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Official Email</p>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-1 inline-block text-sm font-semibold text-slate-950 hover:text-amber-800 transition-colors truncate max-w-full"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
