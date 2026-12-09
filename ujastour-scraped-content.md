# Hasil Scraping Informasi Website — UJAS TOUR (`https://ujastour.id/`)

> **Tanggal Pengambilan Data:** 9 Desember 2026  
> **Sumber:** `https://ujastour.id/` dan seluruh sub-halaman yang ditemukan  
> **Tujuan:** Dokumentasi lengkap konten, struktur halaman, paket layanan, identitas legal, serta temuan teknis & UI/UX sebelum proses kalibrasi desain UI dan penyusunan PRD.

---

## 1. Identitas Perusahaan, Legalitas & Kontak

| Atribut | Informasi |
| :--- | :--- |
| **Nama Brand** | UJAS TOUR |
| **Badan Hukum** | PT Al-Bayan Permata Ujas |
| **Tagline / Motto** | *"Semua Bisa Bahagia"* & *"UJAS TOUR UMRAH NYATA (NYAman, hikmaT, Amanah)"* |
| **Izin PPIU (Umrah)** | No. 073 Tahun 2020 |
| **Izin PIHK (Haji Khusus)** | No. 498 Tahun 2020 |
| **Telepon / WhatsApp** | `(62) 811444720` / `0811-444720` |
| **Alamat Kantor Pusat** | Jalan Hertasning Baru Blok AB 1 Raya Baru, Kota Makassar |
| **Instagram** | `@ujastour_` *(tercantum pada flyer, belum ada ikon/tautan di footer)* |
| **YouTube** | `ujas.official` *(tercantum pada flyer & playlist video)* |
| **Website** | `ujastour.id` |

### Rekening Resmi (a.n. PT Al Bayan Permata Ujas)
- **Bank Mandiri:** `17405150520009` *(pada teks halaman paket)* / `1740515052009` *(tercetak pada gambar flyer — terdapat perbedaan 1 digit)*
- **Bank BRI:** `005001002128562` *(pada teks halaman paket & flyer promo 2023)* / `187201050509500` *(tercetak pada flyer Haji Khusus 2025 — BRI Pettarani)*
- **Bank Syariah Indonesia (BSI / BSM):** `7771505095`

---

## 2. Struktur Organisasi, Visi, Misi & Nilai Perusahaan (`/tentang/`)

### Struktur Organisasi (`PT. Al-Bayan Permata Ujas`)
- **Komisaris:** Hj. A. Ardiana Usman, S.Ag
- **Direktur Utama:** Dr. H. Usman Jasad, S.Ag., M.Pd
- **Divisi Humas & Pemasaran:** Erna Dusra, S.I.Kom
- **Divisi Administrasi:** Fadhil Thaufiq Thoriq Mutiara
- **Divisi Keuangan:** Rasyikatul Jannah, SE
- **Divisi Tiket, Visa, Hotel & Transportasi:** Fatahuddin, S.Sos
- **Divisi Handling & Layanan Ibadah:** Harisal Habil, S.Pd.I
- **Cabang & Perwakilan:** Termasuk perwakilan daerah (contoh yang disebut di homepage: Kabupaten Bone).

### Visi & Misi
- **Visi:** Sebagai penyelenggaraan umrah dan haji khusus yang amanah, mengedepankan kenyamanan, dan mengimplementasikan makna filosofis ritual umrah dan haji dalam kehidupan.
- **Misi:**
  1. Pelayanan amanah, bertanggung jawab, dan memberi kepastian pada setiap jamaah.
  2. Akomodasi, konsumsi, dan transportasi yang nyaman sesuai program.
  3. Pelayanan hikmat agar jamaah mampu mengimplementasikan makna filosofis ritual dalam kehidupan sehari-hari.

### Corporate Value & Motto Layanan
- **Corporate Value:** *Integrity, Frandly [sic - tertulis "Frandly" di infografis], & Professional*
  - Jujur & bertanggung jawab
  - Keramahtamahan & kepedulian sosial
  - Kecakapan & keterampilan mumpuni
- **Motto Layanan:** *Nyaman, Hikmat, & Amanah*

---

