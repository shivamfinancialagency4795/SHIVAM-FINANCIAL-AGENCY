import {MessageCircle, Phone} from 'lucide-react';
import {AGENCY_INFO, WHY_CHOOSE_US} from '../config/agencyConfig';

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-[#0B1A33] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#E5C158] tracking-wide mb-3">
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight text-balance mb-4">
            Practical Guidance Without Confusion or Pressure
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Our approach is straightforward: listen carefully, explain terms clearly, and support
            every customer in Hosur with attentive communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.number}
              className="p-6 sm:p-7 rounded-xl bg-[#102344] border border-white/10 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono tabular-nums text-xs font-medium text-[#E5C158] mb-3">
                  {item.number}
                </p>
                <h3 className="text-lg font-semibold text-white mb-2.5">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}

          {/* Direct Consultation Card */}
          <div className="p-6 sm:p-7 rounded-xl bg-[#142B52] border border-[#E5C158]/35 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#E5C158] mb-3">Direct Local Support</p>
              <h3 className="font-display text-2xl font-semibold text-white mb-2.5">
                Speak Directly With Our Hosur Desk
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed mb-6">
                Have a question about eligibility, documents, or monthly planning? Reach us
                immediately by call or WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={AGENCY_INFO.telHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B1A33] bg-[#E5C158] hover:bg-[#D4AF37] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-mono tabular-nums">{AGENCY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={AGENCY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white border border-white/25 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#E5C158]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
