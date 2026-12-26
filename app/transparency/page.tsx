"use client"

import { Shield, DollarSign, Award, Users, CheckCircle, AlertCircle, ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { Badge } from "@/components/ui/badge"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function TransparencyPage() {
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
                <Shield className="h-4 w-4" />
                Associated with Bajaj Capital • Zero Hidden Agenda
              </div>
              <h1 className="mb-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-balance leading-tight">
                Our Guarantee: <span className="text-[#FFB347]">100% Trust</span> &amp; Transparency
              </h1>
              <p className="text-base md:text-lg text-sky-100/90 text-pretty mb-7 leading-relaxed max-w-xl">
                Clear disclosures on how we compare 20+ insurers &amp; AMCs, how we earn, and why your family&apos;s goal always comes before commissions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => document.getElementById("commitments")?.scrollIntoView({ behavior: "smooth" })}
                  className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold shadow-lg"
                >
                  Our Commitments
                </Button>
                <ScheduleCallButton
                  size="lg"
                  variant="secondary"
                  label="Book Free Call"
                  className="bg-white/15 text-white border border-white/30 hover:bg-white/25 font-semibold"
                />
              </div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl border-4 border-white/20 bg-white">
                <img
                  src="/images/trust_transparency_hero.png"
                  alt="Trust and Transparency"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* How We Earn Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">How We Earn & Why It Matters</h2>

            <Card className="mb-6 border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Commission Disclosure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="leading-relaxed">
                  We earn through <strong>commissions paid by insurance companies</strong> when you purchase a policy.
                  This is standard practice in the insurance industry and is regulated by IRDAI (Insurance Regulatory
                  and Development Authority of India).
                </p>
                <div className="rounded-lg border bg-background p-4">
                  <p className="mb-2 font-semibold text-primary">Important Facts:</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>
                        <strong>Zero extra cost to you:</strong> Commission is included in the premium you pay,
                        regardless of whether you buy directly or through an advisor
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>
                        <strong>Same premium:</strong> You pay the same amount whether you buy online, from an agent, or
                        through us
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>
                        <strong>IRDAI regulated:</strong> Commission rates are capped and standardized by the insurance
                        regulator
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Why Independence Matters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="leading-relaxed">
                  Unlike traditional insurance agents who represent a single company, we are{" "}
                  <strong>independent advisors</strong> who work with multiple insurers.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-lg border p-4">
                    <h4 className="mb-2 flex items-center gap-2 font-semibold text-red-600">
                      {/* <XCircle className="h-4 w-4" /> */}
                      Single-Company Agents
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Limited to one insurer's products</li>
                      <li>• May push unsuitable plans</li>
                      <li>• Cannot compare across companies</li>
                      <li>• Biased toward higher commission products</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-green-200 bg-green-50/50 p-4">
                    <h4 className="mb-2 flex items-center gap-2 font-semibold text-green-700">
                      {/* <CheckCircle className="h-4 w-4" /> */}
                      Independent Advisors (Us)
                    </h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Access to 20+ insurance companies</li>
                      <li>• Unbiased recommendations</li>
                      <li>• Best-fit solutions for your needs</li>
                      <li>• Transparent comparison across insurers</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Our Commitments */}
      <section id="commitments" className="bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Our Commitments to You</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <Users className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>Client-First Approach</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We prioritize your long-term financial security over short-term commissions. If you don't need
                    insurance, we'll tell you honestly.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Shield className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>No Mis-selling</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We never push ULIPs or investment plans when you need pure term insurance. We recommend based on
                    your needs, not our earnings.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CheckCircle className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>Full Disclosure</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We clearly explain policy features, exclusions, limitations, and claim settlement processes before
                    you buy.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Award className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>Lifetime Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We don't disappear after the sale. We help with renewals, claim assistance, and policy reviews
                    throughout your policy term.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      {/* Why Multiple Insurers */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold">Why We Work with Multiple Insurers</h2>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">1</Badge>
                    <div>
                      <h4 className="font-semibold">Better Options for You</h4>
                      <p className="text-sm text-muted-foreground">
                        Different insurers excel in different areas. HDFC Life may have the best term plan, while Star
                        Health excels in health insurance. We find the best fit.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">2</Badge>
                    <div>
                      <h4 className="font-semibold">Price Competition</h4>
                      <p className="text-sm text-muted-foreground">
                        By comparing 20+ insurers, we can often find similar coverage at 20-30% lower premiums.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">3</Badge>
                    <div>
                      <h4 className="font-semibold">Claim Settlement Track Record</h4>
                      <p className="text-sm text-muted-foreground">
                        We track claim settlement ratios and recommend insurers with better claim approval rates (95%+
                        CSR).
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge className="mt-1">4</Badge>
                    <div>
                      <h4 className="font-semibold">Specialized Products</h4>
                      <p className="text-sm text-muted-foreground">
                        Senior citizen plans, diabetic-friendly health insurance, and other specialized needs require
                        access to multiple insurers.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Regulatory Compliance */}
      <section className="bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Card className="border-amber-200 bg-amber-50/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                  Regulatory Compliance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-amber-900">
                  We are associated with IRDAI-licensed insurance brokers and comply with all regulatory requirements.
                  All our recommendations are documented and compliant with IRDAI guidelines.
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <ExternalLink className="h-4 w-4 text-amber-700" />
                  <a
                    href="https://www.irdai.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-amber-700 hover:underline"
                  >
                    Learn more about IRDAI regulations
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center space-y-5">
            <h2 className="text-2xl font-bold text-[#123E78]">Insurance &amp; Wealth Transparency</h2>
            <p className="text-sm md:text-base text-muted-foreground">
              Life Cover Now operates in association with <strong>Bajaj Capital</strong> across Life, Term, Health &amp; Motor insurance plus SIP, Mutual Funds, Guaranteed Returns, PMS, SWP &amp; Bonds. Face-to-Face meetings in Mumbai, Thane, Palghar, Navi Mumbai &amp; Pune — Online &amp; Phone across India.
            </p>
            <div className="flex flex-wrap gap-3 justify-center text-xs font-semibold">
              <a href="/disclaimer" className="text-[#1E5FAF] hover:underline">Regulatory Disclaimer</a>
              <span>•</span>
              <a href="/privacy-policy" className="text-[#1E5FAF] hover:underline">Privacy Policy (DPDP)</a>
              <span>•</span>
              <a href="/terms" className="text-[#1E5FAF] hover:underline">Terms &amp; Conditions</a>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center pt-2">
              <ScheduleCallButton defaultInterest="not_sure" label="Book Free Consultation" />
              <WhatsAppButton />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function XCircle({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  )
}
