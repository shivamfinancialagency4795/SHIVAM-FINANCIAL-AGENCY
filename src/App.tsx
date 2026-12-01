import {useEffect, useState} from 'react';
import {X} from 'lucide-react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseUsSection} from './components/WhyChooseUsSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {AGENCY_INFO} from './config/agencyConfig';

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [prefilledNote, setPrefilledNote] = useState<string>('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'disclaimer' | null>(null);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const handleSelectService = (serviceTitle: string, note?: string) => {
    setSelectedService(serviceTitle);
    setPrefilledNote(note || '');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyChooseUsSection />
        <ContactSection
          preselectedService={selectedService}
          prefilledNote={prefilledNote}
          quotaExceeded={quotaExceeded}
        />
      </main>

      <Footer onOpenLegalModal={setLegalModal} />

      <FloatingWhatsApp />

      {/* Accessible Privacy Policy & Financial Disclaimer Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
        >
          <div className="bg-white rounded-xl border border-slate-200 max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <h2
                id="legal-modal-title"
                className="font-display text-2xl font-semibold text-[#0B1A33]"
              >
                {legalModal === 'privacy'
                  ? 'Privacy Policy'
                  : 'Financial Disclaimer & Terms'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-md text-slate-500 hover:text-[#0B1A33] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="pt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-[#0B1A33]">{AGENCY_INFO.name}</strong> respects your
                  privacy. Contact information you enter in our enquiry form (such as your name,
                  phone number, email, and financial enquiry notes) is used solely to respond to
                  your consultation request via phone or WhatsApp.
                </p>
                <p>
                  We do not sell, rent, or trade visitor contact information to unrelated third
                  parties. Submitting an enquiry through this website does not automatically create
                  a loan agreement or financial contract.
                </p>
                <p>
                  Interactive location features on this page integrate Google Maps Platform and are
                  governed by{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#0B1A33]"
                  >
                    Google’s Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href="https://maps.google.com/help/terms_maps/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#0B1A33]"
                  >
                    Google Maps End User Terms
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="pt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-[#0B1A33]">{AGENCY_INFO.name}</strong> acts as a customer
                  assistance and financial guidance agency in Hosur, Tamil Nadu, India.
                </p>
                <p>
                  All information on this website—including service descriptions and illustrative
                  monthly EMI calculations—is provided for general informational purposes only. Final
                  loan sanction, interest rates, processing charges, insurance underwriting, and
                  investment suitability are subject to the terms, policies, and regulatory rules of
                  the respective financial institutions or product providers.
                </p>
                <p>
                  Nothing on this website constitutes guaranteed loan approval, assured financial
                  returns, or legal/tax advice. For current terms specific to your profile, please
                  speak directly with our office at{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#0B1A33]">
                    {AGENCY_INFO.phoneDisplay}
                  </span>
                  .
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1A33] hover:bg-[#13294D] rounded-md cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
