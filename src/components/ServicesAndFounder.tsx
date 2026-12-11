import { MapPin, MessageCircle, Phone, Quote } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES, TESTIMONIALS } from '../data/tours';

export function ServicesAndFounder() {
  return (
    <>
      {/* Core Capabilities — Asymmetric Bento Grid */}
      <section id="services" className="py-20 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-amber-700 uppercase mb-2">
              How We Travel
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
              Complete journey arrangements under one accountable desk
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Whether it is a 4-day pilgrimage for grandparents or a 35-seat coach charter from Hooghly, every booking is personally overseen before departure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const isWide = idx === 0 || idx === 3;
              return (
                <div
                  key={service.index}
                  className={`${
                    isWide ? 'md:col-span-2 bg-slate-50' : 'md:col-span-1 bg-white'
                  } border border-slate-200 rounded-xl p-7 flex flex-col justify-between gap-6`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-mono text-xs font-semibold text-amber-700 tabular-nums">
                        {service.index}.
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {service.detail}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-slate-950 mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founder & Regional Trust + Adjacent Testimonials */}
      <section id="about" className="py-20 sm:py-24 bg-slate-950 text-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Founder & Office Spotlight */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-amber-400 uppercase mb-2">
                  Founder & Local Office
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                  Guided personally by {COMPANY_INFO.founder}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                At <span className="font-semibold text-white">{COMPANY_INFO.name}</span>, you never deal with an anonymous call center. Guests from Baidyabati, Champdani, Serampore, Bhadreswar, and across Kolkata meet us directly at our Sadop para office or plan over WhatsApp to finalize hotels, train coaches, and sightseeing routes with full clarity.
              </p>

              <div className="border border-slate-800 bg-slate-900/70 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Office Address</p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      {COMPANY_INFO.officeLocation}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">Hooghly, West Bengal</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
                  <a
                    href={COMPANY_INFO.telLink}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={COMPANY_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Adjacent Traveler Proof / Testimonials */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                  Traveler Experiences
                </p>
                <p className="text-xs text-slate-400">Hooghly & Kolkata Families</p>
              </div>

              <div className="space-y-4">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.author}
                    className="border border-slate-800 bg-slate-900/50 rounded-xl p-6 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <Quote
                        className="w-4 h-4 text-amber-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-slate-200 leading-relaxed">{item.quote}</p>
                    </div>
                    <footer className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/80 text-xs">
                      <div>
                        <span className="font-semibold text-white">{item.author}</span>
                        <span className="text-slate-500 mx-1.5" aria-hidden="true">·</span>
                        <span className="text-slate-400">
                          {item.role}, {item.location}
                        </span>
                      </div>
                      <span className="text-amber-300 font-medium">{item.trip}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
