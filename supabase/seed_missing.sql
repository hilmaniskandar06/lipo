-- ============================================================================
-- LIPO GLOBAL EDUKASI - PENYELESAIAN SEED + AKUN DEMO
-- Idempotent: aman dijalankan berulang. Password demo: admin123
-- ============================================================================
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1) ROLES
INSERT INTO public.roles (code, name, description) VALUES
  ('super_admin','Super Admin','Akses penuh.'),
  ('admin','Admin','Mengelola konten.'),
  ('instructor','Instruktur','Mengelola kelas & tugas.'),
  ('student','Siswa','Mengakses portal belajar.'),
  ('visitor','Pengunjung','Akses publik.')
ON CONFLICT (code) DO NOTHING;

-- 2) KATEGORI KURSUS & ARTIKEL
INSERT INTO public.course_categories (slug, name, description, display_order) VALUES
  ('bahasa-inggris','Bahasa Inggris','Kelas persiapan IELTS/TOEFL.',1),
  ('bahasa-jepang','Bahasa Jepang','Kelas JLPT.',2),
  ('pengembangan-karier','Pengembangan Karier','Kesiapan kerja.',3)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.article_categories (slug, name) VALUES
  ('beasiswa','Beasiswa'),('tips-pendidikan','Tips Pendidikan'),('kemitraan','Kemitraan')
ON CONFLICT (slug) DO NOTHING;

-- 3) MODUL PEMBELAJARAN
INSERT INTO public.learning_modules (course_id, title, description, display_order, is_published)
SELECT c.id, m.title, m.description, m.display_order, TRUE
FROM (VALUES
  ('ielts-preparation','Pengenalan IELTS & Strategi Umum','Format ujian & strategi umum.',1),
  ('ielts-preparation','Listening & Reading','Latihan audio & teks akademik.',2),
  ('ielts-preparation','Writing & Speaking','Esai Task 1-2 & wawancara.',3),
  ('bahasa-jepang-dasar','Hiragana & Katakana','Dua aksara dasar Jepang.',1),
  ('bahasa-jepang-dasar','Tata Bahasa Dasar N5','Pola kalimat & kosakata N5.',2)
) AS m(course_slug, title, description, display_order)
JOIN public.courses c ON c.slug = m.course_slug
WHERE NOT EXISTS (SELECT 1 FROM public.learning_modules lm WHERE lm.course_id = c.id AND lm.title = m.title);

-- 4) MATERI
INSERT INTO public.learning_materials (module_id, title, material_type, content_text, is_downloadable, display_order)
SELECT lm.id, mat.title, mat.material_type, mat.content_text, TRUE, mat.display_order
FROM (VALUES
  ('ielts-preparation','Pengenalan IELTS & Strategi Umum','Ringkasan Struktur Ujian IELTS','text','IELTS terdiri dari Listening, Reading, Writing, dan Speaking. Kelola waktu dengan cermat.',1),
  ('ielts-preparation','Listening & Reading','Teknik Skimming dan Scanning','text','Skimming untuk gagasan utama, scanning untuk informasi spesifik.',1),
  ('ielts-preparation','Writing & Speaking','Kerangka Esai Task 2','text','Struktur empat paragraf: pendahuluan, dua isi, kesimpulan.',1),
  ('bahasa-jepang-dasar','Hiragana & Katakana','Tabel Hiragana Dasar','text','Hiragana dasar 46 karakter. Latih urutan goresan.',1),
  ('bahasa-jepang-dasar','Tata Bahasa Dasar N5','Pola Kalimat Dasar','text','Pola Subjek-Objek-Predikat, contoh わたしは がくせい です.',1)
) AS mat(course_slug, module_title, title, material_type, content_text, display_order)
JOIN public.courses c ON c.slug = mat.course_slug
JOIN public.learning_modules lm ON lm.course_id = c.id AND lm.title = mat.module_title
WHERE NOT EXISTS (SELECT 1 FROM public.learning_materials x WHERE x.module_id = lm.id AND x.title = mat.title);

-- 5) VIDEO
INSERT INTO public.videos (module_id, title, description, video_url, duration_seconds, display_order)
SELECT lm.id, v.title, v.description, v.video_url, v.duration_seconds, v.display_order
FROM (VALUES
  ('ielts-preparation','Pengenalan IELTS & Strategi Umum','Orientasi Kelas IELTS','Ikhtisar kelas IELTS.','https://www.youtube.com/embed/CSVPDnRoMec',480,1),
  ('ielts-preparation','Listening & Reading','Strategi Menjawab Reading','Teknik menjawab Reading.','https://www.youtube.com/embed/VHb6YMMCQio',720,1),
  ('bahasa-jepang-dasar','Hiragana & Katakana','Menulis Hiragana','Panduan menulis Hiragana.','https://www.youtube.com/embed/4XFEfF0fTFA',600,1)
) AS v(course_slug, module_title, title, description, video_url, duration_seconds, display_order)
JOIN public.courses c ON c.slug = v.course_slug
JOIN public.learning_modules lm ON lm.course_id = c.id AND lm.title = v.module_title
WHERE NOT EXISTS (SELECT 1 FROM public.videos x WHERE x.module_id = lm.id AND x.title = v.title);

