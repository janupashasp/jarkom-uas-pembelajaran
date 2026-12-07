# DESIGN.md: Sistem Desain & Arah Visual Aplikasi Pembelajaran UAS Jaringan Komputer

Dokumen ini mengunci sistem desain aplikasi web pembelajaran mandiri **Diktat Interaktif Jaringan Komputer (Modul 08-13 & Lab Kuis-Uraian)** yang diselaraskan penuh dengan identitas visual referensi 6 modul `modul_semuanya.zip`, sekaligus memenuhi aturan `antislop` dan `antislop-ui` dalam mode `DURING`.

---

## 1. Design Read & Tiga Dial Liveliness

> Reading this as: aplikasi web modul persiapan UAS Teknik Informatika (kebut 1/2 malam) beridentitas Modul Akademik Navy-Teal-Amber yang bersih dan tegas, dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.

| Dial | Nilai | Penjabaran Keputusan Desain |
|---|---|---|
| **ENERGY** | `2 (Balanced)` | Memakai header modul Deep Navy (`#102A43`) beraksen Amber (`#F59E0B`) serta strip 4 kartu metrik Ocean Teal (`#0E7490`) seperti modul cetak referensi, dipadukan bidang baca putih bersih (`#FFFFFF`) agar kontras tajam dan serius. |
| **RHYTHM** | `2 (Consistent with purposeful breaks)` | Ritme baca deskriptif yang teratur, dipatahkan secara terukur oleh Strip Metrik 4 Kolom di bawah banner modul, kotak mekanisme/contoh konkret Ice-Blue bertepi Teal, tabel perbandingan ber-header Navy, tangkapan layar asli, dan simulator SVG. |
| **MOTION** | `1 (Hover, focus, and state transitions only)` | Tanpa animasi berulang atau titik berdenyut. Transisi halus hanya saat membuka checkpoint sub-bab, memajukan langkah simulator, memperbesar gambar slide, atau mengganti tema Terang/Gelap. Menghormati `prefers-reduced-motion: reduce`. |

---

## 2. Palet Warna & Verifikasi Kontras WCAG AA (`R-01`, `R-21`, `R-25`, `R-29`, `R-34`)

Palet dibatasi pada **2 warna inti (Deep Navy + Ocean Teal) + 1 warna aksen (Warm Amber)** serta netral putih/slate, ditambah hijau validasi semantik untuk status jawaban benar/selesai.

### Mode Terang (Default: Identitas Modul Akademik Navy-Teal)
- **Background Utama (`--bg-page`)**: `#FFFFFF`
- **Surface Panel & Metric Strip (`--bg-surface`)**: `#F0F4F8`
- **Table Zebra Row (`--bg-zebra`)**: `#F4F8FB`
- **Callout Ice-Blue (`--bg-callout`)**: `#EEF6FC`
- **Surface Rumus & Data Biner (`--bg-code`)**: `#F1F5F9`
- **Border Struktural (`--border`)**: `#CBD5E1`
- **Primary Core 1 (`--navy`)**: `#102A43` (latar Module Banner, header tabel `<th>` berteks `#FFFFFF`, judul H2, nilai metrik; kontras `> 13.5:1` di atas `#FFFFFF`)
- **Primary Core 2 (`--teal`)**: `#0E7490` (garis atas 4 kartu metric strip, judul H3, tepi kiri fungsional `4px` pada `.callout-box`, dan kontras teks/kontrol `> 5.3:1` di atas `#FFFFFF`)
- **Deliberate Accent (`--accent`)**: `#D97706` / `#B45309` pada tombol CTA berteks `#FFFFFF` (kontras `> 5.0:1`), serta `#F59E0B` untuk label *kicker* di atas banner Navy `#102A43` (kontras `> 6.7:1`).
- **Semantic Green (`--semantic-green`)**: `#15803D` (status jawaban benar & checkpoint selesai; kontras `> 5.1:1`)
- **Teks Utama (`--text-primary`)**: `#1E293B` (kontras `> 13.5:1`) | **Teks Sekunder (`--text-secondary`)**: `#475569` (kontras `> 7.0:1`)

### Mode Gelap (Harmonized Deep Navy Night Mode untuk Begadang)
- **Background Utama (`--bg-page`)**: `#0B1522`
- **Surface Panel & Metric Strip (`--bg-surface`)**: `#122031`
- **Table Zebra Row (`--bg-zebra`)**: `#152538`
- **Callout Surface (`--bg-callout`)**: `#14273D`
- **Surface Rumus & Kode (`--bg-code`)**: `#182B42`
- **Border Struktural (`--border`)**: `#2A3F59`
- **Navy Banner (`--navy`)**: `#07101A` dengan border `#2A3F59`
- **Ocean Teal (`--teal`)**: `#38BDF8` (kontras `> 9.4:1` di atas `#0B1522`)
- **Deliberate Accent (`--accent`)**: `#F59E0B` dengan teks `#0B1522` (kontras `> 8.8:1` pada tombol CTA)
- **Semantic Green (`--semantic-green`)**: `#4ADE80`
- **Teks Utama (`--text-primary`)**: `#F1F5F9` | **Teks Sekunder (`--text-secondary`)**: `#94A3B8`

---

## 3. Tipografi & Hierarki Baca (`R-06`, `R-31`)

1. **Heading Bab, Sub-Bab, & Prosa**: `Plus Jakarta Sans`, fallback `system-ui, -apple-system, sans-serif`.
2. **Data Teknis, Bit Biner, & Kode**: `IBM Plex Mono`, fallback `ui-monospace, SFMono-Regular, monospace`.
3. **Rumus Matematika**: `KaTeX` (`0.16.11`), selalu diikuti keterangan simbol dalam tanda kurung `(di mana ...)`.

---

## 4. Catatan Alasan Desain Satu Baris (`R-31`)

- **Mengapa palet Navy `#102A43` + Ocean Teal `#0E7490` + Amber `#D97706`?** Mengikuti identitas visual 6 modul referensi `modul_semuanya.zip` sekaligus menjaga kontras baca tinggi di mode Terang maupun Gelap.
- **Mengapa menambahkan `.metric-strip` 4 kolom dan `.callout-box` bertepi Teal?** Memberi jangkar istilah kunci tepat di bawah banner modul dan memisahkan contoh hitungan konkret dari paragraf teori tanpa membebani mata.
- **Mengapa memakai header tabel Deep Navy dengan garis zebra?** Agar tabel perbandingan panjang (seperti 9 bidang Header IPv4, 4 tahap DHCP DORA, dan 3 jenis Switching Fabric) cepat dipindai saat belajar kebut 1/2 malam.
- **Mengapa memadukan `Plus Jakarta Sans` dan `IBM Plex Mono`?** `Plus Jakarta Sans` memberi keterbacaan bersih untuk judul dan uraian deskriptif, sementara `IBM Plex Mono` menjaga kelurusan vertikal bit LPM dan alamat MAC.
