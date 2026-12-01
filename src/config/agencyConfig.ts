export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'loans' | 'insurance' | 'wealth' | 'placeholder';
  audience: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  lgColSpan?: 4 | 6;
  isPlaceholder?: boolean;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export const AGENCY_INFO = {
  name: 'SHIVAM FINANCIAL AGENCY',
  shortName: 'Shivam Financial Agency',
  phoneDisplay: '6385697870',
  phoneFormatted: '+91 63856 97870',
  telHref: 'tel:+916385697870',
  whatsappNumber: '916385697870',
  whatsappHref:
    'https://wa.me/916385697870?text=Hello%20SHIVAM%20FINANCIAL%20AGENCY%2C%20I%20would%20like%20to%20enquire%20about%20your%20loan%2C%20insurance%2C%20or%20financial%20services%20in%20Hosur.',
  locationSummary: 'Hosur, Tamil Nadu, India',
  // Editable exact-address placeholder for Hosur office location
  defaultAddressPlaceholder:
    '[Office / Door No., Street Name, Near Landmark, Hosur, Tamil Nadu – 635109]',
  defaultMapSearchQuery: 'Hosur, Tamil Nadu, India',
  officeHoursPlaceholder: 'Monday – Saturday · 9:30 AM – 6:30 PM (Customizable)',
};

