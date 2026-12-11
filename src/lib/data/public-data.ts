import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type {
  Article,
  CorporatePartner,
  Course,
  ExternalLink,
  HomepageBanner,
  HomepageContent,
  MediaPartner,
  NavigationMenu,
  PartnerSchool,
  Program,
  ResolvedHomepageContent,
  ScholarshipAwardee,
  ScholarshipProgram,
  SiteIdentity,
  SocialLink,
  UniversityPartner,
  WebsitePage,
  WebsitePageContent,
} from "@/types/database";

const DEFAULT_SITE_IDENTITY: SiteIdentity = {
  brand_name: "LIPO Global Edukasi",
  meaning: "Learning, Innovation, Progress & Opportunity",
  tagline: "Learn Today, Lead Tomorrow.",
  email: "info@lipoglobaledukasi.id",
  phone: "+62 21 5550 1234",
  whatsapp: "+62 812 3456 7890",
  address: "Jakarta Selatan, DKI Jakarta, Indonesia",
};

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  { platform: "instagram", label: "Instagram", url: "https://instagram.com" },
  { platform: "facebook", label: "Facebook", url: "https://facebook.com" },
  { platform: "youtube", label: "YouTube", url: "https://youtube.com" },
  { platform: "linkedin", label: "LinkedIn", url: "https://linkedin.com" },
];

export const DEFAULT_HOMEPAGE_CONTENT: ResolvedHomepageContent = {
  hero: {
    badge: "Learning, Innovation, Progress & Opportunity",
    title: "Learn Today,",
    highlight: "Lead Tomorrow.",
    description:
      "LIPO Global Edukasi adalah ekosistem pendidikan digital terintegrasi di Indonesia yang menghadirkan pelatihan bahasa asing, pengembangan keterampilan profesional, program beasiswa, dan jalur pendidikan internasional.",
    points: [
      "Pelatihan Bahasa Asing & Sertifikasi Global",
      "Pendampingan Beasiswa & Studi Luar Negeri",
      "Pengembangan Keterampilan & Kesiapan Karier",
      "Portal Belajar Digital (LMS) Terintegrasi",
    ],
  },
  about: {
    eyebrow: "Tentang LIPO Global Edukasi",
    title: "Membangun Generasi Unggul dengan Standar Pendidikan Global",
    body: "Berlandaskan empat pilar utama—Learning, Innovation, Progress, dan Opportunity—LIPO Global Edukasi berkomitmen mengembangkan potensi pelajar dan profesional Indonesia melalui kurikulum relevan, mentor berpengalaman, serta jaringan mitra pendidikan dan industri internasional.",
    cards: [
      { label: "Visi", desc: "Menjadi ekosistem pendidikan non-formal dan global terdepan di Indonesia." },
      { label: "Misi", desc: "Membuka akses pelatihan bahasa, keterampilan karier, dan beasiswa internasional." },
      { label: "Inovasi", desc: "Pembelajaran terpadu berbasis teknologi Portal Siswa dan pendampingan personal." },
      { label: "Peluang", desc: "Menghubungkan talenta Indonesia ke universitas dan korporasi mitra dunia." },
    ],
  },
  advantages: {
    eyebrow: "Keunggulan Kami",
    title: "Mengapa Memilih LIPO Global Edukasi?",
    items: [
      {
        title: "Kurikulum Terstandar Internasional",
        desc: "Materi disusun sesuai kebutuhan sertifikasi bahasa, universitas tujuan, dan kompetensi industri modern.",
      },
      {
        title: "Mentor & Instruktur Berpengalaman",
        desc: "Dibimbing langsung oleh praktisi pendidikan, alumni luar negeri, dan instruktur bersertifikat.",
      },
      {
        title: "Portal Belajar Digital Terpadu",
        desc: "Siswa mendapatkan akses penuh ke materi, video pembelajaran, tugas, progres, dan sertifikat online.",
      },
    ],
  },
};

