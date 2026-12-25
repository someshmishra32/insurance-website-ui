import type { Metadata } from "next"
import {
  Briefcase,
  CheckCircle2,
  Compass,
  Landmark,
  Layers,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SipSwpCalculator } from "@/components/sip-swp-calculator"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AppointmentCtaBanner } from "@/components/appointment-cta-banner"
import { INVESTMENT_SOLUTIONS, SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "SIP, Mutual Funds, PMS, SWP & Bonds | Wealth Management — Life Cover Now",
  description:
    "Build long-term wealth and predictable cashflow with goal-based SIP, Mutual Funds, PMS, SWP, Bonds & Fixed Income advisory. Associated with Bajaj Capital.",
}

const ICONS: Record<string, typeof TrendingUp> = {
  sip: TrendingUp,
  "mutual-funds": Layers,
  pms: Briefcase,
  swp: Wallet,
  bonds: Landmark,
  "wealth-management": Compass,
}

const DETAILS: Record<string, { idealFor: string; minTicket: string; horizon: string; keyPoints: string[] }> = {
  sip: {
    idealFor: "Salaried professionals, young families, long-term goal builders",
    minTicket: "Starts from ₹500–₹5,000 / month",
    horizon: "5+ years recommended",
    keyPoints: [
      "Step-up SIP strategies aligned to annual salary increments",
      "Goal buckets: child education, home down payment, retirement",
      "Disciplined rupee-cost averaging across market cycles",
    ],
  },
  "mutual-funds": {
    idealFor: "Investors seeking diversified equity, hybrid, debt, or ELSS exposure",
    minTicket: "Flexible lump sum or SIP",
    horizon: "1–15+ years (category dependent)",
    keyPoints: [
      "Curated fund selection across leading AMCs via risk profiling",
      "Asset allocation across Large, Mid, Small, Flexi-Cap, Hybrid & Debt",
      "Annual portfolio review to trim laggards and rebalance",
    ],
  },
  pms: {
    idealFor: "HNIs, founders & seasoned investors seeking concentrated equity mandates",
    minTicket: "₹50 Lakh+ (SEBI regulated minimum)",
    horizon: "5–7+ years",
    keyPoints: [
      "Direct stock ownership held in your own demat account",
      "Active portfolio management by specialist fund managers",
      "Transparent strategy evaluation, fee structure & reporting",
    ],
  },
  swp: {
    idealFor: "Retirees or financially independent individuals seeking monthly income",
    minTicket: "Typically ₹10 Lakh+ corpus",
    horizon: "5–25+ years",
    keyPoints: [
      "Predictable monthly withdrawals straight to your bank account",
      "Remaining corpus stays invested to counter inflation",
      "Often more tax-efficient than traditional fixed-interest payouts",
    ],
  },
  bonds: {
    idealFor: "Conservative investors balancing equity volatility with fixed yields",
    minTicket: "Starts from ₹10,000–₹1 Lakh+",
    horizon: "1–10 years",
    keyPoints: [
      "Government Securities, AAA/AA Corporate Bonds, NCDs & Fixed Deposits",
      "Predictable interest payout calendars (monthly/quarterly/annual)",
      "Credit rating checks and maturity laddering support",
    ],
  },
  "wealth-management": {
    idealFor: "Families wanting protection + investments unified under one advisor",
    minTicket: "Customized to your portfolio",
    horizon: "Ongoing lifelong partnership",
    keyPoints: [
      "Integrates Term, Health & Motor insurance with investment goals",
      "Tax-efficiency planning across 80C/80D/capital gains strategies",
      "Consolidated reviews for retirement, legacy & liquidity planning",
    ],
  },
}