export const HERO_IMAGE = '/src/assets/images/hero_financial_hosur_1796129854301.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_advisory_consultation_1796129854671.jpg';

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'home-loans',
    number: '01',
    title: 'Home Loans',
    category: 'loans',
    audience: 'Salaried & Self-Employed Families',
    summary:
      'Guidance for purchasing a ready home, constructing on residential land, plot financing, or exploring balance transfer options in Hosur and nearby regions.',
    highlights: [
      'Eligibility & repayment comfort review',
      'Property & income document checklist support',
      'Clear walkthrough of tenure and EMI options',
    ],
    image: '/src/assets/images/service_home_loan_1796129855108.jpg',
    imageAlt: 'Contemporary Indian family residence exterior at golden hour in Tamil Nadu',
    lgColSpan: 6,
  },
  {
    id: 'business-loans',
    number: '02',
    title: 'Business Loans',
    category: 'loans',
    audience: 'MSMEs, Traders & Manufacturers',
    summary:
      'Structured credit assistance for working capital, machinery upgrades, inventory expansion, and commercial cash-flow continuity across Hosur’s enterprise community.',
    highlights: [
      'Working capital & term-loan comparison',
      'Financial statement & GST documentation guidance',
      'Tailored support for proprietors and firms',
    ],
    image: '/src/assets/images/service_business_growth_1796129855686.jpg',
    imageAlt: 'Business owner in a modern industrial enterprise office',
    lgColSpan: 6,
  },
  {
    id: 'personal-loans',
    number: '03',
    title: 'Personal Loans',
    category: 'loans',
    audience: 'Salaried & Self-Employed Individuals',
    summary:
      'Prompt assistance for family milestones, education needs, medical expenses, or personal obligations with transparent explanation of terms and repayment schedules.',
    highlights: [
      'Simple income & KYC checklist',
      'Tenure planning aligned to monthly budget',
      'Direct phone and WhatsApp coordination',
    ],
    lgColSpan: 4,
  },
  {
    id: 'vehicle-loans',
    number: '04',
    title: 'Vehicle Loans',
    category: 'loans',
    audience: 'Individuals & Commercial Operators',
    summary:
      'Financing guidance for new cars, two-wheelers, and commercial utility vehicles for daily commuters and business owners in Hosur.',
    highlights: [
      'New & pre-owned vehicle finance support',
      'Down-payment and EMI clarity',
      'Fast documentation preparation',
    ],
    image: '/src/assets/images/service_vehicle_finance_1796129855936.jpg',
    imageAlt: 'Executive sedan parked outside a modern glass pavilion at dusk',
    lgColSpan: 4,
  },
  {
    id: 'life-term-insurance',
    number: '05',
    title: 'Life & Term Insurance',
    category: 'insurance',
    audience: 'Earning Members & Families',
    summary:
      'Structured protection guidance for pure term life plans, family income security, and long-term savings-linked coverage aligned to your dependents’ needs.',
    highlights: [
      'Coverage amount assessment for household responsibilities',
      'Clear comparison of policy terms and premium modes',
      'Nominee & policy documentation assistance',
    ],
    image: '/src/assets/images/service_insurance_protection_1796131325297.jpg',
    imageAlt: 'Multi-generational Indian family seated together on a sunlit home veranda',
    lgColSpan: 4,
  },
  {
    id: 'health-medical-insurance',
    number: '06',
    title: 'Health & Medical Insurance',
    category: 'insurance',
    audience: 'Individuals, Families & Senior Parents',
    summary:
      'Practical assistance selecting individual, family floater, or senior citizen health plans to help protect household savings against medical expenses.',
    highlights: [
      'Sum-insured and waiting-period clarity',
      'Family floater & parent coverage planning',
      'Renewal reminders and policy servicing guidance',
    ],
    lgColSpan: 4,
  },
  {
    id: 'motor-commercial-insurance',
    number: '07',
    title: 'Motor & Commercial Insurance',
    category: 'insurance',
    audience: 'Car, Two-Wheeler & Fleet Owners',
    summary:
      'Comprehensive and third-party motor insurance support for private cars, two-wheelers, and commercial transport vehicles in and around Hosur.',
    highlights: [
      'New policy & timely renewal coordination',
      'Add-on cover explanation (zero depreciation, roadside)',
      'Fast quote and RC-based paperwork assistance',
    ],
    lgColSpan: 4,
  },
  {
    id: 'business-property-insurance',
    number: '08',
    title: 'Business & Property Insurance (Editable Placeholder)',
    category: 'insurance',
    audience: 'Shops, Godowns & MSMEs · Customizable',
    summary:
      '[Editable Placeholder: Customize this slot for shopkeeper packages, fire & burglary protection, home structure cover, or group employee insurance plans.]',
    highlights: [
      '[Placeholder: Confirm commercial & asset cover types]',
      '[Placeholder: Add renewal & inspection support notes]',
    ],
    lgColSpan: 4,
    isPlaceholder: true,
  },
  {
    id: 'investment-assistance',
    number: '09',
    title: 'Investment Assistance',
    category: 'wealth',
    audience: 'Households & Long-Term Savers',
    summary:
      'Disciplined financial planning conversations designed to help salaried professionals and families organize regular savings toward future goals.',
    highlights: [
      'Goal-oriented savings discussions',
      'Short, medium, and long-horizon planning',
      'Clear explanation of risk and liquidity',
    ],
    lgColSpan: 6,
  },
  {
    id: 'additional-services-placeholder',
    number: '10',
    title: 'Loan Against Property & Custom Services (Editable Placeholder)',
    category: 'placeholder',
    audience: 'Customizable Service Slot',
    summary:
      '[Editable Placeholder: Reserve this slot for Loan Against Property (LAP), Education Loans, Gold Loan guidance, or additional confirmed financial products.]',
    highlights: [
      '[Placeholder: Replace with confirmed product scope]',
      '[Placeholder: Add target customer segment]',
    ],
    lgColSpan: 6,
    isPlaceholder: true,
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Personalized Assistance',
    description:
      'Every household and business has a distinct income pattern. We take time to listen to your requirements before suggesting suitable financial pathways.',
  },
  {
    number: '02',
    title: 'Transparent Processes',
    description:
      'We explain documentation lists, processing steps, and applicable charges in plain language upfront so there are no unexpected surprises.',
  },
  {
    number: '03',
    title: 'Convenient Local Communication',
    description:
      'Connect directly with our Hosur desk by phone call or WhatsApp for straightforward status updates, document checks, and quick clarifications.',
  },
  {
    number: '04',
    title: 'Customer-Focused Service',
    description:
      'Designed around the real schedules of salaried employees, self-employed professionals, families, and busy business owners.',
  },
  {
    number: '05',
    title: 'Practical Financial Guidance',
    description:
      'Objective comparisons of repayment tenures, insurance protection, and savings options so you can move forward with complete clarity.',
  },
];
