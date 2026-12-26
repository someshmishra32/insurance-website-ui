"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { AIChatAssistant, type AIChatAssistantHandle } from "@/components/ai-chat-assistant"
import { ScheduleCallButton } from "@/components/schedule-call-button"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, MapPin, Shield, Sparkles, TrendingUp, Zap } from "lucide-react"
import { SITE_CONFIG } from "@/lib/site-config"

const QUESTION_GROUPS = [
  {
    id: "protection",
    label: "Insurance",
    questions: [
      "What is the difference between term and whole life insurance?",
      "How much health insurance coverage do I need for my family?",
      "What does room rent cap and co-payment mean in health insurance?",
      "What add-ons should I choose for Car / EV Motor Insurance?",
      "How do I file a cashless or reimbursement insurance claim?",
      "Are guaranteed return plans good for parents or fixed goals?",
    ],
  },
  {
    id: "wealth",
    label: "Wealth & Income",
    questions: [
      "SIP vs FD: which is better for long-term wealth creation?",
      "How does SWP generate monthly retirement income?",
      "What is PMS in India and who is eligible (₹50 Lakh+)?",
      "How do Bonds & Corporate FDs balance my portfolio?",
      "What is the difference between ELSS Mutual Funds and NPS?",
      "How much monthly SIP do I need to build a ₹1 Crore corpus?",
    ],
  },
  {
    id: "life-stages",
    label: "By Age / Stage",
    questions: [
      "What insurance & investments should I start in my 20s?",
      "What should a self-employed or business owner buy for wealth & protection?",
      "How should I plan health cover & guaranteed income for my parents?",
      "I am 50+: how do I transition safely into retirement income?",
    ],
  },
  {
    id: "appointments",
    label: "Meetings & Cities",
    questions: [
      "Do you offer Face-to-Face meetings in Mumbai, Thane, Palghar, Navi Mumbai & Pune?",
      "How can I book an Online Video or Phone consultation from another city?",
      "Is the Policy Health Check and first consultation really free?",
      "How do I send my existing policy PDF for a gap audit?",
    ],
  },
]

export default function AIAssistantPage() {
  const chatRef = useRef<AIChatAssistantHandle>(null)
  const [activeGroup, setActiveGroup] = useState("protection")

  const currentGroup = QUESTION_GROUPS.find((g) => g.id === activeGroup) ?? QUESTION_GROUPS[0]

  const handleQuestionClick = async (question: string) => {
    const chatElement = document.querySelector("[data-chat-assistant]")
    if (chatElement) {
      chatElement.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    if (chatRef.current) {
      try {
        await chatRef.current.sendMessage(question)
      } catch (error) {
        console.error("Failed to send question:", error)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F8FC] via-white to-[#FFF7EC]/40 pt-10 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Badge className="mb-4 bg-[#E8F4FC] text-[#1E5FAF] border border-[#4FA9D9]/40 hover:bg-[#E8F4FC]">
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#F57C00]" />
            24/7 AI-Powered Protection &amp; Wealth Guide
          </Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 text-[#123E78]">
            Insurance &amp; Wealth <span className="text-[#F57C00]">AI Assistant</span>
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Instant answers on Term, Health, Motor, Guaranteed Returns, SIP, Mutual Funds, PMS, SWP, Bonds, age-wise planning, and meeting options across India.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border border-[#4FA9D9]/30 bg-white shadow-xs py-0 gap-0">
            <CardContent className="p-5 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F4FC] text-[#1E5FAF]">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#123E78]">Instant 24/7 Answers</h3>
                <p className="text-xs text-slate-500 mt-0.5">Clear plain-English guidance in seconds</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-[#FFB347]/50 bg-white shadow-xs py-0 gap-0">
            <CardContent className="p-5 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7EC] text-[#F57C00]">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#123E78]">Protection + Wealth</h3>
                <p className="text-xs text-slate-500 mt-0.5">Covers Insurance, SIP, SWP, PMS &amp; Bonds</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-[#4FA9D9]/30 bg-white shadow-xs py-0 gap-0">
            <CardContent className="p-5 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F4FC] text-[#1E5FAF]">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#123E78]">Save &amp; Download Chat</h3>
                <p className="text-xs text-slate-500 mt-0.5">Export notes for your advisory call</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Component */}
        <div data-chat-assistant>
          <AIChatAssistant ref={chatRef} />
        </div>

        {/* Categorized Quick Questions */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-2xl font-extrabold text-[#123E78]">Tap a Quick Question</h2>
              <p className="text-sm text-slate-500">Pick a category and click any question to get an instant answer above.</p>
            </div>
            <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1">
              {QUESTION_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    activeGroup === group.id
                      ? "bg-[#1E5FAF] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#123E78]"
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {currentGroup.questions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => handleQuestionClick(question)}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left text-sm font-medium text-slate-800 hover:border-[#1E5FAF] hover:bg-[#F0F8FC] hover:text-[#123E78] hover:shadow-sm transition-all cursor-pointer"
              >
                <span>{question}</span>
                <Zap className="h-4 w-4 shrink-0 text-[#F57C00] opacity-70 group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </div>

        {/* Live Action CTA (previously dead buttons!) */}
        <Card className="mt-12 overflow-hidden border-0 bg-gradient-to-br from-[#123E78] via-[#1E5FAF] to-[#3288C9] text-white shadow-xl py-0 gap-0">
          <CardContent className="p-7 md:p-9 space-y-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFB347]">
                <MapPin className="h-3.5 w-3.5" />
                Face-to-Face: {SITE_CONFIG.inPersonCities.join(", ")} • Online: All India
              </div>
              <h3 className="text-2xl font-extrabold">Want a Personalized Advisory Session?</h3>
              <p className="text-sm text-sky-100/90 leading-relaxed">
                AI gives quick clarity — our advisory desk compares actual plans, audits your existing policy PDFs, and builds your custom life-stage roadmap.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <ScheduleCallButton
                size="lg"
                variant="secondary"
                label="Book Free Appointment"
                className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold shadow-md"
              />
              <WhatsAppButton
                size="lg"
                variant="secondary"
                label="WhatsApp Advisory Desk"
                className="bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold"
              />
              <Button size="lg" variant="outline" asChild className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                <Link href="/life-stages">
                  Explore by Age <ArrowRight className="h-4 w-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
