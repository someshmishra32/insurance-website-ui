"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Briefcase,
  Car,
  CheckCircle2,
  Compass,
  HeartPulse,
  Landmark,
  Layers,
  PiggyBank,
  Shield,
  TrendingUp,
  Wallet,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  INSURANCE_SOLUTIONS,
  INVESTMENT_SOLUTIONS,
  type SolutionItem,
} from "@/lib/site-config"
import { ScheduleCallButton } from "@/components/schedule-call-button"

const ICON_MAP: Record<string, typeof Shield> = {
  "term-insurance": Shield,
  "life-insurance": PiggyBank,
  "health-insurance": HeartPulse,
  "motor-insurance": Car,
  sip: TrendingUp,
  "mutual-funds": Layers,
  pms: Briefcase,
  swp: Wallet,
  bonds: Landmark,
  "wealth-management": Compass,
}

export function SolutionsShowcase() {
  const [filter, setFilter] = useState<"all" | "insurance" | "investment">("all")

  const showInsurance = filter === "all" || filter === "insurance"
  const showInvestments = filter === "all" || filter === "investment"

  return (
    <section id="solutions" className="py-16 md:py-24 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 md:mb-12">
            <Badge variant="outline" className="mb-4 px-4 py-1.5 text-xs md:text-sm font-semibold border-[#4FA9D9]/40 text-[#1E5FAF] bg-[#F0F8FC]">
              Complete Financial Protection &amp; Wealth Hub
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 text-balance text-[#123E78]">
              All Insurance &amp; <span className="text-[#F57C00]">Investment Solutions</span> Under One Roof
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From protecting your family with the right Life, Term, Health & Motor cover to growing wealth through SIP, Mutual Funds, PMS, SWP & Bonds.
            </p>

            {/* Filter Pills */}
            <div className="mt-8 inline-flex flex-wrap justify-center gap-2 bg-muted/70 p-1.5 rounded-2xl border">
              {[
                { id: "all" as const, label: "All Solutions (10)" },
                { id: "insurance" as const, label: "Insurance (4)" },
                { id: "investment" as const, label: "Investments & Wealth (6)" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFilter(btn.id)}
                  className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer ${filter === btn.id
                    ? "bg-background text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pillar 1: Insurance */}
          {showInsurance && (
            <div className="mb-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#1E5FAF] mb-1">Pillar 1 • Protection</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#123E78]">Insurance Solutions</h3>
                </div>
                <Button variant="outline" size="sm" asChild className="self-start sm:self-auto bg-transparent">
                  <Link href="/compare">
                    Compare Plans <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                {INSURANCE_SOLUTIONS.map((item) => (
                  <SolutionCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Pillar 2: Investments & Wealth */}
          {showInvestments && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#D96B00] mb-1">Pillar 2 • Growth &amp; Income</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#123E78]">Investments &amp; Wealth Management</h3>
                </div>
                <Button variant="outline" size="sm" asChild className="self-start sm:self-auto bg-transparent">
                  <Link href="/investments">
                    Explore All Wealth Options <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {INVESTMENT_SOLUTIONS.map((item) => (
                  <SolutionCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* Additional Specialty Protection & Wealth Solutions */}
          <div className="mt-12 rounded-2xl border border-[#4FA9D9]/30 bg-gradient-to-r from-[#F0F8FC] via-white to-[#FFF7EC] p-6 md:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#1E5FAF] mb-1">
                  More Solutions We Arrange
                </p>
                <h4 className="text-lg md:text-xl font-bold text-[#123E78]">
                  Additional Insurance, Tax-Saving &amp; Specialty Wealth Options
                </h4>
              </div>
              <ScheduleCallButton
                size="sm"
                className="self-start md:self-auto bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold"
                label="Ask About Any Solution"
                defaultInterest="not_sure"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: "Travel Insurance (Intl / Domestic)", interest: "not_sure" },
                { label: "Home & Property Insurance", interest: "not_sure" },
                { label: "Personal Accident & Critical Illness", interest: "health" },
                { label: "Group Health / SME / Keyman", interest: "not_sure" },
                { label: "Corporate FDs & NCDs", interest: "bonds" },
                { label: "NPS & Retirement Annuity", interest: "wealth_management" },
                { label: "ELSS Tax-Saving Funds", interest: "mutual_funds" },
                { label: "Gold ETF / SGB", interest: "wealth_management" },
                { label: "AIF (Alternative Funds)", interest: "pms" },
                { label: "Child Education Planning", interest: "sip" },
                { label: "NRI Advisory Desk", interest: "wealth_management" },
                { label: "Estate & Legacy Planning", interest: "wealth_management" },
              ].map((extra) => (
                <Link
                  key={extra.label}
                  href={`/book?topic=${extra.interest}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123E78] hover:border-[#1E5FAF] hover:bg-[#E8F4FC] transition-colors"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#F57C00] shrink-0" />
                  {extra.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Regulatory note */}
          <p className="text-xs text-muted-foreground text-center mt-10 max-w-3xl mx-auto leading-relaxed">
            Associated with <strong>Bajaj Capital</strong>. Insurance is a subject matter of solicitation. Mutual Fund & market-linked investments are subject to market risks — please read all scheme-related documents carefully before investing.
          </p>
        </div>
      </div>
    </section>
  )
}

function SolutionCard({ item }: { item: SolutionItem }) {
  const Icon = ICON_MAP[item.id] ?? Shield
  const isInsurance = item.category === "insurance"
  const cardBorder = isInsurance
    ? "border-slate-200 hover:border-[#1E5FAF]"
    : "border-slate-200 hover:border-[#F57C00]"
  const iconGradient = isInsurance
    ? "from-[#1E5FAF] to-[#4FA9D9]"
    : "from-[#F57C00] to-[#FFB347]"
  const badgeStyle = isInsurance
    ? "bg-[#F0F8FC] text-[#1E5FAF] border-[#4FA9D9]/40"
    : "bg-[#FFF7EC] text-[#C2410C] border-[#FFB347]/50"
  const btnStyle = isInsurance
    ? "bg-gradient-to-r from-[#123E78] to-[#1E5FAF] hover:from-[#0F3566] hover:to-[#184E91] text-white"
    : "bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white"

  return (
    <Card className={`group border-2 ${cardBorder} hover:shadow-xl transition-all duration-300 flex flex-col h-full bg-white py-0 gap-0`}>
      <CardContent className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${iconGradient} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <Badge variant="outline" className={`text-[11px] font-semibold ${badgeStyle}`}>
            {item.badge}
          </Badge>
        </div>

        <h4 className="font-bold text-lg mb-2 text-[#123E78] group-hover:text-[#1E5FAF] transition-colors">{item.title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.summary}</p>

        <ul className="space-y-1.5 mb-6 text-xs text-slate-700 flex-1">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isInsurance ? "text-[#1E5FAF]" : "text-[#F57C00]"}`} />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-2 pt-3 border-t border-slate-100">
          <Button asChild className={`w-full ${btnStyle}`} size="sm">
            <Link href={item.href} className="flex items-center justify-center gap-1.5 font-semibold">
              {item.ctaLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
          <ScheduleCallButton
            variant="outline"
            size="sm"
            className="w-full bg-transparent text-xs border-slate-200 text-slate-700 hover:border-[#4FA9D9] hover:text-[#1E5FAF]"
            label="Book Consultation"
            defaultInterest={item.leadInterest}
            prefillNote={`Interested in ${item.title}`}
          />
        </div>
      </CardContent>
    </Card>
  )
}
