export type AdminFieldType =
  | "text"
  | "textarea"
  | "number"
  | "select"
  | "date"
  | "datetime"
  | "checkbox"
  | "image"
  | "json";

export type RelationSource =
  | "programs"
  | "course_categories"
  | "instructors"
  | "article_categories"
  | "scholarship_programs"
  | "courses"
  | "learning_modules"
  | "assignments"
  | "users"
  | "students";

export interface AdminSelectOption {
  value: string;
  label: string;
}

export interface AdminField {
  name: string;
  label: string;
  type: AdminFieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: AdminSelectOption[];
  optionSource?: RelationSource;
  wide?: boolean;
  defaultValue?: string | number | boolean;
}

export type AdminColumnKind =
  | "text"
  | "status"
  | "image"
  | "order"
  | "boolean"
  | "date";

export interface AdminColumn {
  key: string;
  label: string;
  kind?: AdminColumnKind;
}

export interface AdminResource {
  key: string;
  table: string;
  title: string;
  description: string;
  singular: string;
  orderBy: { column: string; ascending: boolean };
  columns: AdminColumn[];
  fields: AdminField[];
  revalidate: string[];
  select?: string;
  slugFrom?: string;
  setActorColumn?: string;
  filter?: { column: string; value: string };
  canCreate?: boolean;
  canDelete?: boolean;
}

export const STATUS_OPTIONS: AdminSelectOption[] = [
  { value: "draft", label: "Draf" },
  { value: "published", label: "Terbit" },
  { value: "archived", label: "Arsip" },
];

const STATUS_FIELD: AdminField = {
  name: "status",
  label: "Status Publikasi",
  type: "select",
  options: STATUS_OPTIONS,
  required: true,
  defaultValue: "draft",
};

const ORDER_FIELD: AdminField = {
  name: "display_order",
  label: "Urutan Tampil",
  type: "number",
  defaultValue: 0,
  help: "Angka lebih kecil tampil lebih dahulu.",
};

