import { COMPANY_INFO } from '../data/tours';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-lg font-bold text-slate-950">
              {COMPANY_INFO.name}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Curated domestic holidays, pilgrimage circuits, and private coach travel founded by{' '}
              <span className="font-medium text-slate-900">{COMPANY_INFO.founder}</span>.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Explore
            </p>
            <ul className="space-y-2 text-slate-600">
              <li>
                <a href="#packages" className="hover:text-slate-950 transition-colors">
                  Tour Packages
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-slate-950 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-slate-950 transition-colors">
                  Founder & Office
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-slate-950 transition-colors">
                  Enquire Now
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm text-slate-600">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Office & Contact
            </p>
            <p className="text-slate-900 font-medium">{COMPANY_INFO.officeLocation}</p>
            <p>
              Call / WhatsApp:{' '}
              <a
                href={COMPANY_INFO.telLink}
                className="font-mono font-semibold text-slate-950 hover:text-amber-800 tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              Email:{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-medium text-slate-900 hover:text-amber-800 break-all"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Founder: {COMPANY_INFO.founder} · {COMPANY_INFO.officeLocation}</p>
        </div>
      </div>
    </footer>
  );
}