export function mergeHomepageContent(raw: unknown): ResolvedHomepageContent {
  const value = (raw ?? {}) as HomepageContent;
  const hero = value.hero ?? {};
  const about = value.about ?? {};
  const advantages = value.advantages ?? {};

  return {
    hero: {
      badge: hero.badge ?? DEFAULT_HOMEPAGE_CONTENT.hero.badge,
      title: hero.title ?? DEFAULT_HOMEPAGE_CONTENT.hero.title,
      highlight: hero.highlight ?? DEFAULT_HOMEPAGE_CONTENT.hero.highlight,
      description: hero.description ?? DEFAULT_HOMEPAGE_CONTENT.hero.description,
      points:
        hero.points && hero.points.length > 0
          ? hero.points
          : DEFAULT_HOMEPAGE_CONTENT.hero.points,
    },
    about: {
      eyebrow: about.eyebrow ?? DEFAULT_HOMEPAGE_CONTENT.about.eyebrow,
      title: about.title ?? DEFAULT_HOMEPAGE_CONTENT.about.title,
      body: about.body ?? DEFAULT_HOMEPAGE_CONTENT.about.body,
      cards:
        about.cards && about.cards.length > 0
          ? about.cards
          : DEFAULT_HOMEPAGE_CONTENT.about.cards,
    },
    advantages: {
      eyebrow: advantages.eyebrow ?? DEFAULT_HOMEPAGE_CONTENT.advantages.eyebrow,
      title: advantages.title ?? DEFAULT_HOMEPAGE_CONTENT.advantages.title,
      items:
        advantages.items && advantages.items.length > 0
          ? advantages.items
          : DEFAULT_HOMEPAGE_CONTENT.advantages.items,
    },
  };
}

const DEFAULT_PROGRAMS: Program[] = [
  {
    id: "prog-1",
    slug: "pelatihan-bahasa-internasional",
    name: "Pelatihan Bahasa Internasional",
    category: "Pelatihan Bahasa",
    short_description:
      "Program intensif Bahasa Inggris, Jepang, Mandarin, dan Jerman untuk studi serta karier global.",
    full_description:
      "Kurikulum terstruktur berbasis praktik komunikasi aktif, persiapan sertifikasi internasional (IELTS, TOEFL, JLPT, HSK), dan pendampingan tutor berpengalaman.",
    objectives: "Meningkatkan kefasihan bahasa asing untuk kebutuhan akademik dan profesional.",
    requirements: "Terbuka untuk pelajar SMA/SMK, mahasiswa, dan profesional.",
    image_url: null,
    registration_url: "https://forms.google.com",
    status: "published",
    is_featured: true,
    display_order: 1,
  },
  {
    id: "prog-2",
    slug: "persiapan-studi-luar-negeri",
    name: "Persiapan Studi Luar Negeri",
    category: "Pendidikan Internasional",
    short_description:
      "Pendampingan menyeluruh pendaftaran universitas luar negeri, esai motivasi, wawancara, dan visa pelajar.",
    full_description:
      "Program bimbingan intensif bagi calon mahasiswa Indonesia yang ingin menembus universitas terbaik di Asia, Australia, Eropa, dan Amerika.",
    objectives: "Membantu siswa meraih Letter of Acceptance (LoA) dan beasiswa internasional.",
    requirements: "Transkrip nilai terakhir dan komitmen mengikuti sesi mentoring.",
    image_url: null,
    registration_url: "https://forms.google.com",
    status: "published",
    is_featured: true,
    display_order: 2,
  },
  {
    id: "prog-3",
    slug: "akselerasi-karier-digital",
    name: "Akselerasi Karier & Keterampilan Digital",
    category: "Pengembangan Karier",
    short_description:
      "Pelatihan keterampilan kerja modern, kepemimpinan, penyusunan CV global, dan simulasi wawancara.",
    full_description:
      "Dirancang bersama praktisi industri untuk menjembatani lulusan Indonesia dengan standar kerja perusahaan nasional maupun multinasional.",
    objectives: "Meningkatkan daya saing dan kesiapan kerja lulusan di pasar global.",
    requirements: "Terbuka untuk mahasiswa tingkat akhir dan pencari kerja.",
    image_url: null,
    registration_url: "https://forms.google.com",
    status: "published",
    is_featured: true,
    display_order: 3,
  },
];

export const DEFAULT_COURSES: Course[] = [
  {
    id: "course-1",
    slug: "ielts-intensive-preparation",
    title: "IELTS Intensive Preparation (Band 7.0+)",
    short_description: "Strategi Listening, Reading, Writing, dan Speaking berstandar internasional.",
    description: "Kelas intensif 8 minggu dengan simulasi tes berkala dan umpan balik personal.",
    thumbnail_url: null,
    level: "Menengah - Mahir",
    schedule_info: "Senin & Rabu, 19.00 WIB",
    category_name: "Bahasa Inggris",
    status: "published",
    display_order: 1,
  },
  {
    id: "course-2",
    slug: "nihongo-jlpt-n4-n3",
    title: "Bahasa Jepang Intensif (JLPT N4 - N3)",
    short_description: "Persiapan studi dan magang kerja ke Jepang dengan pengajar tersertifikasi.",
    description: "Fokus pada tata bahasa, kanji terapan, percakapan harian, dan budaya kerja Jepang.",
    thumbnail_url: null,
    level: "Pemula - Menengah",
    schedule_info: "Selasa & Kamis, 18.30 WIB",
    category_name: "Bahasa Jepang",
    status: "published",
    display_order: 2,
  },
  {
    id: "course-3",
    slug: "global-career-readiness",
    title: "Global Career Readiness & Interview",
    short_description: "Membangun portofolio, CV berstandar ATS, dan teknik wawancara profesional.",
    description: "Program praktis dengan studi kasus nyata dan mentoring karier.",
    thumbnail_url: null,
    level: "Semua Level",
    schedule_info: "Sabtu, 10.00 WIB",
    category_name: "Pengembangan Karier",
    status: "published",
    display_order: 3,
  },
];

