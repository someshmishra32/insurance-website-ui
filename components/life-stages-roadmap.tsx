"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  GraduationCap,
  HeartHandshake,
  Home,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

interface StageProduct {
  step: string
  shortLabel: string
  name: string
  category: "Protection" | "Guaranteed / Fixed" | "Growth / Wealth" | "Income / Legacy"
  why: string
  benefitUnlocked: string
  withoutPlan: string
  withPlan: string
  metricValue: string
  priority: "Must-Have" | "Recommended" | "HNI"
}

interface LifeStage {
  id: string
  chapter: string
  label: string
  ageRange: string
  personaTag: string
  storyHeadline: string
  storyNarrative: string
  carriedForward: string[]
  lifeMoments: string[]
  icon: typeof GraduationCap
  protectionPct: number
  guaranteedPct: number
  growthPct: number
  snapshot: { label: string; value: string }[]
  whyNow: string
  nextTeaser: string
  mistakesToAvoid: string[]
  products: StageProduct[]
  bookingTopics: string[]
  whatsappPrompt: string
}

const STAGES: LifeStage[] = [
  {
    id: "20s",
    chapter: "01",
    label: "Early Career",
    ageRange: "Age 20–27",
    personaTag: "First Job • Single / Supporting Parents",
    storyHeadline: "First Salary. Big Dreams. Lowest Cost to Protect Your Life.",
    storyNarrative:
      "Lock low protection premiums while healthy and let early compounding turn small monthly SIPs into a massive wealth head start.",
    carriedForward: [],
    lifeMoments: ["First Job", "First Bike / Car", "Supporting Parents", "First SIP"],
    icon: GraduationCap,
    protectionPct: 40,
    guaranteedPct: 10,
    growthPct: 50,
    snapshot: [
      { label: "Term Cover", value: "₹1 Cr+" },
      { label: "Health Cover", value: "₹5L – ₹10L" },
      { label: "SIP Habit", value: "10% Step-Up" },
    ],
    whyNow:
      "A ₹1 Cr Term Plan at age 24 costs 50–70% less than buying the same cover at 38 — lock it while you're young and healthy.",
    nextTeaser: "Next: Marriage, home loan & building a young family shield (Age 28–35).",
    mistakesToAvoid: [
      "Relying only on employer health insurance (ends when you change jobs).",
      "Buying low-yield endowment policies before a pure Term Plan.",
      "Leaving monthly surplus idle in a bank account instead of a SIP.",
    ],
    products: [
      {
        step: "1",
        shortLabel: "Term Plan",
        name: "Pure Term Life Insurance",
        category: "Protection",
        why: "Lock ₹1 Cr+ cover at 50–70% lower cost than in your late 30s.",
        benefitUnlocked: "Parents & dependents stay financially secure even if life takes an unexpected turn.",
        withoutPlan: "Family faces income loss or higher premiums later",
        withPlan: "₹1 Cr+ cover locked at lowest age rate",
        metricValue: "₹1 Cr+ Shield",
        priority: "Must-Have",
      },
      {
        step: "2",
        shortLabel: "Health",
        name: "Individual Health Insurance",
        category: "Protection",
        why: "No room-rent cap; finishes waiting periods while you're healthy.",
        benefitUnlocked: "Cashless hospitalisation stays covered even between job switches — waiting periods finish early.",
        withoutPlan: "Employer cover stops on resignation",
        withPlan: "Personal ₹5L–₹10L cashless shield",
        metricValue: "Zero Room-Cap",
        priority: "Must-Have",
      },
      {
        step: "3",
        shortLabel: "Motor",
        name: "Motor Insurance (Bike / Car)",
        category: "Protection",
        why: "Comprehensive Zero-Dep prevents sudden heavy repair bills.",
        benefitUnlocked: "Accident damage, theft & plastic/fiber replacements paid without draining your savings.",
        withoutPlan: "30–50% depreciation paid from pocket",
        withPlan: "Zero-Dep comprehensive repair cover",
        metricValue: "Full Claim",
        priority: "Must-Have",
      },
      {
        step: "4",
        shortLabel: "Emergency",
        name: "Emergency Fund (6 Months)",
        category: "Guaranteed / Fixed",
        why: "Liquid fund / FD cushion so you never break long-term SIPs.",
        benefitUnlocked: "Handles sudden job gaps or family expenses without touching equity investments.",
        withoutPlan: "Forced to sell SIPs at a loss",
        withPlan: "6-month instant liquidity reserve",
        metricValue: "6 Mo. Runway",
        priority: "Must-Have",
      },
      {
        step: "5",
        shortLabel: "SIP",
        name: "Starter Step-Up SIP",
        category: "Growth / Wealth",
        why: "Even ₹5K–₹15K/mo grows sharply over a 25-year runway.",
        benefitUnlocked: "Automatic 10% yearly step-up turns first paychecks into serious long-term wealth.",
        withoutPlan: "Savings shrink to inflation in bank",
        withPlan: "Compounding works for 25+ years",
        metricValue: "25 Yr Runway",
        priority: "Must-Have",
      },
      {
        step: "6",
        shortLabel: "ELSS Tax",
        name: "ELSS Tax-Saving Funds",
        category: "Growth / Wealth",
        why: "Builds equity wealth while saving tax under Old Regime 80C.",
        benefitUnlocked: "Shortest 3-year lock-in among 80C options with strong equity growth potential.",
        withoutPlan: "Locked in low-yield traditional plans",
        withPlan: "Tax saving + equity compounding",
        metricValue: "3 Yr Lock-In",
        priority: "Recommended",
      },
    ],
    bookingTopics: ["term_life", "health", "sip"],
    whatsappPrompt: "Hi! I'm in my 20s (Early Career) and want a starter Term + Health + SIP plan.",
  },
  {
    id: "30s",
    chapter: "02",
    label: "Young Family",
    ageRange: "Age 28–35",
    personaTag: "Married • Home Loan • Growing Kids",
    storyHeadline: "New Home. Growing Family. Stronger Protection & Goal Buckets.",
    storyNarrative:
      "Marriage, EMIs, and children multiply responsibilities. Keep your early base, upgrade cover for loans, and create goal-wise buckets.",
    carriedForward: ["Pure Term Plan", "Personal Health", "Starter SIPs", "Emergency Fund"],
    lifeMoments: ["Marriage", "Home Loan EMI", "Child's Education", "Family Car / EV"],
    icon: Home,
    protectionPct: 35,
    guaranteedPct: 20,
    growthPct: 45,
    snapshot: [
      { label: "Term Cover", value: "12–15× Income" },
      { label: "Family Health", value: "₹10L – ₹15L+" },
      { label: "Goal Safety", value: "Child + Home" },
    ],
    whyNow:
      "Every new EMI or child milestone increases what your family depends on — upgrade cover before scaling aggressive bets.",
    nextTeaser: "Next: Peak earnings, parents' senior care & accelerating wealth (Age 36–49).",
    mistakesToAvoid: [
      "Keeping an outdated small Term cover after taking a large home loan.",
      "Using a capped ₹5L family floater for metro hospitalization.",
      "Keeping near-term school/college funds in volatile small-caps.",
    ],
    products: [
      {
        step: "1",
        shortLabel: "Term Upgrade",
        name: "Upgrade Term + CI / WOP Riders",
        category: "Protection",
        why: "Covers home loan, spouse expenses & child education cleanly.",
        benefitUnlocked: "Loan liabilities never fall on your spouse, and Waiver of Premium protects cover during illness.",
        withoutPlan: "Old cover falls short of home loan",
        withPlan: "12–15× income + loan shield",
        metricValue: "Loan Protected",
        priority: "Must-Have",
      },
      {
        step: "2",
        shortLabel: "Family Health",
        name: "Family Floater Health (₹10L–₹15L+)",
        category: "Protection",
        why: "Zero room-rent cap + unlimited restoration + maternity options.",
        benefitUnlocked: "One modern policy protects spouse & kids with automatic refill after any hospital bill.",
        withoutPlan: "₹5L cap drains in one metro claim",
        withPlan: "₹10L–₹15L+ with restoration",
        metricValue: "Full Refill",
        priority: "Must-Have",
      },
      {
        step: "3",
        shortLabel: "Car / EV",
        name: "Zero-Dep Car / EV Motor Cover",
        category: "Protection",
        why: "Adds engine protect, consumables, RTI & EV battery cover.",
        benefitUnlocked: "High-value family car or EV stays protected against monsoons, floods & battery damage.",
        withoutPlan: "Engine/EV repairs cost lakhs",
        withPlan: "Add-on shield covers major parts",
        metricValue: "Engine + EV",
        priority: "Must-Have",
      },
      {
        step: "4",
        shortLabel: "Home Cover",
        name: "Home & Property Insurance",
        category: "Protection",
        why: "Shields your biggest physical asset against fire, floods & risks.",
        benefitUnlocked: "Protects both home structure and household contents for a very modest yearly cost.",
        withoutPlan: "Uninsured natural-disaster loss",
        withPlan: "Structure + contents rebuild cover",
        metricValue: "Asset Safe",
        priority: "Recommended",
      },
      {
        step: "5",
        shortLabel: "Guaranteed",
        name: "Guaranteed Returns Plan",
        category: "Guaranteed / Fixed",
        why: "Predictable, non-market payouts for fixed family milestones.",
        benefitUnlocked: "Locks fixed maturity payouts for school milestones or spouse security unaffected by market dips.",
        withoutPlan: "Fixed goals exposed to market crash",
        withPlan: "Locked non-market milestone payout",
        metricValue: "Fixed Payout",
        priority: "Recommended",
      },
      {
        step: "6",
        shortLabel: "Child SIP",
        name: "Child Education SIP Basket",
        category: "Growth / Wealth",
        why: "Long-term equity/hybrid SIPs mapped to college inflation.",
        benefitUnlocked: "Beats 8–10% education inflation cleanly so higher studies never need heavy loans.",
        withoutPlan: "Costly education loans later",
        withPlan: "Dedicated college inflation corpus",
        metricValue: "Goal Mapped",
        priority: "Must-Have",
      },
    ],
    bookingTopics: ["term_life", "health", "sip", "motor"],
    whatsappPrompt: "Hi! I'm planning for my young family (Age 28–35) — Term, Family Health, Guaranteed Returns & SIPs.",
  },
  {
    id: "40s",
    chapter: "03",
    label: "Peak & Parents",
    ageRange: "Age 36–49",
    personaTag: "Peak Income • Senior Parents • Teen Kids",
    storyHeadline: "Caring for Parents While Scaling Real Financial Freedom.",
    storyNarrative:
      "Earnings peak right when senior parents need dedicated cover and kids' education climbs. Ring-fence parents separately to protect your own wealth.",
    carriedForward: ["Upgraded Term", "Family Floater", "Child SIPs", "Motor & Home"],
    lifeMoments: ["Parents 60+", "Teen Education", "Peak Income", "Tax Efficiency"],
    icon: Users,
    protectionPct: 25,
    guaranteedPct: 30,
    growthPct: 45,
    snapshot: [
      { label: "Parents Health", value: "Separate Plan" },
      { label: "Super Top-Up", value: "₹25L – ₹50L" },
      { label: "Wealth Push", value: "Retirement + Bonds" },
    ],
    whyNow:
      "Keeping senior parents on a separate plan protects both their care and your family's renewal pricing as you scale wealth.",
    nextTeaser: "Next: Building a huge independent corpus if you're Self-Employed / Business Owner.",
    mistakesToAvoid: [
      "Mixing senior parents into your own family floater (spikes premiums).",
      "Keeping 7-year-old policies missing unlimited restoration & zero co-pay.",
      "Waiting past 50 to check if your retirement corpus is on track.",
    ],
    products: [
      {
        step: "1",
        shortLabel: "Parents Health",
        name: "Separate Senior Health (Parents)",
        category: "Protection",
        why: "Protects parents without draining your family floater sum insured.",
        benefitUnlocked: "Dedicated hospital coverage for parents keeps your own family plan cheaper & untouched.",
        withoutPlan: "Whole floater premium spikes sharply",
        withPlan: "Ring-fenced senior medical shield",
        metricValue: "Ring-Fenced",
        priority: "Must-Have",
      },
      {
        step: "2",
        shortLabel: "Parents Plan",
        name: "Guaranteed Returns for Parents",
        category: "Guaranteed / Fixed",
        why: "Safe, predictable cashflow & annuities for parents' peace.",
        benefitUnlocked: "Parents get steady, assured monthly/annual payouts without worrying about stock market news.",
        withoutPlan: "Monthly support depends on FD rates",
        withPlan: "Assured cashflow floor for parents",
        metricValue: "Assured Income",
        priority: "Recommended",
      },
      {
        step: "3",
        shortLabel: "Super Top-Up",
        name: "Super Top-Up Health (₹25L–₹50L)",
        category: "Protection",
        why: "Cost-effective extra shield for critical metro surgeries.",
        benefitUnlocked: "Adds ₹25L–₹50L extra catastrophic protection for a fraction of base-policy premiums.",
        withoutPlan: "Major surgery wipes out investments",
        withPlan: "High-value ₹50L total cover",
        metricValue: "₹50L Total",
        priority: "Must-Have",
      },
      {
        step: "4",
        shortLabel: "Peak SIP",
        name: "Mutual Funds & Step-Up SIP",
        category: "Growth / Wealth",
        why: "Diversified equity/hybrid compounding during peak salary years.",
        benefitUnlocked: "Turns peak-career savings into the core engine of your financial freedom corpus.",
        withoutPlan: "Lifestyle creep eats peak income",
        withPlan: "Automated wealth compounding",
        metricValue: "Peak Growth",
        priority: "Must-Have",
      },
      {
        step: "5",
        shortLabel: "Bonds & FD",
        name: "Corporate FDs, Bonds & NCDs",
        category: "Guaranteed / Fixed",
        why: "Balances equity swings with predictable fixed yields.",
        benefitUnlocked: "Stabilises portfolio volatility while earning stronger yields than standard savings accounts.",
        withoutPlan: "Portfolio swings hurt sleep",
        withPlan: "Balanced growth + fixed yield",
        metricValue: "Yield Anchor",
        priority: "Recommended",
      },
      {
        step: "6",
        shortLabel: "NPS",
        name: "NPS (National Pension System)",
        category: "Income / Legacy",
        why: "Low-cost disciplined retirement corpus lock-in.",
        benefitUnlocked: "Ultra-low fund cost keeps retirement money strictly earmarked until age 60.",
        withoutPlan: "Retirement funds spent early",
        withPlan: "Dedicated low-cost pension pot",
        metricValue: "Age 60 Lock",
        priority: "Recommended",
      },
    ],
    bookingTopics: ["health", "policy_audit", "mutual_funds", "bonds"],
    whatsappPrompt: "Hi! I'm in the 36–49 age group and want help with Parents' Health/Guaranteed Returns & Wealth scaling.",
  },
  {
    id: "self-emp",
    chapter: "04",
    label: "Self-Employed",
    ageRange: "Business / Pro",
    personaTag: "Founder • Doctor • Consultant • SME",
    storyHeadline: "No PF. No Corporate Mediclaim. Build Your Own Wealth Fortress.",
    storyNarrative:
      "Unlimited upside with zero employer safety net. Ring-fence personal protection and turn strong business quarters into a big corpus.",
    carriedForward: ["Family Protection", "Parents' Care", "Core SIPs"],
    lifeMoments: ["Growing Revenue", "Business Debt", "Key Team", "Big Corpus Goal"],
    icon: Briefcase,
    protectionPct: 25,
    guaranteedPct: 20,
    growthPct: 55,
    snapshot: [
      { label: "Term Safety", value: "MWP Act Check" },
      { label: "Growth Sleeve", value: "MF + PMS ₹50L+" },
      { label: "Reserve", value: "Bonds / Liquid" },
    ],
    whyNow:
      "Without EPF or corporate mediclaim, automating protection plus business-profit SIPs/PMS turns strong years into lasting wealth.",
    nextTeaser: "Next: Pre-Retirement protection & de-risking (Age 50–59).",
    mistakesToAvoid: [
      "Mixing business cashflow with personal family wealth.",
      "Skipping MWP Act endorsement on high-value Term insurance.",
      "Letting profits sit idle in a 0% current account.",
    ],
    products: [
      {
        step: "1",
        shortLabel: "Term + MWP",
        name: "High-Cover Term (MWP Act Check)",
        category: "Protection",
        why: "Shields family claim payout from business creditors.",
        benefitUnlocked: "MWP Act endorsement keeps the payout exclusively for spouse & children even if business owes debt.",
        withoutPlan: "Creditors can claim payout",
        withPlan: "Family-only protected payout",
        metricValue: "Creditor-Safe",
        priority: "Must-Have",
      },
      {
        step: "2",
        shortLabel: "Health + CI",
        name: "Personal Health + Critical Illness",
        category: "Protection",
        why: "Covers both hospital bills AND income pause if unwell.",
        benefitUnlocked: "Lump-sum CI payout replaces active billing/income if you step away for recovery.",
        withoutPlan: "Income halts during recovery",
        withPlan: "Bills + lost-income lump sum",
        metricValue: "Income Backup",
        priority: "Must-Have",
      },
      {
        step: "3",
        shortLabel: "Keyman / Team",
        name: "Keyman / Group Health & Fleet",
        category: "Protection",
        why: "Retains key staff & safeguards business assets.",
        benefitUnlocked: "Protects company continuity, retains top employees & keeps commercial vehicles covered.",
        withoutPlan: "Key exit or claim disrupts revenue",
        withPlan: "Business continuity protected",
        metricValue: "Team Shield",
        priority: "Recommended",
      },
      {
        step: "4",
        shortLabel: "Big-Corpus MF",
        name: "Big-Corpus Mutual Funds & SIP",
        category: "Growth / Wealth",
        why: "Flexible SIP + lump-sum top-ups in strong quarters.",
        benefitUnlocked: "Systematically moves retained business profits out into diversified personal wealth.",
        withoutPlan: "Profits sit idle in current a/c",
        withPlan: "Automated big-corpus engine",
        metricValue: "Profit → Wealth",
        priority: "Must-Have",
      },
      {
        step: "5",
        shortLabel: "PMS ₹50L+",
        name: "PMS Mandates (₹50L+)",
        category: "Growth / Wealth",
        why: "High-conviction direct equity compounding for HNIs.",
        benefitUnlocked: "Dedicated portfolio manager builds a tailored direct-equity mandate for substantial surplus.",
        withoutPlan: "Scattered unmanaged stocks",
        withPlan: "Institutional research mandate",
        metricValue: "₹50L+ Mandate",
        priority: "HNI",
      },
      {
        step: "6",
        shortLabel: "Bonds Buffer",
        name: "Bonds & Liquidity Buffer",
        category: "Guaranteed / Fixed",
        why: "Parks tax reserves & cushion with steady yield.",
        benefitUnlocked: "Advance-tax & working-capital reserves stay safe yet earn predictable returns.",
        withoutPlan: "Cash drag in idle accounts",
        withPlan: "Liquid yield reserve ready",
        metricValue: "Tax Buffer",
        priority: "Recommended",
      },
    ],
    bookingTopics: ["term_life", "mutual_funds", "pms", "wealth_management"],
    whatsappPrompt: "Hi! I'm self-employed / a business owner and want to plan a big wealth corpus + protection.",
  },
  {
    id: "50s",
    chapter: "05",
    label: "Pre-Retirement",
    ageRange: "Age 50–59",
    personaTag: "5–10 Years to Freedom • De-Risking",
    storyHeadline: "The Final Stretch. Protect Every Crore You Worked For.",
    storyNarrative:
      "Shift smoothly from pure growth to locked stability, bond ladders, and lifetime health continuity so market dips never delay retirement.",
    carriedForward: ["Full Wealth Corpus", "Active Health Shield", "No Major Loans"],
    lifeMoments: ["5–10 Yrs to Retire", "Empty Nest", "Travel Plans", "Legacy Setup"],
    icon: Building2,
    protectionPct: 20,
    guaranteedPct: 45,
    growthPct: 35,
    snapshot: [
      { label: "Stability", value: "45% Fixed / Bonds" },
      { label: "Annuity Floor", value: "Guaranteed Income" },
      { label: "Health Audit", value: "Lifetime Renewal" },
    ],
    whyNow:
      "De-risking the next 5 years of living expenses into bonds & guaranteed income prevents market dips from delaying retirement.",
    nextTeaser: "Final Chapter: Steady monthly SWP paycheck & stress-free retirement (Age 60+).",
    mistakesToAvoid: [
      "Staying 90% in aggressive equity right before retirement year.",
      "Waiting past 60 to upgrade outdated health policies.",
      "Leaving nominee records, wills, and folios disorganized.",
    ],
    products: [
      {
        step: "1",
        shortLabel: "Health Audit",
        name: "Senior Health Continuity Audit",
        category: "Protection",
        why: "Confirm lifetime renewability, zero co-pay & restoration.",
        benefitUnlocked: "Fixes policy traps BEFORE age 60 when porting or upgrading gets harder & costlier.",
        withoutPlan: "Surprises hit after age 60",
        withPlan: "Future-proof lifetime renewal",
        metricValue: "Audit Clear",
        priority: "Must-Have",
      },
      {
        step: "2",
        shortLabel: "Annuity",
        name: "Guaranteed Pension / Annuity",
        category: "Income / Legacy",
        why: "Locks a guaranteed lifelong income floor for essentials.",
        benefitUnlocked: "Core groceries, utilities & healthcare stay covered for life — no market worry.",
        withoutPlan: "Essentials depend on market mood",
        withPlan: "Lifelong guaranteed floor",
        metricValue: "For Life",
        priority: "Must-Have",
      },
      {
        step: "3",
        shortLabel: "Bond Ladder",
        name: "Bonds & Corporate FD Ladder",
        category: "Guaranteed / Fixed",
        why: "Staggered maturities fund early retirement years safely.",
        benefitUnlocked: "Creates calm 1–5 year payout rungs so you never sell equity during a bear market.",
        withoutPlan: "Sequence-of-return crash risk",
        withPlan: "5-year staggered safety rung",
        metricValue: "5 Yr Runway",
        priority: "Must-Have",
      },
      {
        step: "4",
        shortLabel: "Rebalance",
        name: "Hybrid & Equity Rebalancing",
        category: "Growth / Wealth",
        why: "Reduces swings while keeping a growth sleeve vs inflation.",
        benefitUnlocked: "Protects gains earned over decades while keeping enough growth for 25–30 retirement years.",
        withoutPlan: "Either too risky or loses to inflation",
        withPlan: "Smoother inflation-beating mix",
        metricValue: "Balanced Mix",
        priority: "Must-Have",
      },
      {
        step: "5",
        shortLabel: "Travel Cover",
        name: "Travel Insurance (Intl/Domestic)",
        category: "Protection",
        why: "Covers medical emergencies during retirement travel.",
        benefitUnlocked: "Enjoy global family trips without fearing expensive overseas hospital bills.",
        withoutPlan: "Huge forex medical bills",
        withPlan: "Worldwide emergency care",
        metricValue: "Global Care",
        priority: "Recommended",
      },
      {
        step: "6",
        shortLabel: "Legacy",
        name: "Will, Nomination & Legacy Plan",
        category: "Income / Legacy",
        why: "Smooth, stress-free transfer across every asset.",
        benefitUnlocked: "Family never chases scattered paperwork, outdated nominees, or frozen accounts.",
        withoutPlan: "Stressful legal delays for family",
        withPlan: "Clean mapped estate transfer",
        metricValue: "100% Mapped",
        priority: "Recommended",
      },
    ],
    bookingTopics: ["swp", "bonds", "policy_audit", "wealth_management"],
    whatsappPrompt: "Hi! I'm in the 50–59 pre-retirement stage and want to protect my corpus and plan cashflow.",
  },
  {
    id: "60plus",
    chapter: "06",
    label: "Retirement & Income",
    ageRange: "Age 60+",
    personaTag: "Retired • Monthly Paycheck • Legacy",
    storyHeadline: "Your Money Now Pays You Every Month — Peace of Mind First.",
    storyNarrative:
      "Turn decades of savings into a calm, tax-smart monthly SWP paycheck backed by AAA bonds, a liquid buffer, and senior health protection.",
    carriedForward: ["Pension / Annuity", "Bond Ladder", "Estate Tracker"],
    lifeMoments: ["Monthly Paycheck", "Medical Peace", "Inflation Shield", "Family Legacy"],
    icon: Wallet,
    protectionPct: 25,
    guaranteedPct: 45,
    growthPct: 30,
    snapshot: [
      { label: "Safe Drawdown", value: "5–7% / year" },
      { label: "Cash Buffer", value: "12–24 Months" },
      { label: "Medical Shield", value: "Senior Plan" },
    ],
    whyNow:
      "Pairing a 1–2 year liquid buffer with SWP and AAA bonds turns your corpus into a calm, tax-smart monthly paycheck.",
    nextTeaser: "Your lifelong plan is complete — book a free review to customize it for your family!",
    mistakesToAvoid: [
      "Withdrawing over 7–8% yearly (risks exhausting corpus early).",
      "Holding no liquid bucket for payouts during market dips.",
      "Under-insuring modern hospital costs for seniors.",
    ],
    products: [
      {
        step: "1",
        shortLabel: "SWP Income",
        name: "SWP (Systematic Withdrawal)",
        category: "Income / Legacy",
        why: "Predictable monthly paycheck while remaining corpus stays invested.",
        benefitUnlocked: "Self-made monthly pension hits your bank automatically while the rest continues compounding.",
        withoutPlan: "Full interest taxed in slab",
        withPlan: "Calm tax-smart monthly paycheck",
        metricValue: "Monthly Flow",
        priority: "Must-Have",
      },
      {
        step: "2",
        shortLabel: "AAA Bonds",
        name: "AAA Bonds & Senior FDs",
        category: "Guaranteed / Fixed",
        why: "Capital-safety anchor with predictable interest payouts.",
        benefitUnlocked: "Protects principal capital while delivering reliable coupon/interest support.",
        withoutPlan: "Excess equity stress in retirement",
        withPlan: "High-grade principal anchor",
        metricValue: "Safe Yield",
        priority: "Must-Have",
      },
      {
        step: "3",
        shortLabel: "Cash Bucket",
        name: "1–2 Yr Liquid Safety Bucket",
        category: "Guaranteed / Fixed",
        why: "Funds monthly cashflow smoothly during market corrections.",
        benefitUnlocked: "Gives total peace of mind to wait out temporary market dips with zero panic selling.",
        withoutPlan: "Selling units during market crash",
        withPlan: "24-month calm payout buffer",
        metricValue: "2 Yr Buffer",
        priority: "Must-Have",
      },
      {
        step: "4",
        shortLabel: "Senior Health",
        name: "Senior Citizen Health Shield",
        category: "Protection",
        why: "Prevents hospital bills from draining pension savings.",
        benefitUnlocked: "Your retirement corpus pays for living & joy — not surprise hospital bills.",
        withoutPlan: "One surgery shrinks retirement",
        withPlan: "Corpus stays untouched for life",
        metricValue: "Medical Safe",
        priority: "Must-Have",
      },
      {
        step: "5",
        shortLabel: "Estate File",
        name: "Family Estate & Nominee File",
        category: "Income / Legacy",
        why: "One tidy tracker of all policies, folios & nominees.",
        benefitUnlocked: "Everything your spouse & children need sits cleanly documented in one place.",
        withoutPlan: "Lost policies & nominee friction",
        withPlan: "Effortless legacy handover",
        metricValue: "All Organized",
        priority: "Recommended",
      },
    ],
    bookingTopics: ["swp", "bonds", "health"],
    whatsappPrompt: "Hi! I want to plan SWP monthly retirement income, Bonds/FDs & Senior Health cover.",
  },
]

