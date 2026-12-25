import type { Metadata } from "next"
import { Car, CheckCircle2, ShieldAlert, ShieldCheck, Wrench } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PremiumCalculatorWidget } from "@/components/premium-calculator-widget"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { AppointmentCtaBanner } from "@/components/appointment-cta-banner"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Motor Insurance — Car, EV & Two-Wheeler | Life Cover Now",
  description:
    "Compare comprehensive, zero-depreciation & third-party motor insurance for cars, EVs & two-wheelers. Estimate premiums and renew hassle-free with claim support.",
}

export default function MotorInsurancePage() {
  const coverTypes = [
    {
      title: "Comprehensive Cover",
      badge: "Most Popular",
      desc: "Protects both your own vehicle and third-party liabilities against accidents, theft, fire & natural calamities.",
      points: ["Own Damage + Mandatory TP", "Eligible for NCB discounts up to 50%", "Customizable with smart add-ons"],
    },
    {
      title: "Zero-Depreciation (Bumper to Bumper)",
      badge: "Recommended",
      desc: "Get full replacement value on plastic, rubber, glass & fiber parts during claims without depreciation cuts.",
      points: ["Best for cars aged 0–5 years", "Higher claim payouts", "Minimal out-of-pocket repair bills"],
    },
    {
      title: "Third-Party Liability Only",
      badge: "Mandatory by Law",
      desc: "Covers damage or injury caused to third parties, passengers, or property — minimum legal requirement on Indian roads.",
      points: ["Affordable IRDAI-standardized rates", "Personal Accident cover for owner-driver", "Ideal for older vehicles"],
    },
  ]

  const addOns = [
    "Engine & Gearbox Protection (essential in monsoon/flood zones)",
    "Return to Invoice (RTI) for total loss or theft",
    "Consumables Cover (oil, nuts, bolts, coolant)",
    "24×7 Roadside Assistance & Towing",
    "Key & Lock Replacement Cover",
    "EV Battery & Charger Protection Add-on",
  ]

  return (
    <div className="min-h-screen">
      <main id="main-content">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-amber-50/70 via-background to-blue-50/40 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white border border-amber-200 px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold text-amber-900 mb-6 shadow-xs">
                <Car className="w-4 h-4 text-amber-600" />
                Car, EV & Two-Wheeler Protection • {SITE_CONFIG.partnerAffiliation} Associate
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-balance leading-tight">
                Hassle-Free <span className="text-amber-600">Motor Insurance</span> & Renewals
              </h1>
              <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
                Don&apos;t overpay on renewal or lose your No Claim Bonus. Compare Zero-Dep plans, verify IDV properly, and get real human claim support at cashless garages.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <ScheduleCallButton
                  size="lg"
                  className="min-h-[50px] px-7"
                  label="Get Motor Quote / Renewal"
                  defaultInterest="motor"
                />
                <WhatsAppButton
                  size="lg"
                  variant="outline"
                  className="min-h-[50px] px-7 bg-white border-emerald-300 text-emerald-800 hover:bg-emerald-50"
                  message="Hi! I want a Motor Insurance quote / renewal check. I can share my RC or previous policy copy."
                  label="Send Previous Policy on WhatsApp"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Motor Premium Estimator */}
        <section className="py-14 md:py-20 bg-slate-50/70 border-b">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">Estimate Your Motor Insurance Premium</h2>
                <p className="text-muted-foreground">
                  Quickly calculate indicative IDV & comprehensive premium for your car, EV, or two-wheeler.
                </p>
              </div>
              <PremiumCalculatorWidget
                defaultTab="motor"
                showCompareLink={false}
                title="Motor Premium & IDV Estimator"
                description="Adjust vehicle value, age, NCB & zero-dep preference for an instant estimate."
              />
            </div>
          </div>
        </section>

        {/* Coverage Types */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-3">Choose the Right Level of Protection</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-14">
                {coverTypes.map((c) => (
                  <Card key={c.title} className="border-2 hover:border-amber-300 hover:shadow-lg transition-all flex flex-col">
                    <CardContent className="p-6 flex flex-col h-full">
                      <Badge variant="outline" className="self-start mb-3 bg-amber-50 text-amber-800 border-amber-200">
                        {c.badge}
                      </Badge>
                      <h3 className="text-xl font-bold mb-2">{c.title}</h3>
                      <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{c.desc}</p>
                      <ul className="space-y-2 text-sm flex-1">
                        {c.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Add-ons + Common Renewal Mistakes */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-emerald-200 bg-emerald-50/40">
                  <CardContent className="p-6 md:p-8">
                    <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-emerald-700" />
                      Smart Add-Ons Worth Checking
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-800">
                      {addOns.map((a) => (
                        <li key={a} className="flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-amber-200 bg-amber-50/40">
                  <CardContent className="p-6 md:p-8">
                    <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-amber-700" />
                      Mistakes to Avoid at Renewal
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-800">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>Setting IDV too low just to save a few hundred rupees — hurts total-loss payouts.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>Forgetting to transfer your No Claim Bonus (NCB) when buying a new car.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>Letting policy lapse beyond 90 days (loses accumulated NCB & needs inspection).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>Skipping Engine Protect in waterlogging-prone cities.</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <AppointmentCtaBanner />
      </main>
    </div>
  )
}
