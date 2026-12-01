import {useState} from 'react';
import {ShieldCheck} from 'lucide-react';
import {ABOUT_IMAGE, AGENCY_INFO} from '../config/agencyConfig';

const PRINCIPLES = [
  {
    title: 'Transparent Documentation',
    description:
      'Every step—from KYC verification to income paper checklists and repayment schedules—is explained clearly before you apply.',
  },
  {
    title: 'Personalized Matching',
    description:
      'We evaluate your monthly commitments and long-term plans so the loan, insurance, or savings route fits comfortably.',
  },
  {
    title: 'Local Hosur Accessibility',
    description:
      'Whether you work in Hosur’s industrial estates or run an independent enterprise, our guidance is accessible by call or WhatsApp.',
  },
  {
    title: 'Consistent Follow-Through',
    description:
      'Dedicated coordination from initial enquiry through document preparation so your questions never go unanswered.',
  },
];

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Consultation Photograph */}
          <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[280px] sm:min-h-[360px]">
            {!imgFailed ? (
              <img
                src={ABOUT_IMAGE}
                alt="Financial advisor discussing household planning with clients in Hosur"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 to-slate-200 text-center">
                <ShieldCheck className="w-12 h-12 text-[#0B1A33] mb-3" aria-hidden="true" />
                <p className="font-display text-xl text-[#0B1A33]">{AGENCY_INFO.name}</p>
                <p className="text-sm text-slate-600 mt-1">Transparent Financial Assistance</p>
              </div>
            )}
          </div>

          {/* Right Column: Narrative & Core Principles */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-[#8A6218] tracking-wide mb-3">
              About Us · {AGENCY_INFO.locationSummary}
            </p>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1A33] tracking-tight text-balance mb-5">
              Dependable Financial Assistance Built Around Customer Trust
            </h2>

            <div className="space-y-4 text-base text-slate-600 leading-relaxed max-w-2xl mb-8">
              <p>
                Navigating loan documentation, insurance policies, and household financial decisions
                can feel overwhelming without straightforward advice.{' '}
                <strong className="font-semibold text-[#0B1A33]">{AGENCY_INFO.name}</strong> was
                established to give individuals, families, and business owners in Hosur a calm,
                responsive point of contact for everyday and milestone financial needs.
              </p>
              <p>
                We prioritize honest communication, accurate paperwork preparation, and patient
                one-on-one support—helping salaried staff, self-employed professionals, and MSME
                operators move forward with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
              {PRINCIPLES.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <h3 className="text-base font-semibold text-[#0B1A33]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