## 3. Arsitektur Situs & Navigasi

### Menu Header Utama (7 Menu + Ikon Pencarian)
1. **HOME** — `https://ujastour.id/`
2. **TENTANG** *(memiliki ikon panah dropdown `▾`, namun tidak ada submenu di DOM)* — `https://ujastour.id/tentang/`
3. **BERITA** *(memiliki ikon panah dropdown `▾`, namun tidak ada submenu di DOM)* — `https://ujastour.id/berita/`
4. **PAKET** *(memiliki ikon panah dropdown `▾`, namun tidak ada submenu di DOM)* — `https://ujastour.id/paket/`
5. **PROMO** — `https://ujastour.id/promo/`
6. **IKLAN** — `https://ujastour.id/iklan/`
7. **DAFTAR** — `https://ujastour.id/daftar/`

### Sub-Halaman Tambahan yang Ditemukan (Status HTTP 200)
- `https://ujastour.id/interaktif/` — Tujuan CTA Hero (*"Daftar Sekarang"*); menampilkan halaman `Pendaftaran Calon Jamaah Ujas Tour` yang identik dengan `/daftar/`.
- `https://ujastour.id/paket-umrah-bahagia/`
- `https://ujastour.id/paket-haji-khusus-antri/`
- `https://ujastour.id/paket-haji-khusus-langsung/`
- `https://ujastour.id/haji-khusus/`
- `https://ujastour.id/wisata-religi/`

---

## 4. Rincian Konten Halaman Utama (Homepage Section by Section)

### 1. Header (`[data-elementor-type="header"]`)
- Latar hitam (`#000000`).
- Logo: `UJ UJAS TOUR / PT AL- BAYAN PERMATA UJAS`.
- 7 menu navigasi huruf kapital (`HOME` memiliki garis bawah warna bronze/gold saat aktif) + tombol ikon pencarian.

### 2. Hero Carousel (2 Slide)
- Foto Ka'bah full-width dengan overlay gelap.
- **Heading:** *"Melayani Umroh dan Haji Khusus"*
- **Subtitle:** *"Ujastour merupakan travel umroh dan haji terbaik untuk menjamin kenyamanan dan keamanan ibadah anda dan keluarga"*
- **CTA Button:** *"Daftar Sekarang"* (kotak outline putih, mengarah ke `/interaktif/`).

### 3. Testimoni Jamaah (`TESTIMONI JAMAAH UJAS TOUR`)
- Latar pola geometris gelap.
- **Playlist Video YouTube (`Testimoni Video Ujas Tour` — 9 video):**
  1. *Testimoni Arifin, Jamaah Ujas Tour Grup 158* (`1:20`)
  2. *Testimoni Ujas Tour Oleh Nanang* (`1:24`)
  3. *Testimoni Zaskia, Jamaah Ujas Tour* (`1:04`)
  4. *Testimoni Ujas Tour Dari Rombongan Gorontalo* (`1:31`)
  5. *Ujas Tour Hebat* (`2:31`)
  6. *Testimoni Jamaah Ujas Tour Asal Poso* (`1:15`)
  7. *Testimoni Irma, Jamaah Ujas Tour Grup 158* (`3:31`)
  8. *Testimoni Ujas Tour Jamaah 2023* (`1:31`)
  9. *Testimoni Ujas Tour Oleh Jamaah Dari Kolaka* (`1:32`)
- **Carousel Kutipan Testimoni (3 slide di homepage, 4 slide di `/daftar/`):**
  - **Prof Nelson Pomalingo** *(Bupati Gorontalo, Jamaah Ujas Tour)*: *"Di Ujas Tour Kita Beribadah Dibimbing, Alhamdulillah Dengan Baik di Madinah Dan Makkah"*
  - **Nanang** *(Jamaah Umroh Ujas Tour)*: *"Saya Dapat Fasilitas Lebih Di Ujas Tour, Insya Allah Kualitas Terbaik"*
  - **Siti Darmawati** *(Jamaah Umroh Ujas Tour dari Kabupaten Gowa, Sulsel)*: *"Ujas Tour Tawwa Bagus Bukan Kaleng-Kaleng. Jamaah Bisa Bahagia, Saya Menikmati Langsung"*
  - **Hj Rahmawati Salam** *(Jamaah Dan Ketua Badan Kontak Majelis Taklim (BKMT) Bone — tampil di `/daftar/`)*: *"Nyata Di Ujas Tour, Semua Bisa Bahagia"*

