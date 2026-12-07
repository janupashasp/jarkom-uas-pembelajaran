# DESIGN.md: Sistem Desain & Arah Visual Aplikasi Pembelajaran UAS Jaringan Komputer

Dokumen ini menjadi kontrak visual dan antarmuka untuk aplikasi web pembelajaran mandiri **Diktat Interaktif Jaringan Komputer (Modul 08-13 & Lab Kuis-Uraian)**. Seluruh aturan disusun sejalan dengan `antislop` dan `antislop-ui` dalam mode `DURING`.

---

## 1. Design Read & Tiga Dial Liveliness

> Reading this as: aplikasi web diktat dan ruang belajar intensif UAS Jaringan Komputer (kebut 1/2 malam) untuk mahasiswa Teknik Informatika, dalam gaya Buku Catatan dan Diktat Teknik Modern, dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.

| Dial | Nilai | Penjabaran Keputusan Desain |
|---|---|---|
| **ENERGY** | `2 (Balanced)` | Berkarakter buku diktat teknik cetak modern yang hangat, tajam, dan mendukung fokus belajar malam hari. Menghindari putih steril tanpa karakter dan menghindari gradien neon AI. |
| **RHYTHM** | `2 (Consistent with purposeful breaks)` | Pola baca paragraf deskriptif yang stabil agar cepat diserap dalam 4-6 jam, dipatahkan secara terukur oleh tangkapan layar asli slide/modul, simulator langkah-demi-langkah, tabel perbandingan teknis, dan panel bedah kuis ke uraian. |
| **MOTION** | `1 (Hover, focus, and state transitions only)` | Tanpa animasi berulang atau titik berdenyut (`no endless loops or pulsing dots`). Transisi halus hanya muncul saat membuka checkpoint sub-bab, memajukan langkah simulator, memperbesar gambar slide, atau mengganti tema Terang/Gelap. Menghormati `prefers-reduced-motion: reduce`. |

### Lima Lever Eksekusi Visual
1. **One Focal Point per Screen**: Pada layar aktif, fokus utama selalu berada pada sub-topik atau soal kuis yang sedang dipelajari, dengan tombol konfirmasi paham atau kendali langkah simulator sebagai aksi primer tunggal.
2. **Hierarchical Contrast**: Pemisahan visual tegas antara judul bab (`Plus Jakarta Sans` bobot `700`/`800`, *letter-spacing* ketat `-0.02em`), isi penjelasan deskriptif (`Plus Jakarta Sans` bobot `400`/`500`), serta data bit/tabel teknis (`IBM Plex Mono`) dan rumus matematika (`KaTeX`).
3. **Whitespace as Structure**: Margin baca dibatasi maksimal `74ch` untuk menjaga kenyamanan mata pada paragraf deskriptif panjang, dengan jarak antar-bagian (`48px` sampai `64px`) sebagai pemisah alami tanpa menumpuk garis dekoratif.
4. **One Deliberate Accent**: Warna aksen terracotta (`#B9380B` di mode terang, `#FB923C` di mode gelap) dipakai terbatas pada tombol aksi primer (konfirmasi checkpoint sub-bab, tombol langkah berikutnya pada simulator) dan penanda sub-bab aktif di daftar isi.
5. **Identity Motif**: Penomoran terstruktur bergaya diktat laboratorium (`[MODUL 08 .. 13]`), blok rumus bernomor dengan keterangan simbol di dalam kurung, dan kotak khusus `Bedah Pola Dosen: Dari Kuis ke Uraian`.

---

## 2. Palet Warna & Verifikasi Kontras WCAG AA (`R-01`, `R-21`, `R-25`, `R-29`, `R-34`)

Palet dibatasi pada **2 warna semantik inti + 1 warna aksen + warna netral kertas/tinta**. Gradien biru-ungu, biru-cyan, efek *glow*, dan warna neon dilarang keras. Kedua mode tema wajib bekerja penuh tanpa merusak kontras gambar, tabel, atau rumus KaTeX.

