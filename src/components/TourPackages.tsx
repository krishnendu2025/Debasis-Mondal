import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { useState } from 'react';
import { TOUR_PACKAGES, type TourCategory, type TourPackage } from '../data/tours';

interface TourPackagesProps {
  onSelectTour: (tour: TourPackage) => void;
  onQuickEnquire: (tourTitle: string) => void;
}

const FILTER_TABS: { id: TourCategory; label: string }[] = [
  { id: 'all', label: 'All Tours' },
  { id: 'hills', label: 'Hills & Himalayas' },
  { id: 'pilgrimage', label: 'Pilgrimage & Heritage' },
  { id: 'coastal', label: 'Backwaters & Islands' },
  { id: 'bengal', label: 'Bengal Circuits' },
];

function TypographicRouteVisual({
  motif,
  route,
}: {
  motif?: 'temple' | 'peaks' | 'island';
  route: string;
}) {
  const stops = route.split('·').map((s) => s.trim());

  return (
    <div className="aspect-[4/3] w-full bg-slate-900 text-slate-100 p-6 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Curated Route Blueprint</span>
        <Compass className="w-4 h-4 text-amber-400" aria-hidden="true" />
      </div>

      {/* Minimalist architectural route line SVG */}
      <svg
        viewBox="0 0 320 96"
        className="w-full h-24 text-amber-400/80"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={
            motif === 'temple'
              ? 'M20 74 Q 95 20, 160 54 T 300 32'
              : 'M20 62 Q 110 78, 175 38 T 300 48'
          }
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="20" cy={motif === 'temple' ? 74 : 62} r="4" fill="currentColor" />
        <circle cx="160" cy={motif === 'temple' ? 54 : 42} r="4" fill="currentColor" />
        <circle cx="300" cy={motif === 'temple' ? 32 : 48} r="4" fill="currentColor" />
      </svg>

      <div className="space-y-1.5 border-t border-slate-800 pt-3">
        <div className="text-[11px] uppercase tracking-wider text-amber-400 font-medium">
          Key Halts
        </div>
        <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
          {stops.join('  →  ')}
        </p>
      </div>
    </div>
  );
}

function TourCard({
  tour,
  onSelectTour,
  onQuickEnquire,
}: {
  tour: TourPackage;
  onSelectTour: (tour: TourPackage) => void;
  onQuickEnquire: (tourTitle: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-slate-300">
      <div>
        <button
          type="button"
          onClick={() => onSelectTour(tour)}
          className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-600"
        >
          {tour.image && !imgFailed ? (
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img
                src={tour.image}
                alt={tour.imageAlt || tour.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <TypographicRouteVisual motif={tour.svgMotif} route={tour.route} />
          )}
        </button>

        <div className="p-6 pb-4">
          {/* Unboxed metadata with typographic separator — Zero-Pill Discipline */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-2.5">
            <span className="text-amber-700 font-semibold">{tour.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{tour.duration}</span>
            <span aria-hidden="true">·</span>
            <span>{tour.bestSeason}</span>
          </div>

          <h3 className="font-display text-xl font-semibold text-slate-950 leading-snug mb-2">
            <button
              type="button"
              onClick={() => onSelectTour(tour)}
              className="text-left hover:text-amber-800 transition-colors cursor-pointer"
            >
              {tour.title}
            </button>
          </h3>

          <div className="flex items-start gap-1.5 text-xs text-slate-500 mb-3">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{tour.route}</span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{tour.summary}</p>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-4">
        <div>
          <span className="block text-[11px] text-slate-500">Starting per person</span>
          <span className="font-mono text-base font-semibold text-slate-950 tabular-nums">
            ₹{tour.startingPriceInr.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onQuickEnquire(tour.title)}
            className="text-xs font-semibold text-slate-700 hover:text-slate-950 py-2 px-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Enquire
          </button>
          <button
            type="button"
            onClick={() => onSelectTour(tour)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-slate-100 hover:bg-amber-600 hover:text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Itinerary</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function TourPackages({ onSelectTour, onQuickEnquire }: TourPackagesProps) {
  const [activeCategory, setActiveCategory] = useState<TourCategory>('all');

  const filteredTours =
    activeCategory === 'all'
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((t) => t.category === activeCategory);

  return (
    <section id="packages" className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-amber-700 uppercase mb-2">
              Curated Domestic Circuits
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight text-balance">
              Signature Indian Tour Packages
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every itinerary can be tailored for private families, senior citizens, or group departures from Howrah, Sealdah, Kolkata Airport, and Baidyabati.
            </p>
          </div>

          {/* Interactive segmented filter buttons */}
          <div
            role="tablist"
            aria-label="Filter tour packages by region"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredTours.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onSelectTour={onSelectTour}
              onQuickEnquire={onQuickEnquire}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
