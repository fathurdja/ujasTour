# Product Requirements Document (PRD) — Redesign & Kalibrasi UI/UX Website UJAS TOUR (`ujastour.id`)

**Nama Produk:** Portal Digital & Booking Inquiry UJAS TOUR (`PT Al-Bayan Permata Ujas`)  
**Versi Dokumen:** 1.0 (Draft Pra-Kalibrasi UI)  
**Basis Data:** Hasil audit & scraping situs live `https://ujastour.id/` (9 Desember 2026)  
**Target Selanjutnya:** Kalibrasi Design System, Wireframe, dan Implementasi UI

---

## 1. Latar Belakang & Ringkasan Masalah

Website `https://ujastour.id/` merupakan wajah digital resmi **UJAS TOUR (PT Al-Bayan Permata Ujas)**—biro perjalanan Umrah dan Haji Khusus berizin resmi Kemenag RI (PPIU No. 073/2020 & PIHK No. 498/2020) yang berbasis di Makassar dan melayani jamaah dari berbagai daerah di Indonesia Timur (Makassar, Bone, Gowa, Gorontalo, Poso, Kolaka).

Berdasarkan hasil scraping menyeluruh, aset kepercayaan (*social proof*) UJAS TOUR sebenarnya sangat kuat (legalitas resmi, ribuan jamaah, testimoni tokoh daerah seperti Bupati Gorontalo, dokumentasi keberangkatan rutin). Namun, tampilan dan struktur informasi website saat ini mengalami sejumlah masalah kritis yang menghambat konversi calon jamaah:

1. **Informasi Paket Terjebak di Flyer Gambar:** Rincian harga (Quad/Triple/Double), tanggal keberangkatan, maskapai, dan hotel hanya tertanam di gambar flyer, sulit dibaca di mobile dan tidak bisa dibandingkan dengan cepat.
2. **Inkonsistensi Data & Bug Konten:** Terdapat teks harga yang tertukar pada Accordion Paket Haji Khusus Langsung (`Rp 7.900.000` milik Wisata Religi), promo usang tahun 2023 di `/promo/`, perbedaan nomor rekening antara teks dan flyer, serta typo pada infografis nilai perusahaan.
3. **Navigasi & Footer Tidak Optimal:** Dropdown menu (`TENTANG`, `BERITA`, `PAKET`) memiliki panah tanpa submenu; kolom `Paket dan Program` di footer kosong; halaman `/daftar/` dan `/interaktif/` terduplikasi.
4. **Hambatan Konversi (Friction):** Tidak ada akses cepat ke WhatsApp (`0811-444720`), pengguna harus mengisi formulir 5 kolom tanpa pilihan paket spesifik, dan belum ada alur konsultasi instan yang ramah untuk audiens dewasa/keluarga.
5. **Hirarki Visual Kurang Terkalibrasi:** Kontras warna hitam pekat (`#000000`), blok emas penuh (`#DAB96A`), dan cokelat (`#986534`) membuat halaman terasa berat dan kurang modern untuk segmen *hospitality & spiritual travel* kelas menengah-atas.

---

## 2. Tujuan Produk & Metrik Keberhasilan

### Tujuan Utama
1. **Meningkatkan Kepercayaan & Kredibilitas (*Trust First*):** Menonjolkan izin PPIU/PIHK, akreditasi (Kemenag, SISKOPATUH, BNSP, ASITA, KESTHURI), pimpinan/pembimbing, dan testimoni jamaah secara elegan.
2. **Mempermudah Eksplorasi & Perbandingan Paket:** Mengubah informasi flyer menjadi komponen UI terstruktur (kartu paket, tabel kamar Quad/Triple/Double, jadwal keberangkatan, fasilitas termasuk/tidak termasuk).
3. **Meningkatkan Konversi Pendaftaran & Konsultasi:** Menyediakan CTA WhatsApp kontekstual (terhubung ke paket yang dilihat) dan formulir pendaftaran yang terarah.
4. **Menyatukan Konsistensi Konten & Sistem Desain:** Menghilangkan duplikasi halaman, memperbaiki bug data, dan menyiapkan fondasi desain yang siap dikalibrasi.

### Indikator Keberhasilan (KPI)
- Peningkatan rasio klik CTA pendaftaran / konsultasi WhatsApp dari halaman Homepage & Paket.
- Penurunan *bounce rate* pada perangkat mobile (karena seluruh detail paket terbaca dalam teks native HTML, bukan gambar statis).
- Zero inkonsistensi data harga, jadwal, dan rekening resmi di seluruh halaman.

---

## 3. Target Pengguna (User Personas)

