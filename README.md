# Portfolio — Muhammad Daka Anugrah

Single-page portfolio. React 18 + Vite, TailwindCSS v3, Three.js (@react-three/fiber, drei, rapier), Framer Motion, Express + MySQL untuk data projects.

## 1. Jalankan frontend

```bash
npm install
npm run dev
```

Buka http://localhost:5173. Frontend tetap jalan tanpa backend: kalau `/api/projects` gagal, section Projects menampilkan data dari `src/data/fallbackProjects.js` beserta pesan kecil dan tombol Retry.

## 2. Setup MySQL dan jalankan API

```bash
# 1. Buat database dan isi data awal
mysql -u root -p < server/db.sql

# 2. Isi kredensial database (file .env di root project)
cp server/.env.example .env             # lalu edit DB_USER / DB_PASS

# 3. Jalankan API (terminal terpisah dari npm run dev)
npm run server
```

API berjalan di http://localhost:3001. Endpoint: `GET /api/projects` (urut `sort_order`). Saat development, Vite meneruskan `/api` ke port 3001 lewat proxy di `vite.config.js`. Kalau API di-deploy di domain lain, tambahkan `VITE_API_URL=https://domain-api-anda` ke `.env` di root.

## 3. Ganti foto lanyard

Ganti file `public/photo.jpg` dengan foto Anda. Gunakan rasio **2:3** (misalnya 800x1200) supaya tidak gepeng di kartu. File yang sama dipakai di section About.

Teks sisi belakang kartu ada di `Lanyard3D.jsx`, konstanta `TECH_STACK`.

## 4. Ganti thumbnail dan link projects

Data project ada di dua tempat, jaga tetap sama:

1. Database: `UPDATE projects SET link_url='https://...', thumbnail_url='/thumbnails/edepot.jpg' WHERE title='e-Depot';`
2. Fallback: `src/data/fallbackProjects.js`

Thumbnail disimpan di `public/thumbnails/` (rasio 16:9, misalnya 1280x720). Semua link sekarang masih `https://example.com`.

## 5. Konten yang perlu Anda cek

- `src/data/experience.js`: role, perusahaan, dan tanggal sesuai CV. **Bullet-nya minimal** karena hanya ditulis dari informasi yang ada; ganti dengan bullet asli dari CV.
- `src/components/About.jsx`: paragraf ringkasan, sesuaikan nada tulisannya.
- Link LinkedIn, email, dan nomor WhatsApp ada di `src/components/Contact.jsx`.

## Catatan teknis (bagian yang tricky)

**Scroll 3D di Hero** (`Hero.jsx`, `Hero3D.jsx`)
`useScroll` dari Framer Motion menghasilkan `progress` 0 sampai 1 selama hero bergerak keluar layar. Nilai itu dikirim ke canvas sebagai MotionValue. Di dalam `useFrame`, nilai diredam dengan `MathUtils.damp` (lerp halus) lalu dipetakan ke rotasi Y 0 sampai 360 derajat dan scale 1 sampai 0.6. Opacity wrapper di-fade lewat CSS, bukan material, supaya murah. Canvas memakai `frameloop="demand"`: frame hanya dirender saat scroll berubah atau saat nilai peredam belum sampai target (`invalidate()` dipanggil ulang). Di layar di bawah 1024px atau saat `prefers-reduced-motion`, 3D diganti SVG statis dan chunk Three.js tidak diunduh.

**Physics lanyard** (`Lanyard3D.jsx`)
- Tali = 10 segment (8 di mobile), masing-masing satu `RigidBody` dengan collider bola kecil dan mesh kapsul. Antar segment disambung `useSphericalJoint`. Joint dibuat sebagai komponen kecil (`Joint`) supaya hook tidak dipanggil di dalam loop.
- Ujung atas tali menempel ke `RigidBody` bertipe `kinematicPosition`. Ujung bawah menempel ke kartu (rigid body dengan `CuboidCollider`).
- **Animasi masuk**: saat section Contact masuk layar, `animate()` dari Framer Motion menggerakkan titik gantung kinematic dari atas layar ke posisi akhir (dengan sedikit offset horizontal). Gravity dan joint membuat tali berayun sendiri. Physics di-pause sampai saat itu (`paused={!play}`).
- **Drag**: `onPointerDown` pada kartu menyimpan offset titik sentuh. Setiap frame, posisi pointer diproyeksikan ke bidang z=0 dan kartu ditarik ke sana lewat `setLinvel` (tetap dinamis, jadi tali ikut bergerak). Gerak horizontal pointer juga menambah `angvel` di sumbu Y, sehingga kartu bisa diputar 360 derajat.
- **Reveal tech stack**: kartu punya dua plane. Depan berisi foto, belakang berisi `CanvasTexture` berisi daftar tech stack, diputar 180 derajat. Karena material hanya menggambar sisi depan, sisi belakang otomatis terlihat saat kartu diputar lebih dari 90 derajat.
- `numSolverIterations={24}` pada `<Physics>` menjaga sambungan tali tidak melar (default 4 membuat tali putus-putus saat drop).
- Render loop berhenti (`frameloop="never"`) saat section tidak terlihat.
- **Touch**: container memakai `touch-action: pan-y`. Geser vertikal di atas kartu tetap men-scroll halaman, geser horizontal dipakai untuk drag. Ini disengaja supaya pengguna mobile tidak terjebak saat scroll.

## Struktur

```
src/components   Navbar, Hero, Hero3D, About, Skills, Experience, Projects, ProjectCard, Contact, Lanyard3D, Footer, Reveal
src/data         fallbackProjects.js, experience.js, skills.js
src/hooks        useScrollProgress.js, useMediaQuery.js
server           index.js, db.sql, .env.example
public           photo.jpg, thumbnails/, og-image.png, favicon.svg
```
