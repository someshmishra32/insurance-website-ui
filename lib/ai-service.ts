import { GoogleGenerativeAI } from "@google/generative-ai"
import { INSURANCE_KNOWLEDGE_BASE, getRelevantKnowledge } from "./insurance-knowledge-base"

/**
 * AI Service Layer
 * Handles communication with Gemini (preferred) or OpenAI API
 * Used for: Chat responses, recommendations, policy analysis
 * Enhanced with comprehensive insurance knowledge base for instant accurate answers
 */

const BASE_SYSTEM_PROMPT = `You are the Life Cover Now Insurance & Wealth AI Assistant for Indian families and investors (associated with Bajaj Capital). You provide clear, unbiased, IRDAI/SEBI-compliant guidance.

YOUR EXPERTISE:
- Insurance Protection: Term Life, Life/Savings, Guaranteed Returns, Health (Individual, Family Floater, Senior Citizen, Super Top-Up), Critical Illness, Motor (Car, EV, Two-Wheeler, Zero-Dep, NCB), Travel & Home Insurance
- Wealth & Income Solutions: SIP, Mutual Funds, ELSS, PMS (₹50L+ SEBI threshold), SWP Monthly Income, Bonds, Corporate FDs, NCDs, NPS & Annuity Plans
- Life-Stage Planning: 20s, 30s, 40s & Parents Care, Self-Employed / Business Owners, 50s Pre-Retirement & 60+ Retirement Income
- Appointments: Face-to-Face Meetings in Mumbai, Thane, Palghar, Navi Mumbai & Pune; Online Video Call & Telephonic Call across All Other Cities in India

RESPONSE GUIDELINES:
1. Use crisp bullet points, short summaries, and plain English
2. Mention waiting periods, room rent caps, co-pay, exclusions, and market risks honestly
3. Clearly differentiate Old Tax Regime (80C/80D) vs New Tax Regime rules
4. Always remind users that calculators/estimates are illustrative and suggest booking a free consultation (/book) for personalized plans
5. Never guarantee market-linked returns`

export interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

class AIService {
  private apiKey: string
  private model: string
  private geminiApiKey: string
  private geminiModel: string

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || ""
    this.model = process.env.OPENAI_MODEL || "gpt-4o-mini"
    this.geminiApiKey = process.env.GEMINI_API_KEY || ""
    this.geminiModel = (process.env.GEMINI_MODEL || "gemini-1.5-flash").split('#')[0].trim()

