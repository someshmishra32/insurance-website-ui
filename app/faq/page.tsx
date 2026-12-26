"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Briefcase,
  Car,
  Compass,
  FileText,
  Heart,
  HelpCircle,
  Landmark,
  MapPin,
  Search,
  Shield,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { SITE_CONFIG } from "@/lib/site-config"

interface FAQCategory {
  id: string
  category: string
  icon: typeof Shield
  faqs: { question: string; answer: string }[]
}

const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: "life",
    category: "Term, Life & Guaranteed",
    icon: Shield,
    faqs: [
      {
        question: "What is the difference between term insurance and whole life / endowment plans?",
        answer:
          "Term insurance provides pure life protection for 10–40 years at very low premiums. Whole life or endowment plans mix protection with low-yield savings and cost 8–15× more. Most families benefit most from a pure Term Plan paired with separate SIPs or Mutual Funds.",
      },
      {
        question: "How much Term Life Insurance coverage do I need?",
        answer:
          "Aim for 12–15× your annual income plus outstanding loans (home/business/car) and major future family goals like children's education.",
      },
      {
        question: "When do Guaranteed Returns plans make sense?",
        answer:
          "Guaranteed return plans work best as a safe, non-market-linked pillar for fixed goals or parents' income security — once your pure Term and Health protection are already in place.",
      },
      {
        question: "Are Term Insurance premiums and payouts tax-exempt?",
        answer:
          "Under the Old Tax Regime, premiums qualify under Section 80C (up to ₹1.5L/year). Under the New Tax Regime, 80C deductions don't apply. Death benefit payouts are generally tax-free for nominees under Section 10(10D).",
      },
    ],
  },
  {
    id: "health",
    category: "Health & Senior Citizen",
    icon: Heart,
    faqs: [
      {
        question: "What is the ideal Health Insurance sum insured today?",
        answer:
          "Individuals should consider at least ₹5L–₹10L, while families in metro cities like Mumbai, Thane, Navi Mumbai, or Pune should aim for ₹10L–₹15L+ (or add a ₹25L–₹50L Super Top-Up). Always keep senior citizen parents on a separate policy.",
      },
      {
        question: "What is a room rent cap and why is it dangerous?",
        answer:
          "If your plan caps daily room rent (e.g. 1% of sum insured) and you pick a slightly costlier room, insurers cut EVERY associated hospital bill — doctor fees, surgery, diagnostics — proportionally. Always prefer plans with zero room rent limit.",
      },
      {
        question: "What is a co-pay clause and PED waiting period?",
        answer:
          "Co-pay means you pay a fixed percentage (10–20%) of every claim out of pocket. Pre-Existing Disease (PED) waiting period (usually 2–4 years) is how long existing illnesses must wait before being covered. Always disclose health history honestly.",
      },
      {
        question: "Why should parents have a separate Senior Citizen Health plan?",
        answer:
          "Adding senior parents into a young family floater drives up the entire policy premium (priced by eldest member's age) and risks exhausting the shared cover in one hospitalization.",
      },
    ],
  },
  {
    id: "claims",
    category: "Claims, Audits & Renewals",
    icon: FileText,
    faqs: [
      {
        question: "What does your free Policy Health Check inspect?",
        answer:
          "We audit sum insured adequacy, room rent caps, co-pay clauses, restoration benefits, waiting periods, sub-limits, consumables exclusions, and outdated policy wording — so you don't get surprises during a claim.",
      },
      {
        question: "How long do cashless and reimbursement claims take?",
        answer:
          "Cashless pre-authorizations at network hospitals usually take a few hours to 24–48 hours. Reimbursement claims typically settle in 7–15 working days after complete document submission.",
      },
      {
        question: "What are the top reasons insurance claims get rejected?",
        answer:
          "Non-disclosure of pre-existing conditions, lapsed policies, treatment during waiting periods, policy exclusions, delayed intimation, and incomplete paperwork.",
      },
      {
        question: "Can I get help with renewing an existing policy or filing a claim?",
        answer:
          "Yes! Tap 'Renew / Claim Assistance' on our website or message us on WhatsApp Business (+91 70211 55995) to get direct human guidance.",
      },
    ],
  },
  {
    id: "motor",
    category: "Motor Insurance",
    icon: Car,
    faqs: [
      {
        question: "Is Third-Party motor insurance enough for my car or bike?",
        answer:
          "No. Third-party insurance is legally mandatory, yet it covers ZERO damage to your own vehicle. Comprehensive or Zero-Depreciation cover protects your own car, EV, or two-wheeler against accidents, theft, fire, and floods.",
      },
      {
        question: "Which add-ons matter most for Indian roads & EVs?",
        answer:
          "Zero-Depreciation (vehicles 0–5 yrs old), Engine & Gearbox Protect (monsoon waterlogging), Return to Invoice (total loss/theft), Consumables Cover, and EV Battery & Charger Protection.",
      },
      {
        question: "What happens if I let my motor policy lapse or ignore NCB?",
        answer:
          "Letting a policy lapse beyond 90 days causes you to lose your accumulated No Claim Bonus (up to 50% discount) and requires vehicle inspection. Also remember to transfer your NCB when upgrading to a new car!",
      },
    ],
  },
  {
    id: "sip-mf",
    category: "SIP & Mutual Funds",
    icon: TrendingUp,
    faqs: [
      {
        question: "SIP vs FD: which is better for long-term wealth?",
        answer:
          "FDs protect capital for emergency funds and 1–3 year goals (interest taxed at your slab). Equity SIPs help beat inflation over 7–15+ year goals through rupee-cost averaging and compounding. Smart families use both in the right bucket.",
      },
      {
        question: "How much monthly SIP do I need to start?",
        answer:
          "You can start SIPs from ₹500–₹5,000/month and use a 10% annual Step-Up SIP as your income grows. Consistency and time horizon matter far more than trying to time the market.",
      },
      {
        question: "Are mutual fund returns guaranteed?",
        answer:
          "No. Mutual funds are market-linked investments subject to market risks. Always read scheme-related documents carefully and align funds to your risk profile and holding period.",
      },
    ],
  },
  {
    id: "swp-retirement",
    category: "SWP, Retirement & Self-Emp",
    icon: Wallet,
    faqs: [
      {
        question: "How does SWP generate monthly retirement income?",
        answer:
          "With a Systematic Withdrawal Plan (SWP), you invest your retirement corpus into suitable hybrid/debt funds and automatically draw a fixed monthly amount while the remaining corpus stays invested to counter inflation.",
      },
      {
        question: "Why is SWP often more tax-efficient than FD interest?",
        answer:
          "FD interest is 100% taxable at your slab rate every year. In SWP, each payout contains both your principal (not taxed) and capital gain (only the gain portion on redeemed units is taxed).",
      },
      {
        question: "How should Self-Employed / Business Owners build a big corpus?",
        answer:
          "Since you have no employer PF, gratuity, or corporate mediclaim, pair high-cover Term (check MWP Act), personal Family Health + CI, Keyman/Group cover, and automated SIP + lump-sum top-ups during strong revenue months.",
      },
    ],
  },
  {
    id: "pms-bonds",
    category: "PMS, Bonds & FDs",
    icon: Landmark,
    faqs: [
      {
        question: "What is PMS and what is the minimum investment in India?",
        answer:
          "Portfolio Management Services (PMS) are SEBI-regulated, high-conviction equity portfolios held directly in your own demat account. The mandatory minimum investment is ₹50 Lakh.",
      },
      {
        question: "When should I add Bonds, NCDs, or Corporate FDs?",
        answer:
          "Bonds, Government Securities, NCDs, and Corporate FDs stabilize portfolio volatility and deliver predictable interest payouts — ideal for conservative investors, retirees, and 2–5 year goals.",
      },
      {
        question: "What is the difference between ELSS Mutual Funds and NPS?",
        answer:
          "ELSS offers market-linked tax saving (shortest 3-year lock-in under Old Regime 80C) with flexible redemption after 3 years. NPS focuses strictly on low-cost long-term retirement lock-in.",
      },
    ],
  },
  {
    id: "life-stages",
    category: "By Age / Life Stage",
    icon: Compass,
    faqs: [
      {
        question: "What should I buy in my 20s vs 30s vs 40s vs 60+?",
        answer:
          "20s: Lock pure Term, personal Health, Emergency Fund & Starter SIP. 30s: Upgrade Term for loans, Family Floater, Child SIP, Guaranteed Returns & Zero-Dep Motor. 40s: Separate Parents' Health & Guaranteed Income + accelerate Wealth. 50s/60+: De-risk into Bonds/Annuity & draw monthly SWP income. See the full visual guide on /life-stages!",
      },
    ],
  },
  {
    id: "booking-cities",
    category: "Meetings & Cities",
    icon: MapPin,
    faqs: [
      {
        question: "Which cities offer Face-to-Face (In-Person) meetings?",
        answer:
          "We offer Face-to-Face consultations in Mumbai, Thane, Palghar, Navi Mumbai, and Pune.",
      },
      {
        question: "I live in another city in India — can I still book?",
        answer:
          "Yes! We provide Online Video Calls (Google Meet / Zoom) and Telephonic Calls across ALL cities in India during Mon–Sat business hours.",
      },
      {
        question: "Is the first consultation really free? Are you affiliated with Bajaj Capital?",
        answer:
          "Yes — your initial discovery call, calculator walkthrough, and policy health check are 100% free with zero obligation. Life Cover Now operates in association with Bajaj Capital.",
      },
    ],
  },
]

