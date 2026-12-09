# Design Brief & UI Calibration Spec — UJAS TOUR (`ujastour.id`)

**Referensi Struktur UI & Animasi:** `https://www.meida-wisata.com/` *(hanya mengadopsi layout, komponen, hierarki tipografi, dan sistem animasi)*  
**Identitas Warna:** `https://ujastour.id/` *(100% menggunakan palet warna resmi UJAS TOUR — **tidak** mengambil warna hijau/oranye/teal dari situs referensi)*  
**Dokumen Terkait:** [ujastour-scraped-content.md](file:///d:/UjasTour/ujastour-scraped-content.md) · [PRD.md](file:///d:/UjasTour/PRD.md)

---

## 1. Prinsip Desain & Arah Kalibrasi

Redesign ini menggabungkan **kerapian arsitektur konversi dan dinamika animasi modern** ala referensi (`meida-wisata.com`) dengan **karakter visual mewah, hangat, dan berwibawa** milik UJAS TOUR (*"Semua Bisa Bahagia"* — **NYATA: NYAman, hikmaT, Amanah**).

| Aspek | Sumber Referensi | Aturan Penerapan |
| :--- | :--- | :--- |
| **Layout, Grid & Komponen** | `meida-wisata.com` | Mengadopsi *rounded hero card*, *floating trust badges*, *3-column package & pricing cards*, *2-column FAQ accordion*, *stats strip*, dan *floating WhatsApp widget*. |
| **Animasi & Mikro-Interaksi** | `meida-wisata.com` | Mengadopsi scroll-reveal directional (`fadeInUp/Left/Right/Down`), *glow-ripple* tombol video, *counter* angka, hover *card float*, invert tombol/ikon, serta transisi thumbnail berita. |
| **Sistem Warna** | `ujastour.id` | Menggunakan **Hitam/Obsidian (`#000000` / `#080808`)**, **Royal Gold (`#DAB96A`)**, **Warm Bronze (`#986534`)**, dan **Putih/Off-White (`#FFFFFF` / `#FAFAFA`)**. Semua warna hijau (`#2D9417`), oranye (`#FFA500`), dan teal dari situs referensi **dibuang**. |

---

## 2. Sistem Warna (UJAS TOUR Color Tokens)

Pemetaan langsung dari struktur kontras referensi ke palet resmi **UJAS TOUR**:

| Token / Peran UI | Kode Warna | Penerapan pada Komponen Referensi |
| :--- | :--- | :--- |
| **`--ujas-dark` (Primary Dark Surface)** | `#000000` / `#080808` | Latar *Header*, *Hero Banner Card* (`radius: 50px`), *Featured Pricing Card*, *WhatsApp Promo Card* (`radius: 80px`), dan *Footer*. |
| **`--ujas-dark-elevated`** | `#141414` | Teks heading utama di atas latar terang, ikon gelap, serta gradasi halus/ring aksen pada kartu gelap. |
| **`--ujas-gold` (Primary Accent)** | `#DAB96A` | Tombol CTA primer (pill), *Featured Price Badge*, *active state* navigasi, *highlight* badge promo (`15 Free 1`), lingkaran dekoratif belakang foto, dan aksen judul di area gelap. |
| **`--ujas-bronze` (Secondary Accent)** | `#986534` | Hover state tombol CTA (inversi dari `#DAB96A`), bar/label kategori, ikon checklist sekunder, border aksen FAQ, overlay tint foto Makkah/Madinah (`rgba(0,0,0,0.68)` + tint `#986534`), serta bottom bar footer. |
| **`--ujas-canvas` (Page Background)** | `#FAFAFA` | Latar utama kanvas halaman di antara section agar terasa lapang, bersih, dan tidak berat. |
| **`--ujas-surface` (Card Surface)** | `#FFFFFF` | Latar kartu paket, kartu pricing standar, *floating trust badges*, pill logo mitra, kartu testimoni, dan kartu berita. |
| **`--ujas-text-muted`** | `#54595F` / `#5C5C5C` | Teks paragraf deskripsi, subjudul kartu, dan teks jawaban FAQ di atas latar terang. |
| **`--ujas-tint-soft`** | `#F7F5EF` *(ivory netral hangat)* | Latar header accordion FAQ (`default` sebelum dibuka) agar selaras dengan emas/bronze tanpa memakai warna kebiruan referensi. |

### Aturan Kontras & Hover Inversi
- **CTA Primer (pada Hero/Dark Surface):** Fill `#DAB96A`, teks `#080808` (bold) → `:hover` berubah ke fill `#986534`, teks `#FFFFFF`.
- **CTA Primer (pada Light Surface):** Fill `#986534` atau `#080808`, teks `#FFFFFF` → `:hover` berubah ke fill `#DAB96A`, teks `#080808`.
- **Overlay Foto Full-Bleed (Stats, Promo Strip, Contact Info):** Foto Masjidil Haram / Menara Jam Makkah dengan overlay gelap-bronze (`linear-gradient(135deg, rgba(8,8,8,0.82), rgba(152,101,52,0.62))`) agar teks putih `#FFFFFF` dan aksen `#DAB96A` memiliki rasio kontras tinggi (WCAG AA+).

---

## 3. Sistem Grid, Spacing & Border Radius

Mengikuti proporsi tata letak `meida-wisata.com`:
- **Container Max-Width:**
  - Outer Hero Banner: `1300px`
  - Konten Standar Halaman: `1140px` (Tablet: `1024px`, Mobile: `767px`)
  - Footer Container: `1268px`
- **Vertical Rhythm:**
  - Padding section standar: `75px 0` (desktop), `48px 0` (mobile).
  - Jarak antar widget/blok: `20px`.
  - Spacer antara heading section dan grid kartu: `40px–50px`.
- **Border Radius Tokens:**
  - **WhatsApp / Promo Feature Banner:** `80px` (desktop), `32px` (mobile)
  - **Featured Pricing Price Pill:** `57px`
  - **Pricing Card Container:** `56px`
  - **Hero Banner Container:** `50px` (desktop), `28px` (mobile)
  - **Affiliation Logo Pill:** `30px`
  - **CTA Pill Buttons:** `25px` (`padding: 12px 28px`)
  - **Package Cards & Google Maps Embed:** `24px` (thumbnail dalam kartu `20px–25px`)
  - **Floating Trust Badges:** `13px`
  - **News Cards & FAQ Accordion Items:** `10px`

---

## 4. Sistem Tipografi

Mempertahankan **skala ukuran modern** dari `meida-wisata.com` dengan keterbacaan tinggi untuk audiens keluarga maupun jamaah senior:

- **Font Family:** `Plus Jakarta Sans` (Google Fonts, *script: Latin* — `https://fonts.google.com/specimen/Plus+Jakarta+Sans?preview.script=Latn`) sebagai font utama seluruh UI (`font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;`, bobot `400`, `500`, `600`, `700`, `800`), dipadukan opsional dengan `Roboto` / `Open Sans` untuk teks legal & footer.
- **Skala Tipografi:**
  - **Display Banner (`Promo Strip`):** `60px` desktop / `38px` tablet (`font-weight: 600`)
  - **Section Heading (`H1 / H2`):** `45px` desktop / `32px` mobile (`font-weight: 600–700`, `line-height: 1.15`)
  - **Hero Headline:** `41px` desktop / `32px` mobile (`font-weight: 800`)
  - **Eyebrow / Kicker Label:** `14px–17px`, `text-transform: uppercase`, `letter-spacing: 0.08em`, warna `#986534` (di latar terang) atau `#DAB96A` (di latar gelap)
  - **Package Card Title:** `25px` (`font-weight: 700`)
  - **Pricing Plan Title & Subheading:** `24px` (`font-weight: 600–700`)
  - **News Title (`H3`):** `22px` (`font-weight: 700–800`)
  - **Package / Pricing Price:** `19px–24px` (`font-weight: 800`, warna `#986534` / `#DAB96A`)
  - **Body Copy & FAQ:** `16px–17px` (`font-weight: 400`, `line-height: 1.65`)
  - **Button & Accordion Header:** `16px–17px` (`font-weight: 600`)
  - **Footer Text & Links:** `14px` (`font-weight: 400`)

---

## 5. Pemetaan Arsitektur Section Homepage (Top-to-Bottom)

Setiap section di bawah ini mengambil struktur layout dari `meida-wisata.com` dan diisi sepenuhnya dengan konten terverifikasi dari `ujastour.id`:

### 1. Header Navigation (`height: ~90–100px`)
- **Struktur:** 3-kolom flex horizontal (`18%` Logo | `65%` Menu Tengah | `17%` Tombol CTA Kanan).
- **Isi:**
  - Kiri: Logo `UJAS TOUR — PT Al-Bayan Permata Ujas`.
  - Tengah: `Beranda`, `Tentang`, `Paket ▾` *(dropdown aktif 220px ke: Umrah Bahagia Plus Thaif, Paket Umrah Bahagia, Haji Khusus Antri, Haji Khusus Langsung, Wisata Religi)*, `Promo`, `Berita`, `Daftar`.
  - Kanan: Tombol pill `Hubungi Kami` (`radius: 25px`, `#DAB96A` → `#986534`).
- **Mobile (`<= 767px`):** Logo di kiri + tombol hamburger berbingkai `#DAB96A` di kanan, membuka *off-canvas drawer* (`max-width: 350px`, latar `#080808`, teks `#FFFFFF`) dengan backdrop gelap.
- *(Peningkatan opsional: aktifkan sticky ringan dengan subtle backdrop shadow saat scroll agar CTA selalu terjangkau).*

### 2. Hero Banner Card (`max-width: 1300px`, `border-radius: 50px`)
- **Surface:** Latar `#000000` / `#080808` dengan dekorasi lingkaran gradasi tipis warna `#DAB96A` (`opacity: 0.08–0.15`).
- **Kolom Kiri (`56%`):**
  - Eyebrow Badge: `PPIU No. 073/2020 · PIHK No. 498/2020` (`#DAB96A` outline/soft pill).
  - Headline: *"Melayani Umroh dan Haji Khusus — Semua Bisa Bahagia"* (`#FFFFFF`, `41px` extrabold).
  - Subtitle: *"UJAS TOUR menghadirkan ibadah yang NYATA (Nyaman, Hikmat, Amanah) dengan bimbingan berpengalaman dan jaminan keberangkatan."*
  - Cluster CTA: Pill button *"Daftar Sekarang"* (`#DAB96A`) + tombol bulat `60x60px` **Video Play (`glow-ripple`)** untuk memutar video profil/testimoni YouTube UJAS TOUR dalam lightbox modal.
- **Kolom Kanan (`44%`):**
  - Foto jamaah/pimpinan UJAS TOUR (*cut-out* dengan tepi atas sedikit menembus/overlap bingkai kartu seperti pola referensi).

### 3. Afiliasi & Akreditasi Resmi (Carousel Strip)
- **Header Section:** Eyebrow `LEGALITAS & AKREDITASI` + Judul `Terdaftar & Terakreditasi Resmi`.
- **Komponen:** Carousel horizontal infinite (Swiper style: 3–5 logo terlihat di desktop, 2 di mobile, autoplay `5000ms`, pause on hover), tiap logo di dalam pill putih `#FFFFFF` (`border-radius: 30px`, border tipis `#E8E2D5`):
  - Kemenag RI (*Ikhlas Beramal*), SISKOPATUH, BNSP, ASITA, KESTHURI.

### 4. Keunggulan Kami — 4 Pilar NYATA (`50/50 Split + Floating Badges`)
- **Kolom Kiri (`50%`):** Foto Direktur Utama **Dr. H. Usman Jasad, S.Ag., M.Pd** / pembimbing di depan lengkung/lingkaran dekoratif `#DAB96A`, dilengkapi **4 Floating Icon-Box Badges** (`position: absolute`, `border-radius: 13px`, disembunyikan atau disusun rapi menjadi grid di mobile):
  - 3 Kartu Putih (`#FFFFFF`, shadow lembut): *Jaminan Berangkat & Kemudahan*, *Pelayanan Prima Tour Leader*, *Fasilitas Hotel & Maskapai Eksklusif*.
  - 1 Kartu Gelap/Aksen (`#080808`, teks `#DAB96A`): *Berizin Resmi PPIU & PIHK*.
- **Kolom Kanan (`50%`):** Eyebrow `KEUNGGULAN UJAS TOUR`, Judul `Ibadah Nyaman, Hikmat & Amanah`, teks pengantar, dan 4 poin keunggulan terstruktur.

### 5. Tentang Kami (`50/50 Split`)
- **Kolom Kiri:** Eyebrow `TENTANG KAMI`, Judul `Travel Umrah & Haji Khusus Terpercaya Sejak 2020`, ringkasan ribuan jamaah yang telah diberangkatkan + perwakilan cabang (Makassar, Bone, dll.), dan tombol pill `Selengkapnya` (`#080808` → `#DAB96A`).
- **Kolom Kanan:** Foto seremoni pelepasan jamaah / tim UJAS TOUR dengan bentuk bingkai organik beraksen `#986534` / `#DAB96A`.

### 6. Banner Kemudahan Konsultasi WhatsApp (`max-width: 1120px`, `border-radius: 80px`)
- **Surface:** Kartu penuh warna `#080808` dengan ornamen busur lingkaran tipis warna `#986534` / `#DAB96A`.
- **Kolom Kiri:** Mockup tangan memegang smartphone menampilkan tampilan web/logo `ujastour.id`, sedikit menonjol di sisi atas kartu.
- **Kolom Kanan:** Eyebrow `KONSULTASI CEPAT` (`#DAB96A`), Judul `Daftar & Tanya Jadwal via WhatsApp` (`#FFFFFF`), deskripsi singkat, dan tombol pill `#FFFFFF` / `#DAB96A` bertuliskan `Chat WhatsApp (0811-444720)`.

### 7. Paket Terbaik Kami (`Our Best Packages` — 3-Column Card Grid)
Menggantikan *Jet Image Accordion* lama agar seluruh data penting terbaca jelas tanpa bug teks tertukar:
- **3 Kartu Putih (`border-radius: 24px`, `padding: 20px`)** untuk paket reguler/promo:
  1. **Umrah Bahagia Plus Thaif (Promo 15 Free 1)** — Gambar Ka'bah/Thaif (`radius: 20px`), checklist (`Tiket PP`, `Visa & Siskopatuh`, `Mutawwif`, `Nasi Box`), divider garis putus-putus, metadata (`Garuda Indonesia UPG-JED` · `Hotel ★3/★4`), harga `Rp 30.500.000` (Quad) + tombol `Detail Paket`.
  2. **Paket Umrah Bahagia** — Checklist (`Tiket PP`, `Fullboard Hotel`, `Mutawwif`, `Asuransi`), metadata (`Lion Air / Garuda` · `12–13 Hari`), harga `Mulai Rp 29.500.000` + tombol `Detail Paket`.
  3. **Wisata Religi 3 Negara** — Singapura, Malaysia & Thailand, checklist (`Tiket PP`, `Hotel`, `Transportasi`, `Wisata & Tipping`), metadata (`6 Hari 5 Malam`), harga `Mulai Rp 7.900.000` + tombol `Detail Paket`.

### 8. Stats Counter Strip (Full-Width Photo Overlay)
- Latar foto Masjidil Haram + overlay `#080808`/`#986534`.
- **4 Kolom Angka Count-Up (`45px` `#DAB96A` + label `#FFFFFF` uppercase):**
  - `1.000+` Jemaah Diberangkatkan · `183+` Grup Keberangkatan · `2020` Izin Resmi PPIU & PIHK · `100%` Komitmen Amanah.

### 9. Perbandingan Paket Haji Khusus & Umrah (`Pricing Plan` — 3-Column Rounded `56px`)
- **Kartu 1 (Putih `#FFFFFF`):** *Umrah Bahagia Plus Thaif* (`Rp 30,5 Jt` Quad / `Rp 33,5 Jt` Triple / `Rp 35,5 Jt` Double) + 4 poin utama + tombol pill `Daftar Sekarang`.
- **Kartu 2 (Putih `#FFFFFF`):** *Haji Khusus Antri (5–7 Tahun)* (`$15.500` Quad / `$16.500` Triple / `$17.500` Double · `DP Min. $5.000`) + 4 poin utama + tombol pill `Daftar Sekarang`.
- **Kartu 3 (Featured Dark Card — `#080808`, `border-radius: 56px`):** *Haji Khusus Langsung Berangkat*
  - Mahkota/header atas dengan ornamen kubah/garis emas `#DAB96A` (`margin-top: -64px` seperti kartu unggulan referensi).
  - **Pill Harga Menonjol (`border-radius: 57px`, fill `#DAB96A`, teks `#080808`):** `$19.500 / Quad` (`DP Min. $10.000`).
  - Daftar 7 fasilitas unggulan dengan ikon centang bulat `#DAB96A` (Hotel Anjum/Pullman Zamzam, Grand Plaza/Emar Royal, Handling CGK & Saudia, Maktab Arafah Mina, dll.) + tombol pill `#DAB96A` yang terinversi ke `#FFFFFF` saat hover.

### 10. Promo Strip CTA (Full-Width)
- Heading display `60px` (`Cek Promo Keberangkatan Terbaru`) + tombol pill `Lihat Promo` (`#DAB96A`) menuju `/promo/`.

### 11. Testimoni Video & Kutipan Jamaah
- Mengintegrasikan playlist YouTube UJAS TOUR (9 video testimoni jamaah dari Makassar, Gorontalo, Poso, Kolaka) dengan *lightbox/player* rapi + slider kartu kutipan putih (`border-radius: 24px`) berisi kutipan Prof Nelson Pomalingo, Nanang, Siti Darmawati, dan Hj. Rahmawati Salam.

### 12. Kontak, Formulir Pendaftaran & Peta Lokasi
- **Split 50/50:** Kiri foto CS UJAS TOUR dengan bingkai aksen `#DAB96A`/`#986534` + info singkat; Kanan formulir pendaftaran 6 field (`Nama`, `Alamat`, `No. WA`, `Email`, `Pilih Paket` [dropdown], `Pertanyaan`) dengan tombol `Kirim` (`#986534` → `#DAB96A`).
- **3-Kolom Contact Info Strip (Photo Overlay):** *Alamat Kantor Pusat Makassar* (`Jl. Hertasning Baru Blok AB 1 Raya Baru`), *Rekening Resmi PT Al-Bayan Permata Ujas* (Mandiri/BRI/BSI), *Telepon / WhatsApp* (`0811-444720`), lengkap dengan efek hover ikon bulat yang berinversi.
- **Google Maps Embed:** Boxed `1140px` (`border-radius: 24px`).

### 13. FAQ Support Intro & 2-Column Accordion
- **Intro 45/55:** Penjelasan layanan CS + foto staf berlatar lengkung `#DAB96A` + 1 floating badge putih (`Layanan Ramah & Profesional`).
- **2-Column Accordion (`padding: 14px 30px`, latar `#F7F5EF`, border bawah `#986534`):** Item pertama per kolom terbuka default (`aria-expanded="true"`), membahas syarat dokumen Haji/Umrah, perbedaan Haji Khusus Antri vs Langsung, biaya termasuk/tidak termasuk, serta keamanan pembayaran via rekening perusahaan.

### 14. Berita & Dokumentasi Keberangkatan (3-Column Grid)
- Kartu berita (`border-radius: 10px`, `box-shadow: 0 10px 30px rgba(0,0,0,0.08)`) untuk artikel terbaru (201 Jamaah Umroh Akbar, Manasik Hotel Dalton, Grup 183, dll.) + tombol pill `Baca Selengkapnya`.

### 15. Footer & Floating WhatsApp Widget
- **Footer (`#000000` dengan bottom accent strip `#986534`):**
  - 4 Kolom penuh: (1) Logo UJAS TOUR + deskripsi legal PPIU/PIHK, (2) **Paket dan Program** *(wajib terisi tautan 5 paket)*, (3) **Navigasi & Informasi** (Tentang, Promo, Berita, Daftar), (4) **Hubungi Kami & Sosial Media** (Alamat Makassar, WA `0811-444720`, tombol bulat Instagram `@ujastour_` & YouTube `ujas.official`).
- **Floating WhatsApp (`60x60px` bulat kanan-bawah di desktop; pill di mobile):**
  - Menggunakan warna `#080808` dengan ring/ikon `#DAB96A` *(atau tombol WA kontras tinggi)* yang membuka popup card daftar admin/CS UJAS TOUR siap chat.

---

## 6. Spesifikasi Animasi & Mikro-Interaksi

Seluruh perilaku gerak diadaptasi langsung dari `meida-wisata.com`:

| Kategori | Nama Efek | Target Elemen | Spesifikasi Teknis |
| :--- | :--- | :--- | :--- |
| **Scroll Reveal** | `fadeInUp` | Hero subtitle, judul section, paragraf, mockup HP, counter strip, Featured Pricing card | `IntersectionObserver` trigger sekali (`threshold: 0.15`), durasi `600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, `translateY(24px -> 0)`, `opacity: 0 -> 1`. |
| **Scroll Reveal** | `fadeInLeft` / `fadeInRight` | Kolom kiri/kanan Hero, kartu paket kiri/kanan, floating badges, 2 kolom FAQ | `translateX(±30px -> 0)`, durasi `600ms`, stagger `100ms` antar elemen. |
| **Scroll Reveal** | `fadeInDown` | Kartu paket tengah, floating badge FAQ | `translateY(-24px -> 0)`, durasi `600ms`. |
| **Ambient Motion** | **Glow-Ripple** | Tombol Video Play (`60x60px`) di Hero | Dual `::before` (`delay: 0.9s`) & `::after` (`delay: 0.3s`), `@keyframes button-ripple` (`3s infinite`), memperluas `box-shadow: 0 0 0 15px #DAB96A` sambil memudar ke `opacity: 0`. |
| **Ambient Motion** | **Infinite Logo Slider** | Carousel Partner & Akreditasi | Autoplay `5000ms`, kecepatan transisi `500ms`, loop tak terbatas, `pauseOnHover: true`. |
| **Ambient Motion** | **Number Counter** | 4 angka statistik di Stats Strip | Count-up dari `0` ke nilai target saat masuk viewport (`duration: 1500ms–2000ms`, `easeOutCubic`). |
| **Hover State** | **Card Float Lift** | Kartu Paket, Kartu Pricing, Floating Badges | `transition: transform 0.3s ease-out, box-shadow 0.3s ease-out`; `:hover` melakukan `transform: translateY(-8px)` + shadow lebih dalam. |
| **Hover State** | **Pill Color Swap** | Semua tombol CTA & header button | `transition: background 0.3s, color 0.3s, border 0.3s`; bertukar antara `#DAB96A` ↔ `#986534` / `#080808`. |
| **Hover State** | **News Thumb Zoom** | Gambar pada kartu berita | `transition: transform 0.4s ease, opacity 0.4s ease`; `:hover` menerapkan `transform: scale(1.05) rotate(2deg); opacity: 0.85`. |
| **Hover State** | **Contact Icon Invert** | 3 ikon kontak (Alamat, Rekening/Email, Telepon) | Lingkaran `#DAB96A` + ikon `#080808` berinversi halus ke lingkaran `#FFFFFF` + ikon `#986534`. |
| **Interaksi UI** | **FAQ Accordion** | Daftar pertanyaan FAQ | `transition: all 0.4s ease`; rotasi ikon chevron `180deg` dan ekspansi tinggi panel konten secara halus. |
| **Interaksi UI** | **Video Lightbox & WA Box** | Modal YouTube & Popup Floating WhatsApp | Fade-in backdrop `rgba(0,0,0,0.85)` + scale modal `0.95 -> 1`; tombol tutup bulat `44x44px`. |

### Aturan Aksesibilitas & Performa Animasi
- Hormati `@media (prefers-reduced-motion: reduce)` dengan mematikan animasi *glow-ripple*, pergeseran `translate`, dan rotasi thumbnail bagi pengguna yang sensitif terhadap gerak.
- Pastikan seluruh animasi hanya memanipulasi properti GPU-friendly (`transform`, `opacity`) agar tetap mulus `60fps` di perangkat mobile.