### 4. Berita Seputar Ujas Tour
- Latar belakang emas (`#DAB96A`).
- Heading tertaut ke `/berita/`, 5 kartu berita horizontal berwarna putih (`Baca Selengkapnya»`) + tombol `Tampilkan Lainnya`:
  1. *201 Jamaah Umroh Akbar Ujas Tour Berangkat ke Tanah Suci, Suasana Bandara Penuh Doa dan Berkah* (Makassar, 19 November 2025)
  2. *Manasik Umrah Akbar Ujas Tour: Semangat Baru dan Berkah Melimpah di Dalton Hotel Makassar*
  3. *Ujas Tour Memberangkatkan Jemaah Umroh ke Tanah Suci* (Makassar, 14 Juli 2025 — 47 jemaah)
  4. *Manasik Umrah Ujas Tour Grup 183: Umrah Perdana Sepeninggalan Sang Pendiri* (Hotel Dalton Makassar — 47 jemaah)
  5. *Jamaah Ujas Tour 17 September Program 13 Hari bertolak dari Makassar Langsung Jeddah* (17 September 2024 — Grup 170)
  - *(Pada halaman `/berita/`, juga terdapat artikel ke-6: "Grup pemberangkatan 169 Ujas Tour: Senang Bersyukur, Susah Bersabar" — 18 Agustus 2024)*

### 5. Program Travel Umrah dan Haji Khusus
- Latar belakang emas (`#DAB96A`) dengan bar judul `#986534`.
- Komponen interaktif **Jet Image Accordion (3 Panel):**
  - **Tab 1 (`Umrah Bahagia Plus Thaif PROMO` flyer):** Tidak memiliki teks overlay atau tombol CTA.
  - **Tab 2 (`Haji Khusus Antri 5–7 Tahun 2025M/1446H` flyer):** Overlay berjudul *"Paket Haji Khusus"*, deskripsi *"Harga mulai Rp 232.500.000 (kurs dollar Rp15.000)"*, tombol *"Selengkapnya"* -> `/paket-haji-khusus-antri/`.
  - **Tab 3 (`Haji Khusus Langsung Berangkat 2025M/1446H` flyer):** Overlay berjudul *"Paket Haji Khusus Langsung"*, namun deskripsi keliru menampilkan *"Harga Mulai Rp7.900.000 (Paket 6 Hari 5 Malam)."* (teks milik Wisata Religi), tombol *"Selengkapnya"*.

### 6. Keunggulan Ujas Tour dan Travel
- Latar belakang putih dengan bar judul `#986534`, tata letak 3 kolom:
  - **Kolom Kiri:**
    - **JAMINAN BERANGKAT & KEMUDAHAN:** *"Ujas Tour Memberikan Jaminan Pemberangkatan dan Kemudahan Pembayaran Biaya Bagi Umat Muslim yang Menunaikan Ibadah Umrah dan Haji Khusus"*
    - **PELAYANAN PRIMA:** *"Pembimbing (Tour Leader) Ujas Tour Sudah Berpengalaman dan Cakap Dalam Berkomunikasi"*
  - **Kolom Tengah:** Banner vertikal cokelat/emas (`program-umrah-ujas.jpg`) bertuliskan *"PROGRAM UMRAH DAN HAJI PLUS 'Semua Bisa Bahagia'"*, foto **DR. H. USMAN JASAD, S.Ag., M.Pd (Direktur Utama)**, dan badge *"UJAS TOUR UMRAH NYATA (NYAman, hikmaT, Amanah)"*.
  - **Kolom Kanan:**
    - **BERIZIN & TERINTEGRASI:** *"Ujas Tour Telah Memiliki Izin Umroh (PPIU) No 073 Tahun 2020 dan Izin Penyelenggara Ibadah Haji Khusus (PIHK) No 498 Tahun 2020"*
    - **FASILITAS EKSKLUSIF:** *"Kami Memberikan Kualitas Layanan Terbaik, Terbukti Dari Apresiasi Jamaah yang Telah Diberangkatkan"*

