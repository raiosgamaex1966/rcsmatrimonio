-- Wedding Details (Singular configuration per tenant)
CREATE TABLE public.wedding_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  bride TEXT NOT NULL DEFAULT 'Noiva',
  groom TEXT NOT NULL DEFAULT 'Noivo',
  wedding_date TEXT NOT NULL DEFAULT '',
  engagement_date TEXT NOT NULL DEFAULT '',
  venue TEXT NOT NULL DEFAULT '',
  budget NUMERIC NOT NULL DEFAULT 0,
  wedding_theme TEXT NOT NULL DEFAULT '',
  love_story TEXT NOT NULL DEFAULT '',
  venue_info JSONB DEFAULT '{}',
  honeymoon JSONB DEFAULT '{}',
  preferences JSONB DEFAULT '{}',
  photos JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(tenant_id)
);

CREATE INDEX idx_wedding_details_tenant ON public.wedding_details(tenant_id);
GRANT ALL ON public.wedding_details TO authenticated, service_role;
ALTER TABLE public.wedding_details ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Wedding details tenant access" ON public.wedding_details
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));

-- Trigger updated_at
CREATE TRIGGER update_wedding_details_updated_at
  BEFORE UPDATE ON public.wedding_details
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Tasks (Unified checklists, tasks, dates)
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  label TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT false,
  priority TEXT,
  due TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_tasks_tenant ON public.tasks(tenant_id);
CREATE INDEX idx_tasks_category ON public.tasks(category);
GRANT ALL ON public.tasks TO authenticated, service_role;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tasks tenant access" ON public.tasks
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Timeline Items
CREATE TABLE public.timeline_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  time TEXT NOT NULL,
  icon TEXT NOT NULL,
  title TEXT NOT NULL,
  "desc" TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_timeline_items_tenant ON public.timeline_items(tenant_id);
GRANT ALL ON public.timeline_items TO authenticated, service_role;
ALTER TABLE public.timeline_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Timeline tenant access" ON public.timeline_items
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Vendors
CREATE TABLE public.vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  icon TEXT NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  price TEXT NOT NULL,
  status TEXT NOT NULL,
  rating TEXT NOT NULL,
  contact TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_vendors_tenant ON public.vendors(tenant_id);
GRANT ALL ON public.vendors TO authenticated, service_role;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Vendors tenant access" ON public.vendors
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Budget Categories
CREATE TABLE public.budget_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  icon TEXT NOT NULL,
  cat TEXT NOT NULL,
  sub TEXT NOT NULL,
  spent NUMERIC NOT NULL DEFAULT 0,
  total NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_budget_cats_tenant ON public.budget_categories(tenant_id);
GRANT ALL ON public.budget_categories TO authenticated, service_role;
ALTER TABLE public.budget_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Budget Cats tenant access" ON public.budget_categories
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Payments
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  icon TEXT NOT NULL,
  name TEXT NOT NULL,
  due TEXT NOT NULL,
  amount TEXT NOT NULL,
  paid BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_payments_tenant ON public.payments(tenant_id);
GRANT ALL ON public.payments TO authenticated, service_role;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Payments tenant access" ON public.payments
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Guests
CREATE TABLE public.guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  init TEXT NOT NULL,
  name TEXT NOT NULL,
  detail TEXT NOT NULL,
  rsvp TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_guests_tenant ON public.guests(tenant_id);
GRANT ALL ON public.guests TO authenticated, service_role;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Guests tenant access" ON public.guests
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Seat Tables
CREATE TABLE public.seat_tables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  cap INTEGER NOT NULL,
  filled INTEGER NOT NULL DEFAULT 0,
  theme TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_seat_tables_tenant ON public.seat_tables(tenant_id);
GRANT ALL ON public.seat_tables TO authenticated, service_role;
ALTER TABLE public.seat_tables ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Seat Tables tenant access" ON public.seat_tables
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Outfits
CREATE TABLE public.outfits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  icon TEXT NOT NULL,
  name TEXT NOT NULL,
  detail TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_outfits_tenant ON public.outfits(tenant_id);
GRANT ALL ON public.outfits TO authenticated, service_role;
ALTER TABLE public.outfits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Outfits tenant access" ON public.outfits
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Menu Items
CREATE TABLE public.menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  course TEXT NOT NULL,
  dish TEXT NOT NULL,
  diet TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_menu_items_tenant ON public.menu_items(tenant_id);
GRANT ALL ON public.menu_items TO authenticated, service_role;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Menu Items tenant access" ON public.menu_items
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));


-- Notes
CREATE TABLE public.notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  author TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_notes_tenant ON public.notes(tenant_id);
GRANT ALL ON public.notes TO authenticated, service_role;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Notes tenant access" ON public.notes
  FOR ALL TO authenticated
  USING (tenant_id = public.get_user_tenant(auth.uid()))
  WITH CHECK (tenant_id = public.get_user_tenant(auth.uid()));

-- Add Trigger function for automatic wedding_details provisioning upon tenant creation
CREATE OR REPLACE FUNCTION public.handle_new_tenant()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.wedding_details (tenant_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_tenant_created
  AFTER INSERT ON public.tenants
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_tenant();
