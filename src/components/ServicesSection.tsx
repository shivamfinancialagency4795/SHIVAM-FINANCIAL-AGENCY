import {useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Car,
  Check,
  Edit3,
  HeartPulse,
  MessageCircle,
  Shield,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  AGENCY_INFO,
  SERVICES_CATALOG,
  type ServiceItem,
} from '../config/agencyConfig';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, note?: string) => void;
}

type FilterKey = 'all' | 'loans' | 'insurance' | 'wealth_custom';

const FILTER_TABS: {key: FilterKey; label: string}[] = [
  {key: 'all', label: 'All Services'},
  {key: 'loans', label: 'Loans & Credit'},
  {key: 'insurance', label: 'Insurance'},
  {key: 'wealth_custom', label: 'Investments & Custom'},
];

function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'personal-loans':
      return Wallet;
    case 'life-term-insurance':
      return Shield;
    case 'health-medical-insurance':
      return HeartPulse;
    case 'motor-commercial-insurance':
      return Car;
    case 'business-property-insurance':
      return ShieldCheck;
    case 'investment-assistance':
      return TrendingUp;
    default:
      return Building2;
  }
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [services, setServices] = useState<ServiceItem[]>(SERVICES_CATALOG);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Interactive EMI Estimator State
  const [loanAmount, setLoanAmount] = useState<number>(1000000);
  const [interestRate, setInterestRate] = useState<number>(9.5);
  const [tenureYears, setTenureYears] = useState<number>(5);

  const emiStats = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    if (monthlyRate === 0) {
      const emi = loanAmount / months;
      return {emi, totalPayable: loanAmount, totalInterest: 0};
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (loanAmount * monthlyRate * factor) / (factor - 1);
    const totalPayable = emi * months;
    const totalInterest = totalPayable - loanAmount;
    return {emi, totalPayable, totalInterest};
  }, [loanAmount, interestRate, tenureYears]);

  const visibleServices = useMemo(() => {
    if (filter === 'all') return services;
    if (filter === 'wealth_custom') {
      return services.filter((s) => s.category === 'wealth' || s.category === 'placeholder');
    }
    return services.filter((s) => s.category === filter);
  }, [services, filter]);

  const startEditing = (service: ServiceItem) => {
    setEditingId(service.id);
    setDraftTitle(service.title);
    setDraftSummary(service.summary);
  };

  const saveEdit = (id: string) => {
    setServices((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              title: draftTitle.trim() || item.title,
              summary: draftSummary.trim() || item.summary,
              isPlaceholder: false,
            }
          : item
      )
    );
    setEditingId(null);
  };

  const handleEnquireClick = (title: string, note?: string) => {
    onSelectService(title, note);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({behavior: 'smooth'});
  };

  const handleEmiEnquiry = () => {
    const note = `Indicative EMI Estimate Inquiry: Loan ${formatINR(loanAmount)}, Rate ${interestRate.toFixed(1)}% p.a., Tenure ${tenureYears} yrs (Est. EMI ${formatINR(Math.round(emiStats.emi))}/month).`;
    onSelectService('Loan Consultation', note);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Segmented Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#8A6218] tracking-wide mb-3">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1A33] tracking-tight text-balance mb-3">
              Loans, Insurance Protection &amp; Financial Planning
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Structured assistance for personal goals, housing, business expansion, vehicles,
              life &amp; health insurance, motor renewals, and long-term savings. Unconfirmed
              product slots can be customized directly.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter financial services"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B1A33] text-white shadow-sm'
                      : 'text-slate-700 hover:text-[#0B1A33] hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {visibleServices.map((service) => {
            const colClass =
              filter === 'all' && service.lgColSpan === 4 ? 'lg:col-span-4' : 'lg:col-span-6';
            const IconComponent = getServiceIcon(service.id);
            const isEditing = editingId === service.id;
            const imageHasFailed = failedImages[service.id];

            return (
              <article
                key={service.id}
                className={`${colClass} bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-colors hover:border-[#0B1A33]/35`}
              >
                <div>
                  {/* Optional Visual Header for Photographic Cards */}
                  {service.image && (
                    <div className="aspect-[16/9] sm:aspect-[4/3] max-h-56 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                      {!imageHasFailed ? (
                        <img
                          src={service.image}
                          alt={service.imageAlt || service.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({...prev, [service.id]: true}))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1A33] to-[#173361] text-white p-6">
                          <IconComponent
                            className="w-8 h-8 text-[#E5C158] mb-2"
                            aria-hidden="true"
                          />
                          <span className="font-display text-lg">{service.title}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6">
                    {/* Unboxed Metadata Line (Zero Pills) */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono tabular-nums font-semibold text-[#8A6218]">
                          {service.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{service.audience}</span>
                      </div>
                      {!service.image && (
                        <IconComponent
                          className="w-4 h-4 text-[#0B1A33]/70 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {isEditing ? (
                      <div className="space-y-3 mt-2">
                        <div>
                          <label
                            htmlFor={`title-${service.id}`}
                            className="block text-xs font-medium text-slate-700 mb-1"
                          >
                            Service Title
                          </label>
                          <input
                            id={`title-${service.id}`}
                            type="text"
                            value={draftTitle}
                            onChange={(e) => setDraftTitle(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`summary-${service.id}`}
                            className="block text-xs font-medium text-slate-700 mb-1"
                          >
                            Service Description
                          </label>
                          <textarea
                            id={`summary-${service.id}`}
                            rows={3}
                            value={draftSummary}
                            onChange={(e) => setDraftSummary(e.target.value)}
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => saveEdit(service.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1A33] rounded-md hover:bg-[#13294D] cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Save Placeholder</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="font-display text-xl font-semibold text-[#0B1A33] mb-2.5">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                          {service.summary}
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                          {service.highlights.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8A6218] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>

                {!isEditing && (
                  <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleEnquireClick(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1A33] hover:text-[#8A6218] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-3">
                      {(service.category === 'placeholder' || service.isPlaceholder) && (
                        <button
                          type="button"
                          onClick={() => startEditing(service)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B1A33] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Customize</span>
                        </button>
                      )}
                      <a
                        href={`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(
                          `Hello SHIVAM FINANCIAL AGENCY, I would like to enquire about ${service.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6218] hover:text-[#0B1A33] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Dedicated Insurance Policy Review & Renewal Strip */}
        <div className="mt-10 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8A6218]">
              <Shield className="w-4 h-4" aria-hidden="true" />
              <span>Insurance Desk · New Policies &amp; Renewals</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#0B1A33]">
              Need Help Comparing Cover or Renewing an Existing Policy?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Whether you are insuring a family member’s health, protecting household income with
              term life cover, or renewing vehicle insurance in Hosur, we walk you through inclusions,
              exclusions, and paperwork clearly before you commit.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleEnquireClick(
                  'Health & Medical Insurance',
                  'Please assist with comparing insurance coverage options or policy renewal.'
                )
              }
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#0B1A33] hover:bg-[#13294D] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request Insurance Callback</span>
              <ArrowUpRight className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
            </button>
            <a
              href={`https://wa.me/${AGENCY_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello SHIVAM FINANCIAL AGENCY, I would like guidance on Life / Health / Motor Insurance in Hosur.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#0B1A33] bg-[#E5C158] hover:bg-[#D4AF37] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Insurance Desk</span>
            </a>
          </div>
        </div>

        {/* Interactive Monthly Repayment (EMI) Estimator */}
        <div className="mt-8 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8A6218] mb-2">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>Illustrative Repayment Planner</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1A33] tracking-tight">
                  Estimate Your Monthly Repayment
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">
                  Adjust amount, indicative rate, and tenure to plan comfortably before speaking
                  with our advisory desk.
                </p>
              </div>

              <div className="space-y-5">
                {/* Principal Amount */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="emi-amount" className="font-medium text-slate-700">
                      Loan Amount
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-[#0B1A33]">
                      {formatINR(loanAmount)}
                    </span>
                  </div>
                  <input
                    id="emi-amount"
                    type="range"
                    min={100000}
                    max={7500000}
                    step={50000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-[#0B1A33] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums mt-1">
                    <span>₹1L</span>
                    <span>₹75L</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="emi-rate" className="font-medium text-slate-700">
                      Illustrative Interest Rate (p.a.)
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-[#0B1A33]">
                      {interestRate.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="emi-rate"
                    type="range"
                    min={7}
                    max={18}
                    step={0.5}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-[#0B1A33] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums mt-1">
                    <span>7.0%</span>
                    <span>18.0%</span>
                  </div>
                </div>

                {/* Tenure */}
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="emi-tenure" className="font-medium text-slate-700">
                      Repayment Tenure
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-[#0B1A33]">
                      {tenureYears} {tenureYears === 1 ? 'Year' : 'Years'}
                    </span>
                  </div>
                  <input
                    id="emi-tenure"
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full accent-[#0B1A33] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 font-mono tabular-nums mt-1">
                    <span>1 Yr</span>
                    <span>20 Yrs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Summary Panel */}
            <div className="lg:col-span-5 bg-[#0B1A33] text-white rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#E5C158]">
                    Estimated Monthly EMI
                  </p>
                  <p className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-white mt-1">
                    {formatINR(Math.round(emiStats.emi))}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
                  <div>
                    <p className="text-xs text-slate-300">Principal Amount</p>
                    <p className="font-mono tabular-nums text-sm sm:text-base font-medium text-white mt-0.5">
                      {formatINR(loanAmount)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Estimated Interest</p>
                    <p className="font-mono tabular-nums text-sm sm:text-base font-medium text-white mt-0.5">
                      {formatINR(Math.round(emiStats.totalInterest))}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/15">
                  <p className="text-xs text-slate-300">Total Illustrative Repayment</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-[#E5C158] mt-0.5">
                    {formatINR(Math.round(emiStats.totalPayable))}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleEmiEnquiry}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1A33] bg-[#E5C158] hover:bg-[#D4AF37] rounded-md transition-colors cursor-pointer"
                >
                  <span>Discuss This Estimate</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Figures are for illustration only. Actual rates, fees, and eligibility depend on
                  lender terms and applicant profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