### 7. Tentang Kami
- Latar belakang putih.
- **Heading:** *"Tentang Kami, Ujas Tour Merupakan Travel Umroh dan Haji Khusus Terbaik di Indonesia"*
- **Copy:** *"Ujastour merupakan travel umroh dan haji khusus yang telah memberangkatkan ribuan lebih jamaah, kami mengutamakan layanan terbaik untuk menjamin kenyamanan dan keamanan ibadah anda dan keluarga"*
- **Foto & Caption:** *"Seremoni Pelepasan Untuk Pemberangkatan Jamaah Ujas Tour Dari Rombongan Cabang Kabupaten Bone"*

### 8. Partner & Akreditasi (Carousel 5 Slide)
1. Kementerian Agama / Ikhlas Beramal (`ikhlas-beramal.webp`)
2. SISKOPATUH Kemenag (`siskopatuh.webp`)
3. BNSP — Badan Nasional Sertifikasi Profesi (`bnsp.webp`)
4. ASITA (`aoti.webp`)
5. KESTHURI — Kesatuan Tour Travel Haji Umrah Republik Indonesia (`Kesthuri.png`)

### 9. Formulir Jadwal Umroh dan Haji Khusus
- Latar belakang foto payung Masjid Nabawi dengan pencahayaan ungu.
- **5 Field Input:** `Nama`, `Alamat`, `Nomor Telepon/Whats App`, `Email`, `Isi Pertanyaan Disini` (textarea) + tombol `Kirim` warna `#986534`.

### 10. Footer (`post-224`)
- Latar belakang hitam (`#000000`) dengan garis bawah `#986534`.
- **Kolom Kiri:** Logo UJAS TOUR, `Hubungi Kami (62) 811444720`, `Kantor Pusat Jalan Hertasning Baru Blok AB 1 Raya Baru Makassar`.
- **Kolom Kanan:** Heading berwarna emas `Paket dan Program` *(saat ini kosong di bawah heading tersebut)*.

---

## 5. Katalog Lengkap Paket, Harga, Hotel & Syarat

### A. Umrah Bahagia Plus Thaif *(Flyer Promo — Accordion Tab 1)*
- **Harga:**
  - Quad: **Rp 30.500.000**
  - Triple: **Rp 33.500.000**
  - Double: **Rp 35.500.000**
- **Promo:** **15 FREE 1** (Terbatas 45 Seat per Berangkatan)
- **Maskapai & Rute:** Garuda Indonesia | `UPG–JED | MED–UPG`
- **Jadwal Keberangkatan:** 19 Oktober 2025 & 16 November 2025
- **Hotel:**
  - Madinah: ★★★ Plaza Inn Ohud / Setaraf
  - Makkah: ★★★★ Al-Olayan Golden / Setaraf
- **Termasuk (Included):** Tiket Internasional PP, Visa, Siskopatuh, Bus, Guide/Mutawwif, Handling Jeddah, Nasi Box Kedatangan & Kepulangan.
- **Tidak Termasuk (Excluded):** Biaya Paspor, Suntik Meningitis, Biaya dari Daerah Asal.
- **Ketentuan:** Program 13 Hari tambah Rp 500.000; harga sewaktu-waktu berubah.

### B. Paket Umrah Bahagia (`/paket-umrah-bahagia/` & Flyer `/promo/` Paket 8)
- **Harga Teks Halaman:** Mulai **Rp 29.500.000** (Base: Lion Air, 12 hari, landing Jeddah).
  - *Tambahan Ketentuan:* Garuda +Rp 1,5 jt; keberangkatan Des 2023 +Rp 3,5 jt; program 13 hari +Rp 1–2 jt; landing Madinah +Rp 500 rb.
  - *Included:* Tiket internasional PP, Visa umroh, Hotel, Bus, Makan/minum (Fullboard Hotel & menu Indonesia), Mutawwif, Asuransi perjalanan umrah.
  - *Excluded:* Pembuatan paspor, Suntik vaksinasi, Biaya muhrim, Biaya dari daerah asal ke Makassar.