const DEFAULT_SCHOLARSHIPS: ScholarshipProgram[] = [
  {
    id: "sch-1",
    slug: "beasiswa-lipo-global-2026",
    name: "Beasiswa LIPO Global Opportunity 2026",
    description:
      "Program beasiswa penuh dan parsial bagi pelajar berprestasi Indonesia untuk melanjutkan pendidikan ke universitas mitra internasional.",
    coverage_benefits:
      "Biaya kuliah hingga 100%, pelatihan bahasa intensif pra-keberangkatan, pendampingan pendaftaran universitas, pengurusan visa, dan mentoring karier.",
    terms_conditions:
      "Warga Negara Indonesia, memiliki rekam jejak akademik yang baik, berkomitmen menyelesaikan program pembinaan LIPO, dan tidak sedang menerima beasiswa penuh sejenis.",
    application_procedures:
      "1. Klik Daftar Sekarang dan isi formulir online.\n2. Unggah rapor/transkrip dan dokumen identitas.\n3. Mengikuti tes potensi akademik & bahasa.\n4. Mengikuti wawancara seleksi panel.",
    registration_start: "2026-01-15",
    registration_end: "2026-06-30",
    important_dates: "Pendaftaran: 15 Jan – 30 Jun 2026 | Seleksi Wawancara: Juli 2026 | Pengumuman: Agustus 2026",
    registration_url: "https://forms.google.com",
    announcements: "Batch 2026 dibuka untuk jalur S1 dan Program Persiapan Bahasa Internasional.",
    image_url: null,
    status: "published",
    requirements: [
      { id: "req-1", scholarship_id: "sch-1", requirement_text: "Warga Negara Indonesia (WNI) berusia 16–24 tahun.", display_order: 1 },
      { id: "req-2", scholarship_id: "sch-1", requirement_text: "Rata-rata nilai rapor minimal 80 atau IPK minimal 3.25.", display_order: 2 },
      { id: "req-3", scholarship_id: "sch-1", requirement_text: "Melampirkan surat rekomendasi sekolah/institusi.", display_order: 3 },
      { id: "req-4", scholarship_id: "sch-1", requirement_text: "Menulis esai motivasi studi dan kontribusi bagi Indonesia.", display_order: 4 },
    ],
  },
];

const DEFAULT_AWARDEES: ScholarshipAwardee[] = [
  {
    id: "aw-1",
    scholarship_id: "sch-1",
    full_name: "Nadia Putri Maharani",
    school_origin: "SMAN 8 Jakarta",
    receiving_university: "University of Melbourne, Australia",
    photo_url: null,
    status: "published",
    display_order: 1,
  },
  {
    id: "aw-2",
    scholarship_id: "sch-1",
    full_name: "Raka Pratama Wijaya",
    school_origin: "SMAN 3 Bandung",
    receiving_university: "Tokyo Institute of Technology, Jepang",
    photo_url: null,
    status: "published",
    display_order: 2,
  },
  {
    id: "aw-3",
    scholarship_id: "sch-1",
    full_name: "Aulia Rahmawati",
    school_origin: "MAN Insan Cendekia Serpong",
    receiving_university: "National University of Singapore",
    photo_url: null,
    status: "published",
    display_order: 3,
  },
];

const DEFAULT_PARTNER_SCHOOLS: PartnerSchool[] = [
  { id: "ps-1", school_name: "SMAN 8 Jakarta", city_regency: "Jakarta Selatan", province: "DKI Jakarta", photo_url: null, status: "published", display_order: 1 },
  { id: "ps-2", school_name: "SMAN 3 Bandung", city_regency: "Kota Bandung", province: "Jawa Barat", photo_url: null, status: "published", display_order: 2 },
  { id: "ps-3", school_name: "SMAN 5 Surabaya", city_regency: "Kota Surabaya", province: "Jawa Timur", photo_url: null, status: "published", display_order: 3 },
  { id: "ps-4", school_name: "SMA Negeri 1 Yogyakarta", city_regency: "Kota Yogyakarta", province: "DI Yogyakarta", photo_url: null, status: "published", display_order: 4 },
];