export const RESOURCES: Record<string, AdminResource> = {
  program: {
    key: "program",
    table: "programs",
    title: "Program",
    description: "Kelola program unggulan yang ditampilkan di website publik.",
    singular: "Program",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/program", "/program", "/"],
    slugFrom: "name",
    columns: [
      { key: "name", label: "Nama Program" },
      { key: "category", label: "Kategori" },
      { key: "status", label: "Status", kind: "status" },
      { key: "is_featured", label: "Unggulan", kind: "boolean" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "name", label: "Nama Program", type: "text", required: true, wide: true },
      { name: "slug", label: "Slug (URL)", type: "text", help: "Kosongkan untuk dibuat otomatis dari nama." },
      { name: "category", label: "Kategori", type: "text", required: true, placeholder: "Pelatihan Bahasa" },
      { name: "short_description", label: "Deskripsi Singkat", type: "textarea", required: true, wide: true },
      { name: "full_description", label: "Deskripsi Lengkap", type: "textarea", wide: true },
      { name: "objectives", label: "Tujuan Program", type: "textarea", wide: true },
      { name: "requirements", label: "Persyaratan", type: "textarea", wide: true },
      { name: "image_url", label: "URL Gambar", type: "image" },
      { name: "registration_url", label: "URL Pendaftaran", type: "text" },
      STATUS_FIELD,
      { name: "is_featured", label: "Tampilkan sebagai Unggulan", type: "checkbox" },
      ORDER_FIELD,
    ],
  },

  kursus: {
    key: "kursus",
    table: "courses",
    title: "Kursus",
    description: "Kelola kursus beserta keterkaitannya dengan program dan instruktur.",
    singular: "Kursus",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/kursus", "/kursus"],
    slugFrom: "title",
    columns: [
      { key: "title", label: "Judul Kursus" },
      { key: "level", label: "Level" },
      { key: "status", label: "Status", kind: "status" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "title", label: "Judul Kursus", type: "text", required: true, wide: true },
      { name: "slug", label: "Slug (URL)", type: "text", help: "Kosongkan untuk dibuat otomatis dari judul." },
      { name: "program_id", label: "Program", type: "select", optionSource: "programs" },
      { name: "category_id", label: "Kategori Kursus", type: "select", optionSource: "course_categories" },
      { name: "instructor_id", label: "Instruktur", type: "select", optionSource: "instructors" },
      { name: "level", label: "Level", type: "text", placeholder: "Dasar / Menengah / Lanjutan" },
      { name: "short_description", label: "Deskripsi Singkat", type: "textarea", wide: true },
      { name: "description", label: "Deskripsi Lengkap", type: "textarea", wide: true },
      { name: "schedule_info", label: "Informasi Jadwal", type: "text" },
      { name: "thumbnail_url", label: "URL Thumbnail", type: "image" },
      STATUS_FIELD,
      ORDER_FIELD,
    ],
  },

  artikel: {
    key: "artikel",
    table: "articles",
    title: "Berita & Artikel",
    description: "Kelola berita dan artikel yang tampil di halaman publik.",
    singular: "Artikel",
    orderBy: { column: "created_at", ascending: false },
    revalidate: ["/admin/artikel", "/berita", "/"],
    slugFrom: "title",
    setActorColumn: "author_id",
    columns: [
      { key: "title", label: "Judul" },
      { key: "status", label: "Status", kind: "status" },
      { key: "published_at", label: "Tanggal Terbit", kind: "date" },
    ],
    fields: [
      { name: "title", label: "Judul Artikel", type: "text", required: true, wide: true },
      { name: "slug", label: "Slug (URL)", type: "text", help: "Kosongkan untuk dibuat otomatis dari judul." },
      { name: "category_id", label: "Kategori", type: "select", optionSource: "article_categories" },
      { name: "excerpt", label: "Ringkasan", type: "textarea", wide: true },
      { name: "content", label: "Isi Artikel", type: "textarea", required: true, wide: true },
      { name: "cover_image_url", label: "URL Gambar Sampul", type: "image" },
      { name: "published_at", label: "Tanggal Terbit", type: "datetime" },
      STATUS_FIELD,
    ],
  },

  beasiswa: {
    key: "beasiswa",
    table: "scholarship_programs",
    title: "Program Beasiswa",
    description: "Kelola program beasiswa, jadwal, dan informasi pendaftaran.",
    singular: "Program Beasiswa",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/beasiswa", "/beasiswa", "/"],
    slugFrom: "name",
    columns: [
      { key: "name", label: "Nama Beasiswa" },
      { key: "status", label: "Status", kind: "status" },
      { key: "registration_end", label: "Batas Daftar", kind: "date" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "name", label: "Nama Beasiswa", type: "text", required: true, wide: true },
      { name: "slug", label: "Slug (URL)", type: "text", help: "Kosongkan untuk dibuat otomatis dari nama." },
      { name: "description", label: "Deskripsi", type: "textarea", required: true, wide: true },
      { name: "coverage_benefits", label: "Cakupan & Manfaat", type: "textarea", wide: true },
      { name: "terms_conditions", label: "Syarat & Ketentuan", type: "textarea", wide: true },
      { name: "application_procedures", label: "Prosedur Pendaftaran", type: "textarea", wide: true },
      { name: "registration_start", label: "Mulai Pendaftaran", type: "date" },
      { name: "registration_end", label: "Batas Pendaftaran", type: "date" },
      { name: "important_dates", label: "Tanggal Penting", type: "textarea", wide: true },
      { name: "registration_url", label: "URL Pendaftaran", type: "text" },
      { name: "announcements", label: "Pengumuman", type: "textarea", wide: true },
      { name: "image_url", label: "URL Gambar", type: "image" },
      STATUS_FIELD,
      ORDER_FIELD,
    ],
  },

  awardee: {
    key: "awardee",
    table: "scholarship_awardees",
    title: "Penerima Beasiswa",
    description: "Kelola data penerima beasiswa untuk ditampilkan di website.",
    singular: "Penerima Beasiswa",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/awardee", "/", "/beasiswa"],
    columns: [
      { key: "full_name", label: "Nama" },
      { key: "school_origin", label: "Asal Sekolah" },
      { key: "receiving_university", label: "Universitas Tujuan" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      { name: "full_name", label: "Nama Lengkap", type: "text", required: true, wide: true },
      { name: "scholarship_id", label: "Program Beasiswa", type: "select", optionSource: "scholarship_programs" },
      { name: "school_origin", label: "Asal Sekolah", type: "text", required: true },
      { name: "receiving_university", label: "Universitas Tujuan", type: "text", required: true },
      { name: "photo_url", label: "URL Foto", type: "image" },
      STATUS_FIELD,
      ORDER_FIELD,
    ],
  },

  "mitra-sekolah": {
    key: "mitra-sekolah",
    table: "partner_schools",
    title: "Sekolah Mitra",
    description: "Kelola data sekolah mitra beserta lokasinya.",
    singular: "Sekolah Mitra",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/mitra/sekolah", "/"],
    columns: [
      { key: "school_name", label: "Nama Sekolah" },
      { key: "city_regency", label: "Kota/Kabupaten" },
      { key: "province", label: "Provinsi" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      { name: "school_name", label: "Nama Sekolah", type: "text", required: true, wide: true },
      { name: "city_regency", label: "Kota/Kabupaten", type: "text", required: true },
      { name: "province", label: "Provinsi", type: "text", required: true },
      { name: "photo_url", label: "URL Foto", type: "image" },
      STATUS_FIELD,
      ORDER_FIELD,
    ],
  },

  "mitra-media": {
    key: "mitra-media",
    table: "media_partners",
    title: "Media Partner",
    description: "Kelola daftar mitra media.",
    singular: "Media Partner",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/mitra/media", "/"],
    columns: [
      { key: "media_name", label: "Nama Media" },
      { key: "status", label: "Status", kind: "status" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "media_name", label: "Nama Media", type: "text", required: true, wide: true },
      { name: "logo_url", label: "URL Logo", type: "image" },
      STATUS_FIELD,
      ORDER_FIELD,
    ],
  },

  "mitra-korporasi": {
    key: "mitra-korporasi",
    table: "corporate_partners",
    title: "Mitra Korporasi",
    description: "Kelola daftar mitra korporasi.",
    singular: "Mitra Korporasi",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/mitra/korporasi", "/"],
    columns: [
      { key: "company_name", label: "Nama Perusahaan" },
      { key: "status", label: "Status", kind: "status" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "company_name", label: "Nama Perusahaan", type: "text", required: true, wide: true },
      { name: "logo_url", label: "URL Logo", type: "image" },
      STATUS_FIELD,
      ORDER_FIELD,
    ],
  },

  "mitra-universitas": {
    key: "mitra-universitas",
    table: "university_partners",
    title: "Universitas Mitra",
    description: "Kelola daftar universitas mitra.",
    singular: "Universitas Mitra",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/mitra/universitas", "/"],
    columns: [
      { key: "university_name", label: "Nama Universitas" },
      { key: "status", label: "Status", kind: "status" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "university_name", label: "Nama Universitas", type: "text", required: true, wide: true },
      { name: "logo_url", label: "URL Logo", type: "image" },
      STATUS_FIELD,
      ORDER_FIELD,
    ],
  },

  banner: {
    key: "banner",
    table: "homepage_banners",
    title: "Banner Beranda",
    description: "Kelola banner promosi yang tampil di bagian atas beranda.",
    singular: "Banner",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/banner", "/"],
    columns: [
      { key: "title", label: "Judul" },
      { key: "is_active", label: "Aktif", kind: "boolean" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "title", label: "Judul Banner", type: "text", required: true, wide: true },
      { name: "subtitle", label: "Subjudul", type: "text", wide: true },
      { name: "image_url", label: "URL Gambar", type: "image" },
      { name: "cta_label", label: "Label Tombol", type: "text", placeholder: "Daftar Sekarang" },
      { name: "cta_url", label: "URL Tombol", type: "text" },
      { name: "is_active", label: "Aktifkan Banner", type: "checkbox", defaultValue: true },
      ORDER_FIELD,
    ],
  },

  navigasi: {
    key: "navigasi",
    table: "navigation_menus",
    title: "Menu Navigasi",
    description: "Kelola menu pada header dan footer website.",
    singular: "Menu",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/navigasi", "/"],
    columns: [
      { key: "label", label: "Label" },
      { key: "href", label: "Tautan" },
      { key: "location", label: "Lokasi" },
      { key: "is_active", label: "Aktif", kind: "boolean" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "label", label: "Label Menu", type: "text", required: true },
      { name: "href", label: "URL Tujuan", type: "text", required: true, placeholder: "/program" },
      {
        name: "location",
        label: "Lokasi",
        type: "select",
        required: true,
        defaultValue: "header",
        options: [
          { value: "header", label: "Header" },
          { value: "footer", label: "Footer" },
        ],
      },
      { name: "is_external", label: "Tautan Eksternal", type: "checkbox" },
      { name: "is_active", label: "Aktifkan Menu", type: "checkbox", defaultValue: true },
      ORDER_FIELD,
    ],
  },

  tautan: {
    key: "tautan",
    table: "external_links",
    title: "Tautan Eksternal",
    description:
      "Kelola tautan eksternal seperti unduh aplikasi dan formulir pendaftaran.",
    singular: "Tautan",
    orderBy: { column: "link_key", ascending: true },
    revalidate: ["/admin/tautan", "/"],
    columns: [
      { key: "label", label: "Label" },
      { key: "link_key", label: "Kunci" },
      { key: "url", label: "URL" },
      { key: "is_active", label: "Aktif", kind: "boolean" },
    ],
    fields: [
      { name: "link_key", label: "Kunci Tautan", type: "text", required: true, placeholder: "download_android", help: "Pengenal unik, gunakan huruf kecil dan garis bawah." },
      { name: "label", label: "Label Tombol", type: "text", required: true, wide: true },
      { name: "description", label: "Keterangan", type: "text", wide: true },
      { name: "url", label: "URL Tujuan", type: "text", required: true, wide: true },
      { name: "is_active", label: "Aktifkan Tautan", type: "checkbox", defaultValue: true },
      { name: "open_in_new_tab", label: "Buka di Tab Baru", type: "checkbox", defaultValue: true },
    ],
  },

  halaman: {
    key: "halaman",
    table: "website_pages",
    title: "Halaman Website",
    description:
      "Kelola konten halaman statis seperti Tentang Kami, Pendidikan Internasional, dan Pengembangan Karier.",
    singular: "Halaman",
    orderBy: { column: "title", ascending: true },
    revalidate: ["/admin/halaman", "/tentang-kami", "/pendidikan-internasional", "/pengembangan-karier"],
    setActorColumn: "updated_by",
    columns: [
      { key: "title", label: "Judul Halaman" },
      { key: "slug", label: "Slug" },
      { key: "status", label: "Status", kind: "status" },
    ],
    fields: [
      { name: "title", label: "Judul Halaman", type: "text", required: true, wide: true },
      { name: "slug", label: "Slug", type: "text", required: true, help: "Harus unik, contoh: tentang-kami." },
      { name: "content", label: "Konten (JSON)", type: "json", wide: true, help: "Struktur: {\"subtitle\":\"...\",\"sections\":[{\"title\":\"...\",\"body\":\"...\"}]}. Gunakan \"items\": [\"...\"] untuk daftar poin." },
      STATUS_FIELD,
    ],
  },

  "kategori-kursus": {
    key: "kategori-kursus",
    table: "course_categories",
    title: "Kategori Kursus",
    description: "Kelola kategori yang digunakan untuk mengelompokkan kursus.",
    singular: "Kategori Kursus",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/kategori-kursus", "/kursus"],
    slugFrom: "name",
    columns: [
      { key: "name", label: "Nama Kategori" },
      { key: "slug", label: "Slug" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "name", label: "Nama Kategori", type: "text", required: true, wide: true },
      { name: "slug", label: "Slug (URL)", type: "text", help: "Kosongkan untuk dibuat otomatis dari nama." },
      { name: "description", label: "Keterangan", type: "textarea", wide: true },
      ORDER_FIELD,
    ],
  },

  "kategori-artikel": {
    key: "kategori-artikel",
    table: "article_categories",
    title: "Kategori Artikel",
    description: "Kelola kategori untuk pengelompokan berita dan artikel.",
    singular: "Kategori Artikel",
    orderBy: { column: "name", ascending: true },
    revalidate: ["/admin/kategori-artikel", "/berita"],
    slugFrom: "name",
    columns: [
      { key: "name", label: "Nama Kategori" },
      { key: "slug", label: "Slug" },
    ],
    fields: [
      { name: "name", label: "Nama Kategori", type: "text", required: true, wide: true },
      { name: "slug", label: "Slug (URL)", type: "text", help: "Kosongkan untuk dibuat otomatis dari nama." },
    ],
  },

  instruktur: {
    key: "instruktur",
    table: "instructors",
    title: "Instruktur",
    description: "Kelola profil instruktur yang ditautkan ke akun pengguna.",
    singular: "Instruktur",
    orderBy: { column: "created_at", ascending: false },
    revalidate: ["/admin/instruktur", "/kursus"],
    select: "id, user_id, expertise, bio, is_active, created_at, users(full_name, email)",
    columns: [
      { key: "users.full_name", label: "Nama" },
      { key: "users.email", label: "Email" },
      { key: "expertise", label: "Keahlian" },
      { key: "is_active", label: "Aktif", kind: "boolean" },
    ],
    fields: [
      { name: "user_id", label: "Akun Pengguna", type: "select", required: true, optionSource: "users", wide: true },
      { name: "expertise", label: "Bidang Keahlian", type: "text", placeholder: "Bahasa Inggris, IELTS", wide: true },
      { name: "bio", label: "Biografi Singkat", type: "textarea", wide: true },
      { name: "is_active", label: "Instruktur Aktif", type: "checkbox", defaultValue: true },
    ],
  },

  pengguna: {
    key: "pengguna",
    table: "users",
    title: "Pengguna",
    description: "Kelola peran dan status akun pengguna ekosistem.",
    singular: "Pengguna",
    orderBy: { column: "created_at", ascending: false },
    revalidate: ["/admin/pengguna"],
    canCreate: false,
    canDelete: false,
    columns: [
      { key: "full_name", label: "Nama" },
      { key: "email", label: "Email" },
      { key: "role", label: "Peran" },
      { key: "is_active", label: "Aktif", kind: "boolean" },
    ],
    fields: [
      { name: "full_name", label: "Nama Lengkap", type: "text", required: true, wide: true },
      { name: "phone", label: "Nomor Telepon", type: "text" },
      {
        name: "role",
        label: "Peran",
        type: "select",
        required: true,
        options: [
          { value: "super_admin", label: "Super Admin" },
          { value: "admin", label: "Administrator" },
          { value: "instructor", label: "Instruktur" },
          { value: "student", label: "Siswa" },
          { value: "visitor", label: "Pengunjung" },
        ],
      },
      { name: "is_active", label: "Akun Aktif", type: "checkbox", defaultValue: true },
    ],
  },

  modul: {
    key: "modul",
    table: "learning_modules",
    title: "Modul Pembelajaran",
    description: "Kelola modul pembelajaran yang menjadi bagian dari setiap kursus.",
    singular: "Modul",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/modul", "/portal"],
    select: "id, course_id, title, description, display_order, is_published, courses(title)",
    columns: [
      { key: "title", label: "Judul Modul" },
      { key: "courses.title", label: "Kursus" },
      { key: "is_published", label: "Terbit", kind: "boolean" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "course_id", label: "Kursus", type: "select", required: true, optionSource: "courses", wide: true },
      { name: "title", label: "Judul Modul", type: "text", required: true, wide: true },
      { name: "description", label: "Deskripsi Modul", type: "textarea", wide: true },
      { name: "is_published", label: "Terbitkan Modul", type: "checkbox", defaultValue: true },
      ORDER_FIELD,
    ],
  },

  materi: {
    key: "materi",
    table: "learning_materials",
    title: "Materi Belajar",
    description: "Kelola materi teks, berkas, maupun tautan pada setiap modul.",
    singular: "Materi",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/materi", "/portal"],
    select: "id, module_id, title, material_type, content_text, file_url, is_downloadable, display_order, learning_modules(title)",
    columns: [
      { key: "title", label: "Judul Materi" },
      { key: "learning_modules.title", label: "Modul" },
      { key: "material_type", label: "Tipe" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "module_id", label: "Modul", type: "select", required: true, optionSource: "learning_modules", wide: true },
      { name: "title", label: "Judul Materi", type: "text", required: true, wide: true },
      {
        name: "material_type",
        label: "Tipe Materi",
        type: "select",
        required: true,
        defaultValue: "text",
        options: [
          { value: "text", label: "Teks" },
          { value: "pdf", label: "PDF" },
          { value: "image", label: "Gambar" },
          { value: "resource", label: "Sumber" },
          { value: "link", label: "Tautan" },
        ],
      },
      { name: "content_text", label: "Isi Teks", type: "textarea", wide: true },
      { name: "file_url", label: "URL Berkas / Tautan", type: "text", wide: true },
      { name: "is_downloadable", label: "Dapat Diunduh", type: "checkbox", defaultValue: true },
      ORDER_FIELD,
    ],
  },

  video: {
    key: "video",
    table: "videos",
    title: "Video Pembelajaran",
    description: "Kelola video pembelajaran pada setiap modul.",
    singular: "Video",
    orderBy: { column: "display_order", ascending: true },
    revalidate: ["/admin/video", "/portal"],
    select: "id, module_id, title, description, video_url, duration_seconds, display_order, learning_modules(title)",
    columns: [
      { key: "title", label: "Judul Video" },
      { key: "learning_modules.title", label: "Modul" },
      { key: "duration_seconds", label: "Durasi (detik)" },
      { key: "display_order", label: "Urutan", kind: "order" },
    ],
    fields: [
      { name: "module_id", label: "Modul", type: "select", required: true, optionSource: "learning_modules", wide: true },
      { name: "title", label: "Judul Video", type: "text", required: true, wide: true },
      { name: "video_url", label: "URL Embed Video", type: "text", required: true, wide: true, help: "Gunakan URL embed, mis. https://www.youtube.com/embed/xxxx" },
      { name: "description", label: "Deskripsi", type: "textarea", wide: true },
      { name: "duration_seconds", label: "Durasi (detik)", type: "number" },
      ORDER_FIELD,
    ],
  },

  tugas: {
    key: "tugas",
    table: "assignments",
    title: "Tugas",
    description: "Kelola tugas yang harus dikumpulkan siswa pada setiap modul.",
    singular: "Tugas",
    orderBy: { column: "created_at", ascending: false },
    revalidate: ["/admin/tugas", "/portal"],
    select: "id, module_id, title, instructions, due_date, max_score, is_published, learning_modules(title)",
    columns: [
      { key: "title", label: "Judul Tugas" },
      { key: "learning_modules.title", label: "Modul" },
      { key: "due_date", label: "Tenggat", kind: "date" },
      { key: "max_score", label: "Nilai Maks" },
    ],
    fields: [
      { name: "module_id", label: "Modul", type: "select", required: true, optionSource: "learning_modules", wide: true },
      { name: "title", label: "Judul Tugas", type: "text", required: true, wide: true },
      { name: "instructions", label: "Instruksi", type: "textarea", required: true, wide: true },
      { name: "due_date", label: "Tenggat Pengumpulan", type: "datetime" },
      { name: "max_score", label: "Nilai Maksimal", type: "number", defaultValue: 100 },
      { name: "is_published", label: "Terbitkan Tugas", type: "checkbox", defaultValue: true },
    ],
  },

  koreksi: {
    key: "koreksi",
    table: "submissions",
    title: "Pengumpulan Tugas",
    description: "Tinjau dan beri nilai pengumpulan tugas dari siswa.",
    singular: "Pengumpulan",
    orderBy: { column: "submitted_at", ascending: false },
    revalidate: ["/admin/koreksi", "/portal"],
    canCreate: false,
    canDelete: false,
    select:
      "id, assignment_id, student_id, file_url, notes, status, score, feedback, submitted_at, assignments(title), users!submissions_student_id_fkey(full_name)",
    columns: [
      { key: "assignments.title", label: "Tugas" },
      { key: "users.full_name", label: "Siswa" },
      { key: "status", label: "Status" },
      { key: "score", label: "Nilai" },
      { key: "submitted_at", label: "Dikumpulkan", kind: "date" },
    ],
    fields: [
      {
        name: "status",
        label: "Status",
        type: "select",
        required: true,
        options: [
          { value: "submitted", label: "Dikumpulkan" },
          { value: "reviewed", label: "Ditinjau" },
          { value: "returned", label: "Dikembalikan" },
          { value: "approved", label: "Disetujui" },
        ],
      },
      { name: "score", label: "Nilai", type: "number" },
      { name: "feedback", label: "Umpan Balik", type: "textarea", wide: true },
    ],
  },

  siswa: {
    key: "siswa",
    table: "users",
    title: "Manajemen Siswa",
    description: "Kelola akun siswa: perbarui profil, aktifkan atau nonaktifkan akun.",
    singular: "Siswa",
    orderBy: { column: "full_name", ascending: true },
    revalidate: ["/admin/siswa", "/admin/pengguna", "/portal"],
    filter: { column: "role", value: "student" },
    canCreate: false,
    select: "id, full_name, email, phone, role, is_active, created_at",
    columns: [
      { key: "full_name", label: "Nama Lengkap" },
      { key: "email", label: "Email" },
      { key: "phone", label: "Telepon" },
      { key: "is_active", label: "Aktif", kind: "boolean" },
      { key: "created_at", label: "Terdaftar", kind: "date" },
    ],
    fields: [
      { name: "full_name", label: "Nama Lengkap", type: "text", required: true, wide: true },
      { name: "phone", label: "Nomor Telepon", type: "text" },
      { name: "is_active", label: "Akun Aktif", type: "checkbox", defaultValue: true },
    ],
  },

  enrollment: {
    key: "enrollment",
    table: "enrollments",
    title: "Enrollment Kursus",
    description: "Daftarkan siswa pada kursus dan kelola status keikutsertaannya.",
    singular: "Enrollment",
    orderBy: { column: "enrolled_at", ascending: false },
    revalidate: ["/admin/enrollment", "/portal"],
    select:
      "id, student_id, course_id, status, enrolled_at, users!enrollments_student_id_fkey(full_name), courses(title)",
    columns: [
      { key: "users.full_name", label: "Siswa" },
      { key: "courses.title", label: "Kursus" },
      { key: "status", label: "Status" },
      { key: "enrolled_at", label: "Terdaftar", kind: "date" },
    ],
    fields: [
      { name: "student_id", label: "Siswa", type: "select", required: true, optionSource: "students", wide: true },
      { name: "course_id", label: "Kursus", type: "select", required: true, optionSource: "courses", wide: true },
      {
        name: "status",
        label: "Status Keikutsertaan",
        type: "select",
        required: true,
        defaultValue: "active",
        options: [
          { value: "active", label: "Aktif" },
          { value: "completed", label: "Selesai" },
          { value: "suspended", label: "Ditangguhkan" },
        ],
      },
    ],
  },

  sertifikat: {
    key: "sertifikat",
    table: "certificates",
    title: "Sertifikat",
    description: "Terbitkan dan kelola sertifikat siswa untuk setiap kursus.",
    singular: "Sertifikat",
    orderBy: { column: "issued_at", ascending: false },
    revalidate: ["/admin/sertifikat", "/portal/sertifikat"],
    select:
      "id, student_id, course_id, certificate_number, title, file_url, issued_at, users!certificates_student_id_fkey(full_name), courses(title)",
    columns: [
      { key: "certificate_number", label: "No. Sertifikat" },
      { key: "users.full_name", label: "Siswa" },
      { key: "courses.title", label: "Kursus" },
      { key: "title", label: "Judul" },
      { key: "issued_at", label: "Diterbitkan", kind: "date" },
    ],
    fields: [
      { name: "student_id", label: "Siswa", type: "select", required: true, optionSource: "students", wide: true },
      { name: "course_id", label: "Kursus", type: "select", optionSource: "courses", wide: true },
      { name: "certificate_number", label: "Nomor Sertifikat", type: "text", required: true, wide: true },
      { name: "title", label: "Judul Sertifikat", type: "text", required: true, wide: true },
      { name: "file_url", label: "URL Berkas Sertifikat", type: "text", required: true, wide: true, help: "Unggah berkas lalu tempel tautannya, mis. /uploads/sertifikat/xxx.pdf" },
      { name: "issued_at", label: "Tanggal Terbit", type: "datetime" },
    ],
  },

  notifikasi: {
    key: "notifikasi",
    table: "notifications",
    title: "Notifikasi",
    description: "Kirim pengumuman dan notifikasi kepada siswa atau seluruh pengguna.",
    singular: "Notifikasi",
    orderBy: { column: "created_at", ascending: false },
    revalidate: ["/admin/notifikasi", "/portal/notifikasi"],
    select: "id, user_id, title, message, category, is_read, is_global, created_at, users(full_name)",
    columns: [
      { key: "title", label: "Judul" },
      { key: "users.full_name", label: "Penerima" },
      { key: "category", label: "Kategori" },
      { key: "is_global", label: "Global", kind: "boolean" },
      { key: "is_read", label: "Dibaca", kind: "boolean" },
      { key: "created_at", label: "Dibuat", kind: "date" },
    ],
    fields: [
      { name: "user_id", label: "Penerima", type: "select", optionSource: "students", wide: true, help: "Kosongkan jika notifikasi ditujukan untuk semua pengguna (global)." },
      { name: "title", label: "Judul", type: "text", required: true, wide: true },
      { name: "message", label: "Isi Pesan", type: "textarea", required: true, wide: true },
      {
        name: "category",
        label: "Kategori",
        type: "select",
        required: true,
        defaultValue: "general",
        options: [
          { value: "general", label: "Umum" },
          { value: "course", label: "Kursus" },
          { value: "assignment", label: "Tugas" },
          { value: "schedule", label: "Jadwal" },
        ],
      },
      { name: "is_global", label: "Berlaku Global", type: "checkbox" },
      { name: "is_read", label: "Sudah Dibaca", type: "checkbox" },
    ],
  },
};

export function getResource(key: string): AdminResource | null {
  return RESOURCES[key] ?? null;
}
