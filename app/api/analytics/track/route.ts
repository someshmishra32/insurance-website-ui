import { createClient, getSupabasePublicKey } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Skip silently when Supabase isn't configured
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !getSupabasePublicKey()) {
      return NextResponse.json({ success: true, skipped: true })
    }

    const body = await request.json()
    const { type, data } = body

    if (type !== "page_view" && type !== "conversion_event") {
      return NextResponse.json({ error: "Invalid tracking type" }, { status: 400 })
    }

    const supabase = await createClient()

    if (type === "page_view") {
      await supabase.from("page_views").insert({
        page_path: data.pagePath,
        page_title: data.pageTitle,
        referrer: data.referrer,
        session_id: data.sessionId,
        user_agent: data.userAgent,
        utm_source: data.utm?.source || null,
        utm_medium: data.utm?.medium || null,
        utm_campaign: data.utm?.campaign || null,
        utm_content: data.utm?.content || null,
        utm_term: data.utm?.term || null,
        device_type: data.deviceType,
        browser: data.browser,
      })
    } else {
      await supabase.from("conversion_events").insert({
        event_type: data.eventType,
        event_label: data.eventLabel || null,
        event_value: data.eventValue || null,
        page_path: data.pagePath,
        session_id: data.sessionId,
        lead_id: data.leadId || null,
        metadata: data.metadata || null,
      })
    }

    return NextResponse.json({ success: true })
  } catch {
    // Analytics failures should always be silent and non-blocking
    return NextResponse.json({ success: true })
  }
}
