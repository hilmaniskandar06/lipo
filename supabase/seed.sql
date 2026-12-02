-- ============================================================================
-- LIPO GLOBAL EDUKASI - INITIAL SEED DATA (BAHASA INDONESIA)
-- ============================================================================

-- 1. Roles
INSERT INTO public.roles (code, name, description) VALUES
  ('super_admin', 'Super Admin', 'Akses penuh ke seluruh ekosistem, manajemen user, dan konfigurasi sistem.'),
  ('admin', 'Admin', 'Mengelola konten website, program, beasiswa, mitra, dan data siswa sesuai izin.'),
  ('instructor', 'Instruktur', 'Mengelola kelas yang ditugaskan, materi belajar, tugas, dan umpan balik siswa.'),
  ('student', 'Siswa', 'Mengakses portal belajar, kursus terdaftar, materi, video, tugas, dan sertifikat.'),
  ('visitor', 'Pengunjung', 'Akses informasi publik pada website utama.')
ON CONFLICT (code) DO NOTHING;

-- 2. Navigation Menus (Header)
INSERT INTO public.navigation_menus (label, href, location, is_external, is_active, display_order) VALUES
  ('Beranda', '/', 'header', FALSE, TRUE, 1),
  ('Tentang Kami', '/tentang-kami', 'header', FALSE, TRUE, 2),
  ('Program', '/program', 'header', FALSE, TRUE, 3),
  ('Kursus', '/kursus', 'header', FALSE, TRUE, 4),
  ('Pendidikan Internasional', '/pendidikan-internasional', 'header', FALSE, TRUE, 5),
  ('Pengembangan Karier', '/pengembangan-karier', 'header', FALSE, TRUE, 6),
  ('Berita & Artikel', '/berita', 'header', FALSE, TRUE, 7),
  ('Hubungi Kami', '/hubungi-kami', 'header', FALSE, TRUE, 8)
ON CONFLICT DO NOTHING;

-- 2b. Navigation Menus (Footer)
INSERT INTO public.navigation_menus (label, href, location, is_external, is_active, display_order) VALUES
  ('Tentang Kami', '/tentang-kami', 'footer', FALSE, TRUE, 1),
  ('Program', '/program', 'footer', FALSE, TRUE, 2),
  ('Kursus', '/kursus', 'footer', FALSE, TRUE, 3),
  ('Berita & Artikel', '/berita', 'footer', FALSE, TRUE, 4),
  ('Pendidikan Internasional', '/pendidikan-internasional', 'footer', FALSE, TRUE, 5),
  ('Pengembangan Karier', '/pengembangan-karier', 'footer', FALSE, TRUE, 6),
  ('Portal Siswa', '/login', 'footer', FALSE, TRUE, 7)
ON CONFLICT DO NOTHING;

