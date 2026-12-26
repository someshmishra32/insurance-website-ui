import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  HeartPulse,
  MapPin,
  PhoneCall,
  Shield,
  TrendingUp,
  Users,
  Video,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { LeadCaptureForm } from "@/components/lead-capture-form"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "About Us & Advisory Desks",
  description:
    "Meet the Life Cover Now Advisory Desk (associated with Bajaj Capital). Face-to-Face meetings in Mumbai, Thane, Palghar, Navi Mumbai & Pune, plus Online & Phone consultations across India.",
}

const SPECIALIST_DESKS = [
  {
    icon: Shield,
    title: "Protection & Policy Audit Desk",
    tag: "Insurance Shield",
    description:
      "Side-by-side comparison across Life, Term, Health, Senior Citizen, Motor (Car/EV/Bike), Travel, Home & Group/Keyman plans — plus deep room-rent, co-pay & waiting-period audits.",
    points: ["20+ leading insurers compared", "Zero-bias feature breakdowns", "Free existing policy PDF audit"],
    accent: "from-[#123E78] to-[#1E5FAF]",
  },
  {
    icon: TrendingUp,
    title: "Wealth & Income Planning Desk",
    tag: "Growth & Cashflow",
    description:
      "Goal-based SIPs, Mutual Funds, Guaranteed Returns plans, Corporate FDs, Bonds, NCDs, NPS, PMS (₹50L+) & SWP monthly retirement income strategies tailored to your age & risk profile.",
    points: ["Age-wise financial roadmaps", "Self-employed & HNI strategies", "Annual portfolio reviews"],
    accent: "from-[#F57C00] to-[#FFB347]",
  },
  {
    icon: FileCheck2,
    title: "Claims, Renewal & Support Desk",
    tag: "Post-Sale Care",
    description:
      "Support never stops after policy issuance. Get hands-on guidance for cashless approvals, reimbursement documentation, motor renewals, NCB transfers & nominee updates.",
    points: ["Claim documentation assistance", "Timely renewal & NCB checks", "Direct WhatsApp Business desk"],
    accent: "from-[#1E5FAF] to-[#4FA9D9]",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-14 md:py-20 bg-gradient-to-br from-[#F0F8FC] via-white to-[#FFF7EC]/60 border-b border-slate-200/80 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <Badge variant="outline" className="mb-4 border-[#4FA9D9]/40 bg-white text-[#1E5FAF] font-semibold">
                {SITE_CONFIG.partnerAffiliation} Associate • Unbiased Advisory
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#123E78] mb-5 leading-tight text-balance">
                Your Dedicated <span className="text-[#F57C00]">Insurance &amp; Wealth</span> Advisory Desk
              </h1>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-7 max-w-xl">
                Helping <strong>{SITE_CONFIG.stats.families} families</strong> make confident decisions across Life, Term, Health &amp; Motor insurance, plus SIP, Mutual Funds, Guaranteed Returns, PMS, SWP &amp; Bonds — with zero sales pressure.
              </p>
              <div className="flex flex-wrap gap-3">
                <ScheduleCallButton
                  size="lg"
                  label="Book Free Appointment"
                  className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold"
                />
                <WhatsAppButton
                  size="lg"
                  variant="outline"
                  className="bg-white border-[#4FA9D9]/50 text-[#1E5FAF] hover:bg-[#F0F8FC]"
                />
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl border-4 border-white bg-white">
                <img
                  src="/images/about_advisory_hero.png"
                  alt="Life Cover Now Advisory Desk"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Brand Advisory Desk Card (Replaces Individual Profiles) */}
      <section className="py-14 md:py-18 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto rounded-3xl border-2 border-[#4FA9D9]/30 bg-gradient-to-br from-[#F0F8FC] via-white to-[#FFF7EC] p-7 md:p-10 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl bg-white p-5 shadow-md border border-slate-100 inline-block">
                  <img
                    src="/Life Cover Now Logo Horizontal Style.png"
                    alt="Life Cover Now"
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="/images/partners/bajaj-capital.svg"
                    alt="Bajaj Capital"
                    className="h-11 w-auto rounded-lg shadow-xs"
                  />
                  <div className="text-xs">
                    <p className="font-bold text-[#123E78] uppercase tracking-wider">Associated With</p>
                    <p className="text-slate-600">
                      {SITE_CONFIG.bajajCapitalAgentCode
                        ? `Code: ${SITE_CONFIG.bajajCapitalAgentCode}`
                        : "Authorized Financial Advisory Associate"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#123E78]">
                  Life Cover Now Advisory Desk
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  <strong>We don&apos;t push a single company&apos;s plan.</strong> Our multi-specialist desk brings together transparent comparisons across 20+ leading insurers and Mutual Fund AMCs so every family receives clear, need-based recommendations — not commission-driven sales pitches.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { icon: Users, val: SITE_CONFIG.stats.families, label: "Families Guided" },
                    { icon: Award, val: SITE_CONFIG.stats.partners, label: "Top Partners" },
                    { icon: TrendingUp, val: SITE_CONFIG.stats.experience, label: "Experience" },
                    { icon: HeartPulse, val: SITE_CONFIG.stats.claimSupport, label: "Claim Support" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl bg-white border border-slate-200 p-3 text-center">
                      <s.icon className="h-4 w-4 mx-auto text-[#F57C00] mb-1" />
                      <p className="text-lg font-extrabold text-[#123E78] leading-none">{s.val}</p>
                      <p className="text-[11px] text-slate-500 mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Specialist Advisory Desks */}
      <section className="py-12 md:py-16 bg-[#F8FBFE] border-y border-slate-200/70">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <Badge variant="outline" className="mb-3 border-[#4FA9D9]/40 bg-white text-[#1E5FAF] font-semibold">
                How We Serve You
              </Badge>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#123E78]">
                Three Dedicated Specialist Desks
              </h2>
              <p className="text-sm md:text-base text-slate-600 mt-2 max-w-2xl mx-auto">
                Structured team support covering protection, wealth creation, and lifelong claim servicing.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {SPECIALIST_DESKS.map((desk) => {
                const Icon = desk.icon
                return (
                  <Card key={desk.title} className="overflow-hidden border border-slate-200 bg-white hover:shadow-xl transition-all flex flex-col py-0 gap-0">
                    <div className={`h-1.5 bg-gradient-to-r ${desk.accent}`} />
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${desk.accent} text-white shadow-md mb-4`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#F57C00] mb-1">
                        {desk.tag}
                      </p>
                      <h3 className="text-xl font-bold text-[#123E78] mb-2.5">{desk.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">{desk.description}</p>
                      <ul className="space-y-2 pt-3 border-t border-slate-100 text-xs font-medium text-slate-700">
                        {desk.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#1E5FAF] shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Presence: Face-to-Face Cities & Pan-India Online */}
      <section className="py-14 md:py-18 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-[#FFB347]/60 bg-gradient-to-br from-[#FFF7EC] to-white py-0 gap-0">
                <CardContent className="p-7 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F57C00] text-white shadow-sm">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#123E78]">Face-to-Face Meetings</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Prefer sitting down in person to review your policies, family protection, or retirement roadmap? We offer in-person consultations across:
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {SITE_CONFIG.inPersonCities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full bg-white border border-[#FFB347] px-3.5 py-1.5 text-xs font-bold text-[#B85700] shadow-2xs"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-[#4FA9D9]/50 bg-gradient-to-br from-[#F0F8FC] to-white py-0 gap-0">
                <CardContent className="p-7 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E5FAF] text-white shadow-sm">
                    <Video className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#123E78]">Online &amp; Phone — All India</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Living outside MMR &amp; Pune? Book a convenient <strong>Google Meet / Zoom video call</strong> or direct <strong>telephonic callback</strong> from anywhere in India — complete digital policy audits &amp; paperless execution.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold text-[#1E5FAF]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#4FA9D9]/50 px-3 py-1.5">
                      <Video className="h-3.5 w-3.5" /> Video Consultation
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#4FA9D9]/50 px-3 py-1.5">
                      <PhoneCall className="h-3.5 w-3.5" /> Direct Phone Call
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <Button asChild size="lg" variant="outline" className="border-[#4FA9D9]/50 text-[#1E5FAF] hover:bg-[#F0F8FC]">
                <Link href="/life-stages">
                  Explore Products Needed at Every Age <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Booking Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#3288C9] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-balance">
              Ready for Honest, Goal-Based Guidance?
            </h2>
            <p className="text-base md:text-lg text-sky-100/90 mb-8 max-w-2xl mx-auto">
              Choose multiple services, pick Face-to-Face (Mumbai / Thane / Palghar / Navi Mumbai / Pune) or Online Video / Phone Call anywhere in India.
            </p>
            <LeadCaptureForm />
          </div>
        </div>
      </section>
    </div>
  )
}