1. **Calon Jamaah Keluarga / Profesional (Usia 30–55 tahun):** Membutuhkan kepastian legalitas, jadwal keberangkatan yang jelas (mis. Makassar langsung Jeddah/Madinah), informasi hotel & maskapai transparan, dan tombol cepat untuk berdiskusi dengan keluarga atau admin via WhatsApp.
2. **Jamaah Senior / Pendamping Orang Tua (Usia 50+ tahun atau anak yang mendaftarkan orang tua):** Memerlukan ukuran teks yang nyaman dibaca, kontras tinggi, navigasi sederhana tanpa dropdown rusak, serta jaminan bimbingan ibadah (*Mutawwif* / *Tour Leader*).
3. **Calon Jamaah Haji Khusus (Segmen Premium):** Mempertimbangkan investasi $15.500–$21.500 (Antri vs Langsung Berangkat); membutuhkan kejelasan estimasi antrean, nilai DP ($5.000 vs $10.000), dokumen persyaratan, dan rekening resmi perusahaan untuk keamanan transaksi.

---

## 4. Lingkup Fitur & Kebutuhan Fungsional

### 4.1. Navigasi, Header & Footer
- **Header Sticky & Bersih:**
  - Logo `UJAS TOUR — PT Al-Bayan Permata Ujas`.
  - Menu terstruktur tanpa *broken caret*: `Beranda`, `Paket` (dropdown nyata ke *Umrah Bahagia*, *Umrah Plus Thaif*, *Haji Khusus Antri*, *Haji Khusus Langsung*, *Wisata Religi*), `Promo`, `Berita`, `Tentang Kami`, dan tombol CTA utama `Daftar / Konsultasi`.
  - Fitur pencarian opsional yang rapi (tidak mendominasi).
- **Footer Terstruktur:**
  - Kolom 1: Profil singkat, nomor izin resmi (PPIU No. 073/2020 & PIHK No. 498/2020).
  - Kolom 2: **Paket dan Program** (wajib diisi tautan aktif ke 5 kategori paket — memperbaiki kolom kosong saat ini).
  - Kolom 3: Kontak Kantor Pusat Makassar, tombol klik WhatsApp `(62) 811444720`, tautan media sosial aktif (`Instagram @ujastour_`, `YouTube ujas.official`).
  - Strip/Bagian Informasi Rekening Resmi terverifikasi (Mandiri, BRI, BSI a.n. PT Al-Bayan Permata Ujas) atau tautan ke bagian verifikasi pembayaran agar jamaah terhindar dari penipuan.

### 4.2. Redesign Halaman Utama (Homepage Architecture)
Urutan section yang direkomendasikan untuk alur persuasi calon jamaah:
1. **Hero Section:** Visual Ka'bah/Masjid Nabawi yang bersih, *headline* kuat, badge legalitas resmi Kemenag (`PPIU 073/2020` & `PIHK 498/2020`), CTA primer (*"Lihat Paket Tersedia"*) dan CTA sekunder (*"Konsultasi Gratis via WhatsApp"*).
2. **Trust & Accreditation Strip:** Logo Kemenag (Ikhlas Beramal), SISKOPATUH, BNSP, ASITA, dan KESTHURI dalam tampilan monokrom/rapi tepat di bawah hero atau area keunggulan.
3. **Katalog Paket Unggulan (Interactive Cards / Tabs):**
   - Menggantikan *Image Accordion* yang sulit dibaca dan rawan salah teks.
   - Tab/Filter kategori: `Semua`, `Umrah`, `Haji Khusus`, `Wisata Religi`.
   - Setiap kartu menampilkan secara terstruktur: Nama Paket, Badge Promo (`15 Free 1` / `Terbatas 45 Seat` / `Langsung Berangkat`), Harga Mulai (IDR/USD), Durasi, Maskapai & Rute (`UPG–JED`), Jadwal Keberangkatan, dan tombol `Lihat Detail`.
4. **Keunggulan UJAS TOUR (4 Pilar NYATA):**
   - Jaminan Berangkat & Kemudahan, Berizin & Terintegrasi, Pelayanan Prima (Pembimbing Berpengalaman), Fasilitas Eksklusif — disertai profil Direktur Utama (Dr. H. Usman Jasad, S.Ag., M.Pd) dan motto *NYATA (NYAman, hikmaT, Amanah)*.
5. **Testimoni Jamaah (Video & Kutipan):**
   - Embed/Playlist video testimoni jamaah dari berbagai daerah (Makassar, Gorontalo, Poso, Kolaka, Bone, Gowa) dengan pemutar yang ringan.
   - Kartu kutipan tokoh & jamaah dengan foto/asal daerah yang jelas.
6. **Berita & Dokumentasi Keberangkatan:**
   - Grid berita terbaru (Manasik di Hotel Dalton, Pelepasan Grup 183 / 201 Jamaah, dll.) dengan tipografi dan spacing kartu yang konsisten.
7. **Sekilas Tentang Kami & Jaringan Cabang:**
   - Ringkasan pengalaman ribuan jamaah dan eksistensi cabang daerah (mis. Kabupaten Bone) + tombol ke `/tentang/`.