const DEFAULT_MEDIA_PARTNERS: MediaPartner[] = [
  { id: "mp-1", media_name: "Kompas Edukasi", logo_url: null, status: "published", display_order: 1 },
  { id: "mp-2", media_name: "Tempo Media", logo_url: null, status: "published", display_order: 2 },
  { id: "mp-3", media_name: "Republika Pendidikan", logo_url: null, status: "published", display_order: 3 },
  { id: "mp-4", media_name: "Media Indonesia", logo_url: null, status: "published", display_order: 4 },
];

const DEFAULT_CORPORATE_PARTNERS: CorporatePartner[] = [
  { id: "cp-1", company_name: "PT Nusantara Teknologi Global", logo_url: null, status: "published", display_order: 1 },
  { id: "cp-2", company_name: "Bank Mandiri Edukasi", logo_url: null, status: "published", display_order: 2 },
  { id: "cp-3", company_name: "Garuda Indonesia Learning", logo_url: null, status: "published", display_order: 3 },
  { id: "cp-4", company_name: "Astra Edukasi", logo_url: null, status: "published", display_order: 4 },
];

const DEFAULT_UNIVERSITY_PARTNERS: UniversityPartner[] = [
  { id: "up-1", university_name: "University of Melbourne", logo_url: null, status: "published", display_order: 1 },
  { id: "up-2", university_name: "National University of Singapore", logo_url: null, status: "published", display_order: 2 },
  { id: "up-3", university_name: "Waseda University", logo_url: null, status: "published", display_order: 3 },
  { id: "up-4", university_name: "Technische Universität München", logo_url: null, status: "published", display_order: 4 },
];

const DEFAULT_ARTICLES: Article[] = [
  {
    id: "art-1",
    slug: "pembukaan-beasiswa-lipo-global-2026",
    title: "Pendaftaran Beasiswa LIPO Global Opportunity 2026 Resmi Dibuka",
    excerpt:
      "Kesempatan emas bagi pelajar berprestasi Indonesia untuk meraih pendampingan bahasa dan beasiswa kuliah di universitas mitra internasional.",
    content:
      "LIPO Global Edukasi secara resmi membuka pendaftaran Beasiswa LIPO Global Opportunity Batch 2026. Program ini mencakup pembinaan bahasa intensif, persiapan dokumen pendaftaran universitas luar negeri, serta dukungan biaya pendidikan hingga 100%.\n\nCalon pendaftar dapat mengakses informasi persyaratan lengkap melalui halaman detail beasiswa dan mengisi formulir pendaftaran resmi sebelum batas waktu berakhir.",
    cover_image_url: null,
    category_name: "Beasiswa",
    published_at: "2026-02-10T09:00:00Z",
    status: "published",
  },
  {
    id: "art-2",
    slug: "tips-meraih-skor-ielts-7-untuk-studi-luar-negeri",
    title: "5 Strategi Efektif Meraih Skor IELTS 7.0+ dalam 8 Minggu",
    excerpt:
      "Panduan praktis menyusun jadwal latihan Listening, Reading, Writing, dan Speaking bersama mentor berpengalaman.",
    content:
      "Mencapai skor IELTS 7.0+ membutuhkan strategi belajar yang terarah, bukan sekadar menghafal kosakata. Fokus pada struktur argumen di Writing Task 2, teknik skimming dan scanning pada Reading, serta latihan berbicara terstruktur setiap hari.\n\nDi LIPO Global Edukasi, siswa mendapatkan simulasi berkala dan evaluasi personal agar progres belajar terukur setiap minggunya.",
    cover_image_url: null,
    category_name: "Tips Pendidikan",
    published_at: "2026-02-02T10:30:00Z",
    status: "published",
  },
  {
    id: "art-3",
    slug: "kolaborasi-lipo-dengan-sekolah-mitra-indonesia",
    title: "LIPO Global Edukasi Perluas Jaringan Sekolah Mitra di 10 Provinsi",
    excerpt:
      "Sinergi bersama sekolah menengah unggulan untuk mempersiapkan talenta muda Indonesia menghadapi persaingan global.",
    content:
      "Melalui program kemitraan sekolah, LIPO Global Edukasi menghadirkan pelatihan bahasa asing, seminar persiapan karier, dan akses prioritas informasi beasiswa internasional langsung ke lingkungan sekolah.",
    cover_image_url: null,
    category_name: "Kemitraan",
    published_at: "2026-01-20T08:00:00Z",
    status: "published",
  },
];

