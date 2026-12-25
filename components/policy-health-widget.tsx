"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Activity, AlertTriangle, ArrowRight, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"

export function PolicyHealthWidget() {
  const [policyType, setPolicyType] = useState<"health" | "term">("health")

  // Health answers
  const [healthCover, setHealthCover] = useState<"low" | "mid" | "high">("mid")
  const [roomRent, setRoomRent] = useState<"capped" | "unlimited" | "unsure">("unsure")
  const [copay, setCopay] = useState<"yes" | "no" | "unsure">("no")
  const [policyAge, setPolicyAge] = useState<"new" | "old">("old")

  // Term answers
  const [incomeMultiple, setIncomeMultiple] = useState<"low" | "mid" | "high">("mid")
  const [hasRiders, setHasRiders] = useState<"yes" | "no">("no")
  const [updatedNominee, setUpdatedNominee] = useState<"yes" | "no">("yes")
  const [pureTerm, setPureTerm] = useState<"pure" | "mixed">("mixed")

  const analysis = useMemo(() => {
    const findings: { label: string; good: boolean }[] = []
    let score = 100

    if (policyType === "health") {
      if (healthCover === "low") {
        score -= 30
        findings.push({ label: "Sum insured under ₹5L may fall short for metro hospitalization.", good: false })
      } else if (healthCover === "mid") {
        score -= 10
        findings.push({ label: "₹5L–₹10L cover is okay — consider a Super Top-up for rising costs.", good: false })
      } else {
        findings.push({ label: "Strong ₹15L+ medical cover protects against major bills.", good: true })
      }

      if (roomRent === "capped") {
        score -= 25
        findings.push({ label: "Room rent cap triggers proportionate deductions on claims.", good: false })
      } else if (roomRent === "unsure") {
        score -= 15
        findings.push({ label: "Unknown room rent clause — worth auditing before renewal.", good: false })
      } else {
        findings.push({ label: "No room rent cap keeps claim payouts predictable.", good: true })
      }

      if (copay === "yes") {
        score -= 20
        findings.push({ label: "Active co-pay means you pay a percentage of every hospital bill.", good: false })
      } else if (copay === "unsure") {
        score -= 10
        findings.push({ label: "Verify whether your policy includes mandatory co-pay.", good: false })
      } else {
        findings.push({ label: "Zero co-pay helps preserve your savings during emergencies.", good: true })
      }

      if (policyAge === "old") {
        score -= 12
        findings.push({ label: "Policies older than 4 years may lack unlimited restoration & modern benefits.", good: false })
      } else {
        findings.push({ label: "Recent policy wording usually includes updated modern treatments.", good: true })
      }
    } else {
      if (incomeMultiple === "low") {
        score -= 35
        findings.push({ label: "Cover below 10× annual income leaves a serious family protection gap.", good: false })
      } else if (incomeMultiple === "mid") {
        score -= 12
        findings.push({ label: "10× income is decent — 12–15× is safer if you have loans or kids.", good: false })
      } else {
        findings.push({ label: "15×+ annual income provides solid financial cushion.", good: true })
      }

      if (pureTerm === "mixed") {
        score -= 25
        findings.push({ label: "Endowment/ULIP mixes often under-insure & yield lower returns.", good: false })
      } else {
        findings.push({ label: "Pure term plan gives maximum cover at lowest cost.", good: true })
      }

      if (hasRiders === "no") {
        score -= 12
        findings.push({ label: "Consider Critical Illness or Waiver of Premium riders.", good: false })
      } else {
        findings.push({ label: "Protection riders strengthen your life cover against disability/illness.", good: true })
      }

      if (updatedNominee === "no") {
        score -= 15
        findings.push({ label: "Update nominee details & check MWP Act protection if applicable.", good: false })
      } else {
        findings.push({ label: "Up-to-date nominee records help families avoid claim delays.", good: true })
      }
    }

    score = Math.max(15, Math.min(100, score))
    const status =
      score >= 80
        ? { label: "Healthy", color: "text-emerald-700", bar: "bg-emerald-500", bg: "bg-emerald-50 border-emerald-200", icon: ShieldCheck }
        : score >= 55
          ? { label: "Needs Review", color: "text-amber-700", bar: "bg-amber-500", bg: "bg-amber-50 border-amber-200", icon: AlertTriangle }
          : { label: "High Risk Gaps", color: "text-red-700", bar: "bg-red-500", bg: "bg-red-50 border-red-200", icon: ShieldAlert }

    return { score, status, findings }
  }, [policyType, healthCover, roomRent, copay, policyAge, incomeMultiple, hasRiders, updatedNominee, pureTerm])

  const waMessage = `Hi! My quick ${policyType === "health" ? "Health" : "Term Life"} Policy Health Score on lifecovernow.in is ${analysis.score}/100 (${analysis.status.label}). Can you do a free detailed policy audit for me?`

  const StatusIcon = analysis.status.icon

  return (
    <Card className="border-2 border-emerald-200/70 shadow-xl bg-background overflow-hidden">
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold">Quick Policy Health Check</h3>
              <p className="text-xs md:text-sm text-emerald-100/90 mt-0.5">
                Spot hidden room rent caps, co-pay traps & coverage gaps in 20 seconds.
              </p>
            </div>
          </div>

          <div className="inline-flex bg-white/10 p-1 rounded-xl self-start md:self-auto">
            <button
              type="button"
              onClick={() => setPolicyType("health")}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                policyType === "health" ? "bg-white text-slate-900 shadow-sm" : "text-emerald-100 hover:text-white"
              }`}
            >
              Health Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyType("term")}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                policyType === "term" ? "bg-white text-slate-900 shadow-sm" : "text-emerald-100 hover:text-white"
              }`}
            >
              Life / Term Policy
            </button>
          </div>
        </div>
      </div>

      <CardContent className="p-6 md:p-8">
        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Questions */}
          <div className="lg:col-span-7 space-y-5">
            {policyType === "health" ? (
              <>
                <QuestionToggle
                  label="1. What is your total Sum Insured?"
                  options={[
                    { value: "low", label: "Below ₹5L" },
                    { value: "mid", label: "₹5L – ₹10L" },
                    { value: "high", label: "₹15L+" },
                  ]}
                  value={healthCover}
                  onChange={(v) => setHealthCover(v as typeof healthCover)}
                />
                <QuestionToggle
                  label="2. Does your plan have a Room Rent limit?"
                  options={[
                    { value: "capped", label: "Yes (Capped)" },
                    { value: "unsure", label: "Not Sure" },
                    { value: "unlimited", label: "No Limit" },
                  ]}
                  value={roomRent}
                  onChange={(v) => setRoomRent(v as typeof roomRent)}
                />
                <QuestionToggle
                  label="3. Is there a Co-pay clause on claims?"
                  options={[
                    { value: "yes", label: "Yes (10–20%)" },
                    { value: "unsure", label: "Not Sure" },
                    { value: "no", label: "0% Co-pay" },
                  ]}
                  value={copay}
                  onChange={(v) => setCopay(v as typeof copay)}
                />
                <QuestionToggle
                  label="4. How old is your current policy?"
                  options={[
                    { value: "old", label: "4+ Years Old" },
                    { value: "new", label: "Less than 4 Yrs" },
                  ]}
                  value={policyAge}
                  onChange={(v) => setPolicyAge(v as typeof policyAge)}
                />
              </>
            ) : (
              <>
                <QuestionToggle
                  label="1. Life Cover vs Annual Income?"
                  options={[
                    { value: "low", label: "Under 10×" },
                    { value: "mid", label: "10× – 14×" },
                    { value: "high", label: "15× or More" },
                  ]}
                  value={incomeMultiple}
                  onChange={(v) => setIncomeMultiple(v as typeof incomeMultiple)}
                />
                <QuestionToggle
                  label="2. Type of Life Insurance Policy?"
                  options={[
                    { value: "mixed", label: "Endowment / ULIP" },
                    { value: "pure", label: "Pure Term Plan" },
                  ]}
                  value={pureTerm}
                  onChange={(v) => setPureTerm(v as typeof pureTerm)}
                />
                <QuestionToggle
                  label="3. Critical Illness / Disability Riders?"
                  options={[
                    { value: "no", label: "Not Added" },
                    { value: "yes", label: "Included" },
                  ]}
                  value={hasRiders}
                  onChange={(v) => setHasRiders(v as typeof hasRiders)}
                />
                <QuestionToggle
                  label="4. Nominee details up to date?"
                  options={[
                    { value: "no", label: "Need to Update" },
                    { value: "yes", label: "Updated" },
                  ]}
                  value={updatedNominee}
                  onChange={(v) => setUpdatedNominee(v as typeof updatedNominee)}
                />
              </>
            )}
          </div>

          {/* Score Output */}
          <div className={`lg:col-span-5 rounded-2xl border-2 p-5 md:p-6 space-y-5 ${analysis.status.bg}`}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Policy Health Score</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className={`text-5xl font-extrabold ${analysis.status.color}`}>{analysis.score}</span>
                  <span className="text-sm font-medium text-muted-foreground">/ 100</span>
                </div>
              </div>
              <Badge className={`${analysis.status.bar} text-white hover:opacity-95 gap-1.5 px-3 py-1.5 text-xs`}>
                <StatusIcon className="w-3.5 h-3.5" />
                {analysis.status.label}
              </Badge>
            </div>

            {/* Score Bar */}
            <div className="h-3 w-full rounded-full bg-white/80 overflow-hidden border">
              <div
                className={`h-full rounded-full transition-all duration-500 ${analysis.status.bar}`}
                style={{ width: `${analysis.score}%` }}
              />
            </div>

            <ul className="space-y-2.5 text-xs md:text-sm">
              {analysis.findings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-snug text-slate-800">
                  {item.good ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 pt-1">
              <ScheduleCallButton
                size="lg"
                className="w-full shadow-md"
                label="Book Free Policy Audit"
                defaultInterest="policy_audit"
                prefillNote={`Quick ${policyType === "health" ? "Health" : "Term"} Policy Health Score: ${analysis.score}/100 (${analysis.status.label})`}
              />
              <WhatsAppButton
                variant="outline"
                size="lg"
                className="w-full bg-white hover:bg-emerald-50 hover:text-emerald-800"
                message={waMessage}
                label="Send Policy PDF on WhatsApp"
              />
            </div>

            <Button variant="link" asChild className="px-0 h-auto text-xs font-semibold text-slate-800">
              <Link href="/policy-check" className="inline-flex items-center gap-1">
                Open Full Detailed Policy Audit Tool <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function QuestionToggle({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="space-y-2.5">
      <Label className="text-sm font-semibold text-slate-900">{label}</Label>
      <div className={`grid gap-2.5 ${options.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`px-3 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              value === opt.value
                ? "border-emerald-600 bg-emerald-50 text-emerald-900 shadow-xs"
                : "border-border bg-background hover:border-emerald-300 text-muted-foreground hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