export default function InvestmentsPage() {
  return (
    <div className="min-h-screen">
      <main id="main-content">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-sky-50 via-background to-emerald-50/40 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white border border-sky-200 px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold text-sky-900 mb-6 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Associated with {SITE_CONFIG.partnerAffiliation} • {SITE_CONFIG.stats.families} Families Guided
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-balance leading-tight">
                Smart <span className="text-primary">Investments</span> &{" "}
                <span className="text-emerald-700">Wealth Management</span>
              </h1>
              <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
                From starting your first <strong>SIP</strong> and selecting <strong>Mutual Funds</strong> to{" "}
                <strong>PMS</strong>, monthly <strong>SWP</strong> income, and <strong>Bonds</strong> — build a resilient portfolio aligned to your life goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <ScheduleCallButton
                  size="lg"
                  className="min-h-[50px] px-7"
                  label="Book Free Wealth Review"
                  defaultInterest="wealth_management"
                />
                <WhatsAppButton
                  size="lg"
                  variant="outline"
                  className="min-h-[50px] px-7 bg-white border-emerald-300 text-emerald-800 hover:bg-emerald-50"
                  message="Hi! I'd like to discuss SIP, Mutual Funds, PMS, SWP, or Bonds."
                  label="Chat on WhatsApp Business"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive SIP & SWP Calculator */}
        <section className="py-14 md:py-20 bg-slate-50/70 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">Plan Your Wealth & Monthly Income</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Switch between SIP Growth and SWP Income to model your financial roadmap in real time.
                </p>
              </div>
              <SipSwpCalculator />
            </div>
          </div>
        </section>

        {/* Deep-dive sections for all 6 wealth offerings */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Complete Wealth Suite</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Every investment choice mapped clearly to risk profile, time horizon, and liquidity needs.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {INVESTMENT_SOLUTIONS.map((item) => {
                  const Icon = ICONS[item.id] ?? TrendingUp
                  const detail = DETAILS[item.id]

                  return (
                    <Card
                      key={item.id}
                      id={item.id}
                      className={`border-2 ${item.border} scroll-mt-24 hover:shadow-xl transition-all flex flex-col`}
                    >
                      <CardContent className="p-6 md:p-8 flex flex-col h-full">
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className={`w-13 h-13 p-3 rounded-2xl bg-gradient-to-br ${item.iconBg} text-white shadow-md`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <Badge variant="outline" className={`font-semibold ${item.badgeClass}`}>
                            {item.badge}
                          </Badge>
                        </div>

                        <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">
                          {item.summary}
                        </p>

                        <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                          <div className="rounded-xl bg-muted/60 p-3">
                            <p className="text-muted-foreground font-medium mb-0.5">Typical Entry</p>
                            <p className="font-semibold text-foreground">{detail.minTicket}</p>
                          </div>
                          <div className="rounded-xl bg-muted/60 p-3">
                            <p className="text-muted-foreground font-medium mb-0.5">Ideal Horizon</p>
                            <p className="font-semibold text-foreground">{detail.horizon}</p>
                          </div>
                        </div>

                        <p className="text-xs font-semibold text-slate-700 mb-3">
                          Best for: <span className="font-normal text-muted-foreground">{detail.idealFor}</span>
                        </p>

                        <ul className="space-y-2 text-sm text-slate-700 mb-6 flex-1">
                          {detail.keyPoints.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="grid sm:grid-cols-2 gap-2.5 pt-4 border-t">
                          <ScheduleCallButton
                            className="w-full"
                            label="Book Consultation"
                            defaultInterest={item.leadInterest}
                            prefillNote={`Wealth Inquiry: ${item.title}`}
                          />
                          <WhatsAppButton
                            variant="outline"
                            className="w-full bg-white"
                            message={item.whatsappMessage}
                            label="Ask on WhatsApp"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Risk Disclaimer */}
              <div className="mt-10 p-5 rounded-xl bg-muted/60 border text-xs text-muted-foreground leading-relaxed text-center">
                <strong>Important Disclosure:</strong> Associated with {SITE_CONFIG.partnerAffiliation}. Mutual Fund, PMS, and market-linked investments are subject to market risks. Past performance is not indicative of future returns. Please read all scheme-related documents carefully before investing.
              </div>
            </div>
          </div>
        </section>

        <AppointmentCtaBanner />
      </main>
    </div>
  )
}
