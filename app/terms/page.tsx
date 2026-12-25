import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, FileText } from "lucide-react"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use for Life Cover Now calculators, consultation bookings, educational content, and financial advisory services.",
}

export default function TermsPage() {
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
                <FileText className="h-3.5 w-3.5" />
                Terms of Use
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-[#123E78] mb-2">Terms &amp; Conditions</h1>
              <p className="text-sm text-muted-foreground">
                Last updated: December 2026 • {SITE_CONFIG.name}
              </p>
            </div>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">1. Scope of Website</h2>
              <p>
                {SITE_CONFIG.name} ({SITE_CONFIG.domain}) provides educational content, indicative calculators (Premium Estimator, Policy Health Check, SIP/SWP &amp; Pension tools), and appointment booking for insurance and wealth advisory services. {SITE_CONFIG.name} operates in association with <strong>{SITE_CONFIG.partnerAffiliation}</strong>.
              </p>
            </section>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">2. No Guarantee of Quotes or Returns</h2>
              <p>
                All calculator figures, policy health scores, SIP projections, and SWP cashflow charts are for illustration only. Actual insurance premiums depend on insurer underwriting, age, health disclosures, and policy wording. Market-linked investment returns are not guaranteed.
              </p>
            </section>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">3. User Responsibilities</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Provide accurate contact information when requesting a consultation or callback.</li>
                <li>Review official insurer brochures, Key Information Documents, and mutual fund Scheme Information Documents before making any purchase or investment.</li>
                <li>Disclose all material medical/vehicle history truthfully when applying for insurance policies to prevent claim disputes.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">4. External Links &amp; Third-Party Trademarks</h2>
              <p>
                Third-party insurer and AMC names are referenced strictly for comparison and education. External links (such as insurer brochures, WhatsApp Business, Instagram, and Facebook) are governed by those platforms&apos; own terms and privacy policies.
              </p>
            </section>

            <section className="space-y-3 text-sm md:text-base text-slate-700 leading-relaxed">
              <h2 className="text-xl font-bold text-[#123E78]">5. Contact &amp; Governing Law</h2>
              <p>
                These terms are governed by the laws of India. For questions regarding these terms, contact{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#1E5FAF] hover:underline">
                  {SITE_CONFIG.email}
                </a>.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