const DEFAULT_EXTERNAL_LINKS: Record<string, ExternalLink> = {
  register_cta: {
    id: "ext-1",
    link_key: "register_cta",
    label: "Daftar Sekarang",
    description: "Formulir pendaftaran resmi LIPO Global Edukasi",
    url: "https://forms.google.com",
    is_active: true,
    open_in_new_tab: true,
  },
  download_android: {
    id: "ext-2",
    link_key: "download_android",
    label: "Unduh untuk Android",
    description: "Google Play Store",
    url: "https://play.google.com/store",
    is_active: true,
    open_in_new_tab: true,
  },
  download_ios: {
    id: "ext-3",
    link_key: "download_ios",
    label: "Unduh untuk iOS",
    description: "Apple App Store",
    url: "https://apps.apple.com",
    is_active: true,
    open_in_new_tab: true,
  },
};

export const DEFAULT_NAV_HEADER: NavigationMenu[] = [
  { id: "nav-h-1", label: "Beranda", href: "/", location: "header", is_external: false, is_active: true, display_order: 1 },
  { id: "nav-h-2", label: "Tentang Kami", href: "/tentang-kami", location: "header", is_external: false, is_active: true, display_order: 2 },
  { id: "nav-h-3", label: "Program", href: "/program", location: "header", is_external: false, is_active: true, display_order: 3 },
  { id: "nav-h-4", label: "Kursus", href: "/kursus", location: "header", is_external: false, is_active: true, display_order: 4 },
  { id: "nav-h-5", label: "Pendidikan Internasional", href: "/pendidikan-internasional", location: "header", is_external: false, is_active: true, display_order: 5 },
  { id: "nav-h-6", label: "Pengembangan Karier", href: "/pengembangan-karier", location: "header", is_external: false, is_active: true, display_order: 6 },
  { id: "nav-h-7", label: "Berita & Artikel", href: "/berita", location: "header", is_external: false, is_active: true, display_order: 7 },
  { id: "nav-h-8", label: "Hubungi Kami", href: "/hubungi-kami", location: "header", is_external: false, is_active: true, display_order: 8 },
];

export const DEFAULT_NAV_FOOTER: NavigationMenu[] = [
  { id: "nav-f-1", label: "Tentang Kami", href: "/tentang-kami", location: "footer", is_external: false, is_active: true, display_order: 1 },
  { id: "nav-f-2", label: "Program", href: "/program", location: "footer", is_external: false, is_active: true, display_order: 2 },
  { id: "nav-f-3", label: "Kursus", href: "/kursus", location: "footer", is_external: false, is_active: true, display_order: 3 },
  { id: "nav-f-4", label: "Berita & Artikel", href: "/berita", location: "footer", is_external: false, is_active: true, display_order: 4 },
  { id: "nav-f-5", label: "Pendidikan Internasional", href: "/pendidikan-internasional", location: "footer", is_external: false, is_active: true, display_order: 5 },
  { id: "nav-f-6", label: "Pengembangan Karier", href: "/pengembangan-karier", location: "footer", is_external: false, is_active: true, display_order: 6 },
  { id: "nav-f-7", label: "Portal Siswa", href: "/login", location: "footer", is_external: false, is_active: true, display_order: 7 },
];