- **Detail Flyer di `/promo/` ("Umrah Bahagia Paket 8 — Periode Agustus–Desember 2023"):**
  - Quad: **Rp 29.500.000** | Triple: **Rp 31.500.000** | Double: **Rp 34.500.000** | Promo **30 FREE 1**
  - Hotel Madinah (5 hari): Dar Al-Naem / ODST / Setaraf
  - Hotel Makkah (5 hari): Al-Raya Grand / Dallat / Setaraf
  - Tanggal 2023: 7 & 30 Agu; 4 & 18 Sep; 2 & 28 Okt; 6 & 20 Nov; 18 & 25 Des 2023 (Lion Air / Garuda, 12D / 13D).

### C. Haji Khusus Antri (`/paket-haji-khusus-antri/` & Flyer Tab 2)
- **Harga pada Flyer (2025 M / 1446 H — Antri 5–7 Tahun):**
  - Quad: **$15.500** | Triple: **$16.500** | Double: **$17.500**
  - **DP Minimal:** **$5.000**
- **Harga pada Teks Halaman:** Mulai **Rp 232.500.000** (kurs $1 = Rp 15.000), masa tunggu tercantum 7–9 tahun (nomor porsi); pengumuman keberangkatan resmi oleh Kemenag RI.
- **Hotel (pada flyer):**
  - Makkah: Hotel Anjum / Pulman Zamzam
  - Madinah: Hotel Grand Plaza / Emar Royal
- **Included:** Perlengkapan Haji, Handling CGK & Saudia, Tiket Pesawat Ekonomi PP, Visa Haji, Maktab Arafah Mina, City Tour Makkah & Madinah.
- **Excluded:** Biaya DAM, Pembuatan Paspor, Pengeluaran Pribadi *(teks halaman juga mencantumkan Suntik Vaksinasi & biaya daerah asal ke Makassar)*.
- **Perlengkapan:**
  - Pria: Koper, Batik, Kain Ihram, Tas Paspor, Buku Manasik
  - Wanita: Koper, Batik, Mukena, Tas Paspor, Buku Manasik
- **Persyaratan:** 1. FC KTP, 2. FC KK, 3. Pas Foto 4x3 cm (9 lembar), 4. FC Buku Nikah (pasutri), 5. Paspor, 6. BPJS.

### D. Haji Khusus Langsung Berangkat (`/paket-haji-khusus-langsung/` & Flyer Tab 3)
- **Harga pada Flyer (2025 M / 1446 H — Non-Quota / Langsung Berangkat):**
  - Quad: **$19.500** | Triple: **$20.500** | Double: **$21.500**
  - **DP Minimal:** **$10.000** | Langsung Berangkat
- **Harga pada Teks Halaman:** Mulai **Rp 382.500.000** (kurs $1 = Rp 15.000); rincian hotel, fasilitas included/excluded, perlengkapan, dan persyaratan sama dengan paket Haji Khusus Antri *(juga dirangkum di `/haji-khusus/`)*.

### E. Wisata Religi (`/wisata-religi/`)
- **Nama Paket:** Paket Tour Singapura, Malaysia dan Thailand
- **Harga & Durasi:** Mulai **Rp 7.900.000** (**6 Hari 5 Malam**)
- **Included:** Pesawat PP, Hotel, Transportasi, Wisata, Tipping.
- **Excluded:** Pengeluaran Pribadi (Laundry, Tip, dan Lainnya).

