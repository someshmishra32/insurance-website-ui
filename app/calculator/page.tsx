import type { Metadata } from "next"
import { CalculatorPageClient } from "./calculator-page-client"

export const metadata: Metadata = {
  title: "Insurance, SIP & SWP Calculators | Life Cover Now",
  description:
    "Estimate Term, Health & Motor premiums, calculate life/health cover gaps, and plan SIP, SWP & retirement wealth goals.",
}

export default function CalculatorPage() {
  return <CalculatorPageClient />
}
