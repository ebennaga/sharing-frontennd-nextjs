# Article Frontend

Dashboard frontend untuk Article Management System, dibangun dengan Next.js dan terkoneksi ke Python Flask backend.

## Tech Stack

- **Next.js 16** (App Router + TypeScript)
- **React 19**
- **Tailwind CSS 4**
- **Backend**: Python Flask di `localhost:5000`

## Struktur Folder

```
article-frontend/
├── app/
│   ├── dashboard/
│   │   ├── all-posts/     # Halaman daftar artikel (tabs)
│   │   ├── add-new/       # Halaman tambah artikel
│   │   ├── edit/[id]/     # Halaman edit artikel
│   │   └── layout.tsx     # Layout dengan sidebar
│   ├── preview/           # Halaman blog publik
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Redirect ke /dashboard/all-posts
│   └── globals.css
├── components/
│   ├── Sidebar.tsx        # Navigasi sidebar
│   └── ArticleForm.tsx    # Form reusable untuk add & edit
├── lib/
│   └── api.ts             # Fungsi koneksi ke backend API
├── .env.local             # Konfigurasi URL backend
└── next.config.ts
```

## Prasyarat

Pastikan backend Python sudah berjalan terlebih dahulu:

```bash
cd article-backend
docker-compose up
```

Backend harus aktif di `http://localhost:5000`

## Instalasi & Menjalankan

```bash
# 1. Masuk ke folder frontend
cd article-frontend

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka browser di `http://localhost:3000`

## Konfigurasi

URL backend dikonfigurasi di file `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Ganti nilai ini jika backend berjalan di host atau port yang berbeda.

## Halaman

| URL                    | Deskripsi                                               |
| ---------------------- | ------------------------------------------------------- |
| `/`                    | Redirect otomatis ke All Posts                          |
| `/dashboard/all-posts` | Daftar artikel dengan 3 tab: Published, Drafts, Trashed |
| `/dashboard/add-new`   | Form tambah artikel baru                                |
| `/dashboard/edit/[id]` | Form edit artikel berdasarkan ID                        |
| `/preview`             | Blog publik menampilkan artikel Published + pagination  |

## Fitur

### All Posts

- Tab **Published** — artikel yang sudah dipublish
- Tab **Drafts** — artikel yang disimpan sebagai draft
- Tab **Trashed** — artikel yang dihapus sementara
- Tombol edit (✏️) → ke halaman edit artikel
- Tombol trash (🗑️) → memindahkan artikel ke tab Trashed
- Di tab Trashed: restore (♻️) ke Draft atau hapus permanen

### Add New

- Form dengan field: Title, Content, Category
- Tombol **Publish** → simpan dengan status `publish`
- Tombol **Save as Draft** → simpan dengan status `draft`
- Validasi karakter minimum ditampilkan real-time

### Edit Article

- Form pre-filled dengan data artikel yang ada
- Tombol **Publish** dan **Save as Draft**
- Redirect ke All Posts setelah berhasil disimpan

### Preview

- Menampilkan semua artikel berstatus `publish`
- Layout kartu blog (grid 2 kolom)
- Pagination 4 artikel per halaman

## Build untuk Production

```bash
npm run build
npm run start
```