    console.log("[AI Service] Initialized:", {
      openaiModel: this.model,
      openaiApiKeyPresent: !!this.apiKey,
      geminiModel: this.geminiModel,
      geminiApiKeyPresent: !!this.geminiApiKey,
    })
  }

  async chat(messages: ChatMessage[]): Promise<string> {
    // DEMO MODE: Using demo responses instead of real API
    const USE_DEMO_MODE = false

    if (USE_DEMO_MODE) {
      // Always use local demo responses
      return this.getDemoResponse(messages[messages.length - 1]?.content || "")
    }

    // Prefer Gemini if configured
    if (this.geminiApiKey) {
      try {
        return await this.callGemini(messages)
      } catch (error) {
        console.error("[AI Service] Gemini call failed, falling back to OpenAI or demo:", error)
      }
    }

    // Fallback to OpenAI if configured
    if (!this.apiKey) {
      // No real API configured at all; use demo responses
      return this.getDemoResponse(messages[messages.length - 1]?.content || "")
    }

    try {
      console.log("[AI Service] Calling OpenAI API with model:", this.model)

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            { role: "system", content: BASE_SYSTEM_PROMPT },
            ...messages,
          ],
          temperature: 0.7,
          max_tokens: 500,
          top_p: 0.9,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        console.error("[AI Service] OpenAI API Error:", {
          status: response.status,
          statusText: response.statusText,
          error: error,
        })

        // If quota, rate limits, or temporary issues occur, gracefully fall back
        // to the local demo responses so the chat keeps working.
        if (response.status === 401) {
          console.warn("[AI Service] Invalid API key. Falling back to demo responses.")
          return this.getDemoResponse(messages[messages.length - 1]?.content || "")
        }
        if (response.status === 429) {
          console.warn("[AI Service] Rate limit or quota exceeded. Falling back to demo responses.")
          return this.getDemoResponse(messages[messages.length - 1]?.content || "")
        }
        if (response.status === 500) {
          console.warn("[AI Service] OpenAI API unavailable. Falling back to demo responses.")
          return this.getDemoResponse(messages[messages.length - 1]?.content || "")
        }

        // For other errors, still throw so the API route can surface details.
        throw new Error(error.error?.message || `OpenAI API error: ${response.statusText}`)
      }

      const data = await response.json()
      console.log("[AI Service] Got response from OpenAI")
      return data.choices[0]?.message?.content || "Sorry, I couldn't generate a response."
    } catch (error) {
      console.error("[AI Service] Error:", error)
      throw error
    }
  }

  private async callGemini(messages: ChatMessage[]): Promise<string> {
    const genAI = new GoogleGenerativeAI(this.geminiApiKey)
    const model = genAI.getGenerativeModel({ model: this.geminiModel })

    const conversationText =
      BASE_SYSTEM_PROMPT +
      "\n\n" +
      messages
        .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
        .join("\n")

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: conversationText }],
        },
      ],
    })

    const text = result.response.text?.()
    return text && text.trim().length > 0
      ? text
      : "Sorry, I couldn't generate a response right now."
  }

  private getDemoResponse(userMessage: string): string {
    // Demo responses using insurance knowledge base for quick and accurate answers
    const message = userMessage.toLowerCase()

    // IMPORTANT: Check specific topics FIRST, then quick answers
    // This ensures detailed responses for specific questions

    // Critical Illness Insurance - Check FIRST (before general health/illness checks)
    if (message.includes("critical illness") || message.includes("critical illness rider") || message.includes("critical illness insurance")) {
      const kb = INSURANCE_KNOWLEDGE_BASE.criticalIllness
      return `**Critical Illness Insurance** pays a lump sum when diagnosed with serious illnesses like cancer, heart attack, or stroke. Unlike health insurance, you get money as per diagnosis, not just for treatment costs.

**Covers Illnesses:**
${kb.coveredIllnesses.slice(0, 6).map(i => `• ${i}`).join("\n")}

**Key Benefits:**
${kb.benefits.slice(0, 3).map(b => `• ${b}`).join("\n")}

**Coverage Amount:** ${kb.coverageAmount}
**Cost Range:** ${kb.costRange}
**Claim Timeline:** 15-30 days from diagnosis

**Tip:** Buy as a rider (add-on) to health insurance for ₹40-80/month. Complements health insurance perfectly - health covers bills, critical illness covers income loss.

Want to know how critical illness compares to health insurance, or need help with coverage planning?`
    }

    // Meeting Modes & Cities
    if (
      message.includes("mumbai") ||
      message.includes("thane") ||
      message.includes("palghar") ||
      message.includes("navi mumbai") ||
      message.includes("pune") ||
      message.includes("face to face") ||
      message.includes("face-to-face") ||
      message.includes("in-person") ||
      message.includes("city") ||
      message.includes("appointment") ||
      message.includes("book") ||
      message.includes("meeting") ||
      message.includes("pdf") ||
      message.includes("free")
    ) {
      return `**Consultation Modes & Service Cities — Life Cover Now**

• **Face-to-Face (In-Person) Meetings:** Available in **Mumbai, Thane, Palghar, Navi Mumbai & Pune**.
• **Online Video Call (Google Meet / Zoom):** Available across **All Cities in India**.
• **Telephonic Call:** Direct callback anywhere in India (Mon–Sat business hours).

**Is it free?**
Yes! Your initial consultation, Calculator walkthrough, and Policy Health Check PDF audit are **100% free** with zero obligation.

**How to book:**
• Visit **/book** to select multiple services, choose **Face-to-Face / Online / Phone**, pick your city, and lock a time slot.
• Or share your policy PDF directly on **WhatsApp Business (+91 70211 55995)**.`
    }

    // Motor Insurance
    if (message.includes("motor") || message.includes("car") || message.includes("bike") || message.includes("ev") || message.includes("zero-dep") || message.includes("zero dep") || message.includes("ncb")) {
      return `**Motor Insurance (Car, EV & Two-Wheeler)**

• **Third-Party Only:** Legally mandatory, covers third-party injury/property — **no damage to your own vehicle**.
• **Comprehensive:** Covers your own vehicle + third-party against accidents, theft, fire & floods.
• **Zero-Depreciation (Bumper-to-Bumper):** Pays full part value without depreciation cuts on plastic, rubber, fiber & glass (best for vehicles 0–5 yrs old).

**Smart Add-Ons to Check:**
• **Engine & Gearbox Protect** (critical during monsoon waterlogging)
• **Return to Invoice (RTI)** (full on-road value in total loss/theft)
• **EV Battery & Charger Cover** (for electric vehicles)
• **Consumables Cover** (oil, coolant, nuts/bolts)

**NCB Tip:** Transfer your No Claim Bonus (up to 50%) when changing cars, and never let a policy lapse past 90 days! Try our live **Motor Estimator** on **/** or visit **/motor-insurance**.`
    }

    // SWP Monthly Retirement Income
    if (message.includes("swp") || message.includes("monthly income") || message.includes("50+") || message.includes("retire")) {
      return `**SWP (Systematic Withdrawal Plan) — Monthly Retirement Income**

An SWP lets you invest a retirement corpus in suitable hybrid/debt funds and draw a **fixed monthly payout** straight to your bank while the remaining corpus stays invested to counter inflation.

**Why Many Retirees Pair SWP + Bonds:**
• **Tax efficiency:** Unlike FD interest (100% taxed at slab), only the *gain* component of redeemed SWP units is taxed.
• **Flexibility:** Increase, pause, or reduce monthly payouts anytime.
• **Safe Withdrawal Rule:** Keep annual withdrawals around **5–7%** of corpus (e.g. ₹25K–₹35K/mo per ₹60L) and keep 12–24 months of expenses in a Liquid/FD buffer.

Model your exact corpus longevity using our live **SWP Calculator** on **/** or **/investments**.`
    }

    // PMS (Portfolio Management Services)
    if (message.includes("pms") || message.includes("portfolio management") || message.includes("hni")) {
      return `**PMS (Portfolio Management Services) in India**

• **SEBI Minimum Investment:** **₹50 Lakh** per mandate.
• **Direct Ownership:** Stocks are held directly in your own demat account for full transparency.
• **Best For:** HNIs, founders & seasoned investors who already hold a strong mutual fund core and want focused, high-conviction equity portfolios.

**What to Check Before Investing:**
• Multi-year performance across market cycles & maximum drawdown history
• Fixed fee vs performance fee (with high-watermark clause)
• Liquidity & exit load terms

*(Market-linked investments carry risk; not guaranteed.)* Book a review on **/book?topic=pms** to compare PMS strategies.`
    }

    // Guaranteed Returns Plans
    if (message.includes("guaranteed") || message.includes("parents") || message.includes("fixed return")) {
      return `**Guaranteed Returns Plans (Fixed Goals & Parents Security)**

Non-market-linked plans lock in **predetermined payouts** at maturity or as regular annual/monthly income — helpful when capital certainty matters more than beating inflation by a wide margin.

**Where They Fit Best:**
• **Parents' income security** alongside senior citizen health cover
• **Fixed short/medium milestones** where you cannot risk market dips near the payout date
• **De-risking in your 50s** as a predictable floor alongside equity/SWP

**Balance Tip:** Always secure a **pure Term Plan + Health Cover** first, and compare post-tax IRR against Corporate FDs, AAA Bonds, and Hybrid Mutual Funds before committing.`
    }

    // SIP / Mutual Funds / ELSS / Bonds / Corporate FD
    if (message.includes("sip") || message.includes("mutual fund") || message.includes("bond") || message.includes("elss") || message.includes("fd") || message.includes("1 crore") || message.includes("crore")) {
      return `**SIP, Mutual Funds, ELSS & Bonds — Smart Wealth Building**

• **Goal-Based SIP:** Start early with a **10% annual Step-Up SIP**. *Illustrative math:* ~₹15,000/month at 12% p.a. grows to roughly **₹1 Crore in ~17 years** (illustrative only, market risks apply).
• **SIP vs FD:** FDs protect capital for **1–3 yr goals & emergency funds** (interest taxed at slab). Equity SIPs help beat inflation for **7–15+ yr goals**.
• **ELSS vs NPS:** ELSS offers market-linked tax saving (3-yr lock-in, shortest under Old Regime 80C). NPS focuses strictly on retirement corpus with low fund charges.
• **Bonds & Corporate FDs:** Provide predictable fixed yields to stabilize equity volatility.

Explore all options & live growth charts on **/investments** or book a personalized review on **/book**.`
    }

    // Life Stage / Age / Self-Employed
    if (message.includes("20s") || message.includes("30s") || message.includes("40s") || message.includes("age") || message.includes("life stage") || message.includes("self-employed") || message.includes("self employed") || message.includes("business owner")) {
      return `**Age & Life-Stage Financial Roadmap**

• **20s (Early Career):** Pure Term Plan (lock lowest rate), Individual Health, 6-mo Emergency Fund, Step-Up SIP & Motor cover.
• **28–35 (Young Family):** Upgrade Term for loans (12–15×), Family Floater Health (₹10L–₹15L+), Child Education SIP, Guaranteed Returns & Zero-Dep Motor.
• **36–49 (Peak & Parents):** Separate Senior Health for parents, Guaranteed Income for parents, Super Top-Up, Step-Up Retirement SIP, Bonds/Corporate FDs & NPS.
• **Self-Employed / Business:** High Term cover (check MWP Act), Personal + Family Health & CI, Keyman/Group cover, Big-Corpus Mutual Funds, PMS (₹50L+) & Liquidity Buffer.
• **50+ / 60+ (Pre-Retirement & Retirement):** De-risk into Hybrid/Bonds/Guaranteed Pension, then switch to **SWP monthly paycheck** + Senior Health Shield.

Explore the full interactive roadmap on **/life-stages**!`
    }

    // Pension & Investment Plans - Check FIRST (before general pension checks)
    if (message.includes("pension plan") || message.includes("retirement plan") || message.includes("nps") || message.includes("ulip") || message.includes("endowment")) {
      const kb = INSURANCE_KNOWLEDGE_BASE.pensionInvestmentPlans
      return `**Pension & Investment Plans** - Building wealth for retirement:

**Plan Types:**
• **NPS (National Pension System):** Market-linked, lowest charges, disciplined retirement lock-in
• **ULIP:** Insurance + Market investment (compare charges carefully vs Term + Mutual Funds)
• **Guaranteed / Endowment:** Fixed non-market payouts for conservative goals
• **SWP + Bonds:** Flexible monthly cashflow for retirement years

**Key Benefits:**
${kb.benefits.slice(0, 4).map(b => `• ${b}`).join("\n")}

**Tax Benefits:**
${kb.taxBenefits.slice(0, 3).map(t => `• ${t}`).join("\n")}

**Rule of Thumb:** Aim for **25× annual retirement expenses** as a target corpus (e.g., ₹50,000/month expenses ≈ ₹1.5 Cr+ inflation-adjusted corpus).

Try our **Smart Pension** & **SWP** calculators on **/calculator** or visit **/life-stages**!`
    }

    // Term Life Insurance - Comprehensive
    if (message.includes("term") && message.includes("life")) {
      const kb = INSURANCE_KNOWLEDGE_BASE.termLife
      return `**Term Life Insurance** is a pure protection plan that provides death benefits for a fixed period (10-40 years). It's the most affordable life insurance option.

**Key Features:**
${kb.keyFeatures.slice(0, 3).map(f => `• ${f}`).join("\n")}

**Cost:** ${kb.costRange}
**Coverage Needed:** ${kb.coverageNeeded}
**Best For:** ${kb.whoBest}

**Premium depends on:**
${kb.premiumFactors.slice(0, 4).map(f => `• ${f}`).join("\n")}

**Tax Benefit:** Under the Old Tax Regime, premiums qualify under Section 80C (up to ₹1.5L/yr). Claim payouts are generally tax-free for nominees under Section 10(10D).

Would you like to know more about coverage calculation, comparing plans, or specific features?`
    }

    // Health Insurance - Comprehensive
    if (message.includes("health") && message.includes("insurance")) {
      const kb = INSURANCE_KNOWLEDGE_BASE.healthInsurance
      return `**Health Insurance** protects you from medical emergencies and covers hospitalization, treatments, and diagnostics.

**Types Available:**
${Object.entries(kb.types).slice(0, 3).map(([k, v]) => `• **${k.charAt(0).toUpperCase() + k.slice(1)}**: ${v}`).join("\n")}

**Key Coverage:**
${Object.entries(kb.coverage).slice(0, 4).map(([k, v]) => `• **${k}**: ${v}`).join("\n")}

**Recommended Coverage:** ${kb.sumInsuredNeeded}
**Cost Range:** ${kb.costRange}
**Waiting Periods:** Accidents = 0 days, Pre-existing = 1-4 years

**Claim Timeline:** 7-10 days for paperless, 15-20 days for regular claims.

Need help choosing a plan or understanding a specific feature?`
    }

    // Cost / Premium questions
    if (message.includes("cost") || message.includes("premium") || message.includes("price")) {
      const kb = INSURANCE_KNOWLEDGE_BASE.costConsiderations
      return `**Insurance Premium Factors** - What affects how much you pay:

**PRIMARY FACTORS:**
${Object.entries(kb.premiumFactors).slice(0, 4).map(([k, v]) => `• **${k}**: ${v}`).join("\n")}

**Payment Options:**
${Object.entries(kb.paymentModes).slice(0, 3).map(([k, v]) => `• **${k}**: ${v}`).join("\n")}

**Cost Reduction Tips:**
${kb.cost.slice(0, 3).map((d: string) => `• ${d}`).join("\n")}

**Budget Combination:** For ₹1000/month you can get: Term insurance (₹500/month) + Health insurance (₹300/month) + Critical illness rider (₹150/month) + Reserve (₹50/month)

Remember: Insurance is an investment in peace of mind. Better to buy more coverage than regret later.

What type of insurance are you looking to buy? I can give exact cost estimates.`
    }

    // Claims Process
    if (message.includes("claim")) {
      const kb = INSURANCE_KNOWLEDGE_BASE.claimsProcess
      return `**Insurance Claims Process** - How to claim and get faster settlements:

**General Steps:**
${kb.generalSteps.slice(0, 4).map(s => `${kb.generalSteps.indexOf(s) + 1}. ${s}`).join("\n")}

**Health Insurance Claims:**
• **Cashless:** Notify insurer before admission → Hospital handles rest → Pay only co-pay
• **Reimbursement:** Discharge → Collect bills → Submit to insurer → Get money within 7-15 days

**Required Documents:**
${kb.healthInsuranceClaim.requiredDocs.slice(0, 4).map(d => `• ${d}`).join("\n")}

**Timeline:** 7-10 days for paperless, 20-30 days for paper claims

**Pro Tips:**
• Notify insurer BEFORE major expenses when possible
• Use cashless at network hospitals to avoid payment hassle
• Keep all bills organized right from admission
• Submit documents within 30 days for faster processing

Which type of claim are you making - health or life insurance?`
    }

    // Comparisons
    if (message.includes("compare") || message.includes("difference") || message.includes("vs")) {
      const kb = INSURANCE_KNOWLEDGE_BASE.policyComparisons
      return `**Insurance Plan Comparisons** - Choosing what's best for you:

**Common Comparisons:**

**TERM vs WHOLE LIFE:**
• Term: ${kb.termVsWholeLlife.term.cost} for ${kb.termVsWholeLlife.term.protection} coverage
• Whole Life: ${kb.termVsWholeLlife.wholeLlife.cost} for ${kb.termVsWholeLlife.wholeLlife.protection} coverage
• **Verdict:** ${kb.termVsWholeLlife.verdict}

**HEALTH vs CRITICAL ILLNESS:**
• Health insurance: Covers actual hospital bills
• Critical illness: Lump sum for specified illnesses
• **Verdict:** ${kb.healthVsCritical.verdict}

**ULIP vs ENDOWMENT:**
• ULIP: Market-linked (8-12% possible), ${kb.ulipVsEndowment.ulip.charges} charges
• Endowment: Guaranteed (4-5%), higher premium
• **Verdict:** ${kb.ulipVsEndowment.verdict}

**FAMILY FLOATER vs INDIVIDUAL:**
• Family: ₹200-300/month for entire family (cost-effective)
• Individual: More flexible, higher cost per person
• **Verdict:** ${kb.familyFloaterVsIndividual.verdict}

**Ideal Insurance Combination:**
${INSURANCE_KNOWLEDGE_BASE.generalTips.slice(5, 8).join("\n")}

What comparison would help you most with your decision?`
    }

    // Default helpful response
    return `Thank you for your question! I'm your **Life Cover Now Insurance & Wealth AI Assistant**. I can help with:

📚 **Knowledge Areas:**
• **Protection:** Term Life, Guaranteed Returns, Health (Individual/Family/Senior), Critical Illness & Motor (Car/EV/Bike)
• **Wealth & Income:** SIP, Mutual Funds, ELSS, PMS (₹50L+), SWP Monthly Income, Bonds, Corporate FDs & NPS
• **Life-Stage Planning:** What to buy in your 20s, 30s, 40s, Self-Employed, 50s & Retirement (60+)
• **Appointments & Cities:** Face-to-Face in **Mumbai, Thane, Palghar, Navi Mumbai & Pune** — or **Online Video / Phone** across India

**Try asking:**
1. "SIP vs FD: which is better?"
2. "How does SWP generate monthly retirement income?"
3. "What should a self-employed person buy?"
4. "What add-ons should I pick for Car / EV Motor Insurance?"
5. "Do you offer Face-to-Face meetings in Thane or Pune?"`
  }
}

export const aiService = new AIService()
