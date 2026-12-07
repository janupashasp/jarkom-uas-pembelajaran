// Konten Lengkap Modul 08, Modul 09, dan Modul 10 (Gaya Poin Padat + Diagram + 100% Cakupan PPT)
window.JARKOM_MODULES_1 = [
  {
    id: 'm08',
    code: 'MODUL 08',
    title: 'Inside a Router: Arsitektur & Mekanisme Interfaces',
    duration: '35 menit',
    quizRefs: ['Soal 1', 'Soal 9', 'Soal 15', 'Soal 20'],
    docs: {
      ppt: 'assets/docs/modul-08-ppt.pdf',
      pptLabel: '08. Inside a Router.pdf (40 Slide PPT Dosen)',
      summary: 'assets/docs/modul-08-ringkasan.pdf',
      summaryLabel: 'Modul 08: Inside a Router (Ringkasan PDF)'
    },
    metrics: [
      { label: 'Data Plane Speed', value: 'Hardware (ns)', desc: 'Lookup & Switching nanodetik' },
      { label: 'Control Plane Speed', value: 'Software (ms)', desc: 'OSPF / BGP Processor milidetik' },
      { label: 'Lookup Speed', value: 'TCAM Memory', desc: '1 Clock Cycle O(1) Search' },
      { label: 'Buffer Scheduling', value: 'WFQ & RED', desc: 'Mencegah Congestion & Loss' }
    ],
    intro: 'Memahami isi dalam router dari pemisahan Data Plane vs Control Plane, Longest Prefix Matching pada TCAM, tiga arsitektur Switching Fabric, manajemen buffer, hingga Network Neutrality.',
    subtopics: [
      {
        id: 'm08-1',
        title: '8.1 Pemisahan Utama: Forwarding vs Routing (Data Plane vs Control Plane)',
        summary: 'Forwarding adalah aksi lokal per-router di Data Plane (hardware, orde nanodetik), sedangkan Routing adalah logika skala jaringan di Control Plane (software, orde milidetik).',
        figures: [
          {
            file: 'r08-router-arch.png',
            title: 'Gambar 8.1: Pemisahan Control Plane dan Data Plane pada Router',
            alt: 'Diagram arsitektur router yang memisahkan Control Plane di atas dan Input Ports, Switching Fabric, serta Output Ports sebagai Data Plane di bawah',
            caption: 'Routing Processor di atas menjalankan software OSPF/BGP (Control Plane), lalu hasilnya diturunkan ke perangkat keras Data Plane di bawah.'
          },
          {
            file: 'p08-s07-per-router.png',
            title: 'Slide PPT 08.7: Per-Router Control Plane Tradisional',
            alt: 'Diagram per-router control plane di mana setiap router menjalankan algoritma routing sendiri',
            caption: 'Setiap router fisik membawa komponen algoritma routing sendiri dan saling bertukar pesan untuk menyusun tabel penerusan lokal.'
          },
          {
            file: 'p08-s08-sdn-plane.png',
            title: 'Slide PPT 08.8: SDN Control Plane Terpusat Secara Logis',
            alt: 'Diagram SDN control plane dengan remote controller',
            caption: 'Perhitungan rute dipindahkan ke Remote Controller terpisah yang memasang tabel ke tiap perangkat melalui agen kontrol (CA).'
          }
        ],
        html: `
<div class="prose-block">
  <p><strong>Definisi Utama:</strong> Router adalah perangkat Layer 3 yang meneruskan datagram IP antar-jaringan heterogen berdasarkan alamat IP (berbeda dengan Switch Layer 2 yang memakai alamat MAC di satu subnet lokal).</p>
  <ul>
    <li><strong>Host Pengirim &amp; Penerima:</strong> Pengirim membungkus segmen transport (TCP/UDP) menjadi datagram IP; penerima membuka datagram dan menyerahkan segmen ke lapisan transport.</li>
    <li><strong>Forwarding (Data Plane):</strong> Aksi lokal per-router memindahkan paket dari <em>input link</em> ke <em>output link</em> (analogi: melewati satu simpang susun tol). Berjalan di perangkat keras <strong>ASIC/FPGA</strong> pada orde <strong>nanodetik (ns)</strong>.</li>
    <li><strong>Routing (Control Plane):</strong> Logika skala jaringan menentukan jalur <em>end-to-end</em> dari sumber ke tujuan (analogi: merencanakan rute perjalanan di peta). Berjalan di <strong>Routing Processor (software)</strong> pada orde <strong>milidetik (ms)</strong> memakai OSPF/BGP untuk menyusun RIB dan <em>forwarding table</em>.</li>
    <li><strong>Dua Pendekatan Control Plane:</strong> <em>Per-Router Control Plane</em> (tradisional, tiap router hitung sendiri) vs <em>SDN Control Plane</em> (terpusat secara logis pada <em>remote controller</em>).</li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Bidang Fungsional</th><th>Skala Waktu</th><th>Implementasi</th><th>Tugas Utama &amp; Fungsi</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Control Plane (Routing)</strong></td><td>Milidetik (ms)</td><td>Software / Routing Processor</td><td>Menjalankan algoritma routing (Dijkstra, Bellman-Ford, OSPF, BGP), mengelola RIB, menyusun Forwarding Table.</td></tr>
      <tr><td><strong>Data Plane (Forwarding)</strong></td><td>Nanodetik (ns)</td><td>Hardware ASIC / FPGA / Line Cards</td><td>Memindahkan paket dari input port ke output port sesuai instruksi Forwarding Table.</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm08-2',
        title: '8.2 Network Service Models & Alasan Sukses Best-Effort',
        summary: 'Internet memakai layanan Best-Effort tanpa jaminan bandwidth, loss, urutan, atau waktu tiba, namun sukses besar karena sederhana, didukung kapasitas memadai, CDN/edge, dan kontrol kongesti TCP.',
        figures: [
          {
            file: 'p08-s11-qos-models.png',
            title: 'Slide PPT 08.11: Perbandingan Model Layanan Network Layer & Jaminan QoS',
            alt: 'Tabel perbandingan Internet best effort, ATM CBR, ATM ABR, Intserv, dan Diffserv',
            caption: 'Internet best-effort tidak memberi jaminan apa pun (none/no) di Layer 3, berbeda jauh dengan ATM CBR maupun Intserv.'
          }
        ],
        html: `
<div class="prose-block">
  <p><strong>Model Best-Effort Internet:</strong> Lapisan jaringan berusaha mengirim datagram sebaik mungkin tanpa jaminan <em>bandwidth</em>, <em>loss</em>, urutan (<em>order</em>), maupun batas waktu (<em>timing</em>).</p>
  <ul>
    <li><strong>Alasan 1 (Kesederhanaan):</strong> Mekanisme sederhana membuat router murah, cepat, dan mudah diadopsi massal tanpa menyimpan status per-aliran.</li>
    <li><strong>Alasan 2 (Provisioning Bandwidth):</strong> Kapasitas link yang memadai membuat aplikasi <em>real-time</em> (suara/video) berjalan cukup baik hampir sepanjang waktu.</li>
    <li><strong>Alasan 3 (Replikasi di Edge):</strong> Layanan modern direplikasi dekat pengguna melalui <em>datacenter</em> dan <em>CDN</em>.</li>
    <li><strong>Alasan 4 (Kontrol Kongesti Elastis):</strong> Mekanisme kontrol kongesti di ujung pengirim (TCP) beradaptasi otomatis saat jaringan padat.</li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Arsitektur</th><th>Model Layanan</th><th>Bandwidth</th><th>Jaminan Loss</th><th>Order</th><th>Timing</th></tr>
    </thead>
    <tbody>
      <tr class="highlight-row"><td>Internet</td><td>Best Effort</td><td>Tidak ada</td><td>Tidak</td><td>Tidak</td><td>Tidak</td></tr>
      <tr><td>ATM</td><td>Constant Bit Rate (CBR)</td><td>Laju konstan</td><td>Ya</td><td>Ya</td><td>Ya</td></tr>
      <tr><td>ATM</td><td>Available Bit Rate (ABR)</td><td>Minimum terjamin</td><td>Tidak</td><td>Ya</td><td>Tidak</td></tr>
      <tr><td>Internet</td><td>Intserv (RFC 1633)</td><td>Ya</td><td>Ya</td><td>Ya</td><td>Ya</td></tr>
      <tr><td>Internet</td><td>Diffserv (RFC 2475)</td><td>Dimungkinkan</td><td>Dimungkinkan</td><td>Dimungkinkan</td><td>Tidak</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm08-3',
        title: '8.3 Input Port, Longest Prefix Matching (LPM), TCAM, & HOL Blocking',
        summary: 'Input port bekerja hingga line speed memakai TCAM berkecepatan O(1) untuk LPM. Kontensi port keluar pada antrean masuk memicu Head-of-the-Line (HOL) Blocking.',
        figures: [
          {
            file: 'p08-s14-router-overview.png',
            title: 'Slide PPT 08.14: Gambaran Umum Arsitektur Internal Router',
            alt: 'Diagram komponen utama router',
            caption: 'Setiap input port menyimpan salinan forwarding table sendiri untuk lookup terdesentralisasi.'
          },
          {
            file: 'p08-s15-input-port.png',
            title: 'Slide PPT 08.15: Tiga Tahap Pemrosesan di Input Port',
            alt: 'Diagram alur input port: line termination, link layer receive, lookup',
            caption: 'Urutan kerja di input port: terminasi sinyal fisik, pelepasan frame Layer 2, lalu lookup tabel penerusan.'
          },
          {
            file: 'p08-s29-hol-blocking.png',
            title: 'Slide PPT 08.29: Input Port Queuing & Head-of-the-Line (HOL) Blocking',
            alt: 'Ilustrasi HOL blocking pada antrean input port',
            caption: 'Paket merah di depan tertahan akibat kontensi output port sehingga paket hijau di belakangnya ikut terblokir walau port tujuannya kosong.'
          }
        ],
        html: `
<div class="prose-block">
  <p><strong>Tiga Tahapan Pemrosesan di Input Port (Target: Line Speed):</strong></p>
  <ol>
    <li><strong>Physical Layer Termination:</strong> Menangkap bit sinyal listrik/optik dari media transmisi fisik.</li>
    <li><strong>Link Layer Decapsulation:</strong> Membuka pembungkus frame (misal Ethernet) untuk mengekstrak datagram IP.</li>
    <li><strong>Decentralized Switching / Lookup:</strong> Mencari port keluar secara lokal tanpa membebani CPU utama (<em>destination-based</em> maupun <em>generalized forwarding</em>).</li>
  </ol>
  <ul>
    <li><strong>Longest Prefix Matching (LPM):</strong> Bila satu IP tujuan cocok dengan beberapa entri tabel, router memilih prefiks dengan <strong>jumlah bit kecocokan terpanjang</strong> (paling spesifik).</li>
    <li><strong>TCAM (Ternary Content Addressable Memory):</strong> Memori hardware khusus yang membandingkan seluruh baris tabel secara paralel (<code>0</code>, <code>1</code>, <code>*</code>) dalam waktu konstan <strong>O(1) / 1 siklus clock</strong> (hingga ~1 juta entri pada Cisco Catalyst).</li>
    <li><strong>Head-of-the-Line (HOL) Blocking:</strong> Paket paling depan di antrean input tertahan karena berebut port keluar yang sama, sehingga memblokir paket di belakangnya yang port keluarnya sebenarnya kosong.</li>
  </ul>
  <div class="callout-box">
    <span class="callout-title">Mekanisme Pencocokan Longest Prefix Matching (Contoh Konkret)</span>
    <p>Tabel memiliki 2 entri: (1) <span class="mono">11001000 00010111 00010000 /20 -&gt; Interface 1</span>, dan (2) <span class="mono">11001000 00010111 00011000 /21 -&gt; Interface 2</span>. Paket tujuan <span class="mono">11001000 00010111 00011000 10100001</span> cocok dengan keduanya, namun Entri 2 menang karena prefiks lebih panjang (/21 vs /20).</p>
  </div>
</div>
<div id="sim-lpm-mount"></div>
`
      },
      {
        id: 'm08-4',
        title: '8.4 Tiga Arsitektur Switching Fabrics',
        summary: 'Switching fabric memindahkan paket dari port input ke output dengan target laju N x R melalui arsitektur Memory, Bus, atau Crossbar/Interconnection Network.',
        figures: [
          {
            file: 'p08-s24-switching-fabrics.png',
            title: 'Slide PPT 08.24: Tiga Arsitektur Utama Switching Fabric',
            alt: 'Perbandingan switching via memory, bus, dan interconnection network',
            caption: 'Memory (terbatas 2x lintas bus), Bus (shared bus tunggal), dan Interconnection Network (paralel).'
          },
          {
            file: 'p08-s27-crossbar.png',
            title: 'Slide PPT 08.27: Matriks Crossbar & Multistage Interconnection Network',
            alt: 'Diagram crossbar 3x3 dan jaringan multistage 8x8',
            caption: 'Memanfaatkan paralelisme dengan memecah datagram menjadi fixed-length cells saat masuk fabric.'
          }
        ],
        html: `
<div class="prose-block">
  <div class="formula-box">
    <div class="formula-label">Rumus 8.1: Laju Ideal Switching Fabric</div>
    <div class="formula-math">$$R_{\\text{fabric}} = N \\cdot R_{\\text{line}}$$</div>
    <p class="formula-legend">(di mana $R_{\\text{fabric}}$ adalah total kapasitas transfer internal <em>switching fabric</em>, $N$ adalah jumlah port masukan/keluaran, dan $R_{\\text{line}}$ adalah laju transmisi satu port tautan).</p>
  </div>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Jenis Switching Fabric</th><th>Mekanisme Kerja</th><th>Keterbatasan Utama</th><th>Skalabilitas &amp; Contoh</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Via Memory</strong></td><td>Paket disalin port ke RAM utama lalu ke port keluar oleh CPU (I/O interrupt).</td><td>Bandwidth dibatasi 2 kali lintas bus memori per paket.</td><td>Router generasi awal / Low-end.</td></tr>
      <tr><td><strong>Via Bus</strong></td><td>Transfer langsung antar-memori port lewat <em>shared bus</em> tunggal memakai label internal.</td><td>Hanya 1 paket melintas pada satu waktu (<em>Bus Contention</em>).</td><td>Router akses menengah (Cisco 5600, 32 Gbps).</td></tr>
      <tr><td><strong>Via Crossbar / Multistage (Clos)</strong></td><td>Matriks sakelar paralel N x N; memecah datagram menjadi <em>fixed-length cells</em>.</td><td>Penjadwalan titik silang kompleks dan antisipasi HOL.</td><td>Router Core (Cisco CRS 8 <em>planes</em>, ratusan Tbps).</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm08-5',
        title: '8.5 Output Port Queuing, Ukuran Buffer, Bufferbloat, & Kebijakan Drop/Marking',
        summary: 'Antrean output terjadi saat laju kedatangan fabric (NR) melebihi kapasitas link keluar (R). Kapasitas buffer memakai aturan RTT x C (atau dibagi akar N), dengan drop policy Tail/Priority dan marking ECN/RED.',
        figures: [
          {
            file: 'p08-s30-output-queuing.png',
            title: 'Slide PPT 08.30: Output Port Queuing & Buffer Management',
            alt: 'Diagram output port yang menampung paket dari switching fabric ke buffer sebelum link keluar R',
            caption: 'Buffering wajib ada saat laju kedatangan dari fabric melebihi laju transmisi link keluar R.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Penyebab Buffer Overflow:</strong> Laju kedatangan dari <em>fabric</em> ($NR$) melampaui kapasitas kabel keluar ($R$); jika <em>buffer</em> penuh terjadi <em>packet loss</em>.</li>
    <li><strong>Bufferbloat:</strong> Memasang <em>buffer</em> terlalu besar (sering di router rumah) menyebabkan RTT membengkak, merusak aplikasi <em>real-time</em>, dan memperlambat kontrol kongesti TCP.</li>
    <li><strong>Drop Policy:</strong> <strong>Tail Drop</strong> (membuang paket yang paling baru tiba saat buffer penuh) vs <strong>Priority Drop</strong> (membuang paket prioritas rendah yang sudah di antrean).</li>
    <li><strong>Packet Marking:</strong> <strong>RED (Random Early Detection)</strong> dan <strong>ECN (Explicit Congestion Notification)</strong> menandai/membuang dini sebelum penuh total sebagai sinyal agar TCP menurunkan laju kirim.</li>
  </ul>
  <div class="formula-box">
    <div class="formula-label">Rumus 8.2: Ukuran Kapasitas Buffer Output Router</div>
    <div class="formula-math">$$B_{\\text{klasik}} = \\text{RTT} \\cdot C \\qquad \\text{dan} \\qquad B_{\\text{modern}} = \\frac{\\text{RTT} \\cdot C}{\\sqrt{N}}$$</div>
    <p class="formula-legend">(di mana $B$ adalah ukuran kapasitas <em>buffer</em> dalam bit, $\\text{RTT}$ adalah <em>round-trip time</em> tipikal misal $0{,}25\\text{ s}$, $C$ adalah kapasitas link keluar misal $10\\text{ Gbps}$ menghasilkan $2{,}5\\text{ Gbit}$ klasik, dan $N$ adalah jumlah aliran TCP independen).</p>
  </div>
</div>
`
      },
      {
        id: 'm08-6',
        title: '8.6 Disiplin Penjadwalan Paket (FCFS, Priority, RR, WFQ) & Network Neutrality',
        summary: 'Packet scheduler memilih paket keluar memakai FCFS/FIFO, Priority Queueing, Round Robin, atau WFQ. Kebijakan ini menjadi dasar teknis debat Network Neutrality (FCC 2015/2017/2024, Title I vs Title II).',
        figures: [
          {
            file: 'p08-s35-priority-sched.png',
            title: 'Slide PPT 08.35: Priority Scheduling dengan Dua Kelas Antrean',
            alt: 'Diagram Priority Scheduling menunjukkan urutan keberangkatan 1, 3, 2, 4, 5',
            caption: 'Paket 3 (prioritas tinggi) mendahului paket 2 (prioritas rendah) sehingga urutan keluarnya menjadi 1, 3, 2, 4, 5.'
          },
          {
            file: 'p08-s37-wfq.png',
            title: 'Slide PPT 08.37: Weighted Fair Queueing (WFQ)',
            alt: 'Diagram WFQ dengan tiga kelas antrean berbobot w1, w2, w3',
            caption: 'WFQ membagi giliran layanan secara adil sesuai bobot masing-masing kelas trafik.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>FCFS / FIFO:</strong> Paket dikirim murni sesuai urutan kedatangan di port keluar.</li>
    <li><strong>Priority Queueing:</strong> Trafik diklasifikasikan ke kelas prioritas tinggi/rendah; antrean prioritas tertinggi selalu dilayani duluan (FCFS di dalam kelas yang sama; berisiko <em>starvation</em> bagi kelas rendah).</li>
    <li><strong>Round Robin (RR):</strong> Memindai tiap antrean kelas secara melingkar dan bergiliran, mengirim 1 paket utuh per kelas yang tersedia.</li>
    <li><strong>Weighted Fair Queueing (WFQ):</strong> Generalisasi RR yang memberi bobot $w_i$ pada tiap kelas agar mendapat jaminan porsi bandwidth minimum.</li>
    <li><strong>Network Neutrality:</strong> Aturan FCC 2015 (<em>no blocking</em>, <em>no throttling</em>, <em>no paid prioritization</em>; dicabut 2017, dipulihkan 2024) serta debat regulasi ISP sebagai <em>Telecommunications Service</em> (Title II: kewajiban <em>common carrier</em>) vs <em>Information Service</em> (Title I).</li>
  </ul>
  <div class="formula-box">
    <div class="formula-label">Rumus 8.3: Jaminan Bandwidth Minimum per Kelas pada WFQ</div>
    <div class="formula-math">$$R_i = \\frac{w_i}{\\sum_{j} w_j} \\cdot R$$</div>
    <p class="formula-legend">(di mana $R_i$ adalah porsi <em>bandwidth</em> minimum kelas ke-$i$, $w_i$ adalah bobot kelas ke-$i$, $\\sum_{j} w_j$ adalah jumlah bobot semua kelas aktif, dan $R$ adalah total laju tautan keluar).</p>
  </div>
  <div class="callout-box">
    <span class="callout-title">Alur Kerja Lengkap Pemrosesan Paket di Router (Step-by-Step)</span>
    <ol>
      <li>Paket tiba di port input sebagai sinyal fisik dan dikonversi menjadi bit oleh Physical Layer.</li>
      <li>Link Layer membuka header frame Ethernet untuk mengekstrak Datagram IP.</li>
      <li>Unit Lookup membaca IP Tujuan dan melakukan pencarian paralel di TCAM menggunakan Longest Prefix Matching.</li>
      <li>Router menentukan nomor Port Output tujuan dan menyalurkan paket via Switching Fabric Crossbar.</li>
      <li>Paket memasuki Buffer Output Port dan dikelola penjadwal (misal WFQ).</li>
      <li>Saat giliran transmisi, Link Layer output membungkus datagram dengan header frame baru dan mengirimkannya ke media fisik.</li>
    </ol>
  </div>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 08</p>
  <p>Data Plane (hardware ASIC/FPGA, nanodetik) melakukan forwarding lokal via TCAM LPM; Control Plane (software, milidetik) melakukan routing. Antrean terjadi di input (HOL blocking) atau output (bufferbloat, diatur FIFO/Priority/RR/WFQ).</p>
</div>
`
      }
    ]
  },
  {
    id: 'm09',
    code: 'MODUL 09',
    title: 'IPv4, IPv6, DHCP, NAT, Generalized Forwarding, & Arsitektur Internet',
    duration: '55 menit',
    quizRefs: ['Terkait LPM & Subnets', 'Fondasi Modul 11 & 13'],
    docs: {
      ppt: 'assets/docs/modul-09-ppt.pdf',
      pptLabel: '09. IPv4 and IPv6.pdf (58 Slide PPT Dosen)',
      summary: 'assets/docs/modul-09-ringkasan.pdf',
      summaryLabel: 'Modul 09: IPv4 and IPv6 (Ringkasan PDF)'
    },
    metrics: [
      { label: 'Panjang IP', value: '32-Bit / 128-Bit', desc: 'IPv4 (32b) vs IPv6 (128b)' },
      { label: 'Ukuran Header', value: '20B / 40B', desc: 'Header IPv4 vs Fixed IPv6' },
      { label: 'Mekanisme DHCP', value: '4 Langkah DORA', desc: 'Discover-Offer-Request-ACK' },
      { label: 'Mekanisme NAT', value: '1 IP Publik', desc: 'Translasi IP Privat + Port' }
    ],
    intro: 'Membedah anatomi 20-byte header IPv4, aturan fragmentasi MTU, subnetting CIDR, 4 langkah DHCP DORA, tabel translasi NAT, header 40-byte IPv6 & Tunneling, serta OpenFlow Match+Action dan End-to-End Argument.',
    subtopics: [
      {
        id: 'm09-1',
        title: '9.1 Anatomi Header Datagram IPv4, Fragmentasi, & Overhead Standar',
        summary: 'Datagram IPv4 memiliki header dasar 20 byte dengan kolom krusial IHL, DiffServ+ECN, Total Length, ID/Flags/Offset, TTL, Protocol, dan Header Checksum yang dihitung ulang di tiap router.',
        figures: [
          {
            file: 'r09-ipv4-header.png',
            title: 'Gambar 9.1: Struktur Layout Header IPv4 (Grid 32 Bit / 20 Byte Dasar)',
            alt: 'Tabel struktur header IPv4 20 byte',
            caption: 'Lima baris pertama (lebar 32 bit per baris) tanpa kolom Options membentuk header dasar berukuran 20 byte.'
          },
          {
            file: 'p09-s03-ipv4-format.png',
            title: 'Slide PPT 09.3: Detail Bidang Header IPv4 & Overhead TCP+IP',
            alt: 'Slide kuliah struktur datagram IPv4 beserta overhead 40 byte',
            caption: 'Setiap segmen TCP di atas IPv4 membawa overhead header minimal 40 byte (20B IP + 20B TCP).'
          }
        ],
        html: `
<div class="prose-block">
  <div class="formula-box">
    <div class="formula-label">Rumus 9.1: Ukuran Header IPv4 &amp; Overhead Standar TCP+IP</div>
    <div class="formula-math">$$L_{\\text{header}} = \\text{IHL} \\times 4\\text{ byte}, \\qquad L_{\\text{payload}} = L_{\\text{total}} - L_{\\text{header}}, \\qquad O_{\\text{TCP+IP}} = 20 + 20 = 40\\text{ byte}$$</div>
    <p class="formula-legend">(di mana $L_{\\text{header}}$ adalah ukuran header IPv4 dalam byte, $\\text{IHL}$ adalah nilai 4-bit <em>Internet Header Length</em> dengan standar $5$, $L_{\\text{payload}}$ adalah ukuran payload data, $L_{\\text{total}}$ adalah 16-bit <em>Total Length</em> maks $64\\text{ KB}$ / praktis $\\le 1500\\text{ byte}$, dan $O_{\\text{TCP+IP}}$ adalah overhead minimum gabungan IPv4+TCP).</p>
  </div>
  <div class="callout-box">
    <span class="callout-title">Aturan Fragmentasi &amp; Reassembly (Contoh 4000 Byte pada MTU 1500 Byte)</span>
    <ul>
      <li><strong>Fragmentasi di Router:</strong> Jika datagram 4000 byte melewati link ber-MTU 1500 byte, router memecahnya menjadi fragmen dengan menyamakan <em>Identification</em>, menyalin 20B header, menyetel bit <em>More Fragments (MF) = 1</em> (kecuali fragmen terakhir = 0), dan menghitung <em>Fragment Offset</em> dalam satuan blok 8 byte (misal data 1480 byte menggeser offset $1480 / 8 = 185$).</li>
      <li><strong>Reassembly di Host Tujuan:</strong> Penggabungan ulang fragmen <strong>hanya</strong> dilakukan di host tujuan akhir agar router perantara tetap cepat.</li>
    </ul>
  </div>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Nama Field Header</th><th>Ukuran</th><th>Fungsi &amp; Penjelasan Detail</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Version</strong></td><td>4 Bit</td><td>Menentukan versi protokol IP (Nilai = 4 untuk IPv4).</td></tr>
      <tr><td><strong>Header Length (IHL)</strong></td><td>4 Bit</td><td>Panjang header dalam satuan kata 32-bit (Standar = 5, artinya 5 x 4 = 20 byte).</td></tr>
      <tr><td><strong>Type of Service (TOS)</strong></td><td>8 Bit</td><td>6-bit DiffServ (prioritas QoS) dan 2-bit ECN (pemberitahuan kemacetan).</td></tr>
      <tr><td><strong>Total Length</strong></td><td>16 Bit</td><td>Ukuran total datagram (Header + Payload) dalam byte (maks 65.535 byte).</td></tr>
      <tr><td><strong>ID, Flags, Offset</strong></td><td>16, 3, 13 Bit</td><td>Untuk pemotongan paket (Fragmentasi) dan penggabungan ulang (Reassembly).</td></tr>
      <tr><td><strong>Time to Live (TTL)</strong></td><td>8 Bit</td><td>Batas hop router; berkurang 1 di tiap router. Jika TTL = 0, paket dibuang &amp; dibalas ICMP Time Exceeded.</td></tr>
      <tr><td><strong>Upper Layer Protocol</strong></td><td>8 Bit</td><td>Penunjuk protokol Layer 4 tujuan (ICMP = 1, TCP = 6, UDP = 17).</td></tr>
      <tr><td><strong>Header Checksum</strong></td><td>16 Bit</td><td>Deteksi eror header IP. <strong>Wajib dihitung ulang di setiap router</strong> karena nilai TTL berubah.</td></tr>
      <tr><td><strong>Source &amp; Dest IP</strong></td><td>Masing 32 Bit</td><td>Alamat IP asal pengirim dan alamat IP tujuan akhir paket (masing-masing 4 byte).</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm09-2',
        title: '9.2 Konsep Interface, Resep Menentukan Subnet, & Pengalamatan CIDR',
        summary: 'Alamat IP menempel pada tiap interface. Resep subnet adalah melepas semua interface untuk menghitung pulau jaringan terisolasi, lalu mengalokasikannya lewat CIDR a.b.c.d/x.',
        figures: [
          {
            file: 'p09-s08-subnets.png',
            title: 'Slide PPT 09.8: Resep Mendefinisikan Pulau Subnet (3 Subnet)',
            alt: 'Diagram topologi tiga subnet yang dipisahkan satu router pusat',
            caption: 'Lepaskan setiap interface dari host dan router; setiap pulau jaringan terisolasi tanpa router perantara adalah satu subnet.'
          },
          {
            file: 'p09-s09-subnets-6.png',
            title: 'Slide PPT 09.9: Topologi 6 Subnet (Termasuk Link Antar-Router)',
            alt: 'Diagram tiga router terhubung segitiga dengan total 6 subnet',
            caption: 'Tautan point-to-point antar-router juga dihitung sebagai subnet terpisah sehingga total terdapat 6 subnet.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Konsep Interface:</strong> Alamat IP 32-bit menempel pada tiap <em>interface</em> sambungan fisik (host punya 1-2 interface; router punya banyak interface).</li>
    <li><strong>Resep Menentukan Subnet:</strong> Lepas semua interface dari bodi host dan router; setiap pulau jaringan terisolasi yang bisa saling menjangkau tanpa melewati router adalah 1 subnet (termasuk kabel <em>point-to-point</em> antar-router).</li>
    <li><strong>CIDR (Classless Inter-Domain Routing):</strong> Notasi <code>a.b.c.d/x</code> di mana <code>/x</code> adalah panjang bit prefiks jaringan (<em>subnet part</em>) dan sisanya $32-x$ adalah bit perangkat (<em>host part</em>).</li>
  </ul>
  <div class="formula-box">
    <div class="formula-label">Rumus 9.2: Kapasitas Alamat IP Total &amp; Usable Host pada CIDR /x</div>
    <div class="formula-math">$$N_{\\text{total}} = 2^{32 - x} \\qquad \\text{dan} \\qquad N_{\\text{usable}} = 2^{32 - x} - 2$$</div>
    <p class="formula-legend">(di mana $x$ adalah panjang bit prefiks jaringan <code>/x</code>, $N_{\\text{total}}$ adalah total alamat IP di blok tersebut, dan $N_{\\text{usable}}$ adalah jumlah alamat yang dapat dipasang ke host setelah dikurangi 1 <em>Network ID</em> dan 1 <em>Broadcast ID</em>).</p>
  </div>
  <div class="callout-box">
    <span class="callout-title">Langkah Kalkulasi Subnetting CIDR (Contoh 223.1.1.0/24)</span>
    <ul>
      <li><strong>Subnet Mask &amp; Bit Host:</strong> 24 bit angka 1 (<span class="mono">255.255.255.0</span>), sisa bit host = $32 - 24 = 8\\text{ bit}$.</li>
      <li><strong>Total Alamat &amp; Usable Host:</strong> $2^8 = 256$ alamat; <strong>Network ID</strong> = <span class="mono">223.1.1.0</span>, <strong>Broadcast</strong> = <span class="mono">223.1.1.255</span>, <strong>Usable Host</strong> = <span class="mono">223.1.1.1</span> sampai <span class="mono">223.1.1.254</span> (254 host).</li>
    </ul>
  </div>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Notasi CIDR</th><th>Subnet Mask Desimal</th><th>Total Alamat IP</th><th>Usable Host</th><th>Penggunaan Khas</th></tr>
    </thead>
    <tbody>
      <tr><td class="mono">/24</td><td class="mono">255.255.255.0</td><td>256 IP</td><td>254 Host</td><td>Jaringan LAN Kantor / Rumah</td></tr>
      <tr><td class="mono">/28</td><td class="mono">255.255.255.240</td><td>16 IP</td><td>14 Host</td><td>Subnet Server Terisolasi / DMZ</td></tr>
      <tr><td class="mono">/30</td><td class="mono">255.255.255.252</td><td>4 IP</td><td>2 Host</td><td>Koneksi Point-to-Point antar-Router</td></tr>
      <tr><td class="mono">/32</td><td class="mono">255.255.255.255</td><td>1 IP</td><td>1 Host (Single IP)</td><td>Loopback Interface / Host Route</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm09-3',
        title: '9.3 Alur DHCP (DORA) serta Alokasi Hierarkis ISP, Agregasi Rute, & ICANN',
        summary: 'Host memperoleh IP via 4 langkah DHCP DORA di atas UDP port 67/68, sementara jaringan memperoleh blok alamat hierarkis dari ISP dan ICANN yang mendukung Route Aggregation dan More Specific Route.',
        figures: [
          {
            file: 'p09-s14-dhcp-dora.png',
            title: 'Slide PPT 09.14: Sekuens 4 Tahap Handshake DHCP (DORA)',
            alt: 'Diagram urutan pesan DHCP Discover, Offer, Request, ACK',
            caption: 'Memakai IP sumber 0.0.0.0:68 ke tujuan broadcast 255.255.255.255:67 (frame Ethernet FF-FF-FF-FF-FF-FF).'
          },
          {
            file: 'p09-s19-route-agg.png',
            title: 'Slide PPT 09.19: Hierarchical Addressing & Route Aggregation',
            alt: 'Diagram ISP menggabungkan delapan blok /23 menjadi satu iklan /20',
            caption: 'ISP mengiklankan satu prefiks agregat /20 untuk mewakili 8 blok organisasi /23.'
          },
          {
            file: 'p09-s21-more-specific.png',
            title: 'Slide PPT 09.21: More Specific Route Saat Organisasi Pindah ISP',
            alt: 'Diagram Organisasi 1 pindah ISP dan diiklankan sebagai rute lebih spesifik /23',
            caption: 'ISPs-R-Us mengiklankan 200.23.18.0/23; Longest Prefix Matching membuat paket tetap mengalir ke ISP baru.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Peran DHCP:</strong> Protokol <em>plug-and-play</em> Layer 7 (UDP port <strong>67 server / 68 klien</strong>) yang memberikan 4 konfigurasi sekaligus: <strong>IP klien</strong>, <strong>Subnet Mask</strong>, <strong>First-Hop Router (Default Gateway)</strong>, dan <strong>DNS Server</strong>, lengkap dengan <em>Lease Time</em>.</li>
    <li><strong>Catatan RFC 2131:</strong> Langkah 1 (Discover) dan 2 (Offer) dapat dilewati jika klien masih mengingat dan ingin memperbarui IP yang pernah dipakai sebelumnya.</li>
    <li><strong>Alokasi Hierarkis ISP &amp; ICANN:</strong> <strong>ICANN</strong> membagi blok IP melalui 5 RIR regional (stok blok IPv4 di level RIR habis pada 2011). ISP memecah blok besar (misal <code>/20</code> menjadi 8 blok <code>/23</code>), melakukan <strong>Route Aggregation</strong> (1 iklan <code>/20</code>), dan menangani perpindahan pelanggan lewat <strong>More Specific Route</strong> (<code>/23</code> mengalahkan <code>/20</code> via LPM).</li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Langkah Pesan DHCP</th><th>Arah Komunikasi</th><th>Alamat IP Asal &amp; Tujuan</th><th>Fungsi &amp; Isi Pesan</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>1. DHCP Discover</strong></td><td>Client -&gt; Server</td><td class="mono">Src: 0.0.0.0:68 -&gt; Dest: 255.255.255.255:67</td><td>Client membroadcast pencarian server DHCP aktif (Transaction ID).</td></tr>
      <tr><td><strong>2. DHCP Offer</strong></td><td>Server -&gt; Client</td><td class="mono">Src: IP Server:67 -&gt; Dest: 255.255.255.255:68</td><td>Server menawarkan opsi IP pada bidang <code>yiaddr</code> dan durasi sewa (<em>lifetime</em>).</td></tr>
      <tr><td><strong>3. DHCP Request</strong></td><td>Client -&gt; Server</td><td class="mono">Src: 0.0.0.0:68 -&gt; Dest: 255.255.255.255:67</td><td>Client mengonfirmasi menyetujui tawaran IP tertentu.</td></tr>
      <tr><td><strong>4. DHCP ACK</strong></td><td>Server -&gt; Client</td><td class="mono">Src: IP Server:67 -&gt; Dest: 255.255.255.255:68</td><td>Server memberi pengesahan final IP, subnet mask, gateway, dan DNS.</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm09-4',
        title: '9.4 NAT (Network Address Translation): Cara Kerja & Kontroversi Arsitektural',
        summary: 'NAT memetakan banyak IP Privat lokal ke satu IP Publik WAN melalui NAT Translation Table berbasis pasangan IP dan nomor port.',
        figures: [
          {
            file: 'p09-s27-nat-table.png',
            title: 'Slide PPT 09.27: Penelusuran 4 Langkah NAT & Tabel Translasi',
            alt: 'Diagram LAN 10.0.0.0/24 di balik NAT router 138.76.29.7',
            caption: 'NAT router mengganti pasangan (IP Privat, Port Asal) saat keluar dan menerjemahkan balik saat balasan masuk.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Ruang IP Privat:</strong> Hanya berlaku di LAN lokal: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, dan <code>192.168.0.0/16</code>.</li>
    <li><strong>Keuntungan Praktis:</strong> Cukup menyewa 1 IP publik dari ISP, bebas mengubah IP lokal atau berganti ISP tanpa lapor ke luar, dan host internal tidak langsung terekspos dari Internet.</li>
    <li><strong>4 Kontroversi NAT:</strong> Router memproses hingga port Layer 4 (seharusnya hanya Layer 3), melanggar <em>end-to-end argument</em>, menunda migrasi ke IPv6, serta menyulitkan koneksi masuk (<em>NAT traversal</em>).</li>
  </ul>
  <div class="callout-box">
    <span class="callout-title">Alur Kerja Tabel Translasi NAT (4 Langkah Konkret)</span>
    <ol>
      <li>Host lokal <span class="mono">10.0.0.1:3345</span> mengirim paket menuju Web Server <span class="mono">128.119.40.186:80</span>.</li>
      <li>Router NAT mengganti sumber menjadi IP Publik <span class="mono">138.76.29.7</span> dengan Port Baru <span class="mono">5001</span>, lalu mencatat pasangan <span class="mono">[WAN 138.76.29.7:5001 &lt;-&gt; LAN 10.0.0.1:3345]</span> di Tabel Translasi NAT.</li>
      <li>Balasan server tiba di <span class="mono">138.76.29.7:5001</span>.</li>
      <li>Router NAT mencocokkan tabel dan menerjemahkan tujuan kembali ke <span class="mono">10.0.0.1:3345</span> di LAN.</li>
    </ol>
  </div>
</div>
`
      },
      {
        id: 'm09-5',
        title: '9.5 IPv6: Struktur Header 40-Byte, 3 Fitur yang Dihapus, & Tunneling',
        summary: 'IPv6 menggunakan alamat 128-bit dan Fixed Header 40-byte tanpa checksum maupun fragmentasi router untuk mempercepat forwarding, serta memakai Tunneling selama masa transisi dari IPv4.',
        figures: [
          {
            file: 'p09-s30-ipv6-header.png',
            title: 'Slide PPT 09.30: Format Datagram IPv6 (40-Byte Fixed Header)',
            alt: 'Diagram layout header IPv6 40 byte',
            caption: 'Header selalu tetap 40 byte tanpa Header Checksum dan tanpa bidang fragmentasi perantara.'
          },
          {
            file: 'p09-s34-ipv6-tunneling.png',
            title: 'Slide PPT 09.34: IPv6-in-IPv4 Tunneling (Logical vs Physical View)',
            alt: 'Diagram tunneling IPv6 di dalam IPv4',
            caption: 'Di dalam terowongan B -> E, header IPv4 luar memakai Src: B, Dst: E, sedangkan datagram IPv6 di dalamnya tetap menyimpan Src: A, Dst: F.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Spesifikasi IPv6:</strong> Alamat <strong>128-bit</strong> format heksadesimal, <strong>Fixed Header 40-byte</strong> dengan bidang <em>Version (6)</em>, <em>Priority</em>, <em>Flow Label</em>, <em>Payload Length</em>, <em>Next Header</em>, dan <em>Hop Limit</em> (adopsi klien Google ~40% per 2023).</li>
    <li><strong>3 Fitur IPv4 yang Dihapus &amp; Alasannya:</strong> (1) <strong>Tanpa Header Checksum</strong> agar router tidak menghitung ulang di setiap hop; (2) <strong>Tanpa Fragmentasi Router</strong> (jika terlalu besar, router kirim ICMPv6 <em>Packet Too Big</em> agar pengirim asal yang mengecilkan ukuran); (3) <strong>Tanpa Options di Header Utama</strong> (dipindah ke rantai <em>Next Header</em> agar ukuran selalu 40 byte).</li>
    <li><strong>Tunneling (Transisi Tanpa Flag Day):</strong> Membungkus seluruh datagram IPv6 (<code>A -&gt; F</code>) sebagai <em>payload</em> di dalam datagram IPv4 (<code>B -&gt; E</code>) saat melintasi pulau router IPv4 lama.</li>
  </ul>
</div>
`
      },
      {
        id: 'm09-6',
        title: '9.6 Generalized Forwarding (OpenFlow), Middleboxes, & Prinsip Arsitektur Internet',
        summary: 'OpenFlow menyatukan Router, Switch, Firewall, dan NAT via Match+Action lintas L2-L4, sementara Middleboxes (NFV) mengelilingi IP Hourglass yang berpedoman pada End-to-End Argument.',
        figures: [
          {
            file: 'p09-s41-openflow-fields.png',
            title: 'Slide PPT 09.41: 12 Kolom Match & 4 Aksi OpenFlow',
            alt: 'Diagram entry flow table OpenFlow',
            caption: 'Mencocokkan bit header dari Layer 2 (MAC/VLAN), Layer 3 (IP), dan Layer 4 (Port TCP/UDP) sekaligus.'
          },
          {
            file: 'p09-s46-openflow-multi.png',
            title: 'Slide PPT 09.46: Orkestrasi Flow Table pada Tiga Switch (s1, s2, s3)',
            alt: 'Topologi tiga switch s1, s2, s3 diatur controller',
            caption: 'Aturan Match+Action memungkinkan perutean berdasarkan kombinasi IP sumber dan tujuan.'
          },
          {
            file: 'p09-s53-ip-hourglass.png',
            title: 'Slide PPT 09.53: Model IP Hourglass & Middleboxes',
            alt: 'Diagram jam pasir IP dengan middleboxes',
            caption: 'IP menjadi pinggang sempit pemersatu (thin waist), dikelilingi middleboxes seperti NAT, Firewall, dan NFV.'
          },
          {
            file: 'p09-s55-end-to-end.png',
            title: 'Slide PPT 09.55: End-to-End vs Hop-by-Hop (Saltzer, Reed, Clark 1981)',
            alt: 'Diagram perbandingan keandalan end-to-end vs hop-by-hop',
            caption: 'Fungsi keandalan utuh paling tepat diletakkan di titik ujung aplikasi, bukan membebani setiap hop di inti jaringan.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>OpenFlow Flow Table (Match + Action + Stats + Priority):</strong> Mencocokkan 12 bidang lintas L2-L4 dengan wildcard <code>*</code>, lalu mengambil aksi <code>forward</code>, <code>drop</code>, <code>modify</code>, atau <code>send to controller</code> (berkembang ke bahasa <strong>P4</strong>).</li>
    <li><strong>Unifikasi 4 Perangkat:</strong> Cocokkan prefiks IP -&gt; forward (<strong>Router</strong>); cocokkan MAC -&gt; forward/flood (<strong>Switch</strong>); cocokkan IP/port 22 -&gt; drop (<strong>Firewall</strong>); cocokkan IP/port -&gt; rewrite (<strong>NAT</strong>).</li>
    <li><strong>Middleboxes (RFC 3234) &amp; NFV:</strong> Perangkat perantara di luar router standar (Firewall, IDS, NAT, Load Balancer, Cache) yang kini berevolusi dari hardware tertutup ke <em>whitebox</em> + virtualisasi <strong>NFV</strong>.</li>
    <li><strong>Arsitektur Internet (RFC 1958 &amp; End-to-End Argument):</strong> Tiga pilar: konektivitas sederhana, IP sebagai <em>thin waist</em> (pinggang jam pasir), dan kecerdasan di tepi jaringan (<em>edge</em>).</li>
  </ul>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 09</p>
  <p>Kuasai 9 bidang header IPv4 (terutama TTL &amp; Checksum), rumus fragmentasi offset/8, CIDR <code>2^(32-x)-2</code>, 4 tahap DORA, translasi IP+Port NAT, 3 fitur dihapus IPv6 + Tunneling, serta Match+Action OpenFlow.</p>
</div>
`
      }
    ]
  },
  {
    id: 'm10',
    code: 'MODUL 10',
    title: 'Routing Protocols: Algoritma Link-State (Dijkstra) & Distance-Vector (Bellman-Ford)',
    duration: '40 menit',
    quizRefs: ['Soal 4', 'Soal 14', 'Soal 18', 'Soal 19'],
    docs: {
      ppt: 'assets/docs/modul-10-ppt.pdf',
      pptLabel: '10. Routing Protocols.pdf (51 Slide PPT Dosen)',
      summary: 'assets/docs/modul-10-ringkasan.pdf',
      summaryLabel: 'Modul 10: Routing Protocols (Ringkasan PDF)'
    },
    metrics: [
      { label: 'Link State (LS)', value: 'Dijkstra', desc: 'Global Topology Info O(n^2)' },
      { label: 'Distance Vector (DV)', value: 'Bellman-Ford', desc: 'Pertukaran Vektor Tetangga' },
      { label: 'Solusi Loop DV', value: 'Poisoned Rev.', desc: 'Mencegah Count-to-Infinity' },
      { label: 'Kelemahan LS', value: 'Oscillation', desc: 'Ayunan Rute Berbasis Trafik' }
    ],
    intro: 'Membandingkan algoritma Link-State (Dijkstra, peta utuh) dan Distance-Vector (Bellman-Ford, bertukar jarak dengan tetangga), lengkap dengan catatan Graf Kuis vs Graf Slide serta solusi Poisoned Reverse.',
    subtopics: [
      {
        id: 'm10-1',
        title: '10.1 Abstraksi Graf Jaringan & Klasifikasi Algoritma Routing',
        summary: 'Jaringan dimodelkan sebagai graf berbobot G=(N,E). Algoritma routing diklasifikasikan menjadi Global (Link-State) vs Decentralized (Distance-Vector), serta Statis vs Dinamis.',
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Model Graf $G = (N, E)$:</strong> $N$ adalah himpunan router, $E$ adalah himpunan link, dan $c(a, b)$ adalah biaya tautan (bernilai $\\infty$ jika tidak terhubung langsung; bisa disetel $1$, kebalikan <em>bandwidth</em>, atau tingkat kongesti).</li>
    <li><strong>Klasifikasi Statis vs Dinamis:</strong> Rute <em>statis</em> berubah lambat (manual), sedangkan rute <em>dinamis</em> diperbarui berkala atau seketika saat biaya/topologi berubah.</li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Kategori Algoritma</th><th>Penjelasan Informasi Topologi</th><th>Algoritma Utama</th><th>Protokol Internet</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Global / Link State (LS)</strong></td><td>Setiap router memiliki peta topologi menyeluruh melalui broadcast Link-State Advertisements (LSA).</td><td>Dijkstra's Algorithm</td><td>OSPF, IS-IS</td></tr>
      <tr><td><strong>Decentralized / Distance Vector (DV)</strong></td><td>Router hanya mengetahui biaya ke tetangga langsung dan bertukar vektor jarak secara bertahap.</td><td>Bellman-Ford Algorithm</td><td>RIP, EIGRP, BGP</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm10-2',
        title: '10.2 Algoritma Link-State (Dijkstra), Graf Kuis vs Graf Slide, & Route Oscillations',
        summary: 'Dijkstra membutuhkan Link-State Broadcast agar semua router punya peta identik, bekerja pada kompleksitas komputasi O(n^2) dan pesan O(n^2). Wajib perhatikan beda 3 bobot sisi antara Graf PPT dan Graf Kuis.',
        figures: [
          {
            file: 'r10-dijkstra-graph.png',
            title: 'Gambar 10.1: Topologi Graf Standar Slide PPT Kurose-Ross',
            alt: 'Graf jaringan 6 simpul u, v, w, x, y, z',
            caption: 'Graf versi Slide PPT (c(u,v)=2, c(u,w)=5, c(x,w)=3). Pada Soal Kuis 4, 14, dan 19 dosen mengubah bobot tiga sisi graf ini.'
          },
          {
            file: 'p10-s25-dijkstra-table.png',
            title: 'Slide PPT 10.25: Tabel Penuh Iterasi Dijkstra (Versi Graf Slide PPT)',
            alt: 'Tabel Step 0 sampai Step 5 algoritma Dijkstra',
            caption: 'Pada PPT Slide 25 urutan N\' adalah u, x, y, v, w, z (tabel PDF ringkasan lama sempat tertukar v sebelum y).'
          },
          {
            file: 'p10-s26-dijkstra-tree.png',
            title: 'Slide PPT 10.26: Least-Cost-Path Tree & Tabel Forwarding Simpul u',
            alt: 'Pohon jalur terpendek dan forwarding table dari u',
            caption: 'Menelusuri balik predecessor p(v) menghasilkan pohon jalur terpendek dan kolom outgoing link di forwarding table.'
          },
          {
            file: 'p10-s29-oscillations.png',
            title: 'Slide PPT 10.29: Route Oscillations Akibat Biaya Bergantung Volume Trafik',
            alt: 'Empat fase osilasi rute berarah',
            caption: 'Jika biaya tautan bergantung langsung pada beban trafik saat ini, semua router serentak pindah ke jalur sepi lalu memicu osilasi terus-menerus.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Prasyarat Mutlak (Soal Kuis 18):</strong> Seluruh router wajib memiliki informasi topologi jaringan secara menyeluruh dan biaya semua link melalui proses <strong>link-state broadcast</strong> (flooding LSA).</li>
    <li><strong>Notasi Baku:</strong> $c(x, y)$ biaya link langsung ($\\infty$ bila tidak langsung); $D(v)$ estimasi biaya terpendek dari asal $u$ ke $v$; $p(v)$ simpul pendahulu (<em>predecessor</em>) sebelum $v$; $N'$ himpunan simpul yang biaya terpendeknya sudah pasti final.</li>
  </ul>
  <ol>
    <li><strong>Inisialisasi (Step 0):</strong> Tetapkan $N' = \\{u\\}$. Untuk tiap simpul $v$, jika bertetangga langsung dengan $u$ isi $D(v) = c(u, v)$ dan $p(v) = u$; jika tidak isi $D(v) = \\infty$.</li>
    <li><strong>Pilih Simpul Minimum:</strong> Cari $w \\notin N'$ dengan $D(w)$ terkecil (pakai aturan <em>tie-breaking</em> seperti urutan abjad jika seri), masukkan $w$ ke $N'$.</li>
    <li><strong>Relaksasi Tetangga:</strong> Perbarui $D(v)$ untuk semua tetangga $v$ milik $w$ yang belum di $N'$, lalu ulangi langkah 2 dan 3 sampai semua simpul masuk ke $N'$:</li>
  </ol>
  <div class="formula-box">
    <div class="formula-label">Rumus 10.1: Persamaan Relaksasi &amp; Kompleksitas Algoritma Dijkstra</div>
    <div class="formula-math">$$D(v) = \\min\\bigl(D(v),\\; D(w) + c(w, v)\\bigr) \\qquad \\text{dengan} \\qquad T_{\\text{komparasi}} = \\frac{n(n + 1)}{2} \\in O(n^2)$$</div>
    <p class="formula-legend">(di mana $D(v)$ adalah estimasi biaya jalur terpendek ke $v$, $D(w)$ biaya pasti ke $w$, $c(w, v)$ biaya langsung dari $w$ ke $v$, dan $n$ jumlah simpul router; memakai <em>priority queue</em> komputasi turun ke $O(n \\log n)$, sedangkan total pesan <em>link-state broadcast</em> adalah $O(n^2)$).</p>
  </div>
  <div class="warning-box">
    <strong>Temuan Kritis Fact-Check: Graf Slide PPT vs Graf Kuis (Soal 4, 14, 19)</strong>
    Pada <strong>Soal Kuis 4, 14, dan 19</strong>, dosen mengubah 4 bobot sisi menjadi $c(u,v)=3$, $c(u,w)=6$, $c(x,w)=4$, dan $c(v,w)=2$ dengan <em>tie-breaking</em> abjad! Di Step 2 ($N'=\\{u,x,y\\}$), kandidat $D(v)=3$ dan $D(w)=3$ seri sehingga aturan abjad memilih <code>v</code> sebelum <code>w</code>, menghasilkan urutan $N' = \\{u, x, y, v, w, z\\}$, biaya $D(w)=3$ ($u \\to x \\to y \\to w$), $D(z)=4$ ($u \\to x \\to y \\to z$), dan keduanya keluar lewat link <code>(u, x)</code>.
  </div>
</div>
<div id="sim-dijkstra-mount"></div>
`
      },
      {
        id: 'm10-3',
        title: '10.3 Algoritma Distance-Vector (Bellman-Ford) & Difusi Informasi',
        summary: 'Distance-Vector bersifat terdesentralisasi, iteratif, asinkron, dan self-stopping menggunakan persamaan Bellman-Ford tanpa memegang peta topologi utuh.',
        figures: [
          {
            file: 'p10-s32-bellman-ford.png',
            title: 'Slide PPT 10.32: Contoh Perhitungan Bellman-Ford pada Simpul u',
            alt: 'Contoh penghitungan Du(z) dari tetangga v, x, w',
            caption: 'Router u cukup menjumlahkan biaya link ke tetangga langsung dengan estimasi jarak yang dikirim tetangga tersebut.'
          },
          {
            file: 'p10-s48-dv-diffusion.png',
            title: 'Slide PPT 10.48: Difusi Informasi pada Grid 9 Simpul',
            alt: 'Difusi state 1 hop per iterasi t=0 hingga t=4',
            caption: 'Informasi perubahan dari simpul c merambat maksimal 1 hop pada setiap putaran iterasi.'
          }
        ],
        html: `
<div class="prose-block">
  <div class="formula-box">
    <div class="formula-label">Rumus 10.2: Persamaan Dinamis Bellman-Ford</div>
    <div class="formula-math">$$D_x(y) = \\min_{v \\in \\mathcal{N}(x)} \\bigl\\{ c(x, v) + D_v(y) \\bigr\\}$$</div>
    <p class="formula-legend">(di mana $D_x(y)$ adalah estimasi biaya terpendek dari $x$ ke $y$, $\\mathcal{N}(x)$ himpunan tetangga langsung $x$, $c(x, v)$ biaya tautan langsung dari $x$ ke $v$, dan $D_v(y)$ estimasi biaya dari tetangga $v$ ke tujuan $y$).</p>
  </div>
  <ul>
    <li><strong>Terdesentralisasi:</strong> Tiap router hanya tahu biaya ke tetangga langsungnya saja.</li>
    <li><strong>Iteratif &amp; Asinkron:</strong> Berhitung ulang saat biaya link lokal berubah atau menerima pembaruan vektor jarak dari tetangga.</li>
    <li><strong>Self-Stopping:</strong> Jika vektor jarak hasil hitungan tidak berubah, router tidak mengirim pesan pembaruan lagi sehingga jaringan otomatis senyap saat konvergen.</li>
  </ul>
</div>
<div id="sim-bf-mount"></div>
`
      },
      {
        id: 'm10-4',
        title: '10.4 Perubahan Biaya Link: Count-to-Infinity & Solusi Poisoned Reverse',
        summary: 'Penurunan biaya (good news) menyebar cepat, tetapi kenaikan biaya tajam (bad news) memicu routing loop Count-to-Infinity yang diredam untuk 2 simpul memakai Poisoned Reverse.',
        figures: [
          {
            file: 'p10-s50-count-to-infinity.png',
            title: 'Slide PPT 10.50: Bad News Travels Slow (Count-to-Infinity)',
            alt: 'Graf segitiga x, y, z dengan kenaikan biaya c(x,y) dari 4 menjadi 60',
            caption: 'Karena z sebelumnya mengiklankan rute ke x via y (biaya 5), saat link x-y naik jadi 60, y dan z saling menaikkan estimasi (6, 7, 8, ...).'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Good News Travels Fast:</strong> Jika biaya link turun ($4 \\to 1$), rute lebih murah cepat diadopsi dan langsung konvergen dalam 2 langkah.</li>
    <li><strong>Bad News Travels Slow (Count-to-Infinity):</strong> Jika biaya link melonjak ($4 \\to 60$), $y$ tertipu iklan lama $z$ ($D_z(x)=5$ yang aslinya lewat $y$) sehingga keduanya saling mengoper kenaikan biaya $6 \\to 7 \\to 8 \\dots$ sampai melampaui biaya jalur langsung $c(z,x)=50$.</li>
    <li><strong>Solusi Poisoned Reverse:</strong> Jika simpul $z$ mencapai tujuan $x$ melewati tetangganya $y$, maka $z$ berbohong positif dengan mengiklankan $D_z(x) = \\infty$ kepada $y$ agar $y$ tidak memutar balik lewat $z$ (ampuh untuk loop 2 simpul, namun tidak menyelesaikan siklus 3+ simpul).</li>
  </ul>
</div>
<div id="sim-dv-mount"></div>
`
      },
      {
        id: 'm10-5',
        title: '10.5 Perbandingan Menyeluruh Link-State vs Distance-Vector',
        summary: 'Link-State unggul pada konvergensi deterministik dan isolasi eror, sedangkan Distance-Vector hanya bertukar data lokal namun rentan terhadap loop dan black-holing.',
        html: `
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Dimensi Evaluasi</th><th>Link-State (Dijkstra / OSPF)</th><th>Distance-Vector (Bellman-Ford / RIP)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Kompleksitas Pesan</strong></td><td>Tinggi: $n$ router broadcast LSA ke $O(n)$ link, total pesan $O(n^2)$.</td><td>Rendah: pertukaran vektor jarak hanya antar-tetangga langsung.</td></tr>
      <tr><td><strong>Kecepatan Konvergensi</strong></td><td>Cepat: komputasi $O(n^2)$ (atau $O(n \\log n)$), berisiko <em>oscillation</em> jika biaya bergantung trafik.</td><td>Bervariasi: lambat saat kabar buruk (<em>count-to-infinity</em>) dan rentan <em>routing loops</em>.</td></tr>
      <tr><td><strong>Robustness (Dampak Eror)</strong></td><td>Baik: router rusak hanya mengiklankan biaya link lokalnya; tiap router hitung tabel sendiri.</td><td>Buruk: router rusak bisa mengklaim biaya murah palsu ke mana saja (<strong>black-holing</strong>) dan merambat ke seluruh jaringan.</td></tr>
    </tbody>
  </table>
</div>
<div class="prose-block">
  <h4>Ringkasan Kelebihan &amp; Kekurangan</h4>
  <ul>
    <li><strong>Kelebihan Dijkstra (Link-State / OSPF):</strong> Konvergensi cepat, bebas dari masalah <em>count-to-infinity</em>, dan lebih tahan eror karena tiap router menghitung tabelnya sendiri dari peta global.</li>
    <li><strong>Kekurangan Dijkstra (Link-State / OSPF):</strong> Boros pesan (<em>flooding</em> $O(n^2)$) dan memori (wajib simpan peta seluruh jaringan), rentan <em>route oscillation</em> bila biaya bergantung trafik, serta tidak mendukung bobot negatif.</li>
    <li><strong>Kelebihan Bellman-Ford (Distance-Vector / RIP):</strong> Sederhana, hemat memori (tidak perlu peta global), komunikasi hanya antar-tetangga langsung, dan secara algoritma umum dapat mendeteksi bobot/siklus negatif.</li>
    <li><strong>Kekurangan Bellman-Ford (Distance-Vector / RIP):</strong> Konvergensi lambat saat kabar buruk (<em>count-to-infinity</em> meski dibantu <em>Poisoned Reverse</em>) dan kesalahan/klaim palsu satu router dapat menyebar ke seluruh jaringan (<em>black-holing</em>).</li>
  </ul>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 10</p>
  <p>Bedakan bobot Graf Slide vs Graf Kuis (4, 14, 19) pada Dijkstra, kuasai rumus relaksasi $D(v)$, pahami mengapa Count-to-Infinity terjadi dan cara kerja Poisoned Reverse, serta ketahanan black-holing LS vs DV.</p>
</div>
`
      }
    ]
  }
];
