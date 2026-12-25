import { Award, CheckCircle2, ExternalLink, MapPin, ShieldCheck, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { SITE_CONFIG } from "@/lib/site-config"

const INSURANCE_PARTNERS = [
  { name: "HDFC Life", abbr: "HL", color: "from-[#1E5FAF] to-[#004C8F]" },
  { name: "ICICI Prudential", abbr: "IP", color: "from-[#B02A30] to-[#F57C00]" },
  { name: "Axis Max Life", abbr: "ML", color: "from-[#123E78] to-[#1E5FAF]" },
  { name: "LIC of India", abbr: "LIC", color: "from-[#0B3C74] to-[#E69F00]" },
  { name: "TATA AIA", abbr: "TA", color: "from-[#1D4ED8] to-[#0EA5E9]" },
  { name: "SBI Life", abbr: "SB", color: "from-[#0369A1] to-[#1E5FAF]" },
  { name: "Star Health", abbr: "SH", color: "from-[#0284C7] to-[#1D4ED8]" },
  { name: "Care Health", abbr: "CH", color: "from-[#0F766E] to-[#10B981]" },
  { name: "Niva Bupa", abbr: "NB", color: "from-[#0369A1] to-[#38BDF8]" },
  { name: "HDFC ERGO", abbr: "HE", color: "from-[#B91C1C] to-[#1E3A8A]" },
  { name: "Bajaj Allianz", abbr: "BA", color: "from-[#1E5FAF] to-[#4FA9D9]" },
  { name: "Aditya Birla", abbr: "AB", color: "from-[#9F1239] to-[#E11D48]" },
]

const WEALTH_PARTNERS = [
  { name: "HDFC Mutual Fund", abbr: "HM" },
  { name: "ICICI Pru AMC", abbr: "IC" },
  { name: "SBI Mutual Fund", abbr: "SM" },
  { name: "Nippon India MF", abbr: "NI" },
  { name: "Kotak Mutual Fund", abbr: "KM" },
  { name: "Mirae Asset", abbr: "MA" },
  { name: "DSP Mutual Fund", abbr: "DS" },
  { name: "Leading PMS & Bonds", abbr: "PB" },
]

export function PartnerLogoWall() {
  const credentials = [
    {
      label: "Associated With",
      value: SITE_CONFIG.bajajCapitalAgentCode
        ? `${SITE_CONFIG.partnerAffiliation} • ${SITE_CONFIG.bajajCapitalAgentCode}`
        : `${SITE_CONFIG.partnerAffiliation} Associate`,
      icon: ShieldCheck,
    },
    ...(SITE_CONFIG.amfiArn
      ? [{ label: "AMFI / ARN", value: SITE_CONFIG.amfiArn, icon: Award }]
      : []),
    ...(SITE_CONFIG.irdaiPosCode
      ? [{ label: "IRDAI / POSP", value: SITE_CONFIG.irdaiPosCode, icon: CheckCircle2 }]
      : []),
    {
      label: "Advisory Reach",
      value: SITE_CONFIG.officeAddress || SITE_CONFIG.city,
      icon: MapPin,
    },
  ]

  return (
    <section className="py-14 md:py-18 bg-white border-y border-slate-200/80">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Verifiable Credentials Bar */}
          <div className="rounded-2xl border border-[#4FA9D9]/30 bg-gradient-to-r from-[#F0F8FC] via-white to-[#FFF7EC] p-5 md:p-6 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-4 md:gap-7">
                {credentials.map((cred) => (
                  <div key={cred.label} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E5FAF]/10 text-[#1E5FAF]">
                      <cred.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{cred.label}</p>
                      <p className="text-sm font-bold text-[#123E78]">{cred.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Rating / Review Badge */}
              {SITE_CONFIG.googleBusinessUrl ? (
                <a
                  href={SITE_CONFIG.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 self-start lg:self-auto rounded-xl border border-[#FFB347]/60 bg-white px-4 py-2.5 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#FFB347] text-[#F57C00]" />
                    ))}
                  </div>
                  <div className="text-xs leading-tight">
                    <p className="font-extrabold text-slate-900">{SITE_CONFIG.stats.rating} Google Rating</p>
                    <p className="text-[#1E5FAF] font-semibold inline-flex items-center gap-1">
                      View Reviews <ExternalLink className="h-3 w-3" />
                    </p>
                  </div>
                </a>
              ) : (
                <div className="inline-flex items-center gap-3 self-start lg:self-auto rounded-xl border border-[#FFB347]/50 bg-white px-4 py-2.5 shadow-xs">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#FFB347] text-[#F57C00]" />
                    ))}
                  </div>
                  <div className="text-xs leading-tight">
                    <p className="font-extrabold text-slate-900">{SITE_CONFIG.stats.rating} Client Rating</p>
                    <p className="text-slate-500 font-medium">{SITE_CONFIG.stats.families} Families Guided</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Partner Wall */}
          <div className="text-center">
            <Badge variant="outline" className="mb-3 border-[#4FA9D9]/40 bg-[#F0F8FC] text-[#1E5FAF] font-semibold">
              Multi-Company Access • Unbiased Comparison
            </Badge>
            <h2 className="text-2xl md:text-3xl font-bold text-[#123E78] mb-2">
              Compare Leading Insurers & Investment AMCs
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              We compare features, claim ratios, and fund suitability across India&apos;s trusted protection and wealth institutions.
            </p>
          </div>

          {/* Insurance Partners Grid */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#1E5FAF] text-center">
              Life, Term, Health & Motor Insurers
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {INSURANCE_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FBFE] px-3 py-4 text-center transition-all hover:border-[#4FA9D9] hover:bg-white hover:shadow-md"
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${partner.color} text-xs font-extrabold text-white shadow-xs`}
                  >
                    {partner.abbr}
                  </div>
                  <span className="text-xs font-bold text-slate-800 leading-tight">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wealth Partners Strip */}
          <div className="space-y-3 pt-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#D96B00] text-center">
              Mutual Funds, PMS, SWP & Fixed Income Access
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {WEALTH_PARTNERS.map((amc) => (
                <div
                  key={amc.name}
                  className="flex items-center justify-center rounded-xl border border-[#FFB347]/40 bg-[#FFFAF4] px-2.5 py-2.5 text-center transition-all hover:border-[#F57C00] hover:bg-white hover:shadow-sm"
                >
                  <span className="text-[11px] font-bold text-slate-800 leading-tight">{amc.name}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-center text-muted-foreground pt-2">
              All brand names belong to their respective owners and are shown for comparison/distribution reference only.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
