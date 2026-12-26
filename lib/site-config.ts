export const SITE_CONFIG = {
  name: "Life Cover Now",
  tagline: "Insurance & Wealth Management Advisory",
  domain: "https://lifecovernow.in",
  email: "contact@lifecovernow.in",
  phoneDisplay: "+91 70211 55995",
  whatsappNumber: "917021155995",
  instagramHandle: "@lifecovernow",
  instagramUrl: "https://www.instagram.com/lifecovernow",
  facebookUrl: "https://www.facebook.com/profile.php?id=61588049144991",
  advisorName: "Life Cover Now Advisory Desk",
  advisoryDeskName: "Life Cover Now Advisory Desk",
  partnerAffiliation: "Bajaj Capital",
  // Fill in your exact verified registration details below when ready to display publicly:
  bajajCapitalAgentCode: "",
  amfiArn: "",
  irdaiPosCode: "",
  city: "Mumbai, Thane, Palghar, Navi Mumbai, Pune & Online Pan-India",
  inPersonCities: ["Mumbai", "Thane", "Palghar", "Navi Mumbai", "Pune"] as const,
  meetingModes: [
    { id: "in_person", label: "Face-to-Face Meeting", detail: "Mumbai, Thane, Palghar, Navi Mumbai & Pune" },
    { id: "video", label: "Online Video Call", detail: "Google Meet / Zoom — All India" },
    { id: "phone", label: "Telephonic Call", detail: "Direct callback — All India" },
  ] as const,
  officeAddress: "",
  googleBusinessUrl: "",
  stats: {
    families: "1,000+",
    partners: "20+",
    rating: "4.9/5",
    claimSupport: "98%",
    experience: "6+ Years",
  },
  featuredReels: [
    {
      id: "reel-room-rent",
      title: "The Room Rent Trap Explained in 45 Sec",
      tag: "Health Insurance",
      duration: "0:45",
      metric: "Must Watch",
      url: "https://www.instagram.com/lifecovernow",
      gradient: "from-[#123E78] via-[#1E5FAF] to-[#4FA9D9]",
    },
    {
      id: "reel-term-sip",
      title: "Term Plan + SIP vs Endowment: Real Math",
      tag: "Term & SIP",
      duration: "0:55",
      metric: "Popular",
      url: "https://www.instagram.com/lifecovernow",
      gradient: "from-[#1E5FAF] via-[#3B82C4] to-[#F57C00]",
    },
    {
      id: "reel-swp",
      title: "How SWP Pays Monthly Retirement Income",
      tag: "SWP & Wealth",
      duration: "0:50",
      metric: "New",
      url: "https://www.instagram.com/lifecovernow",
      gradient: "from-[#0F766E] via-[#0E7490] to-[#1E5FAF]",
    },
    {
      id: "reel-motor-ncb",
      title: "Zero-Dep & NCB Mistakes on Car Renewal",
      tag: "Motor Cover",
      duration: "0:40",
      metric: "Quick Tip",
      url: "https://www.instagram.com/lifecovernow",
      gradient: "from-[#C2410C] via-[#F57C00] to-[#FFB347]",
    },
  ],
  officeHours: [
    { days: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
    { days: "Saturday", time: "10:00 AM – 4:00 PM" },
    { days: "Sunday", time: "By Appointment / WhatsApp" },
  ],
  defaultWhatsAppMessage:
    "Hi! I visited lifecovernow.in and would like to book a free insurance & investment consultation.",
} as const

export function getWhatsAppUrl(customMessage?: string) {
  const message = encodeURIComponent(customMessage || SITE_CONFIG.defaultWhatsAppMessage)
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`
}

export interface SolutionItem {
  id: string
  category: "insurance" | "investment"
  title: string
  badge: string
  summary: string
  highlights: string[]
  href: string
  ctaLabel: string
  leadInterest: string
  whatsappMessage: string
  accent: string
  iconBg: string
  border: string
  badgeClass: string
}

export const INSURANCE_SOLUTIONS: SolutionItem[] = [
  {
    id: "term-insurance",
    category: "insurance",
    title: "Term Insurance",
    badge: "Pure Protection",
    summary: "High-cover, low-premium life protection to secure your family's income, loans, and future goals.",
    highlights: ["Covers up to ₹5 Cr+", "0% GST relief updates", "Critical illness & accidental riders"],
    href: "/compare?tab=term",
    ctaLabel: "Compare Term Plans",
    leadInterest: "term_life",
    whatsappMessage: "Hi, I want help comparing Term Insurance plans and choosing the right cover.",
    accent: "text-blue-700",
    iconBg: "from-blue-600 to-indigo-600",
    border: "border-blue-200 hover:border-blue-400",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    id: "life-insurance",
    category: "insurance",
    title: "Life & Savings Plans",
    badge: "Protection + Goals",
    summary: "Endowment, guaranteed return, child education, retirement annuity, and whole life solutions tailored to milestones.",
    highlights: ["Guaranteed payout options", "Child & retirement goal mapping", "Tax-efficient structures"],
    href: "/learn#term-vs-savings",
    ctaLabel: "Explore Life Plans",
    leadInterest: "life_savings",
    whatsappMessage: "Hi, I would like guidance on Life Insurance / guaranteed savings plans.",
    accent: "text-indigo-700",
    iconBg: "from-indigo-600 to-violet-600",
    border: "border-indigo-200 hover:border-indigo-400",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    id: "health-insurance",
    category: "insurance",
    title: "Health Insurance",
    badge: "Medical Shield",
    summary: "Individual, family floater, super top-up, and senior citizen plans with transparent fine-print checks.",
    highlights: ["No room rent cap options", "Restoration & no-claim bonus", "Cashless hospital & claim support"],
    href: "/compare?tab=health",
    ctaLabel: "Compare Health Plans",
    leadInterest: "health",
    whatsappMessage: "Hi, I want to compare Health Insurance plans for myself / my family.",
    accent: "text-emerald-700",
    iconBg: "from-emerald-600 to-teal-600",
    border: "border-emerald-200 hover:border-emerald-400",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "motor-insurance",
    category: "insurance",
    title: "Motor Insurance",
    badge: "Car & Two-Wheeler",
    summary: "Comprehensive, zero-depreciation, and third-party coverage for private cars, EVs, bikes, and renewals.",
    highlights: ["Zero-dep & engine protect add-ons", "Quick renewal & NCB transfer", "Cashless garage network help"],
    href: "/motor-insurance",
    ctaLabel: "Explore Motor Cover",
    leadInterest: "motor",
    whatsappMessage: "Hi, I need a Motor Insurance quote / renewal check for my vehicle.",
    accent: "text-amber-700",
    iconBg: "from-amber-500 to-orange-600",
    border: "border-amber-200 hover:border-amber-400",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
]

export const INVESTMENT_SOLUTIONS: SolutionItem[] = [
  {
    id: "sip",
    category: "investment",
    title: "SIP Planning",
    badge: "Disciplined Wealth",
    summary: "Start monthly investing aligned to your goals — house, education, wealth creation, or early retirement.",
    highlights: ["Goal-based step-up SIPs", "Rupee-cost averaging", "Regular portfolio rebalancing"],
    href: "/investments#sip",
    ctaLabel: "Plan Your SIP",
    leadInterest: "sip",
    whatsappMessage: "Hi, I want to start a goal-based SIP and book a planning call.",
    accent: "text-sky-700",
    iconBg: "from-sky-600 to-blue-600",
    border: "border-sky-200 hover:border-sky-400",
    badgeClass: "bg-sky-50 text-sky-700 border-sky-200",
  },
  {
    id: "mutual-funds",
    category: "investment",
    title: "Mutual Funds",
    badge: "Diversified Growth",
    summary: "Equity, hybrid, debt, index, and ELSS tax-saving mutual fund selection backed by risk profiling.",
    highlights: ["Curated across top AMCs", "Risk & horizon matching", "Ongoing review & tracking"],
    href: "/investments#mutual-funds",
    ctaLabel: "Explore Mutual Funds",
    leadInterest: "mutual_funds",
    whatsappMessage: "Hi, I want advice on selecting Mutual Funds for my portfolio.",
    accent: "text-teal-700",
    iconBg: "from-teal-600 to-emerald-600",
    border: "border-teal-200 hover:border-teal-400",
    badgeClass: "bg-teal-50 text-teal-700 border-teal-200",
  },
  {
    id: "pms",
    category: "investment",
    title: "PMS (Portfolio Management)",
    badge: "HNI Focused",
    summary: "High-conviction, professionally managed equity and multi-asset portfolios for larger capital allocations.",
    highlights: ["Dedicated fund manager strategies", "Direct stock ownership", "₹50L+ eligible mandates"],
    href: "/investments#pms",
    ctaLabel: "Understand PMS",
    leadInterest: "pms",
    whatsappMessage: "Hi, I would like to discuss Portfolio Management Services (PMS).",
    accent: "text-violet-700",
    iconBg: "from-violet-600 to-purple-700",
    border: "border-violet-200 hover:border-violet-400",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
  },
  {
    id: "swp",
    category: "investment",
    title: "SWP (Systematic Withdrawal)",
    badge: "Monthly Cashflow",
    summary: "Convert your accumulated corpus into predictable monthly income for retirement or financial freedom.",
    highlights: ["Tax-smart withdrawal pacing", "Flexible monthly payout dates", "Ideal for post-retirement income"],
    href: "/investments#swp",
    ctaLabel: "Plan Your SWP",
    leadInterest: "swp",
    whatsappMessage: "Hi, I want help planning an SWP for regular monthly income.",
    accent: "text-cyan-700",
    iconBg: "from-cyan-600 to-sky-600",
    border: "border-cyan-200 hover:border-cyan-400",
    badgeClass: "bg-cyan-50 text-cyan-800 border-cyan-200",
  },
  {
    id: "bonds",
    category: "investment",
    title: "Bonds & Fixed Income",
    badge: "Stable Yields",
    summary: "Government securities, corporate bonds, NCDs, SGBs, and fixed deposits to balance equity volatility.",
    highlights: ["Predictable coupon schedules", "Capital preservation focus", "Ladder & maturity planning"],
    href: "/investments#bonds",
    ctaLabel: "Explore Bonds",
    leadInterest: "bonds",
    whatsappMessage: "Hi, I am interested in Bonds and Fixed Income options.",
    accent: "text-slate-700",
    iconBg: "from-slate-700 to-slate-900",
    border: "border-slate-200 hover:border-slate-400",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  },
  {
    id: "wealth-management",
    category: "investment",
    title: "Wealth Management",
    badge: "360° Advisory",
    summary: "End-to-end financial planning uniting protection, tax strategy, asset allocation, and retirement reviews.",
    highlights: ["Family financial blueprint", "Annual portfolio health review", "Protection + growth alignment"],
    href: "/investments#wealth-management",
    ctaLabel: "Book Wealth Review",
    leadInterest: "wealth_management",
    whatsappMessage: "Hi, I would like to book a comprehensive Wealth Management consultation.",
    accent: "text-rose-700",
    iconBg: "from-rose-600 to-pink-600",
    border: "border-rose-200 hover:border-rose-400",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
  },
]

export const LEAD_INTEREST_OPTIONS = [
  { value: "term_life", label: "Term / Life Insurance", group: "Insurance" },
  { value: "health", label: "Health / Family Floater Insurance", group: "Insurance" },
  { value: "motor", label: "Motor Insurance (Car / Bike)", group: "Insurance" },
  { value: "policy_audit", label: "Free Policy Health Check / Audit", group: "Insurance" },
  { value: "sip", label: "SIP Planning", group: "Investments" },
  { value: "mutual_funds", label: "Mutual Funds", group: "Investments" },
  { value: "pms", label: "PMS (Portfolio Management)", group: "Investments" },
  { value: "swp", label: "SWP (Monthly Income Plan)", group: "Investments" },
  { value: "bonds", label: "Bonds & Fixed Income", group: "Investments" },
  { value: "wealth_management", label: "Complete Wealth Management", group: "Investments" },
  { value: "not_sure", label: "Not Sure / Need Guidance", group: "General" },
] as const

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return "₹0"
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`
  return `₹${Math.round(amount).toLocaleString("en-IN")}`
}
