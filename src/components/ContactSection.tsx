import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, Clock, MapPin, MessageCircle, Phone, Send} from 'lucide-react';
import {AGENCY_INFO} from '../config/agencyConfig';
import {MapLocationSection} from './MapLocationSection';

interface ContactSectionProps {
  preselectedService: string;
  prefilledNote: string;
  quotaExceeded: boolean;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  profileType: string;
  service: string;
  preferredContact: 'Phone Call' | 'WhatsApp';
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  'Personal Loans',
  'Home Loans',
  'Business Loans',
  'Vehicle Loans',
  'Life & Term Insurance',
  'Health & Medical Insurance',
  'Motor & Commercial Insurance',
  'Business & Property Insurance',
  'Investment Assistance',
  'Loan Consultation',
  'Other Financial Assistance',
];

const PROFILE_OPTIONS = [
  'Salaried Employee',
  'Business Owner',
  'Self-Employed Individual',
  'Family / Household',
];

export function ContactSection({
  preselectedService,
  prefilledNote,
  quotaExceeded,
}: ContactSectionProps) {
  const [addressLabel, setAddressLabel] = useState(AGENCY_INFO.defaultAddressPlaceholder);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    profileType: PROFILE_OPTIONS[0],
    service: preselectedService || SERVICE_OPTIONS[0],
    preferredContact: 'Phone Call',
    message: prefilledNote || '',
  });

  useEffect(() => {
    if (preselectedService) {
      const normalized = preselectedService.replace(/\s*\(Editable Placeholder\)\s*$/i, '').trim();
      const matched =
        SERVICE_OPTIONS.find((opt) => opt === preselectedService || opt === normalized) ??
        SERVICE_OPTIONS[SERVICE_OPTIONS.length - 1];
      setForm((prev) => ({
        ...prev,
        service: matched,
        message: prefilledNote ? prefilledNote : prev.message,
      }));
      setSubmitted(false);
    }
  }, [preselectedService, prefilledNote]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digitsOnly) && digitsOnly.length !== 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (form.message.trim().length < 5) {
      nextErrors.message = 'Please briefly describe your requirement.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }
    setSubmitted(true);
  };

  const buildWhatsAppSummaryUrl = () => {
    const lines = [
      `Hello ${AGENCY_INFO.name},`,
      `Name: ${form.fullName.trim() || 'Prospective Client'}`,
      `Phone: ${form.phone.trim() || 'Not provided'}`,
      `Profile: ${form.profileType}`,
      `Service Needed: ${form.service}`,
      `Preferred Contact: ${form.preferredContact}`,
      form.message.trim() ? `Details: ${form.message.trim()}` : '',
    ].filter(Boolean);
    return `https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#8A6218] tracking-wide mb-3">
            Contact Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1A33] tracking-tight text-balance mb-3">
            Connect With {AGENCY_INFO.name}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Call directly, message on WhatsApp, or submit your enquiry below for a personalized
            callback in Hosur, Tamil Nadu.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Details + Customer Enquiry Form */}
          <div className="lg:col-span-6 space-y-6">
            {/* Business Contact Details Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B1A33]">
                  {AGENCY_INFO.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{AGENCY_INFO.locationSummary}</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8A6218] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Phone &amp; WhatsApp</p>
                    <a
                      href={AGENCY_INFO.telHref}
                      className="font-mono tabular-nums text-base font-semibold text-[#0B1A33] hover:text-[#8A6218]"
                    >
                      {AGENCY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8A6218] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Office Address</p>
                    <p className="text-slate-700 leading-snug">{addressLabel}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8A6218] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Consultation Hours</p>
                    <p className="text-slate-700">{AGENCY_INFO.officeHoursPlaceholder}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={AGENCY_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1A33] hover:bg-[#13294D] rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                  <span>Call {AGENCY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={AGENCY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1A33] bg-[#E5C158] hover:bg-[#D4AF37] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Customer Enquiry Form */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7">
              <h3 className="font-display text-xl font-semibold text-[#0B1A33] mb-1">
                Request a Consultation
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Share your requirement and preferred contact method below.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="p-6 rounded-lg bg-slate-50 border border-slate-200 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#0B1A33] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-base font-semibold text-[#0B1A33]">
                        Enquiry Ready for {form.service}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        Thank you, <strong className="text-slate-900">{form.fullName}</strong>. For
                        the fastest response from our Hosur desk, send your pre-filled summary
                        directly via WhatsApp or call{' '}
                        <span className="font-mono tabular-nums font-semibold">
                          {AGENCY_INFO.phoneDisplay}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildWhatsAppSummaryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1A33] bg-[#E5C158] hover:bg-[#D4AF37] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0B1A33] border border-slate-300 rounded-md cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({...form, fullName: e.target.value})}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({...form, phone: e.target.value})}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-700 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-profile"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Customer Profile
                      </label>
                      <select
                        id="enquiry-profile"
                        value={form.profileType}
                        onChange={(e) => setForm({...form, profileType: e.target.value})}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                      >
                        {PROFILE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Service Required
                      </label>
                      <select
                        id="enquiry-service"
                        value={form.service}
                        onChange={(e) => setForm({...form, service: e.target.value})}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferred Response Mode
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {(['Phone Call', 'WhatsApp'] as const).map((mode) => {
                          const selected = form.preferredContact === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setForm({...form, preferredContact: mode})}
                              className={`py-2.5 px-3 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#0B1A33] text-white border-[#0B1A33]'
                                  : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Requirement Details *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={3}
                      required
                      value={form.message}
                      onChange={(e) => setForm({...form, message: e.target.value})}
                      placeholder="Briefly share your loan, insurance, or financial planning requirement..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1A33] hover:bg-[#13294D] rounded-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Google Maps Section */}
          <div className="lg:col-span-6 space-y-6">
            <MapLocationSection
              addressLabel={addressLabel}
              onUpdateAddressLabel={setAddressLabel}
              quotaExceeded={quotaExceeded}
            />

            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-base font-semibold text-[#0B1A33] mb-2">
                Serving Hosur &amp; Surrounding Regions
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Whether you are salaried at a Hosur industrial facility, running a local commercial
                unit, or planning a family milestone, you can update the exact street address above
                or reach our desk immediately at{' '}
                <a
                  href={AGENCY_INFO.telHref}
                  className="font-mono tabular-nums font-semibold text-[#0B1A33] underline decoration-[#D4AF37]"
                >
                  {AGENCY_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
