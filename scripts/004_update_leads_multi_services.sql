-- Migration: Allow multiple selected services and align leads table columns
-- Run this safely in your Supabase SQL Editor (idempotent)

-- 1. Drop legacy single-service CHECK constraints if present
ALTER TABLE IF EXISTS public.leads DROP CONSTRAINT IF EXISTS leads_insurance_type_check;

-- 2. Widen insurance_type so multiple comma-separated services fit cleanly
ALTER TABLE IF EXISTS public.leads
  ALTER COLUMN insurance_type TYPE TEXT;

-- 3. Ensure appointment & tracking columns exist
ALTER TABLE IF EXISTS public.leads
  ADD COLUMN IF NOT EXISTS preferred_datetime TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS ip_address TEXT,
  ADD COLUMN IF NOT EXISTS user_agent TEXT,
  ADD COLUMN IF NOT EXISTS selected_services TEXT[];

-- 4. Keep ip_address flexible (TEXT) if created previously as INET
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'leads'
      AND column_name = 'ip_address'
      AND data_type = 'inet'
  ) THEN
    ALTER TABLE public.leads ALTER COLUMN ip_address TYPE TEXT USING ip_address::TEXT;
  END IF;
END $$;

-- 5. Verify public insert policy is active
ALTER TABLE IF EXISTS public.leads ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can insert leads" ON public.leads;
DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;

CREATE POLICY "Anyone can insert leads"
  ON public.leads
  FOR INSERT
  TO public
  WITH CHECK (true);
