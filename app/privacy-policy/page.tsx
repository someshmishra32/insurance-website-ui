import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Life Cover Now collects, uses, protects, and deletes your personal data in line with India's DPDP Act 2023.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0F8FC] to-white">
      <main id="main-content" className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5FAF] hover:text-[#F57C00] mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="rounded-2xl border border-[#4FA9D9]/25 bg-white p-7 md:p-10 shadow-sm space-y-8">
            <div className="border-b pb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F4FC] px-3 py-1 text-xs font-semibold text-[#1E5FAF] mb-3">
                <Lock className="h-3.5 w-3.5" />
                DPDP Act 2023 Aligned
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#123E78] mb-2">Privacy Policy</h1>
              <p className="text-sm text-muted-foreground">
                Last updated: December 2026 • {SITE_CONFIG.name} ({SITE_CONFIG.domain})
              </p>
            </div>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">1. Information We Collect</h2>
              <p>
                When you book a free consultation, request a policy health check, download a guide, or contact us via WhatsApp Business, we may collect:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Your name, email address, and Indian mobile/WhatsApp number.</li>
                <li>Services you select (e.g., Term Life, Health, Motor, SIP, Mutual Funds, PMS, SWP, Bonds).</li>
                <li>Preferred consultation slot and optional notes/policy details you choose to share.</li>
                <li>Basic non-sensitive analytics (page views, UTM source, browser/device type) to improve website usability.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">2. How We Use Your Information</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>To schedule and conduct your requested insurance or wealth advisory consultation.</li>
                <li>To prepare comparisons, policy gap audits, and investment illustrations tailored to your goals.</li>
                <li>To communicate renewal reminders, claim guidance, or requested updates via call, email, or WhatsApp Business.</li>
                <li><strong>We never sell or rent your personal data to third-party call centers or spam brokers.</strong></li>
              </ul>
            </section>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">3. Data Sharing & Storage</h2>
              <p>
                Appointment submissions are stored securely using encrypted cloud database infrastructure (Supabase). Information is shared only with licensed insurers, AMCs, or {SITE_CONFIG.partnerAffiliation} platforms when you explicitly choose to proceed with a proposal, policy audit, or investment transaction.
              </p>
            </section>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">4. Your Rights Under India&apos;s DPDP Act</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Request access to or correction of the personal details you submitted.</li>
                <li>Withdraw consent for advisory follow-up at any time.</li>
                <li>Request deletion of your contact records from our booking database.</li>
              </ul>
            </section>

            <section className="rounded-xl bg-[#F0F8FC] border border-[#4FA9D9]/30 p-5 text-sm text-slate-700 space-y-1.5">
              <h2 className="font-bold text-[#123E78] flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#1E5FAF]" />
                Privacy & Grievance Contact
              </h2>
              <p>
                To update, access, or delete your data, email{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#1E5FAF] hover:underline">
                  {SITE_CONFIG.email}
                </a>{" "}
                or message us on WhatsApp Business at <strong>{SITE_CONFIG.phoneDisplay}</strong>.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
