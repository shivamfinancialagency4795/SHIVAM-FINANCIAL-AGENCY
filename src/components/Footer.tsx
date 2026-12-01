import {AGENCY_INFO} from '../config/agencyConfig';

interface FooterProps {
  onOpenLegalModal: (type: 'privacy' | 'disclaimer') => void;
}

export function Footer({onOpenLegalModal}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071224] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-white/10">
          {/* Business Information */}
          <div className="lg:col-span-5 space-y-3">
            <p className="font-display text-xl font-semibold text-white">{AGENCY_INFO.name}</p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Independent financial guidance and customer assistance for personal loans, home
              loans, business credit, vehicle finance, insurance, and savings in Hosur, Tamil Nadu.
            </p>
            <p className="text-xs text-slate-400">{AGENCY_INFO.locationSummary}</p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#E5C158] tracking-wide">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-[#E5C158] tracking-wide">
              Contact &amp; Legal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                Phone:{' '}
                <a
                  href={AGENCY_INFO.telHref}
                  className="font-mono tabular-nums text-white hover:text-[#E5C158]"
                >
                  {AGENCY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                WhatsApp:{' '}
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#E5C158] underline underline-offset-4"
                >
                  Message on WhatsApp
                </a>
              </li>
              <li>Location: {AGENCY_INFO.locationSummary}</li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => onOpenLegalModal('privacy')}
                className="text-slate-300 hover:text-[#E5C158] underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('disclaimer')}
                className="text-slate-300 hover:text-[#E5C158] underline underline-offset-4 cursor-pointer"
              >
                Financial Disclaimer
              </button>
            </div>
          </div>
        </div>

        {/* Financial Disclaimer & Copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-xs text-slate-400 leading-relaxed">
            <strong className="text-slate-200 font-semibold">Financial Disclaimer:</strong>{' '}
            {AGENCY_INFO.name} provides financial information, documentation assistance, and advisory
            guidance. All loan approvals, interest rates, tenure terms, insurance coverage decisions,
            and investment outcomes remain subject to the respective lender, insurer, or product
            provider’s assessment, eligibility criteria, documentation verification, and applicable
            guidelines. We do not make guaranteed approval or assured return claims. Location map
            features integrate Google Maps and are subject to{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-200"
            >
              Google Maps End User Terms
            </a>
            .
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
            <p>
              &copy; {year} {AGENCY_INFO.name}. All rights reserved.
            </p>
            <p>Hosur, Tamil Nadu, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
