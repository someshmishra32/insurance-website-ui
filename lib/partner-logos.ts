export const PARTNER_LOGO_MAP: Record<string, string> = {
  "bajaj capital": "/images/partners/bajaj-capital.svg",
  "hdfc life": "/images/partners/hdfc-life.svg",
  "icici prudential": "/images/partners/icici-prudential.svg",
  "max life": "/images/partners/axis-max-life.svg",
  "max life (axis bank)": "/images/partners/axis-max-life.svg",
  "axis max life": "/images/partners/axis-max-life.svg",
  "lic": "/images/partners/lic.svg",
  "lic of india": "/images/partners/lic.svg",
  "tata aia": "/images/partners/tata-aia.svg",
  "sbi life": "/images/partners/sbi-life.svg",
  "star health": "/images/partners/star-health.svg",
  "care health": "/images/partners/care-health.svg",
  "niva bupa": "/images/partners/niva-bupa.svg",
  "hdfc ergo": "/images/partners/hdfc-ergo.svg",
  "bajaj allianz": "/images/partners/bajaj-allianz.svg",
  "bajaj": "/images/partners/bajaj-allianz.svg",
  "aditya birla": "/images/partners/aditya-birla.svg",
  "icici lombard": "/images/partners/icici-lombard.svg",
  "reliance": "/images/partners/reliance.svg",
  "hdfc mutual fund": "/images/partners/hdfc-mf.svg",
  "icici pru amc": "/images/partners/icici-pru-mf.svg",
  "sbi mutual fund": "/images/partners/sbi-mf.svg",
  "nippon india mf": "/images/partners/nippon-india-mf.svg",
  "kotak mutual fund": "/images/partners/kotak-mf.svg",
  "mirae asset": "/images/partners/mirae-asset.svg",
  "dsp mutual fund": "/images/partners/dsp-mf.svg",
  "axis mutual fund": "/images/partners/axis-mf.svg",
}

export function getPartnerLogoPath(companyName: string): string | null {
  const key = companyName.trim().toLowerCase()
  if (PARTNER_LOGO_MAP[key]) return PARTNER_LOGO_MAP[key]
  for (const [k, v] of Object.entries(PARTNER_LOGO_MAP)) {
    if (key.includes(k)) return v
  }
  return null
}
