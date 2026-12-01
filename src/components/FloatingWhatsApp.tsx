import {MessageCircle} from 'lucide-react';
import {AGENCY_INFO} from '../config/agencyConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={AGENCY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Shivam Financial Agency"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0B1A33] hover:bg-[#13294D] text-white border border-[#E5C158]/60 shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C158]"
    >
      <MessageCircle className="w-5 h-5 text-[#E5C158] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