-- 6) TUGAS
INSERT INTO public.assignments (module_id, title, instructions, due_date, max_score, is_published)
SELECT lm.id, a.title, a.instructions, NULL, 100, TRUE
FROM (VALUES
  ('ielts-preparation','Pengenalan IELTS & Strategi Umum','Latihan Diagnostik Awal','Kerjakan soal diagnostik Listening & Reading, tulis skor dan refleksi.'),
  ('ielts-preparation','Writing & Speaking','Esai Task 2 Akademik','Tulis esai Task 2 minimal 250 kata, unggah PDF.'),
  ('bahasa-jepang-dasar','Hiragana & Katakana','Latihan Menulis Hiragana','Tulis 20 kata Hiragana beserta artinya, unggah PDF.')
) AS a(course_slug, module_title, title, instructions)
JOIN public.courses c ON c.slug = a.course_slug
JOIN public.learning_modules lm ON lm.course_id = c.id AND lm.title = a.module_title
WHERE NOT EXISTS (SELECT 1 FROM public.assignments x WHERE x.module_id = lm.id AND x.title = a.title);

-- 7) AKUN DEMO (password: admin123)
DO $$
DECLARE
  v_item jsonb; v_id uuid; v_email text; v_role public.app_role; v_name text;
  v_accounts jsonb := '[
    {"email":"admin@lipo.test","role":"super_admin","name":"Super Admin"},
    {"email":"instruktur@lipo.test","role":"instructor","name":"Instruktur Demo"},
    {"email":"siswa@lipo.test","role":"student","name":"Siswa Demo"}
  ]'::jsonb;
BEGIN
  -- pgcrypto di Supabase berada di schema "extensions"; pastikan fungsi crypt()
  -- dan gen_salt() dapat ditemukan agar blok ini tidak gagal.
  PERFORM set_config('search_path', 'public, extensions', true);
  FOR v_item IN SELECT * FROM jsonb_array_elements(v_accounts) LOOP
    v_email := v_item->>'email';
    v_role := (v_item->>'role')::public.app_role;
    v_name := v_item->>'name';

    IF EXISTS (SELECT 1 FROM auth.users WHERE email = v_email) THEN
      v_id := (SELECT id FROM auth.users WHERE email = v_email);
    ELSE
      v_id := gen_random_uuid();
      INSERT INTO auth.users (id, instance_id, aud, role, email, encrypted_password,
        email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
        confirmation_token, recovery_token, email_change, email_change_token_new,
        email_change_token_current, phone_change, phone_change_token, reauthentication_token)
      VALUES (v_id,'00000000-0000-0000-0000-000000000000','authenticated','authenticated',
        v_email, crypt('admin123', gen_salt('bf')), NOW(),
        '{"provider":"email","providers":["email"]}'::jsonb,
        jsonb_build_object('full_name', v_name, 'role', v_role::text), NOW(), NOW(),
        '','','','','','','','');
      INSERT INTO auth.identities (id, user_id, identity_data, provider, provider_id,
        last_sign_in_at, created_at, updated_at)
      VALUES (gen_random_uuid(), v_id,
        jsonb_build_object('sub', v_id::text, 'email', v_email),
        'email', v_id::text, NOW(), NOW(), NOW())
      ON CONFLICT DO NOTHING;
    END IF;

    INSERT INTO public.users (id, email, full_name, role, is_active)
    VALUES (v_id, v_email, v_name, v_role, TRUE)
    ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role, full_name = EXCLUDED.full_name, is_active = TRUE;

    IF v_role = 'student' THEN
      INSERT INTO public.student_profiles (user_id, student_code)
      VALUES (v_id, 'LIPO-2026-' || upper(substr(v_id::text,1,6)))
      ON CONFLICT (user_id) DO NOTHING;
    ELSIF v_role = 'instructor' THEN
      INSERT INTO public.instructors (user_id, expertise, bio, is_active)
      VALUES (v_id, 'Bahasa Inggris', 'Instruktur demo LIPO.', TRUE)
      ON CONFLICT (user_id) DO NOTHING;
    END IF;
  END LOOP;
END $$;

-- 8) ENROLLMENT & PENUGASAN INSTRUKTUR
INSERT INTO public.enrollments (student_id, course_id, status)
SELECT u.id, c.id, 'active'
FROM public.users u CROSS JOIN public.courses c
WHERE u.email = 'siswa@lipo.test'
ON CONFLICT (student_id, course_id) DO NOTHING;

UPDATE public.courses c
SET instructor_id = i.id
FROM public.instructors i
JOIN public.users u ON u.id = i.user_id
WHERE u.email = 'instruktur@lipo.test';

NOTIFY pgrst, 'reload schema';