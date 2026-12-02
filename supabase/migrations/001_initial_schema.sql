-- ============================================================================
-- LIPO GLOBAL EDUKASI - INITIAL SUPABASE POSTGRESQL SCHEMA & RLS
-- Version: 1.0 (Phase 1 Foundation)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. ENUMS & TYPES
-- ----------------------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM (
    'super_admin',
    'admin',
    'instructor',
    'student',
    'visitor'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE public.publish_status AS ENUM ('draft', 'published', 'archived');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- ----------------------------------------------------------------------------
-- 2. RBAC: ROLES, PERMISSIONS, USERS & PROFILES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code public.app_role UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  module TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.role_permissions (
  role_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE CASCADE,
  permission_id UUID NOT NULL REFERENCES public.permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);

-- Linked to auth.users
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  avatar_url TEXT,
  role public.app_role NOT NULL DEFAULT 'student',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.student_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  student_code TEXT UNIQUE NOT NULL,
  school_origin TEXT,
  institution_name TEXT,
  address TEXT,
  date_of_birth DATE,
  editable_fields JSONB NOT NULL DEFAULT '["phone", "avatar_url", "address"]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.instructors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  expertise TEXT,
  bio TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. PROGRAMS, COURSES & LMS ENTITIES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT,
  objectives TEXT,
  requirements TEXT,
  image_url TEXT,
  registration_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.course_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id UUID REFERENCES public.programs(id) ON DELETE SET NULL,
  category_id UUID REFERENCES public.course_categories(id) ON DELETE SET NULL,
  instructor_id UUID REFERENCES public.instructors(id) ON DELETE SET NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT,
  description TEXT,
  thumbnail_url TEXT,
  level TEXT,
  schedule_info TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.learning_modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  display_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.learning_materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES public.learning_modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  material_type TEXT NOT NULL CHECK (material_type IN ('text', 'pdf', 'image', 'resource', 'link')),
  content_text TEXT,
  file_url TEXT,
  is_downloadable BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES public.learning_modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT NOT NULL,
  duration_seconds INT,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES public.learning_modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  due_date TIMESTAMPTZ,
  max_score INT NOT NULL DEFAULT 100,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assignment_id UUID NOT NULL REFERENCES public.assignments(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  file_url TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'reviewed', 'returned', 'approved')),
  score INT,
  feedback TEXT,
  reviewed_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  reviewed_at TIMESTAMPTZ,
  UNIQUE (assignment_id, student_id)
);

CREATE TABLE IF NOT EXISTS public.enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'suspended')),
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE (student_id, course_id)
);

CREATE TABLE IF NOT EXISTS public.learning_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.learning_modules(id) ON DELETE CASCADE,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  progress_percent INT NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  last_accessed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE (student_id, module_id)
);

CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
  certificate_number TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  issued_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  is_global BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. SCHOLARSHIP PROGRAMS & AWARDEES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.scholarship_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  coverage_benefits TEXT,
  terms_conditions TEXT,
  application_procedures TEXT,
  registration_start DATE,
  registration_end DATE,
  important_dates TEXT,
  registration_url TEXT,
  announcements TEXT,
  image_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.scholarship_requirements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scholarship_id UUID NOT NULL REFERENCES public.scholarship_programs(id) ON DELETE CASCADE,
  requirement_text TEXT NOT NULL,
  display_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.scholarship_awardees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scholarship_id UUID REFERENCES public.scholarship_programs(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  school_origin TEXT NOT NULL,
  receiving_university TEXT NOT NULL,
  photo_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. FOUR INDEPENDENT PARTNER MODULES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.partner_schools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_name TEXT NOT NULL,
  city_regency TEXT NOT NULL,
  province TEXT NOT NULL,
  photo_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.media_partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_name TEXT NOT NULL,
  logo_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.corporate_partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name TEXT NOT NULL,
  logo_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.university_partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  university_name TEXT NOT NULL,
  logo_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. CENTRALIZED CMS, NEWS, NAVIGATION, EXTERNAL LINKS & AUDIT
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.article_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.article_categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image_url TEXT,
  status public.publish_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.website_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  status public.publish_status NOT NULL DEFAULT 'published',
  updated_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.homepage_banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT,
  image_url TEXT,
  cta_label TEXT,
  cta_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.navigation_menus (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label TEXT NOT NULL,
  href TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'header' CHECK (location IN ('header', 'footer')),
  is_external BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.external_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  link_key TEXT UNIQUE NOT NULL, -- e.g. 'download_android', 'download_ios', 'register_cta'
  label TEXT NOT NULL,
  description TEXT,
  url TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  open_in_new_tab BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  sender_phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  is_resolved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.system_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. INDEXES FOR PERFORMANCE
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);
CREATE INDEX IF NOT EXISTS idx_programs_status_order ON public.programs(status, display_order);
CREATE INDEX IF NOT EXISTS idx_courses_status_order ON public.courses(status, display_order);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON public.enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_scholarship_awardees_status ON public.scholarship_awardees(status, display_order);
CREATE INDEX IF NOT EXISTS idx_articles_status_pub ON public.articles(status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- ----------------------------------------------------------------------------
-- 8. HELPER FUNCTIONS & AUTO-PROFILE TRIGGER
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS public.app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.users WHERE id = auth.uid() AND is_active = TRUE;
$$;

CREATE OR REPLACE FUNCTION public.is_admin_or_super()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(public.get_my_role() IN ('super_admin', 'admin'), FALSE);
$$;

CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  assigned_role public.app_role;
BEGIN
  assigned_role := COALESCE((NEW.raw_user_meta_data->>'role')::public.app_role, 'student');
  INSERT INTO public.users (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    assigned_role
  )
  ON CONFLICT (id) DO NOTHING;

  IF assigned_role = 'student' THEN
    INSERT INTO public.student_profiles (user_id, student_code)
    VALUES (NEW.id, 'LIPO-' || to_char(NOW(), 'YYYY') || '-' || upper(substr(NEW.id::text, 1, 6)))
    ON CONFLICT (user_id) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();

-- ----------------------------------------------------------------------------
-- 9. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scholarship_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scholarship_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scholarship_awardees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.corporate_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.university_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.external_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;

-- Users: self read, admin full
CREATE POLICY "Users read self or admin" ON public.users
  FOR SELECT USING (auth.uid() = id OR public.is_admin_or_super());
CREATE POLICY "Admins manage users" ON public.users
  FOR ALL USING (public.is_admin_or_super());

-- Student profiles: self read/update limited, admin full
CREATE POLICY "Student profiles read self or admin" ON public.student_profiles
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin_or_super());
CREATE POLICY "Admins manage student profiles" ON public.student_profiles
  FOR ALL USING (public.is_admin_or_super());

-- Public CMS tables: public read when published, admin full manage
CREATE POLICY "Public read published programs" ON public.programs
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage programs" ON public.programs
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published courses" ON public.courses
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super() OR public.get_my_role() = 'instructor');
CREATE POLICY "Admins manage courses" ON public.courses
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published scholarships" ON public.scholarship_programs
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage scholarships" ON public.scholarship_programs
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read scholarship requirements" ON public.scholarship_requirements
  FOR SELECT USING (TRUE);
