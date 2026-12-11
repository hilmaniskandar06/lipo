# LIPO Global Edukasi

Platform edukasi (lembaga kursus & pendidikan internasional) dengan situs publik, CMS admin, dan Portal Siswa/Instruktur berlatar LMS.

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **TypeScript** + **Tailwind CSS 4**
- **Supabase** (`@supabase/ssr`) — Auth, Database, RLS

## Menjalankan Lokal

```bash
npm install
npm run dev
# buka http://localhost:3000
```

Aplikasi berjalan **tanpa Supabase** dalam *mode demo* (data statis dari `src/lib/data/`), sehingga UI tetap bisa dilihat.

### Login lokal (mode demo)

Bila `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` kosong, gunakan akun bypass berikut:

| Email | Password |
| --- | --- |
| `admin@lipo.test` | `admin123` |

Nilai ini dapat diubah lewat `LOCAL_ADMIN_EMAIL`, `LOCAL_ADMIN_PASSWORD`, dan `LOCAL_ADMIN_SECRET` di `.env.local`.

## Menghubungkan Supabase

1. Buat project di [supabase.com](https://supabase.com).
2. Salin env template dan isi kredensial:
   ```powershell
   Copy-Item .env.example .env.local
   ```
   Ambil `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari **Project Settings > API**.
3. Jalankan skema database (di SQL Editor Supabase):
   - `supabase/migrations/001_initial_schema.sql` — tabel, tipe, trigger, dan policy RLS.
   - `supabase/seed.sql` — data contoh (navigasi, halaman, kursus, konten LMS).
4. (Opsional) Isi `SUPABASE_SERVICE_ROLE_KEY` bila ingin membuat akun siswa lewat Admin API. Trigger `handle_new_auth_user` otomatis membuat baris `users` + `student_profiles` saat user baru mendaftar.
5. Restart `npm run dev`.

## Peran (RBAC)

Lima level: `super_admin`, `admin`, `instructor`, `student`, `visitor`.

- `/admin` — CMS & manajemen LMS (resource-driven CRUD).
- `/portal` — Portal Siswa; instruktur otomatis melihat Portal Instruktur (Kelas Saya & Koreksi Tugas).

Proteksi rute ditangani oleh `src/proxy.ts`.

## Perintah

```bash
npm run dev      # server pengembangan
npm run build    # build produksi
npm run start    # jalankan hasil build
npm run lint     # eslint
npx tsc --noEmit # cek tipe
```

## Struktur

```
src/app          # route (public, admin, portal)
src/components   # UI (admin, portal, public)
src/lib/data     # layer data + fallback demo
src/lib/supabase # klien Supabase (server/client/middleware)
supabase         # migrasi & seed SQL
```