### F. Konten Halaman `/iklan/` & `/daftar/`
- **`/iklan/`:** Playlist YouTube 3 video (*Promo Ujas Tour* `1:03`, *Pelajari memangmi baik2 sebelum tentukan pilihanta*, *Sekali Ujas Tour Tetap Ujas Tour* `1:06`) + carousel testimoni 4 slide.
- **`/daftar/` & `/interaktif/`:** Halaman `Pendaftaran Calon Jamaah Ujas Tour` berisi formulir 5 kolom (`Nama`, `Alamat`, `Nomor Telepon/Whats App`, `Email`, `Isi Pertanyaan Disini`, `Kirim`) + carousel testimoni 4 slide.

---

## 6. Audit Teknis, Sistem Desain Saat Ini & Temuan Masalah UX

### Stack Teknis & Sistem Visual Saat Ini
- **CMS & Builder:** WordPress + Hello Elementor (`2.7.1`), Elementor (`3.22.2`), Elementor Pro (`3.21.3`), JetTabs (`2.2.3`), ElementsKit, Instagram Feed Pro (`6.10.2`).
- **Palet Warna:**
  - Dark Header/Footer: `#000000` / `#020101` / `#080808`
  - Gold Background: `#DAB96A`
  - Bronze/Warm Brown Accent (bar judul, CTA, bottom strip): `#986534`
  - Text & Neutrals: `#FFFFFF`, `#FDFDFD`, `#556068`, `#54595F`, `#7A7A7A`
- **Tipografi:** `Roboto` (400, 500, 600), `Roboto Slab`, `Roboto Condensed`, `Lato`.
- **Container & Breakpoints:** Boxed max-width `1140px` (desktop), `1024px` (tablet), `767px` (mobile).
- **Widget Interaktif:** Tidak terdapat tombol floating WhatsApp maupun fitur filter/pencarian jadwal atau kalkulator paket.

### Masalah Konten & UX yang Ditemukan
1. **Dropdown Menu Tanpa Isi:** Menu `TENTANG`, `BERITA`, dan `PAKET` menampilkan panah dropdown `▾`, tetapi tidak memiliki submenu di HTML sehingga membingungkan pengguna.
2. **Bug Copy pada Accordion Paket:** Tab 3 homepage (`Paket Haji Khusus Langsung`) menampilkan deskripsi milik Wisata Religi (`Harga Mulai Rp7.900.000 (Paket 6 Hari 5 Malam).`) alih-alih harga Haji Khusus Langsung.
3. **Kolom Footer Kosong:** Kolom `Paket dan Program` pada footer hanya berisi judul tanpa daftar tautan sama sekali.
4. **Ketidakkonsistenan Data & Tanggal:**
   - Halaman `/promo/` masih menampilkan flyer tahun 2023 (`Agustus–Desember 2023`), sedangkan homepage menampilkan flyer 2025.
   - Teks halaman `Haji Khusus Langsung` dan `Antri` sama-sama menyebut `antri 7–9 tahun` dan `DP $5.000`, padahal flyer 2025 membedakan Antri (`5–7 tahun`, DP `$5.000`) dan Langsung Berangkat (`$10.000` DP).
   - Nomor rekening Mandiri (`17405150520009` vs `1740515052009`) dan BRI (`005001002128562` vs `187201050509500`) berbeda antara teks web dan gambar flyer.
   - Salah ketik pada infografis nilai perusahaan: *"Frandly"* (seharusnya *Friendly*).
5. **Informasi Paket Terjebak di Gambar Flyer:** Detail penting (rute maskapai, hotel, tanggal keberangkatan, DP, skema kamar Quad/Triple/Double) sebagian besar hanya berupa teks di dalam gambar JPEG/PNG sehingga tidak terindeks SEO, sulit dibaca di layar kecil, dan tidak bisa disaring/dibandingkan.
6. **Duplikasi Halaman Pendaftaran:** `/daftar/` dan `/interaktif/` memiliki struktur dan konten yang identik.
7. **Ketiadaan CTA WhatsApp Cepat & Tautan Sosial Aktif:** Meskipun telepon/WA tercantum di footer, tidak ada tombol klik langsung ke WhatsApp (`wa.me`) maupun ikon sosial media yang bisa diklik.