8. **Formulir Konsultasi & Pendaftaran Terarah:**
   - Menggantikan form generik 5 field, ditambahkan dropdown **Pilihan Paket yang Diminati** dan opsi kirim langsung ke WhatsApp atau simpan sebagai lead.
9. **Floating Action Button (FAB) WhatsApp:**
   - Tombol mengambang yang sopan (tidak menutupi teks penting) untuk chat langsung ke `0811-444720` dengan template pesan otomatis.

### 4.3. Halaman Detail Paket (`/paket/` & Sub-halaman Paket)
Setiap halaman paket (Umrah Bahagia, Umrah Plus Thaif, Haji Khusus Antri, Haji Khusus Langsung, Wisata Religi) wajib memiliki struktur seragam:
- **Header Paket:** Judul, durasi, rute penerbangan, jadwal keberangkatan, dan status kuota.
- **Tabel Harga Transparan:** Breakdown **Quad / Triple / Double**, nilai kurs acuan (untuk paket USD), serta nominal **DP Minimal**.
- **Daftar Hotel & Bintang:** Nama hotel di Madinah dan Makkah (beserta keterangan bintang/setaraf).
- **Tab / Accordion Informasi:**
  - *Termasuk (Included)* vs *Tidak Termasuk (Excluded)*
  - *Syarat & Ketentuan Tambahan* (mis. upgrade maskapai, tambahan hari, landing Madinah)
  - *Perlengkapan yang Diterima* & *Persyaratan Dokumen* (KTP, KK, Foto, Buku Nikah, Paspor, BPJS — khususnya untuk Haji Khusus).
- **Sticky Summary / CTA Box:** Ringkasan harga mulai + tombol *"Daftar Paket Ini"* & *"Tanya via WhatsApp"*.

### 4.4. Halaman Tentang Kami, Promo, Berita & Pendaftaran
- **Tentang Kami (`/tentang/`):** Mengonversi infografis statis menjadi komponen HTML responsif untuk Visi, Misi, Corporate Value (*Integrity, Friendly, & Professional* — memperbaiki typo *"Frandly"*), Motto Layanan, serta bagan Struktur Organisasi PT Al-Bayan Permata Ujas.
- **Promo (`/promo/`):** Hanya menampilkan promo aktif/terbaru (menghapus/mengarsipkan flyer 2023 yang kedaluwarsa), dengan hitung mundur atau label kuota kursi.
- **Pendaftaran (`/daftar/`):** Mengonsolidasikan `/daftar/` dan `/interaktif/` menjadi satu halaman pendaftaran resmi (redirect `/interaktif/` ke `/daftar/` agar tidak ada duplikasi).

---

## 5. Kebutuhan Non-Fungsional & Arah Kalibrasi UI

### Kebutuhan Non-Fungsional
- **Responsivitas (Mobile-First):** Mayoritas calon jamaah di Indonesia mengakses melalui smartphone/WhatsApp; seluruh tabel harga, jadwal, dan form harus nyaman digunakan pada viewport `360px–430px` hingga desktop `1280px+`.
- **Performa & Aksesibilitas:** Kontras teks minimal WCAG AA (`>= 4.5:1`), ukuran font body minimal `16px` agar ramah usia lanjut, serta optimasi gambar (WebP/lazy-loading) untuk foto dokumentasi jamaah.
- **SEO & Keterindeksan:** Seluruh harga, jadwal, dan nama hotel ditulis sebagai teks HTML terstruktur, bukan hanya gambar flyer.

### Poin yang Perlu Dikalibrasi Bersama Pemilik Produk (Tahap Berikutnya)
Sebelum masuk ke desain visual final / coding, poin berikut perlu dikonfirmasi & dikalibrasi:
1. **Palet Warna & Atmosfer Visual:** Apakah tetap mempertahankan kombinasi **Hitam + Emas (`#DAB96A`) + Bronze (`#986534`)** dengan porsi putih yang lebih lapang (*clean luxury*), atau bergeser ke tema terang (*warm ivory/white + gold + emerald/charcoal*)?
2. **Tipografi:** Apakah tetap menggunakan keluarga `Roboto` / `Roboto Slab`, atau beralih ke pasangan font modern yang lebih hangat & elegan (mis. *Plus Jakarta Sans* + *Playfair Display / Lora*)?
3. **Verifikasi Data Operasional (Wajib Sebelum Publish):**
   - Konfirmasi nomor rekening Bank Mandiri & Bank BRI yang resmi digunakan saat ini.
   - Pembaruan tanggal keberangkatan terbaru (2025/2026/2027) serta penghapusan promo 2023.
   - Penyelarasan lama antrean Haji Khusus Antri (5–7 tahun vs 7–9 tahun) dan nominal DP Haji Khusus Langsung ($10.000).
4. **Target Platform Implementasi:** Apakah kalibrasi UI ditujukan untuk diterapkan ke WordPress/Elementor yang ada, atau dibangun ulang sebagai website modern (mis. Next.js / Astro / React / HTML-CSS statis)?
