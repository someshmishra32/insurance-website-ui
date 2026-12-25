"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Calculator, Car, HeartPulse, Shield, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { formatINR } from "@/lib/site-config"

export type PremiumTab = "term" | "health" | "motor"

interface PremiumCalculatorWidgetProps {
  defaultTab?: PremiumTab
  compact?: boolean
  showCompareLink?: boolean
  title?: string
  description?: string
}

const TERM_COVERAGES = [
  { value: 5000000, label: "₹50 Lakh" },
  { value: 10000000, label: "₹1 Crore" },
  { value: 15000000, label: "₹1.5 Crore" },
  { value: 20000000, label: "₹2 Crore" },
  { value: 50000000, label: "₹5 Crore" },
]

const HEALTH_COVERAGES = [
  { value: 500000, label: "₹5 Lakh" },
  { value: 1000000, label: "₹10 Lakh" },
  { value: 1500000, label: "₹15 Lakh" },
  { value: 2500000, label: "₹25 Lakh" },
  { value: 5000000, label: "₹50 Lakh" },
]

export function PremiumCalculatorWidget({
  defaultTab = "term",
  compact = false,
  showCompareLink = true,
  title = "Instant Premium Calculator",
  description = "Get an indicative Term, Health, or Motor insurance estimate in under 15 seconds.",
}: PremiumCalculatorWidgetProps) {
  const [tab, setTab] = useState<PremiumTab>(defaultTab)

  // Term inputs
  const [termAge, setTermAge] = useState(30)
  const [termCover, setTermCover] = useState(10000000)
  const [termYears, setTermYears] = useState(30)
  const [smoker, setSmoker] = useState<"no" | "yes">("no")

  // Health inputs
  const [healthAge, setHealthAge] = useState(32)
  const [healthCover, setHealthCover] = useState(1000000)
  const [members, setMembers] = useState<"1" | "2" | "family" | "parents">("family")
  const [cityTier, setCityTier] = useState<"metro" | "tier2">("metro")

  // Motor inputs
  const [vehicleType, setVehicleType] = useState<"car" | "ev" | "bike">("car")
  const [vehicleValue, setVehicleValue] = useState(800000)
  const [vehicleAge, setVehicleAge] = useState(2)
  const [ncb, setNcb] = useState<"0" | "20" | "35" | "50">("20")
  const [zeroDep, setZeroDep] = useState<"yes" | "no">("yes")

  const estimate = useMemo(() => {
    if (tab === "term") {
      // Realistic indicative Indian pure-term rates (annual per ₹1 Cr baseline for healthy 30yo)
      const unitsCr = termCover / 10000000
      const ageMultiplier =
        termAge <= 25
          ? 0.72
          : termAge <= 30
            ? 0.95
            : termAge <= 35
              ? 1.25
              : termAge <= 40
                ? 1.75
                : termAge <= 45
                  ? 2.55
                  : termAge <= 50
                    ? 3.75
                    : 5.2
      const termMultiplier = termYears <= 15 ? 0.78 : termYears <= 25 ? 0.92 : termYears <= 30 ? 1.0 : 1.18
      const smokerMultiplier = smoker === "yes" ? 1.65 : 1.0
      const annual = Math.round(9800 * unitsCr * ageMultiplier * termMultiplier * smokerMultiplier)
      return {
        annual,
        monthly: Math.round(annual / 12),
        total: annual * termYears,
        note: "0% GST on eligible individual Term Life plans (GST Relief 2025).",
        summaryText: `Term Cover ${formatINR(termCover)} for ${termYears} yrs, age ${termAge} (${smoker === "yes" ? "Smoker" : "Non-smoker"})`,
        interest: "term_life",
        badges: ["0% GST Eligible", "Pure Protection", "Tax Planning"],
      }
    }

    if (tab === "health") {
      const baseByCover: Record<number, number> = {
        500000: 7200,
        1000000: 11200,
        1500000: 14500,
        2500000: 18500,
        5000000: 24500,
      }
      const base = baseByCover[healthCover] ?? 11200
      const memberFactor = members === "1" ? 1 : members === "2" ? 1.55 : members === "family" ? 1.95 : 2.85
      const ageFactor =
        healthAge <= 30
          ? 0.85
          : healthAge <= 40
            ? 1.05
            : healthAge <= 50
              ? 1.45
              : healthAge <= 60
                ? 2.15
                : 3.1
      const zoneFactor = cityTier === "metro" ? 1.15 : 0.95
      const annual = Math.round(base * memberFactor * ageFactor * zoneFactor)
      return {
        annual,
        monthly: Math.round(annual / 12),
        total: annual,
        note: "Indicative annual premium. Exact quote depends on member ages & medical history.",
        summaryText: `Health Cover ${formatINR(healthCover)} (${members === "family" ? "Family Floater" : members === "parents" ? "Senior / Parents" : members === "2" ? "2 Adults" : "Individual"}), eldest age ${healthAge}`,
        interest: "health",
        badges: ["Cashless Network", "No Room Rent Cap", "0% GST Eligible"],
      }
    }

    // Motor insurance indicative comprehensive estimate
    const odBaseRate = vehicleType === "bike" ? 0.017 : vehicleType === "ev" ? 0.022 : 0.021
    const depFactor = Math.max(0.55, 1 - vehicleAge * 0.07)
    const idv = Math.round(vehicleValue * depFactor)
    const tpPremium = vehicleType === "bike" ? 1366 : vehicleType === "ev" ? 2900 : 3416
    const ncbDiscount = 1 - Number(ncb) / 100
    const odPremium = Math.round(idv * odBaseRate * ncbDiscount)
    const zeroDepAddon = zeroDep === "yes" ? Math.round(idv * (vehicleType === "bike" ? 0.004 : 0.0055)) : 0
    const annual = Math.round((odPremium + tpPremium + zeroDepAddon) * 1.18)
    return {
      annual,
      monthly: Math.round(annual / 12),
      total: idv,
      note: `Estimated IDV: ${formatINR(idv)}. Includes 18% GST & third-party cover.`,
      summaryText: `Motor (${vehicleType.toUpperCase()}) value ${formatINR(vehicleValue)}, ${vehicleAge} yr old, NCB ${ncb}%`,
      interest: "motor",
      badges: [zeroDep === "yes" ? "Zero-Dep Included" : "Standard Own Damage", "Cashless Garages", "Instant Renewal"],
    }
  }, [tab, termAge, termCover, termYears, smoker, healthAge, healthCover, members, cityTier, vehicleType, vehicleValue, vehicleAge, ncb, zeroDep])

  const waMessage = `Hi! I used the Premium Calculator on lifecovernow.in.\n• ${estimate.summaryText}\n• Estimated Premium: ${formatINR(estimate.annual)}/yr (~${formatINR(estimate.monthly)}/mo)\nPlease share exact plan comparisons and help me book a consultation.`

  return (
    <Card className="border-2 border-primary/15 shadow-xl bg-background overflow-hidden">
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5 text-sky-300" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold">{title}</h3>
              <p className="text-xs md:text-sm text-blue-100/90 mt-0.5">{description}</p>
            </div>
          </div>

          {/* Type Selector */}
          <div className="inline-flex bg-white/10 p-1 rounded-xl backdrop-blur-sm self-start md:self-auto">
            {[
              { id: "term" as const, label: "Term Life", icon: Shield },
              { id: "health" as const, label: "Health", icon: HeartPulse },
              { id: "motor" as const, label: "Motor", icon: Car },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-1.5 px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                  tab === item.id
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-blue-100 hover:text-white hover:bg-white/10"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <CardContent className={compact ? "p-5" : "p-6 md:p-8"}>
        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-5">
            {tab === "term" && (
              <>
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <Label className="text-sm font-semibold">Your Current Age</Label>
                    <Badge variant="secondary" className="font-bold text-primary">
                      {termAge} yrs
                    </Badge>
                  </div>
                  <Slider
                    min={18}
                    max={60}
                    step={1}
                    value={[termAge]}
                    onValueChange={([v]) => setTermAge(v)}
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>18 yrs</span>
                    <span>60 yrs</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Life Cover Amount</Label>
                    <Select value={String(termCover)} onValueChange={(v) => setTermCover(Number(v))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TERM_COVERAGES.map((c) => (
                          <SelectItem key={c.value} value={String(c.value)}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Policy Duration</Label>
                    <Select value={String(termYears)} onValueChange={(v) => setTermYears(Number(v))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[15, 20, 25, 30, 35, 40].map((y) => (
                          <SelectItem key={y} value={String(y)}>
                            {y} Years
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Tobacco / Smoking Habit</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSmoker("no")}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${
                        smoker === "no"
                          ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      Non-Smoker (Lower Rate)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSmoker("yes")}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${
                        smoker === "yes"
                          ? "border-amber-500 bg-amber-50 text-amber-900"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      Smoker / Tobacco User
                    </button>
                  </div>
                </div>
              </>
            )}

            {tab === "health" && (
              <>
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <Label className="text-sm font-semibold">Eldest Member Age</Label>
                    <Badge variant="secondary" className="font-bold text-emerald-700">
                      {healthAge} yrs
                    </Badge>
                  </div>
                  <Slider
                    min={18}
                    max={75}
                    step={1}
                    value={[healthAge]}
                    onValueChange={([v]) => setHealthAge(v)}
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>18 yrs</span>
                    <span>75 yrs</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Sum Insured</Label>
                    <Select value={String(healthCover)} onValueChange={(v) => setHealthCover(Number(v))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {HEALTH_COVERAGES.map((c) => (
                          <SelectItem key={c.value} value={String(c.value)}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Members to Cover</Label>
                    <Select value={members} onValueChange={(v) => setMembers(v as typeof members)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Individual (1 Adult)</SelectItem>
                        <SelectItem value="2">Couple (2 Adults)</SelectItem>
                        <SelectItem value="family">Family Floater (2 Adults + Kids)</SelectItem>
                        <SelectItem value="parents">Senior Citizens / Parents</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold">City Zone</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setCityTier("metro")}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${
                        cityTier === "metro"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      Metro (Mumbai, Delhi, etc.)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCityTier("tier2")}
                      className={`p-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${
                        cityTier === "tier2"
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      Tier 2 / Rest of India
                    </button>
                  </div>
                </div>
              </>
            )}

            {tab === "motor" && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    { id: "car" as const, label: "Car (Petrol/Diesel)" },
                    { id: "ev" as const, label: "Electric Car (EV)" },
                    { id: "bike" as const, label: "Two-Wheeler" },
                  ].map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVehicleType(v.id)
                        setVehicleValue(v.id === "bike" ? 120000 : v.id === "ev" ? 1400000 : 800000)
                      }}
                      className={`p-3 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        vehicleType === v.id
                          ? "border-amber-500 bg-amber-50 text-amber-900"
                          : "border-border hover:border-amber-300"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <div className="flex justify-between items-center">
                    <Label className="text-sm font-semibold">Showroom / Purchase Value</Label>
                    <Badge variant="secondary" className="font-bold text-amber-800">
                      {formatINR(vehicleValue)}
                    </Badge>
                  </div>
                  <Slider
                    min={vehicleType === "bike" ? 50000 : 300000}
                    max={vehicleType === "bike" ? 500000 : 4000000}
                    step={vehicleType === "bike" ? 10000 : 50000}
                    value={[vehicleValue]}
                    onValueChange={([v]) => setVehicleValue(v)}
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Vehicle Age</Label>
                    <Select value={String(vehicleAge)} onValueChange={(v) => setVehicleAge(Number(v))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[0, 1, 2, 3, 4, 5, 7].map((yr) => (
                          <SelectItem key={yr} value={String(yr)}>
                            {yr === 0 ? "Brand New" : `${yr} Year${yr > 1 ? "s" : ""}`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">No Claim Bonus (NCB)</Label>
                    <Select value={ncb} onValueChange={(v) => setNcb(v as typeof ncb)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">0% (New / Claimed)</SelectItem>
                        <SelectItem value="20">20%</SelectItem>
                        <SelectItem value="35">35%</SelectItem>
                        <SelectItem value="50">50%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Zero-Depreciation</Label>
                    <Select value={zeroDep} onValueChange={(v) => setZeroDep(v as typeof zeroDep)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes (Recommended)</SelectItem>
                        <SelectItem value="no">No (Standard)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-blue-50 via-indigo-50 to-emerald-50 border-2 border-primary/15 p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Indicative Estimate
              </span>
              <Badge variant="outline" className="bg-white/80 text-xs font-medium">
                Live Preview
              </Badge>
            </div>

            <div>
              <p className="text-xs text-muted-foreground mb-1">Estimated Annual Premium</p>
              <p className="text-4xl font-extrabold text-slate-900 tracking-tight">
                {formatINR(estimate.annual)}
                <span className="text-sm font-medium text-muted-foreground"> / yr</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/90 border p-3">
                <p className="text-[11px] text-muted-foreground">Monthly Equivalent</p>
                <p className="text-lg font-bold text-emerald-700">{formatINR(estimate.monthly)}</p>
              </div>
              <div className="rounded-xl bg-white/90 border p-3">
                <p className="text-[11px] text-muted-foreground">
                  {tab === "motor" ? "Estimated IDV" : tab === "term" ? `Total (${termYears} yrs)` : "Coverage Limit"}
                </p>
                <p className="text-lg font-bold text-primary">
                  {tab === "health" ? formatINR(healthCover) : formatINR(estimate.total)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {estimate.badges.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1 text-[11px] font-medium bg-white/80 border border-primary/15 text-slate-700 px-2.5 py-1 rounded-full"
                >
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  {b}
                </span>
              ))}
            </div>

            <div className="space-y-2.5 pt-1">
              <ScheduleCallButton
                size="lg"
                className="w-full shadow-md"
                label="Book Call with This Estimate"
                defaultInterest={estimate.interest}
                prefillNote={`Estimate: ${estimate.summaryText} (~${formatINR(estimate.annual)}/yr)`}
              />
              <WhatsAppButton
                variant="outline"
                size="lg"
                className="w-full bg-white hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300"
                message={waMessage}
                label="Send Estimate on WhatsApp"
              />
            </div>

            {showCompareLink && (
              <div className="pt-1 flex items-center justify-between text-xs">
                <Link
                  href={tab === "motor" ? "/motor-insurance" : `/compare?tab=${tab}`}
                  className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  {tab === "motor" ? "Explore Motor Plans" : `Compare 10+ ${tab === "term" ? "Term" : "Health"} Plans`}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <p className="text-[11px] text-muted-foreground leading-relaxed">{estimate.note}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
