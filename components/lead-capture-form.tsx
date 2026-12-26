"use client"

import type React from "react"
import { useEffect, useMemo, useState } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarClock,
  CalendarPlus,
  Car,
  Check,
  CheckCircle2,
  Compass,
  HeartPulse,
  HelpCircle,
  Landmark,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  Shield,
  Sparkles,
  TrendingUp,
  User,
  Video,
  Wallet,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { trackConversionEvent, getUTMParams } from "@/lib/analytics"
import { WhatsAppButton } from "./whatsapp-button"
import { LEAD_INTEREST_OPTIONS, SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

interface LeadCaptureFormProps {
  defaultInterest?: string
  prefillNote?: string
  onSuccess?: () => void
  compact?: boolean
  inModal?: boolean
}

const INSURANCE_OPTIONS = [
  { value: "term_life", label: "Term / Life", sub: "Pure family protection", icon: Shield },
  { value: "health", label: "Health Plan", sub: "Individual & family cover", icon: HeartPulse },
  { value: "motor", label: "Motor Cover", sub: "Car, EV & two-wheeler", icon: Car },
  { value: "policy_audit", label: "Policy Audit", sub: "Free health check", icon: Activity },
]

const WEALTH_OPTIONS = [
  { value: "sip", label: "SIP Planning", sub: "Goal-based monthly", icon: TrendingUp },
  { value: "mutual_funds", label: "Mutual Funds", sub: "Diversified growth", icon: Layers },
  { value: "pms", label: "PMS Mandates", sub: "HNI portfolios", icon: Briefcase },
  { value: "swp", label: "SWP Income", sub: "Monthly cashflow", icon: Wallet },
  { value: "bonds", label: "Bonds / FD", sub: "Fixed income yields", icon: Landmark },
  { value: "wealth_management", label: "Wealth Review", sub: "360° planning", icon: Compass },
]

const WEEKDAY_SLOTS = [
  { value: "10:00", label: "10:00 AM" },
  { value: "11:30", label: "11:30 AM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:30", label: "2:30 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:30", label: "5:30 PM" },
  { value: "18:30", label: "6:30 PM" },
]

const SATURDAY_SLOTS = [
  { value: "10:00", label: "10:00 AM" },
  { value: "11:30", label: "11:30 AM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:30", label: "2:30 PM" },
  { value: "15:30", label: "3:30 PM" },
]

function getUpcomingWorkingDays(count = 6) {
  const days: { dateStr: string; dayLabel: string; dateLabel: string; isSaturday: boolean; isToday: boolean }[] = []
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)

  while (days.length < count) {
    const dow = cursor.getDay()
    if (dow !== 0) {
      // Skip Sundays
      const yyyy = cursor.getFullYear()
      const mm = String(cursor.getMonth() + 1).padStart(2, "0")
      const dd = String(cursor.getDate()).padStart(2, "0")
      const isToday = days.length === 0 && cursor.toDateString() === new Date().toDateString()
      days.push({
        dateStr: `${yyyy}-${mm}-${dd}`,
        dayLabel: isToday ? "Today" : cursor.toLocaleDateString("en-IN", { weekday: "short" }),
        dateLabel: cursor.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        isSaturday: dow === 6,
        isToday,
      })
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

function buildGoogleCalendarUrl(dateTimeLocal: string, servicesLabel: string, notes: string) {
  if (!dateTimeLocal) return ""
  const start = new Date(dateTimeLocal)
  if (isNaN(start.getTime())) return ""
  const end = new Date(start.getTime() + 30 * 60 * 1000)
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
  const title = encodeURIComponent(`Life Cover Now Consultation — ${servicesLabel}`)
  const details = encodeURIComponent(
    `1-on-1 Advisory Call with ${SITE_CONFIG.advisorName} (${SITE_CONFIG.partnerAffiliation} Associate).\nServices: ${servicesLabel}\nPhone/WhatsApp: ${SITE_CONFIG.phoneDisplay}${notes ? `\nNotes: ${notes}` : ""}`
  )
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(start)}/${fmt(end)}&details=${details}`
}

const getOptionLabel = (value: string) =>
  LEAD_INTEREST_OPTIONS.find((opt) => opt.value === value)?.label || value

const isWealthValue = (value: string) => WEALTH_OPTIONS.some((w) => w.value === value)

export function LeadCaptureForm({
  defaultInterest,
  prefillNote,
  onSuccess,
  compact = false,
  inModal = false,
}: LeadCaptureFormProps = {}) {
  const pathname = usePathname()
  const initialServices = defaultInterest ? [defaultInterest] : []
  const [step, setStep] = useState<"select" | "form">(defaultInterest ? "form" : "select")
  const [selectedServices, setSelectedServices] = useState<string[]>(initialServices)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDateTime: "",
    specificNeeds: prefillNote || "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errorCode, setErrorCode] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const workingDays = useMemo(() => getUpcomingWorkingDays(6), [])
  const [selectedDay, setSelectedDay] = useState<string>(() => workingDays[0]?.dateStr || "")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [meetingMode, setMeetingMode] = useState<"in_person" | "video" | "phone">("phone")
  const [selectedCity, setSelectedCity] = useState<string>("Mumbai")
  const [customCity, setCustomCity] = useState<string>("")

  // Pre-select services from ?topic= or ?topics= query params (e.g. /book?topics=term_life,health,sip)
  useEffect(() => {
    if (defaultInterest || typeof window === "undefined") return
    const params = new URLSearchParams(window.location.search)
    const topicsParam = params.get("topics")
    const topicParam = params.get("topic")
    const raw = topicsParam
      ? topicsParam.split(",").map((t) => t.trim())
      : topicParam
        ? [topicParam.trim()]
        : []
    const valid = raw.filter((t) => LEAD_INTEREST_OPTIONS.some((o) => o.value === t))
    if (valid.length > 0) {
      setSelectedServices(Array.from(new Set(valid)))
    }
  }, [defaultInterest])

  const availableSlots = useMemo(() => {
    const dayInfo = workingDays.find((d) => d.dateStr === selectedDay)
    const baseSlots = dayInfo?.isSaturday ? SATURDAY_SLOTS : WEEKDAY_SLOTS
    const now = new Date()
    return baseSlots.filter((slot) => {
      if (!selectedDay) return true
      const candidate = new Date(`${selectedDay}T${slot.value}`)
      return candidate.getTime() > now.getTime() + 15 * 60 * 1000
    })
  }, [workingDays, selectedDay])

  const handleSlotPick = (dayStr: string, timeStr: string) => {
    setSelectedDay(dayStr)
    setSelectedTime(timeStr)
    setFormData((prev) => ({
      ...prev,
      preferredDateTime: dayStr && timeStr ? `${dayStr}T${timeStr}` : "",
    }))
    if (dayStr && timeStr && fieldErrors.preferredDateTime) {
      setFieldErrors((prev) => ({ ...prev, preferredDateTime: "" }))
    }
  }

  const selectedLabels = selectedServices.map(getOptionLabel)
  const summaryServicesText = selectedLabels.length > 0 ? selectedLabels.join(", ") : "Insurance & Wealth Guidance"

  const toggleService = (value: string) => {
    setError(null)
    setErrorCode(null)
    setSelectedServices((prev) => {
      // If toggling "not_sure", clear specific picks (or toggle it off)
      if (value === "not_sure") {
        return prev.includes("not_sure") ? [] : ["not_sure"]
      }
      // Remove "not_sure" if user picks a specific service
      const withoutNotSure = prev.filter((item) => item !== "not_sure")
      if (withoutNotSure.includes(value)) {
        return withoutNotSure.filter((item) => item !== value)
      }
      return [...withoutNotSure, value]
    })
  }

  const removeServiceChip = (value: string) => {
    setSelectedServices((prev) => {
      const next = prev.filter((item) => item !== value)
      if (next.length === 0) {
        setStep("select")
      }
      return next
    })
  }

  const handleContinueToForm = () => {
    if (selectedServices.length === 0) {
      setError("Please select at least one service to continue.")
      return
    }
    setError(null)
    setErrorCode(null)
    setStep("form")
    trackConversionEvent("form_started", selectedServices.join(", "))
  }

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    if (!formData.name.trim()) {
      errors.name = "Please enter your full name"
    } else if (formData.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters"
    } else if (!/^[a-zA-Z\s.]+$/.test(formData.name.trim())) {
      errors.name = "Letters, spaces, and dots only"
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!formData.email.trim()) {
      errors.email = "Email address is required"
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
      errors.preferredDateTime = "Choose your preferred date & time"
    } else if (new Date(formData.preferredDateTime) <= new Date()) {
      errors.preferredDateTime = "Please pick a future date & time"
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const meetingSummary =
    meetingMode === "in_person"
      ? `Face-to-Face Meeting (${selectedCity})`
      : meetingMode === "video"
        ? `Online Video Call${customCity.trim() ? ` (${customCity.trim()})` : " (All India)"}`
        : `Telephonic Call${customCity.trim() ? ` (${customCity.trim()})` : " (All India)"}`

  const buildWhatsAppSummary = () => {
    const parts = [
      `Hi! I'd like to book a consultation via lifecovernow.in.`,
      `• Services: ${summaryServicesText}`,
      `• Mode: ${meetingSummary}`,
      formData.name ? `• Name: ${formData.name}` : "",
      formData.phone ? `• Phone: +91 ${formData.phone.replace(/^\+?91\s?/, "")}` : "",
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
    setErrorCode(null)

    try {
      const servicesToSend = selectedServices.length > 0 ? selectedServices : ["not_sure"]
      const combinedNotes = [
        `Mode: ${meetingSummary}`,
        formData.specificNeeds.trim(),
      ]
        .filter(Boolean)
        .join(" | ")

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          insuranceType: servicesToSend.join(", "),
          insuranceTypes: servicesToSend,
          preferredDateTime: formData.preferredDateTime,
          specificNeeds: combinedNotes,
          sourcePage: pathname,
          utm: getUTMParams(),
        }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        if (response.status === 400 && data.fieldErrors) {
          setFieldErrors(data.fieldErrors)
          throw new Error(data.error || "Please check the highlighted fields.")
        }
        setErrorCode(data.code || "SERVER_ERROR")
        throw new Error(
          data.error || "Online booking could not reach the server. Tap below to confirm on WhatsApp Business."
        )
      }

      trackConversionEvent("form_submitted", servicesToSend.join(", "), 1, data.leadId)
      setSuccess(true)
      if (onSuccess) {
        setTimeout(() => {
          onSuccess()
        }, 2500)
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please confirm instantly via WhatsApp Business."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputBaseClass =
    "h-11 bg-[#F8FBFE] border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl transition-all focus-visible:bg-white focus-visible:border-[#1E5FAF] focus-visible:ring-2 focus-visible:ring-[#4FA9D9]/30"

  const stepNumber = success ? 3 : step === "form" ? 2 : 1

  return (
    <Card className="w-full max-w-2xl mx-auto overflow-hidden rounded-2xl border border-[#4FA9D9]/25 bg-white text-left text-slate-900 shadow-[0_18px_50px_-15px_rgba(30,95,175,0.28)] py-0 gap-0">
      {/* Signature Life Cover Now Brand Header */}
      <div
        className={`relative bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#4FA9D9] px-5 pt-5 pb-4 text-white ${
          inModal ? "pr-12" : ""
        }`}
      >
        <div className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#FFB347]/20 blur-2xl" />
        <div className="relative flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
              <img src="/logo.png" alt="Life Cover Now" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold tracking-tight leading-none">
                  Life Cover <span className="text-[#FFB347]">Now</span>
                </span>
                {inModal && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white border border-white/20">
                    <Sparkles className="h-2.5 w-2.5 text-[#FFB347]" />
                    Free
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-sky-100/95">
                {success
                  ? "Your request is received!"
                  : step === "select"
                    ? "Select one or more services to begin"
                    : "Customer Details • Reserve your callback slot"}
              </p>
            </div>
          </div>

          {!inModal && (
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm border border-white/20">
              <Sparkles className="h-3 w-3 text-[#FFB347]" />
              100% Free
            </span>
          )}
        </div>

        {/* Modern Stepper */}
        <div className="relative mt-4 flex items-center gap-2">
          {[
            { num: 1, label: "Services" },
            { num: 2, label: "Your Details" },
            { num: 3, label: "Confirmed" },
          ].map((item, idx) => {
            const done = stepNumber > item.num
            const active = stepNumber === item.num
            return (
              <div key={item.num} className="flex flex-1 items-center gap-2">
                <div className="flex items-center gap-1.5 shrink-0">
                  <div
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold transition-all ${
                      done
                        ? "bg-[#FFB347] text-[#123E78]"
                        : active
                          ? "bg-white text-[#1E5FAF] shadow-sm ring-2 ring-[#FFB347]/70"
                          : "bg-white/20 text-white/80"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : item.num}
                  </div>
                  <span
                    className={`text-[11px] font-semibold whitespace-nowrap ${
                      active || done ? "text-white" : "text-sky-100/70"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                {idx < 2 && (
                  <div className="h-0.5 flex-1 rounded-full bg-white/20 overflow-hidden">
                    <div
                      className={`h-full bg-[#FFB347] transition-all duration-300 ${
                        stepNumber > item.num ? "w-full" : "w-0"
                      }`}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Signature Orange Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#F57C00] via-[#FFB347] to-[#4FA9D9]" />

      {/* Body */}
      <div className={compact ? "p-5" : "p-5 sm:p-6 md:p-7"}>
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="py-4 text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#4FA9D9]/20 to-[#1E5FAF]/15 ring-4 ring-[#4FA9D9]/15">
                <CheckCircle2 className="h-9 w-9 text-[#1E5FAF]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#123E78] mb-1.5">Appointment Requested!</h3>
              <p className="text-sm text-slate-600 mb-5 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-900">{formData.name || "there"}</strong>.{" "}
                {SITE_CONFIG.advisorName} will contact you at your preferred slot.
              </p>

              <div className="mx-auto mb-6 max-w-sm rounded-xl border border-[#4FA9D9]/25 bg-[#F0F8FC] p-3.5 text-left text-xs space-y-2 text-slate-700">
                <div>
                  <span className="text-slate-500 block mb-1">Selected Services:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className="inline-flex items-center rounded-full bg-white border border-[#4FA9D9]/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#123E78]"
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                </div>
                {formData.preferredDateTime && (
                  <div className="flex justify-between gap-2 pt-1 border-t border-[#4FA9D9]/20">
                    <span className="text-slate-500">Slot:</span>
                    <span className="font-semibold text-slate-900">
                      {formData.preferredDateTime.replace("T", " • ")}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Contact:</span>
                  <span className="font-semibold text-slate-900">{formData.phone}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5">
                <WhatsAppButton
                  variant="default"
                  size="lg"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-md"
                  message={buildWhatsAppSummary()}
                  label="Confirm on WhatsApp"
                />
                {formData.preferredDateTime && (
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    asChild
                    className="w-full sm:w-auto border-[#4FA9D9]/50 text-[#1E5FAF] hover:bg-[#F0F8FC]"
                  >
                    <a
                      href={buildGoogleCalendarUrl(
                        formData.preferredDateTime,
                        summaryServicesText,
                        formData.specificNeeds
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <CalendarPlus className="h-4 w-4 mr-1.5" />
                      Add to Calendar
                    </a>
                  </Button>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto text-slate-600 hover:text-[#1E5FAF]"
                  onClick={() => {
                    setSuccess(false)
                    setStep("select")
                    setSelectedServices([])
                    setSelectedTime("")
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      preferredDateTime: "",
                      specificNeeds: "",
                    })
                  }}
                >
                  Book Another
                </Button>
              </div>
            </motion.div>
          ) : step === "select" ? (
            <motion.div
              key="select"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Insurance Protection (Multi-Select) */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#1E5FAF]" />
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E5FAF]">
                      Insurance Protection
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    Multi-select enabled
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {INSURANCE_OPTIONS.map((option) => {
                    const Icon = option.icon
                    const isSelected = selectedServices.includes(option.value)
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(option.value)}
                        className={`relative group flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#1E5FAF] bg-[#E8F4FC] shadow-sm ring-2 ring-[#4FA9D9]/25"
                            : "border-slate-200 bg-[#F8FBFE] hover:-translate-y-0.5 hover:border-[#4FA9D9] hover:bg-[#EBF5FC]"
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#4FA9D9] to-[#1E5FAF] text-white shadow-xs transition-transform ${
                            isSelected ? "scale-105" : "group-hover:scale-105"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 pr-5">
                          <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight truncate">
                            {option.label}
                          </p>
                          <p className="text-[10px] sm:text-[11px] text-slate-500 leading-tight mt-0.5 truncate">
                            {option.sub}
                          </p>
                        </div>
                        <span
                          className={`absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                            isSelected
                              ? "border-[#1E5FAF] bg-[#1E5FAF] text-white scale-100"
                              : "border-slate-300 bg-white text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Investments & Wealth (Multi-Select) */}
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#F57C00]" />
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#D96B00]">
                    Investments & Wealth
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {WEALTH_OPTIONS.map((option) => {
                    const Icon = option.icon
                    const isSelected = selectedServices.includes(option.value)
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(option.value)}
                        className={`relative group flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#F57C00] bg-[#FFF1DC] shadow-sm ring-2 ring-[#FFB347]/35"
                            : "border-slate-200 bg-[#FFFAF4] hover:-translate-y-0.5 hover:border-[#FFB347] hover:bg-[#FFF2E0]"
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#FFB347] to-[#F57C00] text-white shadow-xs transition-transform ${
                            isSelected ? "scale-105" : "group-hover:scale-105"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 pr-5">
                          <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight truncate">
                            {option.label}
                          </p>
                          <p className="text-[10px] sm:text-[11px] text-slate-500 leading-tight mt-0.5 truncate">
                            {option.sub}
                          </p>
                        </div>
                        <span
                          className={`absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                            isSelected
                              ? "border-[#F57C00] bg-[#F57C00] text-white scale-100"
                              : "border-slate-300 bg-white text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* General Guidance */}
              <button
                type="button"
                aria-pressed={selectedServices.includes("not_sure")}
                onClick={() => toggleService("not_sure")}
                className={`group flex w-full items-center justify-between rounded-xl border-2 border-dashed px-4 py-3 text-left transition-all cursor-pointer ${
                  selectedServices.includes("not_sure")
                    ? "border-[#1E5FAF] bg-[#E8F4FC] ring-2 ring-[#4FA9D9]/25"
                    : "border-[#4FA9D9]/50 bg-[#F0F8FC]/60 hover:border-[#1E5FAF] hover:bg-[#EBF5FC]"
                }`}
              >
                <span className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1E5FAF]">
                  <HelpCircle className="h-4 w-4 text-[#F57C00]" />
                  Not sure yet — help me choose what I need
                </span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                    selectedServices.includes("not_sure")
                      ? "border-[#1E5FAF] bg-[#1E5FAF] text-white"
                      : "border-slate-300 bg-white text-transparent"
                  }`}
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
              </button>

              {error && <p className="text-xs font-medium text-red-600 text-center">{error}</p>}

              {/* Continue Bar */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <div className="flex items-center justify-between sm:justify-start gap-3">
                  <span className="text-xs font-semibold text-slate-600">
                    {selectedServices.length === 0 ? (
                      "Tap one or more services above"
                    ) : (
                      <>
                        <strong className="text-[#1E5FAF]">{selectedServices.length}</strong>{" "}
                        {selectedServices.length === 1 ? "service" : "services"} selected
                      </>
                    )}
                  </span>
                  {selectedServices.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedServices([])}
                      className="text-xs font-semibold text-slate-400 hover:text-[#F57C00] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <Button
                  type="button"
                  size="lg"
                  disabled={selectedServices.length === 0}
                  onClick={handleContinueToForm}
                  className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] disabled:opacity-45 text-white font-bold shadow-[0_8px_20px_-6px_rgba(245,124,0,0.45)] cursor-pointer"
                >
                  {selectedServices.length > 1
                    ? `Continue (${selectedServices.length})`
                    : "Continue"}
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.2 }}
            >
              {/* Selected Services Chips */}
              <div className="mb-5 rounded-xl border border-[#4FA9D9]/35 bg-[#F0F8FC] p-3">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E5FAF]">
                    Selected Services ({selectedServices.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep("select")}
                    className="text-xs font-bold text-[#F57C00] hover:text-[#D96B00] hover:underline cursor-pointer shrink-0"
                  >
                    + Add / Edit
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedServices.map((val) => {
                    const wealth = isWealthValue(val)
                    return (
                      <span
                        key={val}
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                          wealth
                            ? "border-[#FFB347] bg-[#FFF7EC] text-[#B85700]"
                            : "border-[#4FA9D9]/60 bg-white text-[#123E78]"
                        }`}
                      >
                        {getOptionLabel(val)}
                        <button
                          type="button"
                          aria-label={`Remove ${getOptionLabel(val)}`}
                          onClick={() => removeServiceChip(val)}
                          className="ml-0.5 rounded-full p-0.5 hover:bg-black/10 cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    )
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <Label htmlFor="lead-name" className="text-xs font-bold uppercase tracking-wide text-slate-700">
                      Full Name <span className="text-[#F57C00]">*</span>
                    </Label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E5FAF]/70" />
                      <Input
                        id="lead-name"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value })
                          if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: "" })
                        }}
                        required
                        disabled={isSubmitting}
                        className={`${inputBaseClass} pl-10 ${
                          fieldErrors.name ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200" : ""
                        }`}
                      />
                    </div>
                    {fieldErrors.name && <p className="text-[11px] font-medium text-red-600">{fieldErrors.name}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <Label htmlFor="lead-phone" className="text-xs font-bold uppercase tracking-wide text-slate-700">
                      Mobile / WhatsApp <span className="text-[#F57C00]">*</span>
                    </Label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 border-r border-slate-200 pr-2 text-xs font-bold text-[#1E5FAF]">
                        <Phone className="h-3.5 w-3.5" />
                        +91
                      </span>
                      <Input
                        id="lead-phone"
                        type="tel"
                        placeholder="98765 43210"
                        value={formData.phone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9+\s-]/g, "")
                          setFormData({ ...formData, phone: value })
                          if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: "" })
                        }}
                        required
                        disabled={isSubmitting}
                        maxLength={15}
                        className={`${inputBaseClass} pl-18 ${
                          fieldErrors.phone ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200" : ""
                        }`}
                      />
                    </div>
                    {fieldErrors.phone && <p className="text-[11px] font-medium text-red-600">{fieldErrors.phone}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="lead-email" className="text-xs font-bold uppercase tracking-wide text-slate-700">
                      Email Address <span className="text-[#F57C00]">*</span>
                    </Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E5FAF]/70" />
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
                        className={`${inputBaseClass} pl-10 ${
                          fieldErrors.email ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-200" : ""
                        }`}
                      />
                    </div>
                    {fieldErrors.email && <p className="text-[11px] font-medium text-red-600">{fieldErrors.email}</p>}
                  </div>

                  {/* Smart Business-Hours Day + Time Slot Picker */}
                  <div className="space-y-2.5 sm:col-span-2 rounded-xl border border-[#4FA9D9]/25 bg-[#F8FBFE] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <Label className="text-xs font-bold uppercase tracking-wide text-slate-700 flex items-center gap-1.5">
                        <CalendarClock className="h-3.5 w-3.5 text-[#1E5FAF]" />
                        Pick Consultation Slot <span className="text-[#F57C00]">*</span>
                      </Label>
                      <span className="text-[10px] font-semibold text-[#1E5FAF]">Mon–Sat Business Hours</span>
                    </div>

                    {/* Working Day Selector */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                      {workingDays.map((day) => {
                        const active = selectedDay === day.dateStr
                        return (
                          <button
                            key={day.dateStr}
                            type="button"
                            onClick={() => handleSlotPick(day.dateStr, "")}
                            className={`rounded-lg border px-2 py-2 text-center transition-all cursor-pointer ${
                              active
                                ? "border-[#1E5FAF] bg-[#1E5FAF] text-white shadow-xs"
                                : "border-slate-200 bg-white text-slate-700 hover:border-[#4FA9D9]"
                            }`}
                          >
                            <p className={`text-[10px] font-semibold ${active ? "text-sky-100" : "text-slate-500"}`}>
                              {day.dayLabel}
                            </p>
                            <p className="text-xs font-bold leading-tight mt-0.5">{day.dateLabel}</p>
                          </button>
                        )
                      })}
                    </div>

                    {/* Time Slots */}
                    {availableSlots.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {availableSlots.map((slot) => {
                          const active = selectedTime === slot.value
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() => handleSlotPick(selectedDay, slot.value)}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                                active
                                  ? "border-[#F57C00] bg-[#F57C00] text-white shadow-xs"
                                  : "border-slate-200 bg-white text-slate-700 hover:border-[#FFB347] hover:bg-[#FFF7EC]"
                              }`}
                            >
                              {slot.label}
                            </button>
                          )
                        })}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic pt-1">
                        No slots left for today — please pick another working day above.
                      </p>
                    )}

                    {fieldErrors.preferredDateTime && (
                      <p className="text-[11px] font-medium text-red-600">{fieldErrors.preferredDateTime}</p>
                    )}
                  </div>

                  {/* Meeting Mode & City Coverage */}
                  <div className="space-y-2.5 sm:col-span-2 rounded-xl border border-[#FFB347]/45 bg-[#FFFAF4] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Label className="text-xs font-bold uppercase tracking-wide text-slate-700 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#F57C00]" />
                        Meeting Mode &amp; City
                      </Label>
                      <span className="text-[10px] font-semibold text-[#C2410C]">
                        In-Person in MMR &amp; Pune • Online All India
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-2">
                      {[
                        { id: "in_person" as const, label: "Face-to-Face", icon: MapPin },
                        { id: "video" as const, label: "Online Video", icon: Video },
                        { id: "phone" as const, label: "Phone Call", icon: Phone },
                      ].map((mode) => {
                        const active = meetingMode === mode.id
                        const Icon = mode.icon
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setMeetingMode(mode.id)}
                            className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? "border-[#1E5FAF] bg-[#1E5FAF] text-white shadow-xs"
                                : "border-slate-200 bg-white text-slate-700 hover:border-[#4FA9D9]"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {mode.label}
                          </button>
                        )
                      })}
                    </div>

                    {meetingMode === "in_person" ? (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {SITE_CONFIG.inPersonCities.map((city) => {
                          const active = selectedCity === city
                          return (
                            <button
                              key={city}
                              type="button"
                              onClick={() => setSelectedCity(city)}
                              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                                active
                                  ? "border-[#F57C00] bg-[#F57C00] text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:border-[#FFB347]"
                              }`}
                            >
                              {city}
                            </button>
                          )
                        })}
                      </div>
                    ) : (
                      <Input
                        placeholder="Your City (Optional — Available across India)"
                        value={customCity}
                        onChange={(e) => setCustomCity(e.target.value)}
                        disabled={isSubmitting}
                        className="h-9 bg-white border-slate-200 text-xs rounded-lg"
                      />
                    )}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <Label htmlFor="lead-needs" className="text-xs font-bold uppercase tracking-wide text-slate-700">
                    Your Goal / Policy Details <span className="font-normal normal-case text-slate-400">(Optional)</span>
                  </Label>
                  <div className="relative">
                    <MessageSquareText className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#1E5FAF]/70" />
                    <Textarea
                      id="lead-needs"
                      rows={2}
                      placeholder="e.g. Existing insurer, sum insured, monthly SIP target, or questions"
                      value={formData.specificNeeds}
                      onChange={(e) => setFormData({ ...formData, specificNeeds: e.target.value })}
                      disabled={isSubmitting}
                      className="min-h-[68px] pl-10 pt-2.5 bg-[#F8FBFE] border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-xl transition-all resize-none focus-visible:bg-white focus-visible:border-[#1E5FAF] focus-visible:ring-2 focus-visible:ring-[#4FA9D9]/30"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs sm:text-sm space-y-2.5 ${
                      errorCode === "DB_NOT_CONFIGURED"
                        ? "border-[#4FA9D9]/50 bg-[#F0F8FC] text-[#123E78]"
                        : "border-[#FFB347] bg-[#FFF7EC] text-[#7C3A00]"
                    }`}
                  >
                    <p className="font-medium leading-relaxed">{error}</p>
                    <a
                      href={getWhatsAppUrl(buildWhatsAppSummary())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1ebe5a] transition-colors shadow-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send All Details on WhatsApp Business
                    </a>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => setStep("select")}
                    disabled={isSubmitting}
                    className="h-12 rounded-xl border-slate-200 text-slate-700 hover:bg-[#F0F8FC] hover:text-[#1E5FAF] hover:border-[#4FA9D9]/50 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4 mr-1.5" />
                    Services
                  </Button>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="flex-1 h-12 rounded-xl bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold text-sm sm:text-base shadow-[0_8px_20px_-6px_rgba(245,124,0,0.55)] transition-all cursor-pointer"
                  >
                    {isSubmitting ? "Booking Your Slot..." : "Book Free Appointment"}
                    {!isSubmitting && <ArrowRight className="h-4 w-4 ml-2" />}
                  </Button>
                </div>

                {/* Instant WhatsApp shortcut */}
                <div className="text-center pt-1">
                  <a
                    href={getWhatsAppUrl(buildWhatsAppSummary())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E5FAF] hover:text-[#F57C00] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                    Prefer instant chat? Send on WhatsApp Business
                  </a>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Trust Micro-bar */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-[11px] font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[#1E5FAF]" />
            100% Private & Secure
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-[#4FA9D9]" />
            {SITE_CONFIG.partnerAffiliation} Associate
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#F57C00]" />
            No Spam, No Pressure
          </span>
        </div>
      </div>
    </Card>
  )
}
