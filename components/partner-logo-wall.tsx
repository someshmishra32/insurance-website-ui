import { Award, CheckCircle2, ExternalLink, MapPin, ShieldCheck, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { SITE_CONFIG } from "@/lib/site-config"

const INSURANCE_PARTNERS = [
  { name: "HDFC Life", logo: "/images/partners/hdfc-life.svg" },
  { name: "ICICI Prudential", logo: "/images/partners/icici-prudential.svg" },
  { name: "Axis Max Life", logo: "/images/partners/axis-max-life.svg" },
  { name: "LIC of India", logo: "/images/partners/lic.svg" },
  { name: "TATA AIA", logo: "/images/partners/tata-aia.svg" },
  { name: "SBI Life", logo: "/images/partners/sbi-life.svg" },
  { name: "Star Health", logo: "/images/partners/star-health.svg" },
  { name: "Care Health", logo: "/images/partners/care-health.svg" },
  { name: "Niva Bupa", logo: "/images/partners/niva-bupa.svg" },
  { name: "HDFC ERGO", logo: "/images/partners/hdfc-ergo.svg" },
  { name: "Bajaj Allianz", logo: "/images/partners/bajaj-allianz.svg" },
  { name: "ICICI Lombard", logo: "/images/partners/icici-lombard.svg" },
]

const WEALTH_PARTNERS = [
  { name: "HDFC Mutual Fund", logo: "/images/partners/hdfc-mf.svg" },
  { name: "ICICI Pru AMC", logo: "/images/partners/icici-pru-mf.svg" },
  { name: "SBI Mutual Fund", logo: "/images/partners/sbi-mf.svg" },
  { name: "Nippon India MF", logo: "/images/partners/nippon-india-mf.svg" },
  { name: "Kotak Mutual Fund", logo: "/images/partners/kotak-mf.svg" },
  { name: "Mirae Asset", logo: "/images/partners/mirae-asset.svg" },
  { name: "DSP Mutual Fund", logo: "/images/partners/dsp-mf.svg" },
  { name: "Axis Mutual Fund", logo: "/images/partners/axis-mf.svg" },
]

export function PartnerLogoWall() {
  const credentials = [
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
    <section className="py-12 md:py-16 bg-white border-y border-slate-200/80">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Verifiable Credentials Bar with Featured Bajaj Capital Badge */}
          <div className="rounded-2xl border border-[#4FA9D9]/30 bg-gradient-to-r from-[#F0F8FC] via-white to-[#FFF7EC] p-5 md:p-6 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-4 md:gap-6">
                <div className="flex items-center gap-3 pr-2">
                  <img
                    src="/images/partners/bajaj-capital.svg"
                    alt="Bajaj Capital"
                    className="h-12 w-auto rounded-lg shadow-xs"
                  />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#1E5FAF]" />
                      Associated With
                    </p>
                    <p className="text-sm font-bold text-[#123E78]">
                      {SITE_CONFIG.bajajCapitalAgentCode
                        ? `Code: ${SITE_CONFIG.bajajCapitalAgentCode}`
                        : "Authorized Associate"}
                    </p>
                  </div>
                </div>

                {credentials.map((cred) => (
                  <div key={cred.label} className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1E5FAF]/10 text-[#1E5FAF]">
                      <cred.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{cred.label}</p>
                      <p className="text-xs sm:text-sm font-bold text-[#123E78]">{cred.value}</p>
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

          {/* Partner Wall Heading */}
          <div className="text-center">
            <Badge variant="outline" className="mb-3 border-[#4FA9D9]/40 bg-[#F0F8FC] text-[#1E5FAF] font-semibold">
              Multi-Company Access • Unbiased Comparison
            </Badge>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#123E78] mb-2">
              Compare Leading Insurers &amp; Investment AMCs
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Real feature, claim ratio, and fund comparisons across India&apos;s leading protection and wealth institutions.
            </p>
          </div>

          {/* Insurance Partners Grid */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#1E5FAF] text-center">
              Life, Term, Health &amp; Motor Insurers
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {INSURANCE_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="group flex items-center justify-center rounded-xl transition-transform hover:-translate-y-0.5 hover:shadow-md"
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    className="h-14 w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Wealth Partners Grid */}
          <div className="space-y-3 pt-1">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#D96B00] text-center">
              Mutual Funds, SIP, SWP, PMS &amp; Fixed Income Access
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {WEALTH_PARTNERS.map((amc) => (
                <div
                  key={amc.name}
                  className="flex items-center justify-center rounded-xl transition-transform hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <img
                    src={amc.logo}
                    alt={`${amc.name} logo`}
                    loading="lazy"
                    className="h-11 w-full object-contain"
                  />
                </div>
              ))}
            </div>
            <p className="text-[10px] text-center text-muted-foreground pt-1">
              Partner wordmarks shown for reference. Official press-kit logos can be dropped into{" "}
              <code className="text-[10px]">public/images/partners/</code> anytime without code changes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