CREATE POLICY "Admins manage scholarship requirements" ON public.scholarship_requirements
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published awardees" ON public.scholarship_awardees
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage awardees" ON public.scholarship_awardees
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published partner schools" ON public.partner_schools
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage partner schools" ON public.partner_schools
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published media partners" ON public.media_partners
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage media partners" ON public.media_partners
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published corporate partners" ON public.corporate_partners
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage corporate partners" ON public.corporate_partners
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published university partners" ON public.university_partners
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage university partners" ON public.university_partners
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published articles" ON public.articles
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage articles" ON public.articles
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read published pages" ON public.website_pages
  FOR SELECT USING (status = 'published' OR public.is_admin_or_super());
CREATE POLICY "Admins manage pages" ON public.website_pages
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read active banners" ON public.homepage_banners
  FOR SELECT USING (is_active = TRUE OR public.is_admin_or_super());
CREATE POLICY "Admins manage banners" ON public.homepage_banners
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read active menus" ON public.navigation_menus
  FOR SELECT USING (is_active = TRUE OR public.is_admin_or_super());
CREATE POLICY "Admins manage menus" ON public.navigation_menus
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Public read active external links" ON public.external_links
  FOR SELECT USING (is_active = TRUE OR public.is_admin_or_super());
CREATE POLICY "Admins manage external links" ON public.external_links
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Anyone can submit contact messages" ON public.contact_messages
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admins read/manage contact messages" ON public.contact_messages
  FOR ALL USING (public.is_admin_or_super());

-- LMS student access policies
CREATE POLICY "Students read own enrollments" ON public.enrollments
  FOR SELECT USING (auth.uid() = student_id OR public.is_admin_or_super() OR public.get_my_role() = 'instructor');
CREATE POLICY "Admins manage enrollments" ON public.enrollments
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Students read own progress" ON public.learning_progress
  FOR ALL USING (auth.uid() = student_id OR public.is_admin_or_super());

CREATE POLICY "Students read own certificates" ON public.certificates
  FOR SELECT USING (auth.uid() = student_id OR public.is_admin_or_super());
CREATE POLICY "Admins manage certificates" ON public.certificates
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Users read own or global notifications" ON public.notifications
  FOR SELECT USING (is_global = TRUE OR auth.uid() = user_id OR public.is_admin_or_super());
CREATE POLICY "Admins manage notifications" ON public.notifications
  FOR ALL USING (public.is_admin_or_super());

CREATE POLICY "Students manage own submissions" ON public.submissions
  FOR ALL USING (auth.uid() = student_id OR public.is_admin_or_super() OR public.get_my_role() = 'instructor');

CREATE POLICY "Admins read audit logs" ON public.audit_logs
  FOR SELECT USING (public.is_admin_or_super());
CREATE POLICY "Authenticated insert audit logs" ON public.audit_logs
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Public read system settings" ON public.system_settings
  FOR SELECT USING (TRUE);
CREATE POLICY "Admins manage system settings" ON public.system_settings
  FOR ALL USING (public.is_admin_or_super());

-- ----------------------------------------------------------------------------
-- 10. SUPABASE STORAGE BUCKETS (Public Media & Private LMS Files)
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('public-media', 'public-media', TRUE),
  ('lms-materials', 'lms-materials', FALSE),
  ('student-submissions', 'student-submissions', FALSE),
  ('certificates', 'certificates', FALSE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read public-media" ON storage.objects
  FOR SELECT USING (bucket_id = 'public-media');

CREATE POLICY "Admins manage public-media" ON storage.objects
  FOR ALL USING (bucket_id = 'public-media' AND public.is_admin_or_super());