function downloadStageChecklist(stage: LifeStage) {
  const lines = [
    `${SITE_CONFIG.name.toUpperCase()} — CHAPTER ${stage.chapter}: ${stage.label.toUpperCase()} (${stage.ageRange})`,
    `Website: ${SITE_CONFIG.domain} | WhatsApp: ${SITE_CONFIG.phoneDisplay}`,
    `Face-to-Face: ${SITE_CONFIG.inPersonCities.join(", ")} | Online: All India`,
    "=".repeat(64),
    "",
    stage.storyHeadline,
    stage.storyNarrative,
    "",
    `KEY INSIGHT: ${stage.whyNow}`,
    `SUGGESTED MIX: Protection ${stage.protectionPct}% | Fixed/Guaranteed ${stage.guaranteedPct}% | Growth ${stage.growthPct}%`,
    "",
    "STEP-BY-STEP PRODUCTS CHECKLIST:",
    ...stage.products.map((p) => `  [ ] Step ${p.step}: ${p.name} (${p.priority}) — ${p.benefitUnlocked}`),
    "",
    "MISTAKES TO AVOID:",
    ...stage.mistakesToAvoid.map((m) => `  - ${m}`),
    "",
    "=".repeat(64),
    "Disclaimer: Illustrative educational roadmap. Book a free review for personalized advice.",
  ]
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `LifeCoverNow-${stage.id}-Roadmap.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const CATEGORY_STYLES: Record<StageProduct["category"], string> = {
  Protection: "bg-[#E8F4FC] text-[#1E5FAF] border-[#4FA9D9]/40",
  "Guaranteed / Fixed": "bg-[#FFF7EC] text-[#C2410C] border-[#FFB347]/60",
  "Growth / Wealth": "bg-[#EFF6FF] text-[#123E78] border-[#1E5FAF]/30",
  "Income / Legacy": "bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/40",
}

const CATEGORY_COLORS_DARK: Record<StageProduct["category"], string> = {
  Protection: "bg-[#4FA9D9]/25 text-sky-100 border-[#4FA9D9]/50",
  "Guaranteed / Fixed": "bg-[#FFB347]/25 text-[#FFE0B2] border-[#FFB347]/50",
  "Growth / Wealth": "bg-emerald-400/20 text-emerald-100 border-emerald-300/40",
  "Income / Legacy": "bg-amber-300/25 text-amber-100 border-amber-300/50",
}

export function LifeStagesRoadmap() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeBenefitIdx, setActiveBenefitIdx] = useState(0)
  const [playMode, setPlayMode] = useState<"idle" | "stage" | "journey">("idle")
  const stageTopRef = useRef<HTMLDivElement>(null)

  const safeStageIdx = Math.min(Math.max(activeIndex, 0), STAGES.length - 1)
  const stage = STAGES[safeStageIdx]
  const StageIcon = stage.icon
  const totalBenefits = stage.products.length
  const safeBenefitIdx = Math.min(Math.max(activeBenefitIdx, 0), totalBenefits - 1)
  const activeBenefit = stage.products[safeBenefitIdx]
  const readinessPct = Math.round(((safeBenefitIdx + 1) / totalBenefits) * 100)

  // Live animated benefit-by-benefit walkthrough (pure setTimeout — Strict-Mode safe, no nested setState!)
  useEffect(() => {
    if (playMode === "idle") return
    const timer = setTimeout(() => {
      if (safeBenefitIdx < totalBenefits - 1) {
        setActiveBenefitIdx(safeBenefitIdx + 1)
      } else if (playMode === "journey" && safeStageIdx < STAGES.length - 1) {
        setActiveIndex(safeStageIdx + 1)
        setActiveBenefitIdx(0)
      } else {
        setPlayMode("idle")
      }
    }, 2400)
    return () => clearTimeout(timer)
  }, [playMode, safeStageIdx, safeBenefitIdx, totalBenefits])

  const selectStage = (idx: number, autoPlayBenefits = false) => {
    const clamped = Math.min(Math.max(idx, 0), STAGES.length - 1)
    setActiveIndex(clamped)
    setActiveBenefitIdx(0)
    setPlayMode(autoPlayBenefits ? "stage" : "idle")
  }

  const selectBenefit = (idx: number) => {
    setPlayMode("idle")
    setActiveBenefitIdx(Math.min(Math.max(idx, 0), totalBenefits - 1))
  }

  const toggleStagePlay = () => {
    if (playMode === "stage") {
      setPlayMode("idle")
      return
    }
    if (safeBenefitIdx >= totalBenefits - 1) setActiveBenefitIdx(0)
    setPlayMode("stage")
  }

  const toggleFullJourney = () => {
    if (playMode === "journey") {
      setPlayMode("idle")
      return
    }
    if (safeStageIdx === STAGES.length - 1 && safeBenefitIdx === totalBenefits - 1) {
      setActiveIndex(0)
      setActiveBenefitIdx(0)
    }
    setPlayMode("journey")
  }

  // SVG Ring calculation (lightweight pure GPU transform/strokeDashoffset)
  const radius = 50
  const circumference = Number((2 * Math.PI * radius).toFixed(2))
  const strokeDashoffset = Number((circumference - (readinessPct / 100) * circumference).toFixed(2))

  return (
    <div ref={stageTopRef} className="w-full space-y-6 scroll-mt-24">
      {/* Top Controls: Play Full Life Story + Prev/Next Age */}
      <div className="overflow-hidden rounded-2xl border border-[#4FA9D9]/30 bg-white shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              size="sm"
              onClick={toggleFullJourney}
              className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold cursor-pointer"
            >
              {playMode === "journey" ? (
                <Pause className="h-3.5 w-3.5 mr-1.5" />
              ) : (
                <Play className="h-3.5 w-3.5 mr-1.5 fill-current" />
              )}
              {playMode === "journey" ? "Pause Full Story" : "Play Full Life Story"}
            </Button>
            <span className="text-xs sm:text-sm font-semibold text-[#123E78]">
              Chapter {stage.chapter} of 0{STAGES.length} —{" "}
              <span className="text-[#F57C00]">{stage.ageRange}</span>
              <span className="hidden md:inline text-slate-400 font-normal">
                {" "}
                • Benefit {safeBenefitIdx + 1}/{totalBenefits} active
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={activeIndex === 0}
              onClick={() => selectStage(Math.max(0, activeIndex - 1))}
              className="cursor-pointer h-8 px-2.5"
            >
              <ArrowLeft className="h-3.5 w-3.5 mr-1" />
              Prev Age
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={activeIndex === STAGES.length - 1}
              onClick={() => selectStage(Math.min(STAGES.length - 1, activeIndex + 1))}
              className="cursor-pointer h-8 px-3 bg-[#1E5FAF] hover:bg-[#123E78] text-white"
            >
              Next Age
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>
        </div>
        {/* Thin Overall Journey Progress Bar */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-gradient-to-r from-[#1E5FAF] via-[#4FA9D9] to-[#F57C00] transition-all duration-300"
            style={{
              width: `${(((activeIndex + (safeBenefitIdx + 1) / totalBenefits) / STAGES.length) * 100).toFixed(1)}%`,
            }}
          />
        </div>
      </div>

      {/* Step 1: Horizontal Age / Stage Selector Bar */}
      <div className="relative">
        <div className="hidden lg:block absolute top-11 left-8 right-8 h-1 rounded-full bg-slate-200 overflow-hidden z-0">
          <div
            className="h-full bg-gradient-to-r from-[#1E5FAF] via-[#4FA9D9] to-[#F57C00] transition-all duration-300"
            style={{ width: `${(activeIndex / (STAGES.length - 1)) * 100}%` }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 md:gap-3">
          {STAGES.map((s, idx) => {
            const Icon = s.icon
            const active = idx === activeIndex
            const passed = idx < activeIndex
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectStage(idx, true)}
                className={`rounded-2xl border-2 p-3.5 text-left transition-all duration-200 cursor-pointer ${
                  active
                    ? "border-[#F57C00] bg-gradient-to-br from-[#123E78] to-[#1E5FAF] text-white shadow-lg -translate-y-0.5"
                    : passed
                      ? "border-[#4FA9D9] bg-[#F0F8FC] text-[#123E78] hover:border-[#1E5FAF]"
                      : "border-slate-200 bg-white text-slate-800 hover:border-[#4FA9D9] hover:bg-[#F0F8FC]"
                }`}
              >
                <span className="flex items-center justify-between mb-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      active
                        ? "bg-[#FFB347] text-[#123E78]"
                        : passed
                          ? "bg-[#1E5FAF] text-white"
                          : "bg-[#E8F4FC] text-[#1E5FAF]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`text-[10px] font-extrabold tracking-wider ${
                      active ? "text-[#FFB347]" : "text-slate-400"
                    }`}
                  >
                    {passed ? "✓ DONE" : `CH.${s.chapter}`}
                  </span>
                </span>
                <span
                  className={`block text-[10px] font-bold uppercase tracking-wider ${
                    active ? "text-[#FFB347]" : "text-[#F57C00]"
                  }`}
                >
                  {s.ageRange}
                </span>
                <span className="block text-sm font-extrabold leading-tight mt-0.5">{s.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Step 2: LIVE ANIMATED BLUE PRESENTATION STAGE */}
      <div className="w-full overflow-hidden rounded-3xl border-2 border-[#4FA9D9]/35 bg-white shadow-xl">
        {/* Full-Width Blue Presentation Theater (Flex layout — never collapses!) */}
        <div className="w-full bg-gradient-to-br from-[#0B2A55] via-[#174F97] to-[#2B82C5] p-5 sm:p-8 lg:p-9 text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between gap-7"
            >
              {/* LEFT ZONE: Stage Header + Interactive Benefit Stepper + Live Spotlight Card */}
              <div className="flex-1 min-w-0 flex flex-col justify-between gap-5">
                {/* Chapter Header */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFB347] text-[#123E78] px-3 py-1 text-xs font-extrabold whitespace-nowrap">
                      CHAPTER {stage.chapter} OF 0{STAGES.length}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold border border-white/25 whitespace-nowrap">
                      <StageIcon className="h-3.5 w-3.5 text-[#FFB347]" />
                      {stage.ageRange} • {stage.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium border border-white/15 text-sky-100 whitespace-nowrap">
                      {stage.personaTag}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                    {stage.storyHeadline}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-sky-100/90 leading-relaxed max-w-2xl">
                    {stage.storyNarrative}
                  </p>
                </div>

                {/* Live Benefit Activation Track (Clickable Pills) */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFB347] flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      Live Benefit Activation ({safeBenefitIdx + 1} of {totalBenefits})
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={toggleStagePlay}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FFB347] px-3 py-1 text-[11px] font-extrabold text-[#123E78] hover:bg-[#FFC670] transition-colors cursor-pointer"
                      >
                        {playMode === "stage" ? (
                          <>
                            <Pause className="h-3 w-3" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 fill-current" /> Watch Live
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveBenefitIdx(0)
                          setPlayMode("stage")
                        }}
                        title="Replay this age stage"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {stage.products.map((prod, idx) => {
                      const isCurrent = idx === safeBenefitIdx
                      const isUnlocked = idx < safeBenefitIdx
                      return (
                        <button
                          key={prod.name}
                          type="button"
                          onClick={() => selectBenefit(idx)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border transition-all duration-200 cursor-pointer ${
                            isCurrent
                              ? "bg-white text-[#123E78] border-[#FFB347] shadow-md scale-[1.03]"
                              : isUnlocked
                                ? "bg-emerald-500/25 text-white border-emerald-300/50 hover:bg-emerald-500/35"
                                : "bg-white/10 text-sky-100/85 border-white/20 hover:bg-white/20"
                          }`}
                        >
                          <span
                            className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-extrabold ${
                              isCurrent
                                ? "bg-[#F57C00] text-white"
                                : isUnlocked
                                  ? "bg-emerald-400 text-[#0B2A55]"
                                  : "bg-white/20 text-white"
                            }`}
                          >
                            {isUnlocked ? <Check className="h-2.5 w-2.5 stroke-[3]" /> : prod.step}
                          </span>
                          {prod.shortLabel}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Live Animated Benefit Spotlight Card */}
                <div className="rounded-2xl border border-white/25 bg-white/12 p-4 sm:p-5 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${stage.id}-${activeBenefit.step}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="space-y-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFB347] text-xs font-extrabold text-[#123E78]">
                            {activeBenefit.step}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${CATEGORY_COLORS_DARK[activeBenefit.category]}`}
                          >
                            {activeBenefit.category}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 border border-emerald-300/40 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-100">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {activeBenefit.metricValue}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-white">
                          {activeBenefit.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-sky-100/95 mt-1 leading-relaxed">
                          {activeBenefit.benefitUnlocked}
                        </p>
                      </div>

                      {/* Before vs After Benefit Transformation */}
                      <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                        <div className="rounded-xl bg-rose-500/18 border border-rose-300/30 px-3 py-2">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-rose-200">
                            Without This Plan
                          </p>
                          <p className="text-xs font-semibold text-white mt-0.5">
                            {activeBenefit.withoutPlan}
                          </p>
                        </div>
                        <div className="rounded-xl bg-emerald-500/20 border border-emerald-300/35 px-3 py-2">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                            Benefit Activated ✓
                          </p>
                          <p className="text-xs font-semibold text-white mt-0.5">
                            {activeBenefit.withPlan}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Animated Auto-Advance Step Bar + Manual Step Arrows */}
                  <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={safeBenefitIdx === 0}
                      onClick={() => selectBenefit(Math.max(0, safeBenefitIdx - 1))}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-100 hover:text-white disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" /> Prev
                    </button>

                    <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <motion.div
                        key={`prog-${stage.id}-${safeBenefitIdx}-${playMode}`}
                        initial={{ scaleX: playMode !== "idle" ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: playMode !== "idle" ? 2.4 : 0.25, ease: "linear" }}
                        style={{ transformOrigin: "left" }}
                        className="h-full w-full bg-gradient-to-r from-[#FFB347] to-[#4FA9D9]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (safeBenefitIdx < totalBenefits - 1) {
                          selectBenefit(safeBenefitIdx + 1)
                        } else if (activeIndex < STAGES.length - 1) {
                          selectStage(activeIndex + 1, true)
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FFB347] hover:text-[#FFE0B2] cursor-pointer"
                    >
                      {safeBenefitIdx < totalBenefits - 1 ? "Next Benefit" : activeIndex < STAGES.length - 1 ? "Next Age" : "Done"}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT ZONE: Live Shield Readiness Ring + Animated Benefit Checklist + Mix */}
              <div className="w-full lg:w-[360px] shrink-0 rounded-2xl bg-[#092244]/65 p-5 border border-white/20 flex flex-col justify-between gap-4">
                {/* Live Circular Protection Meter */}
                <div className="flex items-center gap-4">
                  <div className="relative h-28 w-28 shrink-0">
                    <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                      <circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.14)"
                        strokeWidth="10"
                      />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="none"
                        stroke={readinessPct === 100 ? "#34D399" : "#FFB347"}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-2xl font-extrabold text-white leading-none">
                        {readinessPct}%
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-sky-200 mt-1">
                        {readinessPct === 100 ? "Protected!" : "Building"}
                      </span>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#FFB347]">
                      Live Stage Readiness
                    </p>
                    <p className="text-sm font-extrabold text-white mt-0.5 leading-snug">
                      {safeBenefitIdx + 1} of {totalBenefits} benefits active
                    </p>
                    <p className="text-[11px] text-sky-100/80 mt-1 leading-relaxed">
                      {readinessPct === 100
                        ? "Every key plan for this age range is now locked & working for you."
                        : "Watch each plan click into place as your shield fills up."}
                    </p>
                  </div>
                </div>

                {/* Live Checking-Off Benefit Ledger */}
                <div className="space-y-1.5 border-t border-white/15 pt-3.5">
                  {stage.products.map((prod, idx) => {
                    const isUnlocked = idx <= safeBenefitIdx
                    const isCurrent = idx === safeBenefitIdx
                    return (
                      <button
                        key={prod.step}
                        type="button"
                        onClick={() => selectBenefit(idx)}
                        className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left transition-all duration-200 cursor-pointer ${
                          isCurrent
                            ? "bg-white/20 ring-1 ring-[#FFB347]/70"
                            : isUnlocked
                              ? "bg-emerald-500/12 hover:bg-white/10"
                              : "bg-transparent opacity-60 hover:opacity-90"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                              isUnlocked
                                ? "bg-emerald-400 text-[#0B2A55]"
                                : "border border-white/35 text-sky-100 text-[10px] font-bold"
                            }`}
                          >
                            {isUnlocked ? <Check className="h-3 w-3 stroke-[3]" /> : prod.step}
                          </span>
                          <span className="text-xs font-semibold text-white truncate">
                            {prod.shortLabel}
                          </span>
                        </span>
                        <span
                          className={`text-[10px] font-bold shrink-0 ${
                            isCurrent
                              ? "text-[#FFB347]"
                              : isUnlocked
                                ? "text-emerald-300"
                                : "text-sky-200/60"
                          }`}
                        >
                          {isCurrent ? "ACTIVE" : isUnlocked ? "READY" : "NEXT"}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Ideal Focus Mix Compact Bar */}
                <div className="border-t border-white/15 pt-3 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider text-sky-200">
                    <span>Focus Mix • {stage.ageRange}</span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stage.protectionPct}%` }}
                      transition={{ duration: 0.4 }}
                      className="bg-[#4FA9D9]"
                      title={`Protection ${stage.protectionPct}%`}
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stage.guaranteedPct}%` }}
                      transition={{ duration: 0.4, delay: 0.08 }}
                      className="bg-[#FFB347]"
                      title={`Guaranteed / Fixed ${stage.guaranteedPct}%`}
                    />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stage.growthPct}%` }}
                      transition={{ duration: 0.4, delay: 0.16 }}
                      className="bg-[#F57C00]"
                      title={`Growth / Wealth ${stage.growthPct}%`}
                    />
                  </div>
                  <div className="flex flex-wrap justify-between gap-x-2 text-[10px] font-bold text-sky-100/90">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#4FA9D9]" />
                      Protect {stage.protectionPct}%
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#FFB347]" />
                      Fixed {stage.guaranteedPct}%
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#F57C00]" />
                      Growth {stage.growthPct}%
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="h-1.5 w-full bg-gradient-to-r from-[#F57C00] via-[#FFB347] to-[#4FA9D9]" />

        {/* Snapshot Strip + Key Insight + Life Moments */}
        <div className="bg-[#F8FBFE] border-b border-slate-200/80 px-6 sm:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2.5">
            {stage.snapshot.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#4FA9D9]/30 bg-white px-3.5 py-2 shadow-xs"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>
                <p className="text-sm font-extrabold text-[#123E78]">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-slate-700 font-medium lg:max-w-md leading-relaxed">
            <strong className="text-[#F57C00]">Why Act Now:</strong> {stage.whyNow}
          </p>
        </div>

        {/* Body: Carried Forward + Synchronized Plan Cards + Mistakes */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Carried Forward Strip */}
          {stage.carriedForward.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#4FA9D9]/30 bg-[#F0F8FC] px-4 py-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E5FAF] mr-1">
                Already Carried Forward:
              </span>
              {stage.carriedForward.map((cf) => (
                <span
                  key={cf}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-[#4FA9D9]/40 px-3 py-1 text-xs font-semibold text-[#123E78]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1E5FAF]" />
                  {cf}
                </span>
              ))}
            </div>
          )}

          {/* Synchronized Step-by-Step Plans Grid */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#123E78] flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#F57C00]" />
                Plans You Add at {stage.ageRange} (Click Any Card to Preview Live)
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {stage.products.map((prod, idx) => {
                const isActiveCard = idx === safeBenefitIdx
                const isUnlockedCard = idx < safeBenefitIdx
                return (
                  <div
                    key={prod.name}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      selectBenefit(idx)
                      stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        selectBenefit(idx)
                        stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                      }
                    }}
                    className="text-left h-full cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F57C00] rounded-xl"
                  >
                    <Card
                      className={`h-full border-2 transition-all py-0 gap-0 ${
                        isActiveCard
                          ? "border-[#F57C00] bg-white shadow-lg ring-2 ring-[#FFB347]/40 -translate-y-0.5"
                          : isUnlockedCard
                            ? "border-emerald-300 bg-emerald-50/30 hover:border-[#1E5FAF]"
                            : "border-slate-200 bg-[#F8FBFE] hover:border-[#1E5FAF] hover:bg-white hover:shadow-md"
                      }`}
                    >
                      <CardContent className="p-5 flex flex-col h-full gap-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold shrink-0 ${
                              isActiveCard
                                ? "bg-[#F57C00] text-white"
                                : isUnlockedCard
                                  ? "bg-emerald-500 text-white"
                                  : "bg-[#1E5FAF] text-white"
                            }`}
                          >
                            {isUnlockedCard ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : prod.step}
                          </span>
                          <Badge
                            variant="outline"
                            className={`text-[10px] font-bold ${CATEGORY_STYLES[prod.category]}`}
                          >
                            {prod.category}
                          </Badge>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide ml-auto">
                            {isActiveCard ? "LIVE NOW" : prod.priority}
                          </span>
                        </div>
                        <h4 className="font-bold text-base text-[#123E78] leading-snug group-hover:text-[#1E5FAF]">
                          {prod.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                          {prod.why}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Common Mistakes */}
          <div className="rounded-2xl border border-[#FFB347]/50 bg-[#FFF7EC] p-5 sm:p-6">
            <h4 className="text-sm sm:text-base font-bold text-[#9A3412] mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#F57C00]" />
              Mistakes to Avoid at {stage.ageRange}
            </h4>
            <div className="grid md:grid-cols-3 gap-3">
              {stage.mistakesToAvoid.map((m) => (
                <div
                  key={m}
                  className="flex items-start gap-2 rounded-xl bg-white p-3.5 border border-[#FFB347]/35 text-xs sm:text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#F57C00] shrink-0 mt-0.5" />
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next Chapter Preview Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5">
            <p className="text-xs sm:text-sm font-medium text-slate-700 flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-[#1E5FAF] shrink-0" />
              {stage.nextTeaser}
            </p>
            {activeIndex < STAGES.length - 1 && (
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  selectStage(activeIndex + 1, true)
                  stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                }}
                className="bg-[#1E5FAF] hover:bg-[#123E78] text-white font-bold shrink-0 cursor-pointer"
              >
                Move to {STAGES[activeIndex + 1].label}
                <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </Button>
            )}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2 border-t border-slate-100">
            <Button
              size="lg"
              asChild
              className="bg-gradient-to-r from-[#F57C00] to-[#FF9800] hover:from-[#E06D00] hover:to-[#F57C00] text-white font-bold shadow-md"
            >
              <Link href={`/book?topics=${stage.bookingTopics.join(",")}`}>
                Build My {stage.label} Plan <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-semibold"
            >
              <a
                href={getWhatsAppUrl(stage.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4 mr-1.5" />
                Discuss on WhatsApp
              </a>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => downloadStageChecklist(stage)}
              className="text-[#1E5FAF] hover:bg-[#F0F8FC] font-semibold cursor-pointer"
            >
              <Download className="h-4 w-4 mr-1.5" />
              Download Checklist
            </Button>
          </div>
        </div>
      </div>

      {/* Visual Full-Journey Summary */}
      <div className="rounded-3xl border border-[#4FA9D9]/30 bg-gradient-to-br from-[#F0F8FC] via-white to-[#FFF7EC] p-6 sm:p-8">
        <div className="text-center mb-7">
          <Badge
            variant="outline"
            className="mb-2 border-[#4FA9D9]/40 bg-white text-[#1E5FAF] font-semibold"
          >
            Full Lifetime Roadmap
          </Badge>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#123E78]">
            Jump Directly to Any Chapter
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STAGES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                selectStage(idx, true)
                stageTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
              className={`rounded-2xl border-2 p-5 text-left transition-all cursor-pointer ${
                idx === activeIndex
                  ? "border-[#F57C00] bg-white shadow-lg"
                  : "border-slate-200 bg-white hover:border-[#1E5FAF] hover:shadow-md"
              }`}
            >
              <span className="flex items-center justify-between mb-2">
                <span className="rounded-full bg-[#E8F4FC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E5FAF]">
                  CH.{s.chapter} • {s.ageRange}
                </span>
                <span className="text-[11px] font-bold text-[#F57C00]">
                  {s.products.length} Plans
                </span>
              </span>
              <span className="block text-base font-extrabold text-[#123E78]">{s.label}</span>
              <span className="block text-xs text-slate-600 mt-1 line-clamp-2">{s.storyHeadline}</span>
              <span className="mt-3 flex h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <span className="block bg-[#4FA9D9]" style={{ width: `${s.protectionPct}%` }} />
                <span className="block bg-[#FFB347]" style={{ width: `${s.guaranteedPct}%` }} />
                <span className="block bg-[#F57C00]" style={{ width: `${s.growthPct}%` }} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
