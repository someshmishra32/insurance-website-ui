"use client"

import type React from "react"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { CheckCircle2, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { trackConversionEvent, getUTMParams } from "@/lib/analytics"
import { WhatsAppButton } from "./whatsapp-button"
import { LEAD_INTEREST_OPTIONS, getWhatsAppUrl } from "@/lib/site-config"

interface LeadCaptureFormProps {
  defaultInterest?: string
  prefillNote?: string
  onSuccess?: () => void
}

export function LeadCaptureForm({ defaultInterest, prefillNote, onSuccess }: LeadCaptureFormProps = {}) {
  const pathname = usePathname()
  const [step, setStep] = useState<"select" | "form">(defaultInterest ? "form" : "select")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    insuranceType: defaultInterest || "",
    preferredDateTime: "",
    specificNeeds: prefillNote || "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const selectedLabel =
    LEAD_INTEREST_OPTIONS.find((opt) => opt.value === formData.insuranceType)?.label ||
    formData.insuranceType ||
    "Insurance & Wealth Guidance"

  const handleSelect = (type: string) => {
    setFormData((prev) => ({ ...prev, insuranceType: type }))
    setStep("form")
    trackConversionEvent("form_started", type)
  }

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    if (!formData.name.trim()) {
      errors.name = "Name is required"
    } else if (formData.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters long"
    } else if (!/^[a-zA-Z\s.]+$/.test(formData.name.trim())) {
      errors.name = "Name can only contain letters, spaces, and dots"
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!formData.email.trim()) {
      errors.email = "Email is required"
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address"
    }

    const cleanPhone = formData.phone.replace(/[^0-9]/g, "")
    const normalized = cleanPhone.length === 12 && cleanPhone.startsWith("91") ? cleanPhone.slice(2) : cleanPhone
    if (!formData.phone.trim()) {
      errors.phone = "Mobile number is required"
    } else if (!/^[6-9]\d{9}$/.test(normalized)) {
      errors.phone = "Enter a valid 10-digit Indian mobile number"
    }

    if (!formData.preferredDateTime.trim()) {
      errors.preferredDateTime = "Preferred date and time is required"
    } else if (new Date(formData.preferredDateTime) <= new Date()) {
      errors.preferredDateTime = "Please select a future date and time"
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const buildWhatsAppSummary = () => {
    const parts = [
      `Hi! I'd like to book a consultation via lifecovernow.in.`,
      `• Topic: ${selectedLabel}`,
      formData.name ? `• Name: ${formData.name}` : "",
      formData.phone ? `• Phone: ${formData.phone}` : "",
      formData.email ? `• Email: ${formData.email}` : "",
      formData.preferredDateTime ? `• Preferred Slot: ${formData.preferredDateTime.replace("T", " ")}` : "",
      formData.specificNeeds ? `• Notes: ${formData.specificNeeds}` : "",
    ].filter(Boolean)
    return parts.join("\n")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          insuranceType: formData.insuranceType || "not_sure",
          preferredDateTime: formData.preferredDateTime,
          specificNeeds: formData.specificNeeds,
          sourcePage: pathname,
          utm: getUTMParams(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 400 && data.fieldErrors) {
          setFieldErrors(data.fieldErrors)
          throw new Error(data.error || "Please check the form for errors")
        }
        throw new Error(data.error || "Online booking could not reach the server. You can confirm instantly on WhatsApp below.")
      }

      trackConversionEvent("form_submitted", formData.insuranceType, 1, data.leadId)
      setSuccess(true)
      if (onSuccess) {
        setTimeout(() => {
          onSuccess()
        }, 2500)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please confirm via WhatsApp Business.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (success) {
    return (
      <Card className="max-w-2xl mx-auto bg-background shadow-lg border-emerald-200">
        <CardContent className="p-6 md:p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="text-2xl font-bold mb-2 text-foreground">Appointment Requested!</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Thank you, {formData.name || "there"}. Our advisor will contact you shortly regarding <strong>{selectedLabel}</strong>.
          </p>
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs text-muted-foreground">Want instant confirmation on WhatsApp Business?</p>
            <WhatsAppButton variant="default" className="bg-[#25D366] hover:bg-[#1ebe5a] text-white" message={buildWhatsAppSummary()} label="Confirm on WhatsApp" />
          </div>
        </CardContent>
      </Card>
    )
  }

  const insuranceOpts = [
    { value: "term_life", label: "Term / Life Insurance" },
    { value: "health", label: "Health / Family Floater" },
    { value: "motor", label: "Motor (Car / Bike)" },
    { value: "policy_audit", label: "Free Policy Health Audit" },
  ]

  const wealthOpts = [
    { value: "sip", label: "SIP Planning" },
    { value: "mutual_funds", label: "Mutual Funds" },
    { value: "pms", label: "PMS Mandates" },
    { value: "swp", label: "SWP Monthly Income" },
    { value: "bonds", label: "Bonds & Fixed Income" },
    { value: "wealth_management", label: "Wealth Management" },
  ]

  return (
    <Card className="max-w-2xl mx-auto bg-background shadow-xl border-2 border-primary/10">
      <CardContent className="p-6 md:p-7">
        {step === "select" ? (
          <>
            <div className="text-center mb-5">
              <h3 className="text-xl md:text-2xl font-bold mb-1.5 text-foreground">Book Free Advisory Session</h3>
              <p className="text-sm text-muted-foreground">Choose what you'd like help with today</p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-2">Insurance Protection</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {insuranceOpts.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleSelect(option.value)}
                      className="p-3 border-2 rounded-xl hover:border-primary hover:bg-primary/5 transition-all text-left text-xs sm:text-sm font-semibold text-foreground cursor-pointer"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">Investments & Wealth</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {wealthOpts.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleSelect(option.value)}
                      className="p-3 border-2 rounded-xl hover:border-emerald-600 hover:bg-emerald-50 transition-all text-left text-xs sm:text-sm font-semibold text-foreground cursor-pointer"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelect("not_sure")}
                className="w-full p-3 border-2 border-dashed rounded-xl hover:border-primary hover:bg-primary/5 transition-all text-center text-sm font-medium text-muted-foreground hover:text-primary cursor-pointer"
              >
                Not sure yet — I need overall guidance
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center mb-5">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{selectedLabel}</p>
              <h3 className="text-xl md:text-2xl font-bold mb-1 text-foreground">Confirm Your Slot</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                We'll call or WhatsApp you at your preferred time — no sales pressure.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="lead-name">Full Name *</Label>
                  <Input
                    id="lead-name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value })
                      if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={fieldErrors.name ? "border-destructive" : ""}
                  />
                  {fieldErrors.name && <p className="text-xs text-destructive">{fieldErrors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lead-phone">Mobile Number *</Label>
                  <Input
                    id="lead-phone"
                    type="tel"
                    placeholder="70211 55995"
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9+\s-]/g, "")
                      setFormData({ ...formData, phone: value })
                      if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={fieldErrors.phone ? "border-destructive" : ""}
                    maxLength={15}
                  />
                  {fieldErrors.phone && <p className="text-xs text-destructive">{fieldErrors.phone}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="lead-email">Email Address *</Label>
                  <Input
                    id="lead-email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value })
                      if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={fieldErrors.email ? "border-destructive" : ""}
                  />
                  {fieldErrors.email && <p className="text-xs text-destructive">{fieldErrors.email}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lead-datetime">Preferred Date & Time *</Label>
                  <Input
                    id="lead-datetime"
                    type="datetime-local"
                    value={formData.preferredDateTime}
                    onChange={(e) => {
                      setFormData({ ...formData, preferredDateTime: e.target.value })
                      if (fieldErrors.preferredDateTime) setFieldErrors({ ...fieldErrors, preferredDateTime: "" })
                    }}
                    required
                    disabled={isSubmitting}
                    className={fieldErrors.preferredDateTime ? "border-destructive" : ""}
                  />
                  {fieldErrors.preferredDateTime && <p className="text-xs text-destructive">{fieldErrors.preferredDateTime}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="lead-needs">Questions / Calculator Notes (Optional)</Label>
                <Input
                  id="lead-needs"
                  placeholder="Share your goal, policy name, or estimate"
                  value={formData.specificNeeds}
                  onChange={(e) => setFormData({ ...formData, specificNeeds: e.target.value })}
                  disabled={isSubmitting}
                />
              </div>

              {error && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs sm:text-sm text-amber-900 space-y-2">
                  <p>{error}</p>
                  <a
                    href={getWhatsAppUrl(buildWhatsAppSummary())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send these details on WhatsApp Business instead →
                  </a>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <Button type="button" variant="outline" onClick={() => setStep("select")} disabled={isSubmitting}>
                  Change Topic
                </Button>
                <Button type="submit" className="flex-1" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Booking..." : "Book Free Appointment"}
                </Button>
              </div>

              <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
                By submitting, you agree to be contacted by Life Cover Now (Bajaj Capital associate) for advisory services.
              </p>
            </form>
          </>
        )}
      </CardContent>
    </Card>
  )
}
