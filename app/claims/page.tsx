import type { Metadata } from "next"
import { FileText, CheckCircle, AlertTriangle, Phone, Upload, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ExpertAdviceButton } from "@/components/expert-advice-button"
import { ScheduleCallButton } from "@/components/schedule-call-button"

export const metadata: Metadata = {
  title: "Claims Education | How to File Insurance Claims | Life Cover Now",
  description:
    "Step-by-step guide to filing life and health insurance claims. Learn about required documents, timelines, and common rejection reasons.",
}

export default function ClaimsPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* Modern Brand Hero Section */}
      <section className="relative bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#3288C9] text-white py-14 md:py-20 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FFB347]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#4FA9D9]/25 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold text-[#FFB347] border border-white/20 mb-5">
                <FileText className="h-4 w-4" />
                Life • Health • Motor Claim Guidance
              </div>
              <h1 className="mb-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-balance leading-tight">
                Claims <span className="text-[#FFB347]">Support &amp; Guide</span> Center
              </h1>
              <p className="text-base md:text-lg text-sky-100/90 text-pretty mb-7 leading-relaxed max-w-xl">
                Step-by-step guidance to file Life, Health &amp; Motor claims smoothly — know the exact documents, timelines, and mistakes to avoid.
              </p>
              <div className="flex flex-wrap gap-3">
                <ScheduleCallButton
                  size="lg"
                  variant="secondary"
                  label="Book Claim Assistance"
                  defaultInterest="policy_audit"
                  className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold shadow-lg"
                />
                <WhatsAppButton
                  size="lg"
                  variant="secondary"
                  label="WhatsApp Claim Desk"
                  message="Hi! I need urgent help with an insurance claim."
                  className="bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold shadow-lg"
                />
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl border-4 border-white/20 bg-white">
                <img
                  src="/images/claims_support_hero.png"
                  alt="Claims Support Center"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl space-y-12">
            {/* Life Insurance Claims */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="mb-6 text-3xl font-bold">Life Insurance Claims Process</h2>
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Step-by-Step Guide
                    </CardTitle>
                    <CardDescription>How to file a term life insurance claim</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { step: 1, title: "Intimate the Insurer Immediately", desc: "Contact insurance company within 24-48 hours" },
                      { step: 2, title: "Collect Required Documents", desc: "Death certificate, Policy document, Claim form, ID proof" },
                      { step: 3, title: "Submit Claim", desc: "Submit all documents and keep acknowledgment receipt" },
                      { step: 4, title: "Investigation (if any)", desc: "Insurer may investigate for policies in first 3 years" },
                      { step: 5, title: "Claim Settlement", desc: "Amount is paid via NEFT to nominee's account" }
                    ].map((item) => (
                      <div key={item.step} className="flex gap-3">
                        <Badge className="h-6 w-6 flex items-center justify-center shrink-0">{item.step}</Badge>
                        <div>
                          <h4 className="font-semibold text-sm">{item.title}</h4>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/claims_process_flow.png"
                  alt="Claims Process Flowchart"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Health Insurance Claims */}
            <div>
              <h2 className="mb-6 text-3xl font-bold">Health Insurance Claims Process</h2>

              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Cashless Claims</CardTitle>
                    <CardDescription>At network hospitals</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-green-600 mt-0.5" />
                      <span>Inform insurer before hospitalization (planned)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-green-600 mt-0.5" />
                      <span>Submit insurance card at hospital admission desk</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-green-600 mt-0.5" />
                      <span>Hospital sends pre-authorization request to insurer</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-green-600 mt-0.5" />
                      <span>After approval, hospital directly settles with insurer</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-green-600 mt-0.5" />
                      <span>You only pay non-covered expenses & co-pay (if any)</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Reimbursement Claims</CardTitle>
                    <CardDescription>At non-network hospitals</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Upload className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Pay hospital bills directly</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Upload className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Collect all original bills, discharge summary, prescriptions</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Upload className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Fill claim form and submit within 15-30 days</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Upload className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Insurer reviews and processes claim (30-45 days)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Upload className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                      <span>Approved amount credited to your bank account</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Top 10 Rejection Reasons */}
            <div>
              <h2 className="mb-6 text-3xl font-bold">Top 10 Claim Rejection Reasons (& How to Avoid)</h2>

              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {[
                      {
                        reason: "Non-disclosure of pre-existing conditions",
                        solution: "Always declare all health conditions honestly at purchase",
                      },
                      {
                        reason: "Claim filed during waiting period",
                        solution: "Know your policy waiting periods (30 days initial, 2-4 years PED)",
                      },
                      {
                        reason: "Incomplete documentation",
                        solution: "Submit all original bills, reports, prescriptions, and discharge summary",
                      },
                      {
                        reason: "Treatment not covered under policy",
                        solution: "Check policy wordings for exclusions before treatment",
                      },
                      {
                        reason: "Policy lapsed due to non-payment",
                        solution: "Pay premiums on time, use auto-debit for renewals",
                      },
                      {
                        reason: "Incorrect information in claim form",
                        solution: "Fill claim form accurately, cross-verify all details",
                      },
                      {
                        reason: "Death due to suicide within 1 year",
                        solution: "Life insurance suicide exclusion applies for first year",
                      },
                      {
                        reason: "Alcohol/drug-related death",
                        solution: "Ensure lifestyle habits are disclosed; some policies exclude substance abuse deaths",
                      },
                      {
                        reason: "No police FIR for accidental death",
                        solution: "Always file police complaint for accidental deaths immediately",
                      },
                      {
                        reason: "Treatment at non-AYUSH hospital",
                        solution: "Verify hospital registration and policy coverage before admission",
                      },
                    ].map((item, index) => (
                      <div key={index} className="flex gap-3 pb-3 border-b last:border-0">
                        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                        <div>
                          <p className="font-semibold text-sm">
                            {index + 1}. {item.reason}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            <strong>How to avoid:</strong> {item.solution}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Motor Insurance Claims */}
            <div className="mb-12">
              <h2 className="mb-6 text-2xl font-bold text-[#123E78]">Motor Insurance Claims (Car, EV &amp; Two-Wheeler)</h2>
              <Card className="border-2 border-[#FFB347]/50 bg-[#FFF7EC]/50">
                <CardContent className="p-6 md:p-7 space-y-4">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Whether it&apos;s accidental damage, monsoon waterlogging, theft, or EV battery repair — follow these essentials for smoother payouts:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
                    {[
                      "Intimate the insurer before moving the vehicle to a garage (or within 24 hrs).",
                      "Click clear photos/videos of damage, number plate & accident spot immediately.",
                      "Never try starting a flood-submerged engine (prevents hydrostatic lock rejection).",
                      "File an FIR promptly in case of theft, third-party injury, or major accident.",
                      "Choose a network cashless garage for faster surveyor inspection & approval.",
                      "Check Zero-Dep, Consumables & Engine Protect eligibility before repair billing.",
                    ].map((tip) => (
                      <div key={tip} className="flex items-start gap-2 rounded-xl bg-white p-3 border border-[#FFB347]/30">
                        <CheckCircle className="h-4 w-4 text-[#F57C00] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* CTA */}
            <Card className="border-[#4FA9D9]/40 bg-[#F0F8FC]">
              <CardContent className="pt-6 text-center space-y-3">
                <Phone className="mx-auto h-10 w-10 text-[#1E5FAF]" />
                <h3 className="text-xl font-bold text-[#123E78]">Need Help with Life, Health or Motor Claims?</h3>
                <p className="text-sm text-slate-600 max-w-xl mx-auto">
                  Face-to-Face support in Mumbai, Thane, Palghar, Navi Mumbai &amp; Pune — plus direct WhatsApp &amp; phone claim guidance across India.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <ScheduleCallButton variant="default" label="Book Claim Assistance" />
                  <WhatsAppButton variant="outline" className="bg-white" label="WhatsApp Claim Desk" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
