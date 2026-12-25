"use client"

import { Download, FileCheck2, MessageCircle, Sparkles, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

function downloadChecklist(filename: string, title: string, sections: { heading: string; items: string[] }[]) {
  const lines: string[] = [
    `${SITE_CONFIG.name.toUpperCase()} — ${title.toUpperCase()}`,
    `Prepared by ${SITE_CONFIG.advisorName} (${SITE_CONFIG.partnerAffiliation} Associate)`,
    `Website: ${SITE_CONFIG.domain} | WhatsApp: ${SITE_CONFIG.phoneDisplay}`,
    `Instagram: ${SITE_CONFIG.instagramHandle}`,
    "=".repeat(64),
    "",
  ]

  sections.forEach((sec, idx) => {
    lines.push(`${idx + 1}. ${sec.heading}`)
    sec.items.forEach((item) => lines.push(`   [ ] ${item}`))
    lines.push("")
  })

  lines.push("=".repeat(64))
  lines.push("Disclaimer: For educational purposes only. Consult an advisor for personalized guidance.")

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

const LEAD_MAGNETS = [
  {
    id: "health-checklist",
    filename: "LifeCoverNow-10-Point-Health-Claim-Checklist.txt",
    title: "10-Point Health Insurance Claim Checklist",
    badge: "Free Download",
    description:
      "Avoid claim rejections and room-rent deductions. Check these 10 essentials before buying or renewing any health policy.",
    icon: FileCheck2,
    accentBar: "from-[#123E78] to-[#4FA9D9]",
    waText: "Hi! Please send me the PDF / expert review for the 10-Point Health Insurance Claim Checklist.",
    sections: [
      {
        heading: "Coverage Structure",
        items: [
          "Verify Sum Insured matches metro hospital costs (₹10L–₹15L+ for families).",
          "Confirm ZERO Room Rent Limit / Single Private AC Room (avoid proportionate deduction).",
          "Check Co-Pay clause — aim for 0% co-pay where possible.",
          "Check Restoration Benefit (100% or Unlimited, same/different illness).",
          "Look for Consumables Cover (gloves, syringes, PPE — often 10–15% of hospital bills).",
        ],
      },
      {
        heading: "Waiting Periods & Claim Readiness",
        items: [
          "Check Pre-Existing Disease (PED) waiting period (2–3 yrs preferred over 4 yrs).",
          "Verify specific disease waiting list (hernia, cataract, knee replacement).",
          "Check cashless hospital network near your home & office.",
          "Ensure honest medical disclosure on proposal form (prevents repudiation).",
          "Save TPA helpline & policy PDF in a family WhatsApp/Drive folder.",
        ],
      },
    ],
  },
  {
    id: "wealth-blueprint",
    filename: "LifeCoverNow-Family-Wealth-Blueprint.txt",
    title: "Family Protection & Wealth Blueprint",
    badge: "Popular Guide",
    description:
      "A clean step-by-step order for Term Insurance, Emergency Fund, Health Shield, SIP, Mutual Funds, SWP, PMS & Bonds.",
    icon: TrendingUp,
    accentBar: "from-[#F57C00] to-[#FFB347]",
    waText: "Hi! Please help me personalize the Family Protection & Wealth Blueprint for my income and goals.",
    sections: [
      {
        heading: "Step 1 — Safety Net First",
        items: [
          "Emergency Fund: 6 months of essential expenses in liquid fund / FD.",
          "Pure Term Insurance: 12–15x annual income + outstanding loans.",
          "Health Insurance: ₹10L–₹15L base family floater + separate policy for parents.",
          "Motor Insurance: Accurate IDV, Zero-Dep & Engine Protect for vehicles under 5 yrs.",
        ],
      },
      {
        heading: "Step 2 — Goal-Based Wealth Growth",
        items: [
          "Short-Term Goals (1–3 yrs): Bonds, FDs, Arbitrage or Debt Funds.",
          "Long-Term Wealth (5+ yrs): Step-up SIPs across diversified Equity Mutual Funds.",
          "HNI Mandate (₹50L+): Explore PMS strategies aligned to risk appetite.",
          "Monthly Cashflow / Retirement: Plan tax-smart SWP + fixed-income ladder.",
        ],
      },
    ],
  },
]

export function LeadMagnetSection() {
  return (
    <section className="py-14 md:py-20 bg-gradient-to-br from-[#F0F8FC] via-white to-[#FFF7EC] border-t">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-3 border-[#4FA9D9]/40 bg-white text-[#1E5FAF] font-semibold">
              <Sparkles className="h-3.5 w-3.5 mr-1.5 inline text-[#F57C00]" />
              Free Instant Checklists
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#123E78] mb-2">
              Download Our Free Advisory Checklists
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Save these practical cheat-sheets before renewing a policy, filing a claim, or starting your next SIP.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {LEAD_MAGNETS.map((item) => {
              const Icon = item.icon
              return (
                <Card key={item.id} className="overflow-hidden border border-slate-200 bg-white shadow-md hover:shadow-xl transition-all py-0 gap-0">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${item.accentBar}`} />
                  <CardContent className="p-6 md:p-7 flex flex-col justify-between h-full gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.accentBar} text-white shadow-sm`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge variant="secondary" className="text-xs font-semibold">
                          {item.badge}
                        </Badge>
                      </div>
                      <h3 className="text-xl font-bold text-[#123E78] mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                      <Button
                        type="button"
                        size="lg"
                        onClick={() => downloadChecklist(item.filename, item.title, item.sections)}
                        className="w-full bg-[#1E5FAF] hover:bg-[#123E78] text-white font-semibold cursor-pointer"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download Checklist
                      </Button>
                      <Button variant="outline" size="lg" asChild className="w-full border-emerald-300 text-emerald-800 hover:bg-emerald-50">
                        <a href={getWhatsAppUrl(item.waText)} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Get on WhatsApp
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