const DEFAULT_WEBSITE_PAGES: Record<string, { title: string; content: WebsitePageContent }> = {
  "tentang-kami": {
    title: "Tentang Kami",
    content: {
      subtitle:
        "Learning, Innovation, Progress & Opportunity — membangun generasi pembelajar Indonesia yang siap bersaing di tingkat nasional dan global.",
      sections: [
        {
          title: "Visi",
          body: "Menjadi ekosistem pendidikan non-formal dan pengembangan talenta global terdepan di Indonesia yang terintegrasi secara digital dan berdampak luas.",
        },
        {
          title: "Misi",
          items: [
            "Menyelenggarakan pelatihan bahasa asing dan keterampilan berbasis standar internasional.",
            "Membuka akses informasi beasiswa dan jalur studi ke universitas mitra luar negeri.",
            "Membangun kemitraan strategis dengan sekolah, media, korporasi, dan perguruan tinggi.",
          ],
        },
        {
          title: "Filosofi Pendidikan",
          body: "Kami percaya bahwa setiap pelajar Indonesia memiliki potensi untuk tumbuh menjadi pemimpin masa depan ketika dibekali pembelajaran adaptif, inovasi berkelanjutan, progres terukur, dan peluang global.",
        },
        {
          title: "Manajemen & Tata Kelola",
          body: "Dikelola oleh tim akademisi, praktisi pendidikan internasional, dan profesional teknologi pendidikan yang berdedikasi memastikan kualitas layanan bagi siswa dan seluruh mitra institusi.",
        },
      ],
    },
  },
  "pendidikan-internasional": {
    title: "Pendidikan Internasional",
    content: {
      subtitle:
        "Panduan lengkap peluang studi luar negeri, program universitas mitra, persiapan bahasa, dan jalur akademik internasional.",
      sections: [
        {
          title: "Jaringan Universitas Mitra Dunia",
          body: "Akses jalur pendaftaran ke universitas terkemuka di Asia, Australia, dan Eropa melalui kemitraan resmi LIPO Global Edukasi.",
        },
        {
          title: "Persiapan Akademik & Bahasa",
          body: "Pembinaan intensif IELTS, TOEFL, JLPT, HSK, serta penyusunan personal statement dan esai beasiswa.",
        },
        {
          title: "Konsultasi Pemilihan Jurusan",
          body: "Pendampingan pemetaan minat, prospek karier global, dan kesesuaian kurikulum universitas tujuan.",
        },
        {
          title: "Pendampingan Pra-Keberangkatan",
          body: "Bimbingan pengurusan visa pelajar, akomodasi, serta adaptasi budaya di negara tujuan.",
        },
      ],
    },
  },
  "pengembangan-karier": {
    title: "Pengembangan Karier",
    content: {
      subtitle:
        "Membekali pelajar, mahasiswa, dan talenta muda dengan keterampilan industri, komunikasi profesional, dan kesiapan kerja global.",
      sections: [
        {
          title: "Keterampilan Profesional & Industri",
          body: "Pelatihan komunikasi bisnis, manajemen proyek, dan keterampilan digital yang dibutuhkan perusahaan modern.",
        },
        {
          title: "CV Berstandar Global & Portofolio",
          body: "Review intensif CV/resume ATS-friendly, profil LinkedIn, dan portofolio profesional.",
        },
        {
          title: "Simulasi Wawancara & Mentoring",
          body: "Latihan wawancara kerja berbasis kompetensi bersama mentor dan praktisi HR mitra korporasi.",
        },
        {
          title: "Jejaring Mitra Korporasi",
          body: "Kesempatan terhubung dengan program magang dan rekrutmen dari perusahaan mitra LIPO.",
        },
      ],
    },
  },
};

export interface SiteChrome {
  identity: SiteIdentity;
  headerNav: NavigationMenu[];
  footerNav: NavigationMenu[];
  externalLinks: Record<string, ExternalLink>;
  socialLinks: SocialLink[];
}

function mergeExternalLinks(rows: ExternalLink[] | null): Record<string, ExternalLink> {
  const linksMap: Record<string, ExternalLink> = { ...DEFAULT_EXTERNAL_LINKS };
  (rows ?? []).forEach((item) => {
    linksMap[item.link_key] = item;
  });
  return linksMap;
}

export async function getSiteChrome(): Promise<SiteChrome> {
  if (!isSupabaseConfigured()) {
    return {
      identity: DEFAULT_SITE_IDENTITY,
      headerNav: DEFAULT_NAV_HEADER,
      footerNav: DEFAULT_NAV_FOOTER,
      externalLinks: DEFAULT_EXTERNAL_LINKS,
      socialLinks: DEFAULT_SOCIAL_LINKS,
    };
  }

  try {
    const supabase = await createClient();
    const [settingsRes, headerRes, footerRes, linksRes, socialRes] = await Promise.all([
      supabase.from("system_settings").select("value").eq("key", "site_identity").maybeSingle(),
      supabase.from("navigation_menus").select("*").eq("location", "header").eq("is_active", true).order("display_order"),
      supabase.from("navigation_menus").select("*").eq("location", "footer").eq("is_active", true).order("display_order"),
      supabase.from("external_links").select("*").eq("is_active", true),
      supabase.from("system_settings").select("value").eq("key", "social_links").maybeSingle(),
    ]);

    const social = (socialRes.data?.value ?? null) as SocialLink[] | null;

    return {
      identity: (settingsRes.data?.value as SiteIdentity) ?? DEFAULT_SITE_IDENTITY,
      headerNav: (headerRes.data?.length ? headerRes.data : DEFAULT_NAV_HEADER) as NavigationMenu[],
      footerNav: (footerRes.data?.length ? footerRes.data : DEFAULT_NAV_FOOTER) as NavigationMenu[],
      externalLinks: mergeExternalLinks((linksRes.data ?? []) as ExternalLink[]),
      socialLinks: social && social.length > 0 ? social : DEFAULT_SOCIAL_LINKS,
    };
  } catch {
    return {
      identity: DEFAULT_SITE_IDENTITY,
      headerNav: DEFAULT_NAV_HEADER,
      footerNav: DEFAULT_NAV_FOOTER,
      externalLinks: DEFAULT_EXTERNAL_LINKS,
      socialLinks: DEFAULT_SOCIAL_LINKS,
    };
  }
}