-- 2c. Website Pages (Konten halaman statis, dikelola melalui admin CMS)
INSERT INTO public.website_pages (slug, title, content, status) VALUES
  (
    'tentang-kami',
    'Tentang Kami',
    '{"subtitle":"Learning, Innovation, Progress & Opportunity — membangun generasi pembelajar Indonesia yang siap bersaing di tingkat nasional dan global.","sections":[{"title":"Visi","body":"Menjadi ekosistem pendidikan non-formal dan pengembangan talenta global terdepan di Indonesia yang terintegrasi secara digital dan berdampak luas."},{"title":"Misi","items":["Menyelenggarakan pelatihan bahasa asing dan keterampilan berbasis standar internasional.","Membuka akses informasi beasiswa dan jalur studi ke universitas mitra luar negeri.","Membangun kemitraan strategis dengan sekolah, media, korporasi, dan perguruan tinggi."]},{"title":"Filosofi Pendidikan","body":"Kami percaya bahwa setiap pelajar Indonesia memiliki potensi untuk tumbuh menjadi pemimpin masa depan ketika dibekali pembelajaran adaptif, inovasi berkelanjutan, progres terukur, dan peluang global."},{"title":"Manajemen & Tata Kelola","body":"Dikelola oleh tim akademisi, praktisi pendidikan internasional, dan profesional teknologi pendidikan yang berdedikasi memastikan kualitas layanan bagi siswa dan seluruh mitra institusi."}]}'::jsonb,
    'published'
  ),
  (
    'pendidikan-internasional',
    'Pendidikan Internasional',
    '{"subtitle":"Panduan lengkap peluang studi luar negeri, program universitas mitra, persiapan bahasa, dan jalur akademik internasional.","sections":[{"title":"Jaringan Universitas Mitra Dunia","body":"Akses jalur pendaftaran ke universitas terkemuka di Asia, Australia, dan Eropa melalui kemitraan resmi LIPO Global Edukasi."},{"title":"Persiapan Akademik & Bahasa","body":"Pembinaan intensif IELTS, TOEFL, JLPT, HSK, serta penyusunan personal statement dan esai beasiswa."},{"title":"Konsultasi Pemilihan Jurusan","body":"Pendampingan pemetaan minat, prospek karier global, dan kesesuaian kurikulum universitas tujuan."},{"title":"Pendampingan Pra-Keberangkatan","body":"Bimbingan pengurusan visa pelajar, akomodasi, serta adaptasi budaya di negara tujuan."}]}'::jsonb,
    'published'
  ),
  (
    'pengembangan-karier',
    'Pengembangan Karier',
    '{"subtitle":"Membekali pelajar, mahasiswa, dan talenta muda dengan keterampilan industri, komunikasi profesional, dan kesiapan kerja global.","sections":[{"title":"Keterampilan Profesional & Industri","body":"Pelatihan komunikasi bisnis, manajemen proyek, dan keterampilan digital yang dibutuhkan perusahaan modern."},{"title":"CV Berstandar Global & Portofolio","body":"Review intensif CV/resume ATS-friendly, profil LinkedIn, dan portofolio profesional."},{"title":"Simulasi Wawancara & Mentoring","body":"Latihan wawancara kerja berbasis kompetensi bersama mentor dan praktisi HR mitra korporasi."},{"title":"Jejaring Mitra Korporasi","body":"Kesempatan terhubung dengan program magang dan rekrutmen dari perusahaan mitra LIPO."}]}'::jsonb,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. External Links (Download App & Daftar Sekarang)
INSERT INTO public.external_links (link_key, label, description, url, is_active, open_in_new_tab) VALUES
  ('register_cta', 'Daftar Sekarang', 'Formulir pendaftaran resmi LIPO Global Edukasi', 'https://forms.google.com', TRUE, TRUE),
  ('download_android', 'Unduh untuk Android', 'Aplikasi resmi LIPO Global Edukasi di Google Play Store', 'https://play.google.com/store', TRUE, TRUE),
  ('download_ios', 'Unduh untuk iOS', 'Aplikasi resmi LIPO Global Edukasi di Apple App Store', 'https://apps.apple.com', TRUE, TRUE)
ON CONFLICT (link_key) DO NOTHING;

-- 4. System Settings
INSERT INTO public.system_settings (key, value, description) VALUES
  ('site_identity', '{"brand_name":"LIPO Global Edukasi","meaning":"Learning, Innovation, Progress & Opportunity","tagline":"Learn Today, Lead Tomorrow.","email":"info@lipoglobaledukasi.id","phone":"+62 21 5550 1234","whatsapp":"+62 812 3456 7890","address":"Jakarta Selatan, DKI Jakarta, Indonesia"}'::jsonb, 'Identitas utama institusi dan kontak resmi')
ON CONFLICT (key) DO NOTHING;

-- 5. Featured Programs
INSERT INTO public.programs (slug, name, category, short_description, status, is_featured, display_order) VALUES
  ('pelatihan-bahasa-internasional', 'Pelatihan Bahasa Internasional', 'Pelatihan Bahasa', 'Program intensif Bahasa Inggris, Jepang, Mandarin, dan Jerman untuk studi dan karier global.', 'published', TRUE, 1),
  ('persiapan-studi-luar-negeri', 'Persiapan Studi Luar Negeri', 'Pendidikan Internasional', 'Pendampingan lengkap pendaftaran universitas luar negeri, esai, wawancara, dan persiapan IELTS/TOEFL.', 'published', TRUE, 2),
  ('akselerasi-karier-digital', 'Akselerasi Karier & Keterampilan Digital', 'Pengembangan Karier', 'Pelatihan keterampilan profesional, kepemimpinan, dan kesiapan kerja berstandar industri.', 'published', TRUE, 3)
ON CONFLICT (slug) DO NOTHING;

-- 6. Sample Scholarship Program & Awardees
INSERT INTO public.scholarship_programs (slug, name, description, coverage_benefits, registration_start, registration_end, registration_url, status, display_order) VALUES
  ('beasiswa-lipo-global-2026', 'Beasiswa LIPO Global Opportunity 2026', 'Program beasiswa penuh dan parsial bagi pelajar berprestasi Indonesia untuk melanjutkan pendidikan ke universitas mitra internasional.', 'Biaya kuliah hingga 100%, pendampingan bahasa intensif, bimbingan visa, dan mentoring karier.', '2026-01-15', '2026-06-30', 'https://forms.google.com', 'published', 1)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.scholarship_awardees (full_name, school_origin, receiving_university, status, display_order) VALUES
  ('Nadia Putri Maharani', 'SMAN 8 Jakarta', 'University of Melbourne, Australia', 'published', 1),
  ('Raka Pratama Wijaya', 'SMAN 3 Bandung', 'Tokyo Institute of Technology, Jepang', 'published', 2),
  ('Aulia Rahmawati', 'MAN Insan Cendekia Serpong', 'National University of Singapore', 'published', 3);

-- 7. Sample Partners (4 Independent Categories)
INSERT INTO public.partner_schools (school_name, city_regency, province, status, display_order) VALUES
  ('SMAN 8 Jakarta', 'Jakarta Selatan', 'DKI Jakarta', 'published', 1),
  ('SMAN 3 Bandung', 'Kota Bandung', 'Jawa Barat', 'published', 2),
  ('SMAN 5 Surabaya', 'Kota Surabaya', 'Jawa Timur', 'published', 3);

INSERT INTO public.media_partners (media_name, status, display_order) VALUES
  ('Kompas Edukasi', 'published', 1),
  ('Tempo Media', 'published', 2),
  ('Republika Pendidikan', 'published', 3);

INSERT INTO public.corporate_partners (company_name, status, display_order) VALUES
  ('PT Nusantara Teknologi Global', 'published', 1),
  ('Bank Mandiri Edukasi', 'published', 2),
  ('Garuda Indonesia Learning', 'published', 3);

INSERT INTO public.university_partners (university_name, status, display_order) VALUES
  ('University of Melbourne', 'published', 1),
  ('National University of Singapore', 'published', 2),
  ('Waseda University', 'published', 3);