### Mode Terang (Default: Kertas Diktat Hangat)
- **Background Utama (`--bg-page`)**: `#FAF7F2` (kertas diktat hangat untuk mengurangi silau layar saat membaca berjam-jam)
- **Surface Panel & Kartu (`--bg-surface`)**: `#F2ECE1` (membedakan kotak bedah soal, simulator, dan tabel perbandingan secara halus)
- **Surface Rumus & Data Biner (`--bg-code`)**: `#EAE2D3` (wadah khusus blok LaTeX dan bit LPM agar selaras dengan kertas)
- **Border Struktural (`--border`)**: `#D5CCB8`
- **Teks Utama (`--text-primary`)**: `#1C1917` (kontras `> 14.5:1` di atas `#FAF7F2`)
- **Teks Sekunder / Keterangan (`--text-secondary`)**: `#4A443C` (kontras `> 7.8:1` di atas `#FAF7F2`)
- **Core Semantic 1 (Biru Skema Teknis / Navigasi & Kontrol)**: `#1D4E89` (kontras `> 7.2:1` di atas `#FAF7F2`)
- **Core Semantic 2 (Hijau Validasi / Jawaban Benar & Checkpoint Selesai)**: `#1B653E` (kontras `> 6.4:1` di atas `#FAF7F2`)
- **Deliberate Accent (Terracotta Tinta Penanda)**: `#B9380B` dengan teks `#FFFFFF` (kontras `> 5.3:1` untuk tombol CTA konfirmasi dan indikator aktif)

### Mode Gelap (Toggle Penuh untuk Begadang UAS: Meja Belajar Malam)
- **Background Utama (`--bg-page`)**: `#13161A`
- **Surface Panel & Kartu (`--bg-surface`)**: `#1B2026`
- **Surface Rumus & Data Biner (`--bg-code`)**: `#232931`
- **Border Struktural (`--border`)**: `#323A45`
- **Teks Utama (`--text-primary`)**: `#EDEAE4` (kontras `> 13.8:1` di atas `#13161A`)
- **Teks Sekunder (`--text-secondary`)**: `#B3ADA4` (kontras `> 6.8:1` di atas `#13161A`)
- **Core Semantic 1 (Biru Skema Teknis)**: `#7CC4FA` (kontras `> 9.2:1` di atas `#13161A`)
- **Core Semantic 2 (Hijau Validasi)**: `#6EE7B7` (kontras `> 10.1:1` di atas `#13161A`)
- **Deliberate Accent (Terracotta Cerah)**: `#FB923C` dengan teks `#13161A` (kontras `> 8.5:1` pada tombol CTA utama dan indikator aktif)

> **Catatan Kontras Gambar Slide (Dark Mode)**: Karena mayoritas slide PPT asli berlatar putih, setiap tangkapan layar pada Mode Gelap diberi bingkai penahan lembut (`padding: 8px`, latar `#F8F6F1`, border `1px solid var(--border)`, dan sedikit penyesuaian kecerahan `brightness(0.95)`) agar tetap terbaca tajam tanpa menyilaukan mata di malam hari.

---

## 3. Tipografi & Hierarki Baca (`R-06`, `R-31`)

1. **Heading Bab & Sub-Bab**: `Plus Jakarta Sans`, fallback `system-ui, -apple-system, sans-serif` (bobot `700`/`800`, *tracking* `-0.02em`). Skala: `H1` `clamp(1.75rem, 2.5vw, 2.25rem)`, `H2` `1.5rem`, `H3` `1.1875rem`.
2. **Prosa Deskriptif & Antarmuka**: `Plus Jakarta Sans`, fallback `system-ui, -apple-system, sans-serif` (bobot `400`/`500`/`600`). Ukuran dasar `17px` (`1.0625rem`) dengan `line-height: 1.7` agar paragraf deskriptif padat terasa lapang dan tidak melelahkan mata.
3. **Data Teknis & Bit Biner**: `IBM Plex Mono`, fallback `ui-monospace, SFMono-Regular, monospace`. Dibatasi khusus untuk representasi biner IP 32-bit, alamat MAC, tabel forwarding, blok `<rpc>` XML NETCONF, dan angka oktet CIDR (dilarang digunakan untuk judul utama halaman atau estetika *terminal* palsu).
4. **Rumus Matematika**: `KaTeX` untuk seluruh persamaan analitikal (Dijkstra, Bellman-Ford, CIDR, Buffer, WFQ, ALOHA, CSMA/CD Backoff), selalu diikuti kalimat penjelasan arti simbol di dalam tanda kurung tepat di bawahnya.

---

## 4. Aturan Komponen, Layout, Spasi, Radius, & Shadow (`R-03`, `R-05`, `R-10`..`R-14`, `R-26`, `R-27`, `R-32`, `R-39`, `R-40`)