export async function getWebsitePageBySlug(slug: string): Promise<WebsitePage | null> {
  const fallback = DEFAULT_WEBSITE_PAGES[slug];
  const fallbackPage: WebsitePage | null = fallback
    ? { id: `page-${slug}`, slug, title: fallback.title, content: fallback.content, status: "published" }
    : null;

  if (!isSupabaseConfigured()) return fallbackPage;

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("website_pages")
      .select("id, slug, title, content, status")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (!data) return fallbackPage;

    const dbContent = (data.content ?? {}) as WebsitePageContent;
    return {
      id: data.id,
      slug: data.slug,
      title: data.title,
      status: data.status,
      content: {
        subtitle: dbContent.subtitle ?? fallbackPage?.content.subtitle,
        sections:
          dbContent.sections && dbContent.sections.length > 0
            ? dbContent.sections
            : (fallbackPage?.content.sections ?? []),
      },
    };
  } catch {
    return fallbackPage;
  }
}

export async function getPublicHomeData() {
  if (!isSupabaseConfigured()) {
    return {
      identity: DEFAULT_SITE_IDENTITY,
      homepage: DEFAULT_HOMEPAGE_CONTENT,
      banners: [] as HomepageBanner[],
      programs: DEFAULT_PROGRAMS,
      scholarships: DEFAULT_SCHOLARSHIPS,
      awardees: DEFAULT_AWARDEES,
      partnerSchools: DEFAULT_PARTNER_SCHOOLS,
      mediaPartners: DEFAULT_MEDIA_PARTNERS,
      corporatePartners: DEFAULT_CORPORATE_PARTNERS,
      universityPartners: DEFAULT_UNIVERSITY_PARTNERS,
      articles: DEFAULT_ARTICLES,
      externalLinks: DEFAULT_EXTERNAL_LINKS,
    };
  }

  try {
    const supabase = await createClient();
    const [
      settingsRes,
      homepageRes,
      bannersRes,
      programsRes,
      scholarshipsRes,
      awardeesRes,
      schoolsRes,
      mediaRes,
      corpRes,
      univRes,
      articlesRes,
      linksRes,
    ] = await Promise.all([
      supabase.from("system_settings").select("value").eq("key", "site_identity").maybeSingle(),
      supabase.from("system_settings").select("value").eq("key", "homepage_content").maybeSingle(),
      supabase.from("homepage_banners").select("*").eq("is_active", true).order("display_order"),
      supabase.from("programs").select("*").eq("status", "published").order("display_order"),
      supabase.from("scholarship_programs").select("*").eq("status", "published").order("display_order"),
      supabase.from("scholarship_awardees").select("*").eq("status", "published").order("display_order"),
      supabase.from("partner_schools").select("*").eq("status", "published").order("display_order"),
      supabase.from("media_partners").select("*").eq("status", "published").order("display_order"),
      supabase.from("corporate_partners").select("*").eq("status", "published").order("display_order"),
      supabase.from("university_partners").select("*").eq("status", "published").order("display_order"),
      supabase.from("articles").select("*").eq("status", "published").order("published_at", { ascending: false }).limit(3),
      supabase.from("external_links").select("*").eq("is_active", true),
    ]);

    const linksMap: Record<string, ExternalLink> = { ...DEFAULT_EXTERNAL_LINKS };
    (linksRes.data ?? []).forEach((item: ExternalLink) => {
      linksMap[item.link_key] = item;
    });

    return {
      identity: (settingsRes.data?.value as SiteIdentity) ?? DEFAULT_SITE_IDENTITY,
      homepage: mergeHomepageContent(homepageRes.data?.value),
      banners: (bannersRes.data ?? []) as HomepageBanner[],
      programs: (programsRes.data?.length ? programsRes.data : DEFAULT_PROGRAMS) as Program[],
      scholarships: (scholarshipsRes.data?.length ? scholarshipsRes.data : DEFAULT_SCHOLARSHIPS) as ScholarshipProgram[],
      awardees: (awardeesRes.data?.length ? awardeesRes.data : DEFAULT_AWARDEES) as ScholarshipAwardee[],
      partnerSchools: (schoolsRes.data?.length ? schoolsRes.data : DEFAULT_PARTNER_SCHOOLS) as PartnerSchool[],
      mediaPartners: (mediaRes.data?.length ? mediaRes.data : DEFAULT_MEDIA_PARTNERS) as MediaPartner[],
      corporatePartners: (corpRes.data?.length ? corpRes.data : DEFAULT_CORPORATE_PARTNERS) as CorporatePartner[],
      universityPartners: (univRes.data?.length ? univRes.data : DEFAULT_UNIVERSITY_PARTNERS) as UniversityPartner[],
      articles: (articlesRes.data?.length ? articlesRes.data : DEFAULT_ARTICLES) as Article[],
      externalLinks: linksMap,
    };
  } catch {
    return {
      identity: DEFAULT_SITE_IDENTITY,
      homepage: DEFAULT_HOMEPAGE_CONTENT,
      banners: [] as HomepageBanner[],
      programs: DEFAULT_PROGRAMS,
      scholarships: DEFAULT_SCHOLARSHIPS,
      awardees: DEFAULT_AWARDEES,
      partnerSchools: DEFAULT_PARTNER_SCHOOLS,
      mediaPartners: DEFAULT_MEDIA_PARTNERS,
      corporatePartners: DEFAULT_CORPORATE_PARTNERS,
      universityPartners: DEFAULT_UNIVERSITY_PARTNERS,
      articles: DEFAULT_ARTICLES,
      externalLinks: DEFAULT_EXTERNAL_LINKS,
    };
  }
}

