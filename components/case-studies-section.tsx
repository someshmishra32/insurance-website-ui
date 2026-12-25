import { ArrowRight, CheckCircle2, FileCheck2, ShieldAlert, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScheduleCallButton } from "@/components/schedule-call-button"

const CASE_STUDIES = [
  {
    tag: "Health + SIP Fix",
    badgeClass: "bg-[#E8F4FC] text-[#1E5FAF] border-[#4FA9D9]/40",
    headerBar: "from-[#123E78] to-[#4FA9D9]",
    profile: "34-yr IT Couple • Mumbai",
    title: "Fixed a ₹5L Room-Rent Trap & Started a ₹25K/mo SIP",
    before: "Had an old ₹5L health policy with a 1% room-rent cap plus low-yield endowment policies costing ₹90K/yr.",
    action: "Upgraded to ₹15L no-cap family floater with restoration, kept a pure ₹2 Cr term plan, and redirected surplus to goal-based SIPs.",
    outcome: "3× stronger hospital cover + structured long-term wealth roadmap with transparent terms.",
    interest: "policy_audit",
  },
  {
    tag: "Retirement Cashflow",
    badgeClass: "bg-[#FFF7EC] text-[#C2410C] border-[#FFB347]/60",
    headerBar: "from-[#F57C00] to-[#FFB347]",
    profile: "58-yr Retiring Couple • Pune",
    title: "Built a Predictable ₹35K/mo SWP + Senior Health Shield",
    before: "Savings sat entirely in bank FDs losing purchasing power to inflation and higher slab taxation, with no dedicated senior health cover.",
    action: "Balanced corpus across AAA bonds, conservative hybrid funds for SWP monthly payouts, and a separate senior-friendly health policy.",
    outcome: "Monthly cashflow aligned to retirement expenses with medical emergency savings ring-fenced.",
    interest: "swp",
  },
  {
    tag: "Protection + Motor",
    badgeClass: "bg-[#E8F4FC] text-[#1E5FAF] border-[#4FA9D9]/40",
    headerBar: "from-[#1E5FAF] to-[#F57C00]",
    profile: "29-yr Business Owner • Delhi NCR",
    title: "Closed ₹1.5 Cr Family Risk Gap & Renewed EV Zero-Dep",
    before: "Zero pure term insurance despite a home loan, plus an under-insured EV policy missing battery & zero-dep add-ons.",
    action: "Mapped liabilities into a ₹2 Cr term cover, added critical illness rider, corrected EV IDV with zero-dep/battery cover, and set up equity mutual funds.",
    outcome: "Full family & business debt protection locked at a young age with proper asset cover.",
    interest: "wealth_management",
  },
]

export function CaseStudiesSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#F0F8FC]/60 border-t">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-3 border-[#FFB347]/60 bg-[#FFF7EC] text-[#C2410C] font-semibold">
              Anonymized Advisory Scenarios
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#123E78] mb-3">
              How Real Families Fix Policy Gaps & Build Wealth
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Illustrative, anonymized planning journeys showing how protection and investments work better together.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs) => (
              <Card
                key={cs.title}
                className="overflow-hidden border border-slate-200 hover:border-[#4FA9D9] hover:shadow-xl transition-all flex flex-col bg-white py-0 gap-0"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${cs.headerBar}`} />
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant="outline" className={`text-[11px] font-semibold ${cs.badgeClass}`}>
                      {cs.tag}
                    </Badge>
                    <span className="text-[11px] font-medium text-slate-500">{cs.profile}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#123E78] leading-snug mb-4">{cs.title}</h3>

                  <div className="space-y-3 text-xs md:text-sm flex-1">
                    <div className="rounded-xl bg-red-50/70 border border-red-100 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-red-700 flex items-center gap-1 mb-1">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        Before
                      </p>
                      <p className="text-slate-700 leading-relaxed">{cs.before}</p>
                    </div>

                    <div className="rounded-xl bg-[#F0F8FC] border border-[#4FA9D9]/25 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E5FAF] flex items-center gap-1 mb-1">
                        <FileCheck2 className="h-3.5 w-3.5" />
                        Advisory Fix
                      </p>
                      <p className="text-slate-700 leading-relaxed">{cs.action}</p>
                    </div>

                    <div className="rounded-xl bg-[#FFF7EC] border border-[#FFB347]/40 p-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2410C] flex items-center gap-1 mb-1">
                        <TrendingUp className="h-3.5 w-3.5" />
                        Outcome
                      </p>
                      <p className="text-slate-800 font-medium leading-relaxed">{cs.outcome}</p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <ScheduleCallButton
                      variant="outline"
                      size="sm"
                      className="w-full border-[#4FA9D9]/40 text-[#1E5FAF] hover:bg-[#F0F8FC] font-semibold"
                      label="Request Similar Review"
                      defaultInterest={cs.interest}
                      prefillNote={`Interested in scenario: ${cs.title}`}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="mt-6 text-center text-[11px] text-muted-foreground flex items-center justify-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#1E5FAF]" />
            Scenarios are anonymized and illustrative. Recommendations depend on your individual risk profile, age & goals.
            <ArrowRight className="h-3 w-3 hidden sm:inline" />
          </p>
        </div>
      </div>
    </section>
  )
}
