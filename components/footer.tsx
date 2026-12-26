import Link from "next/link"
import { Facebook, Instagram, Mail, MessageCircle, Phone } from "lucide-react"
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config"

export function Footer() {
  return (
    <footer className="bg-[#0B2345] text-slate-200 pt-14 md:pt-16 pb-10 border-t border-[#1E5FAF]/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 mb-10 md:mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 shadow-sm shrink-0">
                <img src="/logo.png" alt={`${SITE_CONFIG.name} Logo`} className="h-full w-full object-contain" />
              </div>
              <h3 className="font-extrabold text-xl text-white tracking-tight">
                Life Cover <span className="text-[#FFB347]">Now</span>
              </h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Independent Insurance & Wealth Management advisory helping {SITE_CONFIG.stats.families} Indian families protect what matters and grow long-term wealth with transparent guidance.
            </p>
            <p className="text-xs text-slate-400">
              Associated with <strong className="text-slate-200">{SITE_CONFIG.partnerAffiliation}</strong>
              {SITE_CONFIG.bajajCapitalAgentCode ? ` • Agent Code: ${SITE_CONFIG.bajajCapitalAgentCode}` : ""}
              {SITE_CONFIG.amfiArn ? ` • ARN: ${SITE_CONFIG.amfiArn}` : ""}
              {SITE_CONFIG.irdaiPosCode ? ` • POSP/IRDAI: ${SITE_CONFIG.irdaiPosCode}` : ""}
            </p>
            {SITE_CONFIG.officeAddress && (
              <p className="text-xs text-slate-400">{SITE_CONFIG.officeAddress}</p>
            )}
            <p className="text-xs text-sky-200/90 leading-relaxed">
              <strong className="text-[#FFB347]">Face-to-Face:</strong> {SITE_CONFIG.inPersonCities.join(", ")}
              <br />
              <strong className="text-[#4FA9D9]">Online &amp; Phone:</strong> All Cities Across India
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white flex items-center justify-center hover:scale-105 transition-transform"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Business"
                className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:scale-105 transition-transform"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Insurance */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white">Insurance</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/compare?tab=term" className="hover:text-white transition-colors">
                  Term Insurance
                </Link>
              </li>
              <li>
                <Link href="/learn#term-vs-savings" className="hover:text-white transition-colors">
                  Life & Savings Plans
                </Link>
              </li>
              <li>
                <Link href="/compare?tab=health" className="hover:text-white transition-colors">
                  Health Insurance
                </Link>
              </li>
              <li>
                <Link href="/motor-insurance" className="hover:text-white transition-colors">
                  Motor Insurance
                </Link>
              </li>
              <li>
                <Link href="/policy-check" className="hover:text-white transition-colors">
                  Policy Health Check
                </Link>
              </li>
            </ul>
          </div>

          {/* Investments & Wealth */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white">Investments</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/investments#sip" className="hover:text-white transition-colors">
                  SIP Planning
                </Link>
              </li>
              <li>
                <Link href="/investments#mutual-funds" className="hover:text-white transition-colors">
                  Mutual Funds
                </Link>
              </li>
              <li>
                <Link href="/investments#pms" className="hover:text-white transition-colors">
                  PMS Services
                </Link>
              </li>
              <li>
                <Link href="/investments#swp" className="hover:text-white transition-colors">
                  SWP Income Plans
                </Link>
              </li>
              <li>
                <Link href="/investments#bonds" className="hover:text-white transition-colors">
                  Bonds & Fixed Income
                </Link>
              </li>
              <li>
                <Link href="/investments#wealth-management" className="hover:text-white transition-colors">
                  Wealth Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Resources */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white">Connect</h4>
            <ul className="space-y-3 text-sm text-slate-400 mb-4">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors break-all">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
            </ul>
            <div className="space-y-2 text-sm text-slate-400 pt-2 border-t border-slate-800">
              <Link href="/book" className="block hover:text-white transition-colors font-medium text-[#FFB347]">
                Book Appointment
              </Link>
              <a
                href={getWhatsAppUrl("Hi! I need assistance with a policy renewal or insurance claim.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white transition-colors"
              >
                Renew / Claim Assistance
              </a>
              <Link href="/life-stages" className="block hover:text-white transition-colors font-medium text-[#4FA9D9]">
                Plan by Age (Life Stages)
              </Link>
              <Link href="/ai-assistant" className="block hover:text-white transition-colors">
                AI Assistant
              </Link>
              <Link href="/faq" className="block hover:text-white transition-colors">
                FAQ Hub
              </Link>
              <Link href="/links" className="block hover:text-white transition-colors">
                Quick Bio Links
              </Link>
              <Link href="/calculator" className="block hover:text-white transition-colors">
                Calculators
              </Link>
              <Link href="/blog" className="block hover:text-white transition-colors">
                Learning Blog
              </Link>
              <Link href="/about" className="block hover:text-white transition-colors">
                About &amp; Advisors
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs text-slate-300/80 space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-200">
            <Link href="/privacy-policy" className="hover:text-[#FFB347] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#FFB347] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-[#FFB347] transition-colors">
              Regulatory Disclaimer
            </Link>
            <Link href="/transparency" className="hover:text-[#FFB347] transition-colors">
              Trust &amp; Transparency
            </Link>
          </div>
          <p className="leading-relaxed max-w-4xl mx-auto">
            <strong className="text-slate-100">Disclaimer:</strong> Associated with {SITE_CONFIG.partnerAffiliation}. Insurance is the subject matter of solicitation and subject to terms &amp; conditions. Mutual Fund investments and market-linked products (PMS, Bonds, SWP strategies) are subject to market risks; please read all scheme-related documents carefully before investing. Content on this website is for educational purposes only.
          </p>
          <p>© {new Date().getFullYear()} lifecovernow.in. All rights reserved.</p>
        </div>
        </div>
      </div>
    </footer>
  )
}