export default function FAQPage() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase()
    return FAQ_CATEGORIES.filter((cat) => selectedCategory === "all" || cat.id === selectedCategory)
      .map((cat) => ({
        ...cat,
        faqs: q
          ? cat.faqs.filter(
              (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
            )
          : cat.faqs,
      }))
      .filter((cat) => cat.faqs.length > 0)
  }, [search, selectedCategory])

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_CATEGORIES.flatMap((c) =>
      c.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      }))
    ),
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F8FC] via-white to-[#FFF7EC]/40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero + Search */}
      <section className="py-12 md:py-16 border-b border-slate-200/80">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-[#4FA9D9]/40 bg-white text-[#1E5FAF] font-semibold">
              <HelpCircle className="h-3.5 w-3.5 mr-1.5 inline text-[#F57C00]" />
              Knowledge Base • 9 Categories
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#123E78] tracking-tight mb-4">
              Frequently Asked <span className="text-[#F57C00]">Questions</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto mb-7">
              Straight answers on Term, Health, Motor, Guaranteed Returns, SIP, Mutual Funds, PMS, SWP, Bonds, age-wise planning, and meeting cities.
            </p>

            {/* Live Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#1E5FAF]/70" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search any topic: SWP, room rent, PMS, Thane, motor..."
                className="h-12 pl-12 rounded-2xl bg-white border-[#4FA9D9]/40 shadow-sm text-sm md:text-base focus-visible:border-[#1E5FAF] focus-visible:ring-[#4FA9D9]/30"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-[#123E78] text-white shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-[#4FA9D9]"
                }`}
              >
                All Topics
              </button>
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-[#F57C00] text-white shadow-xs"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-[#FFB347]"
                  }`}
                >
                  {cat.category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accordion Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-10">
            {filteredCategories.length === 0 ? (
              <Card className="p-8 text-center border-dashed border-2">
                <p className="font-bold text-[#123E78] mb-1">No matching FAQ found</p>
                <p className="text-sm text-slate-600 mb-4">
                  Try another keyword or ask our Insurance &amp; Wealth AI Assistant directly.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button variant="outline" onClick={() => { setSearch(""); setSelectedCategory("all") }}>
                    Clear Search
                  </Button>
                  <Button asChild className="bg-[#1E5FAF] text-white">
                    <Link href="/ai-assistant">Ask AI Assistant</Link>
                  </Button>
                </div>
              </Card>
            ) : (
              filteredCategories.map((cat) => {
                const Icon = cat.icon
                return (
                  <div key={cat.id} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1E5FAF] to-[#4FA9D9] text-white shadow-xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="text-xl md:text-2xl font-extrabold text-[#123E78]">{cat.category}</h2>
                    </div>

                    <Accordion type="single" collapsible className="space-y-2.5">
                      {cat.faqs.map((faq, idx) => (
                        <AccordionItem
                          key={faq.question}
                          value={`${cat.id}-${idx}`}
                          className="rounded-xl border border-slate-200 bg-white px-5 shadow-2xs"
                        >
                          <AccordionTrigger className="text-left font-bold text-[#123E78] hover:text-[#1E5FAF] hover:no-underline py-4">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-slate-600 leading-relaxed pb-4 text-sm md:text-base">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )
              })
            )}

            {/* Quick Links Strip */}
            <div className="rounded-2xl border border-[#4FA9D9]/30 bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#3288C9] p-7 md:p-9 text-white text-center space-y-4 shadow-xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFB347]">
                <Sparkles className="h-4 w-4" />
                Face-to-Face: {SITE_CONFIG.inPersonCities.join(", ")} • Online All India
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold">Still Have Questions?</h3>
              <p className="text-sm md:text-base text-sky-100/90 max-w-xl mx-auto">
                Chat with our AI Assistant, explore your age-based roadmap, or book a free Face-to-Face / Online call with our advisory desk.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 pt-2">
                <ScheduleCallButton
                  size="lg"
                  variant="secondary"
                  label="Book Free Appointment"
                  className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold"
                />
                <WhatsAppButton
                  size="lg"
                  variant="secondary"
                  label="WhatsApp Business"
                  className="bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold"
                />
                <Button size="lg" variant="outline" asChild className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                  <Link href="/life-stages">
                    <Briefcase className="h-4 w-4 mr-1.5" />
                    Plan by Age <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
