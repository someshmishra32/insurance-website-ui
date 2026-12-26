"use client"

import { useState } from "react"
import { Shield, Heart, Users, MapPin, Calculator, TrendingUp, AlertCircle, PiggyBank, Target, Activity } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { EnhancedCalculator } from "@/components/enhanced-calculator"
import { PremiumCalculatorWidget } from "@/components/premium-calculator-widget"
import { SipSwpCalculator } from "@/components/sip-swp-calculator"

export function CalculatorPageClient() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F8FC] via-white to-[#FFF7EC]/40">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0B2A55] via-[#174F97] to-[#2B82C5] text-white py-14 md:py-20 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="flex-1 min-w-0 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white mb-5">
                <Calculator className="h-4 w-4 text-[#FFB347]" />
                Free Interactive Financial Tools
              </div>
              <h1 className="mb-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-balance leading-tight">
                Smart Insurance, <span className="text-[#FFB347]">SIP &amp; Wealth</span> Calculators
              </h1>
              <p className="text-base md:text-lg text-sky-100/90 text-pretty mb-7 leading-relaxed max-w-xl">
                Estimate Term, Health &amp; Motor premiums, calculate coverage needs, plan SIP/SWP cashflows, and map your retirement corpus — all in one place.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold shadow-md cursor-pointer"
                  onClick={() => document.getElementById("calculator-tabs")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Start Calculator
                </Button>
                <ScheduleCallButton
                  size="lg"
                  variant="outline"
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
                />
              </div>
            </div>
            <div className="w-full lg:w-[440px] shrink-0">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-white/10">
                <img
                  src="/images/life_insurance_calculator.png"
                  alt="Life Insurance Calculator"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#F57C00] via-[#FFB347] to-[#4FA9D9]" />
      </section>

      {/* Calculator Section */}
      <section className="py-12 md:py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <Tabs id="calculator-tabs" defaultValue="premium" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 h-auto gap-1.5 p-1.5 bg-white border border-[#4FA9D9]/30 rounded-2xl shadow-xs">
                <TabsTrigger value="premium" className="py-2.5 text-xs sm:text-sm font-semibold rounded-xl data-[state=active]:bg-[#1E5FAF] data-[state=active]:text-white">Premium Estimator</TabsTrigger>
                <TabsTrigger value="insurance" className="py-2.5 text-xs sm:text-sm font-semibold rounded-xl data-[state=active]:bg-[#1E5FAF] data-[state=active]:text-white">Life Coverage</TabsTrigger>
                <TabsTrigger value="health" className="py-2.5 text-xs sm:text-sm font-semibold rounded-xl data-[state=active]:bg-[#1E5FAF] data-[state=active]:text-white">Health Coverage</TabsTrigger>
                <TabsTrigger value="sip-swp" className="py-2.5 text-xs sm:text-sm font-semibold rounded-xl data-[state=active]:bg-[#F57C00] data-[state=active]:text-white">SIP &amp; SWP</TabsTrigger>
                <TabsTrigger value="enhanced" className="py-2.5 text-xs sm:text-sm font-semibold rounded-xl data-[state=active]:bg-[#1E5FAF] data-[state=active]:text-white">Smart Pension</TabsTrigger>
              </TabsList>

              <TabsContent value="premium">
                <PremiumCalculatorWidget />
              </TabsContent>

              <TabsContent value="insurance">
                <TermInsuranceCalculator />
              </TabsContent>

              <TabsContent value="health">
                <HealthInsuranceCalculator />
              </TabsContent>

              <TabsContent value="sip-swp">
                <SipSwpCalculator />
              </TabsContent>

              <TabsContent value="enhanced">
                <EnhancedCalculator />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-[#F0F8FC] border-t border-[#4FA9D9]/25 py-14">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-center text-2xl sm:text-3xl font-extrabold text-[#123E78]">Why Use Our Calculators?</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-[#4FA9D9]/30 bg-white hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F4FC]">
                    <TrendingUp className="h-5 w-5 text-[#1E5FAF]" />
                  </div>
                  <CardTitle className="text-lg text-[#123E78]">Personalized Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Get coverage and corpus recommendations tailored to your income, family size, and financial obligations.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-[#FFB347]/40 bg-white hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF7EC]">
                    <Shield className="h-5 w-5 text-[#F57C00]" />
                  </div>
                  <CardTitle className="text-lg text-[#123E78]">Compliance-Safe</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Provides clear illustrative ranges, not forced sales quotes. Review options transparently before deciding.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-[#4FA9D9]/30 bg-white hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F4FC]">
                    <Users className="h-5 w-5 text-[#1E5FAF]" />
                  </div>
                  <CardTitle className="text-lg text-[#123E78]">Advisory Desk Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Book a Face-to-Face review in Mumbai, Thane, Palghar, Navi Mumbai, or Pune — or Online across India.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function TermInsuranceCalculator() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Term Life Insurance Calculator
        </CardTitle>
        <CardDescription>Calculate your ideal term life insurance coverage</CardDescription>
      </CardHeader>
      <CardContent>
        <TermInsuranceForm />
      </CardContent>
    </Card>
  )
}

function HealthInsuranceCalculator() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5" />
          Health Insurance Calculator
        </CardTitle>
        <CardDescription>Calculate your recommended health insurance coverage</CardDescription>
      </CardHeader>
      <CardContent>
        <HealthInsuranceForm />
      </CardContent>
    </Card>
  )
}

function TermInsuranceForm() {
  const [formData, setFormData] = useState({
    annualIncome: "",
    age: "",
    dependents: "",
    liabilities: "",
    existingCover: "",
    spouseIncome: "",
  })
  const [result, setResult] = useState<{ min: number; max: number } | null>(null)

  const calculateCoverage = () => {
    const income = Number.parseFloat(formData.annualIncome) || 0
    const liabilities = Number.parseFloat(formData.liabilities) || 0
    const existing = Number.parseFloat(formData.existingCover) || 0
    const spouse = Number.parseFloat(formData.spouseIncome) || 0
    const deps = Number.parseInt(formData.dependents) || 0

    // Formula: 10-15x annual income + liabilities - existing cover
    // Adjust for spouse income (reduce if spouse earns)
    const incomeMultiplier = spouse > income * 0.5 ? 12 : 15
    const minCoverage = Math.max(income * 10 + liabilities - existing, 0)
    const maxCoverage = Math.max(income * incomeMultiplier + liabilities - existing, 0)

    setResult({
      min: Math.round(minCoverage / 100000) * 100000, // Round to lakhs
      max: Math.round(maxCoverage / 100000) * 100000,
    })
  }

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault()
        calculateCoverage()
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="annual-income">Annual Income (₹)</Label>
          <Input
            type="number"
            id="annual-income"
            placeholder="1500000"
            value={formData.annualIncome}
            onChange={(e) => setFormData({ ...formData, annualIncome: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="age">Your Age</Label>
          <Input
            type="number"
            id="age"
            placeholder="35"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dependents">Number of Dependents</Label>
          <Select value={formData.dependents} onValueChange={(val) => setFormData({ ...formData, dependents: val })}>
            <SelectTrigger id="dependents">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">0</SelectItem>
              <SelectItem value="1">1</SelectItem>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="liabilities">Total Liabilities (₹)</Label>
          <Input
            type="number"
            id="liabilities"
            placeholder="5000000"
            value={formData.liabilities}
            onChange={(e) => setFormData({ ...formData, liabilities: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">Home loan, car loan, etc.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="existing-cover">Existing Life Cover (₹)</Label>
          <Input
            type="number"
            id="existing-cover"
            placeholder="0"
            value={formData.existingCover}
            onChange={(e) => setFormData({ ...formData, existingCover: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="spouse-income">Spouse Annual Income (₹)</Label>
          <Input
            type="number"
            id="spouse-income"
            placeholder="0"
            value={formData.spouseIncome}
            onChange={(e) => setFormData({ ...formData, spouseIncome: e.target.value })}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          Calculate Coverage
        </Button>
        <ScheduleCallButton />
      </div>

      {result && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="mb-2 text-sm text-muted-foreground">Your Recommended Coverage Range</p>
              <p className="text-3xl font-bold text-primary">
                ₹{(result.min / 10000000).toFixed(1)} Cr - ₹{(result.max / 10000000).toFixed(1)} Cr
              </p>
              <div className="mt-4 space-y-2 text-left text-sm">
                <p className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Based on 10-15x annual income + liabilities - existing cover</span>
                </p>
                <p className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>This is a guideline. Consult an expert for personalized advice</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </form>
  )
}

function HealthInsuranceForm() {
  const [formData, setFormData] = useState({
    familySize: "",
    city: "",
    oldestAge: "",
    preExisting: "",
    existingHealth: "",
  })
  const [result, setResult] = useState<{ min: number; max: number } | null>(null)

  const calculateCoverage = () => {
    const familyCount = Number.parseInt(formData.familySize) || 1
    const age = Number.parseInt(formData.oldestAge) || 35
    const existing = Number.parseFloat(formData.existingHealth) || 0

    // Base coverage by city tier
    let baseCoverage = 500000 // Tier 2/3
    if (formData.city === "metro") baseCoverage = 1000000
    else if (formData.city === "tier1") baseCoverage = 750000

    // Adjust for family size
    const familyMultiplier = familyCount <= 2 ? 1 : 1.5

    // Adjust for age
    const ageMultiplier = age > 60 ? 1.5 : age > 45 ? 1.3 : 1

    const minCoverage = Math.max(baseCoverage * familyMultiplier * ageMultiplier - existing, 0)
    const maxCoverage = Math.max(baseCoverage * 1.5 * familyMultiplier * ageMultiplier - existing, 0)

    setResult({
      min: Math.round(minCoverage / 100000) * 100000,
      max: Math.round(maxCoverage / 100000) * 100000,
    })
  }

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault()
        calculateCoverage()
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="family-size">Family Size</Label>
          <Select value={formData.familySize} onValueChange={(val) => setFormData({ ...formData, familySize: val })}>
            <SelectTrigger id="family-size">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Individual</SelectItem>
              <SelectItem value="2">Self + Spouse</SelectItem>
              <SelectItem value="3">Self + Spouse + 1 Child</SelectItem>
              <SelectItem value="4">Self + Spouse + 2 Children</SelectItem>
              <SelectItem value="5">Family Floater (5+)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">City Tier</Label>
          <Select value={formData.city} onValueChange={(val) => setFormData({ ...formData, city: val })}>
            <SelectTrigger id="city">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="metro">Metro (Mumbai, Delhi, Bangalore)</SelectItem>
              <SelectItem value="tier1">Tier 1 Cities</SelectItem>
              <SelectItem value="tier2">Tier 2/3 Cities</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="oldest-age">Oldest Member Age</Label>
          <Input
            type="number"
            id="oldest-age"
            placeholder="60"
            value={formData.oldestAge}
            onChange={(e) => setFormData({ ...formData, oldestAge: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pre-existing">Pre-existing Conditions?</Label>
          <Select value={formData.preExisting} onValueChange={(val) => setFormData({ ...formData, preExisting: val })}>
            <SelectTrigger id="pre-existing">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="no">No</SelectItem>
              <SelectItem value="yes">Yes</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="existing-health">Existing Health Cover (₹)</Label>
          <Input
            type="number"
            id="existing-health"
            placeholder="0"
            value={formData.existingHealth}
            onChange={(e) => setFormData({ ...formData, existingHealth: e.target.value })}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <Button type="submit" className="flex-1">
          Calculate Coverage
        </Button>
        <ScheduleCallButton />
      </div>

      {result && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="mb-2 text-sm text-muted-foreground">Your Recommended Coverage Range</p>
              <p className="text-3xl font-bold text-primary">
                ₹{(result.min / 100000).toFixed(0)} L - ₹{(result.max / 100000).toFixed(0)} L
              </p>
              <div className="mt-4 space-y-2 text-left text-sm">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Based on city tier, family size, and age profile</span>
                </p>
                <p className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Metro cities need higher cover due to hospital costs</span>
                </p>
                <p className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>Consider super top-up for cost-effective high coverage</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </form>
  )
}