export async function getPublishedPrograms(): Promise<Program[]> {
  if (!isSupabaseConfigured()) return DEFAULT_PROGRAMS;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("programs").select("*").eq("status", "published").order("display_order");
    return (data?.length ? data : DEFAULT_PROGRAMS) as Program[];
  } catch {
    return DEFAULT_PROGRAMS;
  }
}

export async function getProgramBySlug(slug: string): Promise<Program | null> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_PROGRAMS.find((p) => p.slug === slug) ?? null;
  }
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("programs")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    return (data as Program) ?? DEFAULT_PROGRAMS.find((p) => p.slug === slug) ?? null;
  } catch {
    return DEFAULT_PROGRAMS.find((p) => p.slug === slug) ?? null;
  }
}

export async function getPublishedCourses(): Promise<Course[]> {
  if (!isSupabaseConfigured()) return DEFAULT_COURSES;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("courses")
      .select("*, course_categories(name)")
      .eq("status", "published")
      .order("display_order");
    if (!data?.length) return DEFAULT_COURSES;
    return data.map((row) => {
      const joined = (row as { course_categories?: { name?: string } | null }).course_categories;
      return { ...(row as Course), category_name: joined?.name ?? null };
    });
  } catch {
    return DEFAULT_COURSES;
  }
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_COURSES.find((c) => c.slug === slug) ?? null;
  }
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("courses")
      .select("*, course_categories(name)")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    if (!data) return DEFAULT_COURSES.find((c) => c.slug === slug) ?? null;
    const joined = (data as { course_categories?: { name?: string } | null }).course_categories;
    return { ...(data as Course), category_name: joined?.name ?? null };
  } catch {
    return DEFAULT_COURSES.find((c) => c.slug === slug) ?? null;
  }
}

export async function getScholarshipBySlug(slug: string): Promise<ScholarshipProgram | null> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_SCHOLARSHIPS.find((s) => s.slug === slug) ?? DEFAULT_SCHOLARSHIPS[0];
  }
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("scholarship_programs")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (!data) {
      return DEFAULT_SCHOLARSHIPS.find((s) => s.slug === slug) ?? null;
    }

    const { data: reqs } = await supabase
      .from("scholarship_requirements")
      .select("*")
      .eq("scholarship_id", data.id)
      .order("display_order");

    return { ...(data as ScholarshipProgram), requirements: reqs ?? [] };
  } catch {
    return DEFAULT_SCHOLARSHIPS.find((s) => s.slug === slug) ?? null;
  }
}

export async function getPublishedArticles(): Promise<Article[]> {
  if (!isSupabaseConfigured()) return DEFAULT_ARTICLES;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("articles")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    return (data?.length ? data : DEFAULT_ARTICLES) as Article[];
  } catch {
    return DEFAULT_ARTICLES;
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("articles")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    return (data as Article) ?? DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
  } catch {
    return DEFAULT_ARTICLES.find((a) => a.slug === slug) ?? null;
  }
}
