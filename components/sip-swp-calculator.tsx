"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { TrendingUp, Wallet, ArrowRight } from "lucide-react"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { formatINR } from "@/lib/site-config"

export function SipSwpCalculator({ defaultMode = "sip" }: { defaultMode?: "sip" | "swp" }) {
  const [mode, setMode] = useState<"sip" | "swp">(defaultMode)

  // SIP inputs
  const [monthlySip, setMonthlySip] = useState(15000)
  const [sipRate, setSipRate] = useState(12)
  const [sipYears, setSipYears] = useState(15)

  // SWP inputs
  const [corpus, setCorpus] = useState(5000000)
  const [monthlyWithdrawal, setMonthlyWithdrawal] = useState(35000)
  const [swpRate, setSwpRate] = useState(9)
  const [swpYears, setSwpYears] = useState(15)

  const sipResult = useMemo(() => {
    const r = sipRate / 100 / 12
    const data: { year: string; invested: number; value: number }[] = []
    let balance = 0
    let invested = 0

    for (let yr = 1; yr <= sipYears; yr++) {
      for (let m = 1; m <= 12; m++) {
        invested += monthlySip
        balance = (balance + monthlySip) * (1 + r)
      }
      data.push({
        year: `Y${yr}`,
        invested: Math.round(invested),
        value: Math.round(balance),
      })
    }

    const totalValue = Math.round(balance)
    const totalInvested = monthlySip * sipYears * 12
    const estReturns = Math.max(0, totalValue - totalInvested)
    return { totalValue, totalInvested, estReturns, data }
  }, [monthlySip, sipRate, sipYears])

  const swpResult = useMemo(() => {
    const r = swpRate / 100 / 12
    const data: { year: string; balance: number; withdrawn: number }[] = []
    let balance = corpus
    let withdrawn = 0
    let depletedAtMonth: number | null = null

    for (let yr = 1; yr <= swpYears; yr++) {
      for (let m = 1; m <= 12; m++) {
        balance = balance * (1 + r) - monthlyWithdrawal
        if (balance <= 0) {
          if (depletedAtMonth === null) depletedAtMonth = (yr - 1) * 12 + m
          balance = 0
        } else {
          withdrawn += monthlyWithdrawal
        }
      }
      data.push({
        year: `Y${yr}`,
        balance: Math.round(balance),
        withdrawn: Math.round(withdrawn),
      })
    }

    return {
      finalBalance: Math.round(balance),
      totalWithdrawn: Math.round(withdrawn),
      depletedYears: depletedAtMonth ? (depletedAtMonth / 12).toFixed(1) : null,
      data,
    }
  }, [corpus, monthlyWithdrawal, swpRate, swpYears])

  const waMessage =
    mode === "sip"
      ? `Hi! I planned a SIP on lifecovernow.in:\n• Monthly SIP: ${formatINR(monthlySip)}\n• Expected Return: ${sipRate}% p.a. for ${sipYears} yrs\n• Projected Corpus: ${formatINR(sipResult.totalValue)}\nI'd like to discuss the right Mutual Funds / SIP plan.`
      : `Hi! I planned an SWP on lifecovernow.in:\n• Starting Corpus: ${formatINR(corpus)}\n• Monthly Income: ${formatINR(monthlyWithdrawal)}\n• Expected Return: ${swpRate}% p.a. for ${swpYears} yrs\nI'd like guidance on building a monthly income strategy.`

  return (
    <Card className="border-2 border-sky-200/80 shadow-xl bg-background overflow-hidden">
      <div className="bg-gradient-to-r from-sky-900 via-blue-900 to-slate-900 text-white p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              {mode === "sip" ? (
                <TrendingUp className="w-5 h-5 text-sky-300" />
              ) : (
                <Wallet className="w-5 h-5 text-cyan-300" />
              )}
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold">
                {mode === "sip" ? "SIP Wealth Growth Calculator" : "SWP Monthly Income Calculator"}
              </h3>
              <p className="text-xs md:text-sm text-sky-100/90 mt-0.5">
                {mode === "sip"
                  ? "See how consistent monthly investing compounds into long-term wealth."
                  : "Plan predictable monthly cashflow while keeping your corpus invested."}
              </p>
            </div>
          </div>

          <div className="inline-flex bg-white/10 p-1 rounded-xl self-start md:self-auto">
            <button
              type="button"
              onClick={() => setMode("sip")}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                mode === "sip" ? "bg-white text-slate-900 shadow-sm" : "text-sky-100 hover:text-white"
              }`}
            >
              SIP Growth
            </button>
            <button
              type="button"
              onClick={() => setMode("swp")}
              className={`px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                mode === "swp" ? "bg-white text-slate-900 shadow-sm" : "text-sky-100 hover:text-white"
              }`}
            >
              SWP Income
            </button>
          </div>
        </div>
      </div>

      <CardContent className="p-6 md:p-8">
        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Controls + Chart */}
          <div className="lg:col-span-7 space-y-6">
            {mode === "sip" ? (
              <div className="space-y-5">
                <SliderField
                  label="Monthly SIP Amount"
                  valueLabel={formatINR(monthlySip)}
                  min={1000}
                  max={100000}
                  step={1000}
                  value={monthlySip}
                  onChange={setMonthlySip}
                />
                <SliderField
                  label="Expected Annual Return"
                  valueLabel={`${sipRate}% p.a.`}
                  min={6}
                  max={18}
                  step={0.5}
                  value={sipRate}
                  onChange={setSipRate}
                />
                <SliderField
                  label="Investment Horizon"
                  valueLabel={`${sipYears} Years`}
                  min={3}
                  max={30}
                  step={1}
                  value={sipYears}
                  onChange={setSipYears}
                />
              </div>
            ) : (
              <div className="space-y-5">
                <SliderField
                  label="Starting Investment Corpus"
                  valueLabel={formatINR(corpus)}
                  min={500000}
                  max={25000000}
                  step={250000}
                  value={corpus}
                  onChange={setCorpus}
                />
                <SliderField
                  label="Monthly Withdrawal (SWP)"
                  valueLabel={formatINR(monthlyWithdrawal)}
                  min={5000}
                  max={200000}
                  step={2500}
                  value={monthlyWithdrawal}
                  onChange={setMonthlyWithdrawal}
                />
                <div className="grid sm:grid-cols-2 gap-5">
                  <SliderField
                    label="Expected Return"
                    valueLabel={`${swpRate}% p.a.`}
                    min={5}
                    max={14}
                    step={0.5}
                    value={swpRate}
                    onChange={setSwpRate}
                  />
                  <SliderField
                    label="Withdrawal Period"
                    valueLabel={`${swpYears} Years`}
                    min={5}
                    max={30}
                    step={1}
                    value={swpYears}
                    onChange={setSwpYears}
                  />
                </div>
              </div>
            )}

            {/* Chart */}
            <div className="h-52 w-full rounded-xl border bg-slate-50/60 p-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mode === "sip" ? sipResult.data : swpResult.data}>
                  <defs>
                    <linearGradient id="wealthFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="investedFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    stroke="#64748b"
                    width={62}
                    tickFormatter={(v) => formatINR(Number(v)).replace("₹", "")}
                  />
                  <Tooltip formatter={(v: number) => formatINR(v)} />
                  {mode === "sip" ? (
                    <>
                      <Area type="monotone" dataKey="value" name="Projected Value" stroke="#0284c7" strokeWidth={2.5} fill="url(#wealthFill)" />
                      <Area type="monotone" dataKey="invested" name="Total Invested" stroke="#10b981" strokeWidth={2} fill="url(#investedFill)" />
                    </>
                  ) : (
                    <>
                      <Area type="monotone" dataKey="balance" name="Remaining Corpus" stroke="#0284c7" strokeWidth={2.5} fill="url(#wealthFill)" />
                      <Area type="monotone" dataKey="withdrawn" name="Total Withdrawn" stroke="#10b981" strokeWidth={2} fill="url(#investedFill)" />
                    </>
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Summary Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 border-2 border-sky-200/80 p-5 md:p-6 space-y-5">
            {mode === "sip" ? (
              <>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Projected Corpus ({sipYears} yrs)</p>
                  <p className="text-4xl font-extrabold text-slate-900 mt-1">{formatINR(sipResult.totalValue)}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/90 border p-3">
                    <p className="text-[11px] text-muted-foreground">Total Invested</p>
                    <p className="text-lg font-bold text-slate-900">{formatINR(sipResult.totalInvested)}</p>
                  </div>
                  <div className="rounded-xl bg-white/90 border p-3">
                    <p className="text-[11px] text-muted-foreground">Est. Wealth Gain</p>
                    <p className="text-lg font-bold text-emerald-700">{formatINR(sipResult.estReturns)}</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    Remaining After {swpYears} yrs
                  </p>
                  <p className="text-4xl font-extrabold text-slate-900 mt-1">{formatINR(swpResult.finalBalance)}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/90 border p-3">
                    <p className="text-[11px] text-muted-foreground">Total Withdrawn</p>
                    <p className="text-lg font-bold text-emerald-700">{formatINR(swpResult.totalWithdrawn)}</p>
                  </div>
                  <div className="rounded-xl bg-white/90 border p-3">
                    <p className="text-[11px] text-muted-foreground">Corpus Status</p>
                    <p className="text-sm font-bold text-primary">
                      {swpResult.depletedYears ? `Lasts ~${swpResult.depletedYears} yrs` : `Lasts ${swpYears}+ yrs`}
                    </p>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2.5 pt-1">
              <ScheduleCallButton
                size="lg"
                className="w-full shadow-md"
                label={mode === "sip" ? "Book SIP Planning Call" : "Book SWP Income Call"}
                defaultInterest={mode === "sip" ? "sip" : "swp"}
                prefillNote={
                  mode === "sip"
                    ? `SIP Goal: ${formatINR(monthlySip)}/mo at ${sipRate}% for ${sipYears} yrs → ${formatINR(sipResult.totalValue)}`
                    : `SWP Goal: ${formatINR(corpus)} corpus, ${formatINR(monthlyWithdrawal)}/mo for ${swpYears} yrs`
                }
              />
              <WhatsAppButton
                variant="outline"
                size="lg"
                className="w-full bg-white hover:bg-emerald-50 hover:text-emerald-800"
                message={waMessage}
                label="Discuss Plan on WhatsApp"
              />
            </div>

            <Link
              href="/investments"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Explore Mutual Funds, PMS, SWP & Bonds <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Mutual fund & market investments are subject to market risks. Returns shown are illustrative only, not guaranteed.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function SliderField({
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string
  valueLabel: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-semibold">{label}</Label>
        <Badge variant="secondary" className="font-bold text-sky-800">
          {valueLabel}
        </Badge>
      </div>
      <Slider min={min} max={max} step={step} value={[value]} onValueChange={([v]) => onChange(v)} />
    </div>
  )
}
