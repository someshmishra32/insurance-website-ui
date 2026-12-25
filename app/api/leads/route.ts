import { createClient as createSupabaseClient } from "@supabase/supabase-js"
import { createAdminClient, getSupabasePublicKey } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

function normalizeIndianPhone(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "")
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2)
  }
  return digits
}

function validateName(name: string): string | null {
  if (!name || !name.trim()) return "Name is required"
  if (name.trim().length < 3) return "Name must be at least 3 characters long"
  if (!/^[a-zA-Z\s.]+$/.test(name.trim())) return "Name can only contain letters, spaces, and dots"
  return null
}

function validateEmail(email: string): string | null {
  if (!email || !email.trim()) return "Email is required"
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  if (!emailRegex.test(email.trim())) return "Please enter a valid email address"
  return null
}

function validatePhone(phone: string): string | null {
  if (!phone || !phone.trim()) return "Mobile number is required"
  const normalized = normalizeIndianPhone(phone)
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9"
  }
  return null
}

function validatePreferredDateTime(dateTimeString: string): string | null {
  if (!dateTimeString || !dateTimeString.trim()) return "Preferred date and time is required"
  const selectedDateTime = new Date(dateTimeString)
  if (isNaN(selectedDateTime.getTime())) return "Invalid date and time format"
  if (selectedDateTime <= new Date()) return "Please select a future date and time"
  return null
}

function getClientIp(request: NextRequest): string | null {
  const realIp = request.headers.get("x-real-ip")?.trim()
  if (realIp) return realIp
  // x-forwarded-for can contain a comma-separated list; Postgres INET only accepts a single IP
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return forwarded || null
}

export async function POST(request: NextRequest) {
  try {
    let body: Record<string, unknown>
    try {
      body = (await request.json()) as Record<string, unknown>
    } catch {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 })
    }

    const name = typeof body.name === "string" ? body.name : ""
    const email = typeof body.email === "string" ? body.email : ""
    const phone = typeof body.phone === "string" ? body.phone : ""
    const preferredDateTime = typeof body.preferredDateTime === "string" ? body.preferredDateTime : ""
    const specificNeeds = typeof body.specificNeeds === "string" ? body.specificNeeds : ""
    const sourcePage = typeof body.sourcePage === "string" ? body.sourcePage : "/"
    const utm = body.utm && typeof body.utm === "object" ? (body.utm as Record<string, string>) : undefined

    // Support both multi-select array (insuranceTypes) and legacy single string (insuranceType)
    const rawList = Array.isArray(body.insuranceTypes)
      ? body.insuranceTypes.filter((v): v is string => typeof v === "string" && v.trim().length > 0)
      : []
    const fallbackSingle = typeof body.insuranceType === "string" ? body.insuranceType.trim() : ""
    const selectedServices =
      rawList.length > 0
        ? Array.from(new Set(rawList.map((s) => s.trim())))
        : fallbackSingle
          ? Array.from(new Set(fallbackSingle.split(",").map((s) => s.trim()).filter(Boolean)))
          : []

    // Validate all inputs BEFORE touching Supabase
    const nameError = validateName(name)
    const emailError = validateEmail(email)
    const phoneError = validatePhone(phone)
    const dateTimeError = validatePreferredDateTime(preferredDateTime)

    if (nameError || emailError || phoneError || dateTimeError) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields.",
          fieldErrors: {
            ...(nameError ? { name: nameError } : {}),
            ...(emailError ? { email: emailError } : {}),
            ...(phoneError ? { phone: phoneError } : {}),
            ...(dateTimeError ? { preferredDateTime: dateTimeError } : {}),
          },
        },
        { status: 400 }
      )
    }

    if (selectedServices.length === 0) {
      return NextResponse.json({ error: "Please select at least one service." }, { status: 400 })
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const hasServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY)
    const publicKey = getSupabasePublicKey()

    if (!supabaseUrl || (!hasServiceRole && !publicKey)) {
      return NextResponse.json(
        {
          code: "DB_NOT_CONFIGURED",
          error:
            "Online booking storage is not connected yet. Tap below to send your full appointment request directly to our WhatsApp Business.",
        },
        { status: 503 }
      )
    }

    const cleanPhone = normalizeIndianPhone(phone)
    const insuranceTypeValue = selectedServices.join(", ")

    const payload: Record<string, unknown> = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: cleanPhone,
      insurance_type: insuranceTypeValue,
      preferred_datetime: preferredDateTime || null,
      specific_needs: specificNeeds.trim() || null,
      source_page: sourcePage,
      utm_source: utm?.source || null,
      utm_medium: utm?.medium || null,
      utm_campaign: utm?.campaign || null,
      ip_address: getClientIp(request),
      user_agent: request.headers.get("user-agent") || null,
    }

    let leadId: string | null = null
    let insertError: { code?: string; message?: string } | null = null

    if (hasServiceRole) {
      const supabase = createAdminClient()
      const { data, error } = await supabase.from("leads").insert(payload).select("id").single()
      leadId = data?.id ?? null
      insertError = error
    } else {
      // With public anon/publishable key, RLS allows INSERT without SELECT
      const supabase = createSupabaseClient(supabaseUrl, publicKey!, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
      const { error } = await supabase.from("leads").insert(payload)
      insertError = error
    }

    if (insertError) {
      console.error("[Leads API] Database insert error:", {
        code: insertError.code,
        message: insertError.message,
      })

      if (insertError.code === "23505") {
        return NextResponse.json(
          {
            code: "DUPLICATE_EMAIL",
            error: "This email is already registered with us. Message us on WhatsApp Business for faster follow-up.",
          },
          { status: 409 }
        )
      }

      if (insertError.code === "23514" || insertError.code === "22001") {
        return NextResponse.json(
          {
            code: "SCHEMA_OUTDATED",
            error:
              "Database needs the multi-service migration (scripts/004_update_leads_multi_services.sql). Please confirm via WhatsApp Business meanwhile.",
          },
          { status: 500 }
        )
      }

      if (insertError.code === "42501") {
        return NextResponse.json(
          {
            code: "RLS_BLOCKED",
            error:
              "Database permissions (RLS) blocked public lead inserts. Run scripts/004_update_leads_multi_services.sql or add SUPABASE_SERVICE_ROLE_KEY in .env.local.",
          },
          { status: 500 }
        )
      }

      return NextResponse.json(
        {
          code: "DB_ERROR",
          error: "Could not save your booking right now. Please tap below to confirm instantly on WhatsApp Business.",
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      leadId,
      services: selectedServices,
    })
  } catch (error) {
    console.error("[Leads API] Unexpected error:", error)
    return NextResponse.json(
      {
        code: "UNEXPECTED_ERROR",
        error: "Unable to complete online booking right now. Please confirm instantly on WhatsApp Business below.",
      },
      { status: 500 }
    )
  }
}
