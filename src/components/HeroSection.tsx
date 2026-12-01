import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Building2, MessageCircle, Phone} from 'lucide-react';
import {AGENCY_INFO, HERO_IMAGE} from '../config/agencyConfig';

const AUDIENCE_SEGMENTS = [
  {
    title: 'Salaried Employees',
    detail: 'Personal, Home & Vehicle Finance Guidance',
  },
  {
    title: 'Business Owners',
    detail: 'Working Capital & MSME Expansion Support',
  },
  {
    title: 'Insurance & Protection',
    detail: 'Life, Health, Motor & Property Cover Support',
  },
  {
    title: 'Hosur Local Desk',
    detail: 'Direct Consultation · 6385697870',
  },
];

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="bg-[#0B1A33] text-white border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Brand Value Proposition & Direct Conversion */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium text-[#E5C158] tracking-wide mb-4">
              {AGENCY_INFO.locationSummary} · Financial Advisory &amp; Loan Assistance
            </p>

            <h1
              className="font-display font-semibold text-white tracking-tight leading-[1.1] text-balance mb-6"
              style={{fontSize: 'clamp(2.25rem, 4vw, 3.75rem)'}}
            >
              Clear Financial Guidance for Families &amp; Businesses in Hosur
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl mb-8">
              <strong className="font-semibold text-white">{AGENCY_INFO.name}</strong> assists
              salaried professionals, business owners, self-employed individuals, and families with
              personal loans, home loans, business credit, vehicle finance, insurance, and
              long-term investment planning—delivered with clarity and personal care.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={AGENCY_INFO.telHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0B1A33] bg-[#E5C158] hover:bg-[#D4AF37] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now:</span>
                <span className="font-mono tabular-nums">{AGENCY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-white/5 hover:bg-white/12 border border-white/25 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
              >
                <MessageCircle className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-slate-200 hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Architectural Visual */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/15 bg-[#112445] min-h-[280px] sm:min-h-[360px]"
          >
            {!imgFailed ? (
              <img
                src={HERO_IMAGE}
                alt="Executive advisory desk at Shivam Financial Agency in Hosur"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#10264B] via-[#0B1A33] to-[#173361] text-center">
                <Building2 className="w-12 h-12 text-[#E5C158] mb-3" aria-hidden="true" />
                <p className="font-display text-xl text-white">{AGENCY_INFO.name}</p>
                <p className="text-sm text-slate-300 mt-1">{AGENCY_INFO.locationSummary}</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B1A33]/75 via-transparent to-transparent pointer-events-none"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#E5C158]">Personal Consultation Desk</p>
                <p className="text-sm sm:text-base font-medium text-white">
                  Serving Salaried, MSME &amp; Family Financial Needs
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Structural Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {AUDIENCE_SEGMENTS.map((segment) => (
            <div key={segment.title} className="space-y-1">
              <p className="text-sm font-semibold text-white">{segment.title}</p>
              <p className="text-sm text-slate-300 leading-snug">{segment.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