- **Arsitektur Shell Aplikasi**:
  - **Desktop (`>= 1024px`)**: Tata letak 2 kolom (*Sidebar Daftar Isi* selebar `290px` tetap di sisi kiri + *Area Belajar Utama* fleksibel di kanan dengan kolom baca terpusat `74ch` dan area diagram/simulator yang dapat melebar hingga `920px`).
  - **Mobile / Tablet (`< 1024px`)**: Sidebar berubah menjadi *slide-over drawer* dengan tombol pemicu tetap di bilah atas (`min-height: 44px`), dapat ditutup dengan tombol tutup atau tombol `Escape`, serta mengembalikan fokus ke tombol pemicu saat ditutup (`R-03`, `R-32`, `C-4`).
- **Sistem Radius Terukur (`R-11`)**:
  - `4px`: blok bit biner, tag istilah teknis, input angka kalkulator LPM/CIDR.
  - `6px`: tombol aksi standar (`cursor: pointer`, target sentuh minimum `44px x 44px`).
  - `8px`: panel gambar slide, wadah simulator, kartu bedah soal kuis, dan tabel referensi.
  - Tanpa elemen berbentuk kapsul/pil seragam di seluruh halaman.
- **Bayangan (*Shadow*) & Kaca (*Glassmorphism*) (`R-10`, `R-12`)**:
  - Elemen konten utama duduk rata di atas bidang kertas dengan `border: 1px solid var(--border)` tanpa bayangan.
  - Bayangan hanya dipakai pada 2 elemen melayang: (1) *Drawer navigasi mobile* saat terbuka, dan (2) *Modal Lightbox* perbesaran gambar slide.
  - `backdrop-filter` dibatasi maksimal 1 elemen (bilah header tipis saat scroll di mobile) atau ditiadakan sepenuhnya.
- **Aturan Variasi Seksi & Kartu (`R-05`, `R-14`)**:
  - Dilarang membuat seluruh modul tampil sebagai deretan kartu seragam (*copy-paste feature cards*) atau *bento grid*.
  - Setiap modul memiliki ritme konten yang sesuai sifat materinya: prosa naratif mengalir, diselingi tangkapan layar asli beranotasi, simulator interaktif kontekstual, tabel komparasi penuh, dan diakhiri blok bedah soal kuis terkait serta latihan uraian.
  - Garis tepi kiri (*left border accent*) tidak boleh dipakai sebagai hiasan. Garis tepi kiri `3px` hanya boleh muncul pada blok yang menandai status fungsional nyata: peringatan jebakan ujian (`--accent`), status jawaban benar (`--semantic-green`), atau sub-bab aktif.

---

## 5. Catatan Alasan Desain Satu Baris (`R-31` Purpose Log)

- **Mengapa palet kertas hangat + mode malam?** Mahasiswa belajar maraton 4-6 jam menjelang UAS; kertas hangat `#FAF7F2` mencegah silau siang hari, sedangkan mode malam `#13161A` menjaga kontras tinggi saat begadang.
- **Mengapa terracotta tunggal sebagai aksen?** Untuk memastikan perhatian pembaca langsung tertuju pada tombol konfirmasi pemahaman sub-bab dan langkah simulator aktif tanpa bersaing dengan warna indikator semantik biru/hijau.
- **Mengapa memadukan `Plus Jakarta Sans` dan `IBM Plex Mono`?** `Plus Jakarta Sans` (sesuai permintaan pengguna) memberi keterbacaan humanis dan modern baik untuk judul tegas maupun uraian tentor yang panjang, sementara `IBM Plex Mono` dikhususkan agar bit LPM 32-bit sejajar lurus secara vertikal.
- **Mengapa layout 2 kolom dengan checkpoint bertahap + sidebar bebas lompat?** Menjaga fokus belajar berurutan agar mahasiswa baru tidak kewalahan melihat seluruh materi sekaligus, namun tetap memberi akses kilat ke topik mana pun saat *review* sebelum ujian.
- **Mengapa menyertakan tangkapan layar asli modul/PPT + simulator SVG?** Diagram asli menjaga akurasi visual terhadap materi yang akan diujikan dosen, sedangkan simulator menguji pemahaman proses dinamis (perubahan header MAC/IP, LPM, Dijkstra, dan kebijakan BGP).
- **Mengapa tanpa *glow*, tanpa animasi *loop*, dan tanpa *pill* seragam?** Menjaga nuansa alat belajar teknik yang jujur dan tenang sesuai dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.
