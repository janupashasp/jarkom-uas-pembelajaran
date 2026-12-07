// Konten Lengkap Modul 11, Modul 12, dan Modul 13 (100% Cakupan PPT + Modul Ringkasan, Format Poin-Poin Ringkas)
window.JARKOM_MODULES_2 = [
  {
    id: 'm11',
    code: 'MODUL 11',
    title: 'Inter and Intra AS Routing: OSPF Hierarkis & Protokol BGP',
    duration: '35 menit',
    quizRefs: ['Soal 5', 'Soal 6', 'Soal 10', 'Soal 11'],
    docs: {
      ppt: 'assets/docs/modul-11-ppt.pdf',
      pptLabel: '11. Inter and Intra AS Routing.pdf (24 Slide PPT Dosen)',
      summary: 'assets/docs/modul-11-ringkasan.pdf',
      summaryLabel: 'Modul 11: Inter & Intra AS Routing (Ringkasan PDF)'
    },
    metrics: [
      { label: 'OSPF Protocol', value: 'Intra-AS', desc: 'Link-State Dijkstra dalam 1 AS' },
      { label: 'BGP Protocol', value: 'Inter-AS', desc: 'Path-Vector antar ISP Global' },
      { label: 'Loop Prevention', value: 'AS-PATH', desc: 'Daftar AS yang dilewati' },
      { label: 'Routing Efficiency', value: 'Hot Potato', desc: 'Pilih Gateway Keluar Terdekat' }
    ],
    intro: 'Internet membagi miliaran tujuan dan ribuan pengelola ISP independen ke dalam Autonomous System (AS). Modul 11 membedah OSPF di dalam satu AS serta seleksi rute dan kebijakan bisnis BGP antar-AS.',
    subtopics: [
      {
        id: 'm11-1',
        title: '11.1 Hirarki Autonomous System (AS): Skalabilitas & Otonomi Administratif',
        summary: 'Internet dibagi menjadi ribuan Autonomous System (AS) karena masalah ledakan ukuran tabel/trafik update serta kebutuhan tiap ISP menjaga otonomi kebijakan. Routing dibagi menjadi Intra-AS (IGP) dan Inter-AS (EGP).',
        figures: [
          {
            file: 'r11-ospf-bgp.png',
            title: 'Gambar 11.1 (Ringkasan): Interaksi Hirarki Antara Intra-AS (OSPF) & Inter-AS (BGP)',
            alt: 'Diagram dua Autonomous System AS100 dan AS200 yang menjalankan OSPF di dalam dan dihubungkan oleh koneksi eBGP di antara gateway R2 dan R3',
            caption: 'Di dalam masing-masing AS berjalan protokol internal (seperti OSPF) dan iBGP, sedangkan di perbatasan antar-AS berjalan eBGP melalui router gateway.'
          },
          {
            file: 'p11-s04-interconnected-as.png',
            title: 'Slide PPT 11.4: Pengisian Forwarding Table oleh Kolaborasi Intra-AS & Inter-AS',
            alt: 'Diagram tiga AS (AS1, AS2, AS3) menunjukkan bahwa tabel forwarding dibentuk dari gabungan algoritma intra-AS untuk tujuan lokal dan inter-AS untuk tujuan luar',
            caption: 'Entri di forwarding table sebuah router bukan hasil kerja satu protokol saja: tujuan di dalam AS ditentukan oleh intra-AS routing, sedangkan tujuan eksternal oleh kolaborasi inter-AS dan intra-AS.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Pendekatan <em>flat routing</em> (satu tabel datar untuk seluruh router di dunia) mustahil diterapkan karena dua kendala utama:</p>
  <ul>
    <li><strong>Skala (Scale):</strong> Dengan miliaran alamat tujuan, tabel routing akan meledak melampaui memori router dan pesan pembaruan membanjiri kapasitas kabel.</li>
    <li><strong>Otonomi Administratif (Administrative Autonomy):</strong> Internet terdiri atas ribuan perusahaan, kampus, dan ISP independen yang bebas memilih protokol internal serta menyembunyikan struktur jaringannya dari pihak luar.</li>
    <li><strong>Solusi Autonomous System (AS):</strong> Router dikelompokkan ke dalam domain administratif independen (AS), melahirkan <strong>Intra-AS Routing (IGP)</strong> untuk rute internal satu AS dan <strong>Inter-AS Routing (EGP)</strong> antar-AS melalui <em>gateway router</em> di tepi AS.</li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Kategori Routing</th><th>Ruang Lingkup</th><th>Fokus Utama</th><th>Protokol Standar</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Intra-AS Routing (Intra-Domain)</strong></td><td>Routing di dalam satu domain administratif tunggal (semua router wajib menjalankan protokol sama).</td><td>Performa tinggi, latensi terendah, penggunaan bandwidth optimal.</td><td>OSPF, RIP, EIGRP, IS-IS</td></tr>
      <tr><td><strong>Inter-AS Routing (Inter-Domain)</strong></td><td>Routing antar domain administratif ISP yang berbeda secara global lewat gateway router.</td><td>Kebijakan bisnis (Policy-Based), kedaulatan politik, skalabilitas.</td><td>BGP (Border Gateway Protocol v4)</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm11-2',
        title: '11.2 Protokol Intra-AS: RIP, EIGRP, IS-IS, & Hierarchical OSPF',
        summary: 'OSPF adalah protokol Link-State terbuka langsung di atas IP (protokol nomor 89) dengan dukungan autentikasi pesan dan ECMP. Pada jaringan besar, Hierarchical OSPF membagi jaringan menjadi Area 0 (Backbone) dan Local Areas lewat ABR.',
        figures: [
          {
            file: 'p11-s08-hierarchical-ospf.png',
            title: 'Slide PPT 11.8: Arsitektur Two-Level Hierarchical OSPF',
            alt: 'Diagram Hierarchical OSPF menunjukkan Backbone Area 0, Area 1, Area 2, Area 3, Internal Routers, Area Border Routers (ABR), dan Boundary Router',
            caption: 'Pembagian area mengisolasi penyebaran LSA: router di Area 1 hanya tahu peta detail Area 1 dan menyerahkan lalu lintas keluar ke Area Border Router (ABR) menuju Area 0.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>RIP (RFC 1723) &amp; EIGRP (RFC 7868):</strong> Keduanya berbasis <em>Distance-Vector</em>. RIP bertukar vektor jarak setiap 30 detik, sedangkan EIGRP dahulu eksklusif Cisco sebelum dibuka pada 2013.</li>
    <li><strong>OSPF (Open Shortest Path First, RFC 2328) &amp; IS-IS:</strong> Berbasis algoritma <em>Link-State</em>. OSPF mengirim pesan <em>Link-State Advertisement (LSA)</em> langsung di atas datagram IP menggunakan <strong>nomor protokol IP 89</strong> (tanpa TCP/UDP).</li>
    <li><strong>Fitur Lanjutan OSPF:</strong> Operator bebas menyetel bobot tautan (misalnya berbasis bandwidth atau delay), mengaktifkan penyeimbangan beban <strong>Equal-Cost Multi-Path (ECMP)</strong>, serta mengamankan seluruh pesan OSPF dengan autentikasi agar tidak disusupi paket palsu.</li>
    <li><strong>Two-Level Hierarchical OSPF:</strong> Jaringan sangat besar dibagi menjadi <strong>Local Areas</strong> (mengisolasi penyebaran LSA di dalam masing-masing area) dan satu <strong>Backbone Area (Area 0)</strong> dengan empat peran router:
      <ol>
        <li><em>Internal/Local Routers:</em> Menghitung rute hanya di dalam area lokalnya.</li>
        <li><strong>Area Border Routers (ABR):</strong> Berdiri di perbatasan untuk meringkas jarak tujuan areanya lalu mengiklankannya ke Area 0.</li>
        <li><em>Backbone Routers:</em> Menjalankan OSPF terbatas di dalam Area 0.</li>
        <li><strong>AS Boundary Routers (ASBR):</strong> Berdiri di tepi AS untuk menghubungkan domain OSPF ke domain luar (BGP).</li>
      </ol>
    </li>
  </ul>
</div>
`
      },
      {
        id: 'm11-3',
        title: '11.3 Protokol Inter-AS BGP: eBGP, iBGP, & Empat Tipe Pesan Protokol',
        summary: 'BGP adalah protokol Path-Vector di atas koneksi semi-permanen TCP port 179 yang bertindak sebagai perekat Internet. Gateway menjalankan eBGP antar-AS dan iBGP di dalam AS menggunakan pesan OPEN, UPDATE, KEEPALIVE, dan NOTIFICATION.',
        figures: [
          {
            file: 'p11-s12-ebgp-ibgp.png',
            title: 'Slide PPT 11.12: Koneksi Fisik eBGP & Koneksi Logis iBGP',
            alt: 'Diagram tiga AS menunjukkan garis merah koneksi eBGP antar-gateway lintas AS dan garis putus-putus koneksi logis iBGP di dalam masing-masing AS',
            caption: 'Gateway router menjalankan keduanya sekaligus: eBGP untuk belajar rute dari AS tetangga, dan iBGP untuk menyebarkan rute eksternal tersebut ke semua router internal di dalam AS-nya sendiri.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Peran &amp; Mekanisme BGP:</strong> Dijuluki <em>"perekat Internet"</em>, BGP menggunakan algoritma <strong>Path Vector</strong> di atas koneksi semi-permanen <strong>TCP port 179</strong> untuk mengiklankan keterjangkauan prefiks subnet.</li>
    <li><strong>eBGP (External BGP):</strong> Sesi pertukaran informasi keterjangkauan prefiks secara langsung antara dua router <em>gateway</em> milik dua AS yang berbeda.</li>
    <li><strong>iBGP (Internal BGP):</strong> Sesi logis di dalam satu AS yang digunakan <em>gateway</em> untuk menyebarkan rute eksternal hasil eBGP ke seluruh router internal di AS-nya sendiri (setiap <em>gateway</em> menjalankan eBGP dan iBGP sekaligus).</li>
    <li><strong>Empat Pesan Baku BGP (RFC 4271):</strong>
      <ul>
        <li><code>OPEN</code>: Membuka koneksi TCP ke <em>peer</em> dan mengautentikasi identitas pengirim BGP.</li>
        <li><code>UPDATE</code>: Mengiklankan jalur rute baru atau menarik kembali (<em>withdraw</em>) rute lama.</li>
        <li><code>KEEPALIVE</code>: Menjaga sesi tetap hidup saat tidak ada pembaruan sekaligus mengonfirmasi pesan <code>OPEN</code>.</li>
        <li><code>NOTIFICATION</code>: Melaporkan galat pada pesan sebelumnya sekaligus menutup koneksi.</li>
      </ul>
    </li>
  </ul>
</div>
`
      },
      {
        id: 'm11-4',
        title: '11.4 Atribut BGP, Pengisian Forwarding Table, Urutan Seleksi Rute, & Hot Potato Routing',
        summary: 'Router internal menggabungkan info NEXT-HOP dari iBGP dengan jalur terpendek OSPF untuk mengisi forwarding table. Dalam memilih satu dari banyak rute BGP, prioritas berurut: 1) LOCAL-PREF tertinggi, 2) AS-PATH terpendek, 3) NEXT-HOP terdekat via OSPF (Hot Potato Routing), 4) Kriteria tambahan.',
        figures: [
          {
            file: 'p11-s18-bgp-forwarding.png',
            title: 'Slide PPT 11.18: Kolaborasi iBGP dan OSPF Mengisi Tabel Forwarding Router 1d',
            alt: 'Diagram bagaimana router internal 1d mengetahui dari iBGP bahwa prefiks X lewat gateway 1c, lalu memakai OSPF untuk mencari interface lokal menuju 1c',
            caption: 'iBGP hanya memberi tahu pintu keluarnya (NEXT-HOP = 1c), sedangkan OSPF memberi tahu kabel fisik mana (interface 1) di router 1d untuk menuju ke 1c.'
          },
          {
            file: 'p11-s20-hot-potato.png',
            title: 'Slide PPT 11.20: Skenario Hot Potato Routing pada Router 2d di AS2',
            alt: 'Diagram router 2d di AS2 menerima dua rute ke X: lewat 2a dengan biaya OSPF 201 (AS-PATH lebih panjang) atau lewat 2c dengan biaya OSPF 263 (AS-PATH lebih pendek)',
            caption: 'Waspada perbedaan konteks! Pada contoh Hot Potato murni (atribut atas seri), 2d memilih biaya OSPF terendah (2a) meski hop AS-nya lebih banyak. Namun pada Soal Kuis 5, AS-PATH tidak seri sehingga aturan ke-2 (AS-PATH terpendek) menang atas Hot Potato!'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Atribut Inti Pesan UPDATE:</strong>
      <ul>
        <li><code>AS-PATH</code>: Daftar nomor AS yang dilintasi iklan (misal <code>[AS1, AS4, AS3, X]</code>), sekaligus berfungsi mencegah <em>routing loop</em> antar-AS (iklan ditolak jika nomor AS sendiri sudah ada di daftar).</li>
        <li><code>NEXT-HOP</code>: Alamat IP spesifik interface router <em>gateway</em> pintu masuk menuju AS berikutnya.</li>
      </ul>
    </li>
    <li><strong>Kolaborasi iBGP + OSPF Mengisi Forwarding Table (contoh router <code>1d</code> ke prefiks <code>X</code>):</strong>
      <ol>
        <li>Melalui <strong>iBGP</strong>, router <code>1d</code> tahu rute menuju <code>X</code> harus melewati <em>gateway</em> <code>1c</code> (<code>NEXT-HOP</code>).</li>
        <li>Melalui <strong>OSPF</strong>, router <code>1d</code> mengecek tabel intra-AS untuk menemukan port keluar tercepat menuju <code>1c</code> (misal <em>interface 1</em>).</li>
        <li>Router <code>1d</code> menulis entri di <em>forwarding table</em>: tujuan <code>X</code> keluar lewat <em>interface 1</em>.</li>
      </ol>
    </li>
    <li><strong>Urutan Seleksi Rute BGP Bertingkat (Soal Kuis 5 &amp; 10):</strong> Router BGP tidak membagi beban otomatis atau menebak jarak geografis, melainkan mengevaluasi empat tingkat prioritas secara berurutan:
      <ol>
        <li><strong>LOCAL-PREF (Local Preference) Tertinggi:</strong> Menang mutlak karena mencerminkan kebijakan administratif atau kontrak bisnis pemilik jaringan.</li>
        <li><strong>Panjang AS-PATH Terpendek:</strong> Jika <code>LOCAL-PREF</code> seri, pilih jumlah AS paling sedikit (pada <strong>Soal Kuis 5</strong>: <code>[AS3, X]</code> via <code>2c</code> mengalahkan <code>[AS1, AS4, AS3, X]</code> via <code>2a</code> meski biaya OSPF ke <code>2a</code> lebih murah).</li>
        <li><strong>NEXT-HOP Terdekat Menurut OSPF (Hot Potato Routing):</strong> Jika <code>LOCAL-PREF</code>, panjang <code>AS-PATH</code>, <code>ORIGIN</code>, dan <code>MED</code> sama persis, pilih <em>gateway</em> dengan biaya OSPF internal terkecil (misal <code>2a</code> berbiaya <code>180</code> dibanding <code>2c</code> berbiaya <code>250</code>).</li>
        <li><strong>Kriteria Tambahan (Tie-Breaker):</strong> Jika masih seri, pilih BGP Identifier atau alamat IP terendah.</li>
      </ol>
    </li>
  </ul>
  <div class="callout-box">
    <span class="callout-title">Mekanisme &amp; Prinsip Hot Potato Routing</span>
    <p>Router lokal memilih gateway keluar BGP yang memiliki biaya intra-domain OSPF paling murah dari posisinya, tanpa memedulikan lompatan AS di luar jaringan. Tujuannya melempar paket keluar dari AS lokal secepat mungkin (seperti memegang kentang panas), dan prinsip ini hanya berlaku ketika atribut di atasnya (LOCAL-PREF, panjang AS-PATH, ORIGIN, MED) bernilai sama.</p>
  </div>
</div>
<div id="sim-bgp-mount"></div>
`
      },
      {
        id: 'm11-5',
        title: '11.5 Policy-Based Routing BGP (Peering vs Customer-Provider) & Intra vs Inter-AS',
        summary: 'ISP komersial mengatur import/export policy agar hanya mengiklankan rute internal dan rute customer ke peer, serta memblokir ekspor rute antar-peer demi mencegah trafik transit gratis. Intra-AS fokus pada kinerja, sedangkan Inter-AS didominasi kebijakan bisnis.',
        figures: [
          {
            file: 'p11-s21-bgp-policy.png',
            title: 'Slide PPT 11.21: Kebijakan Iklan BGP untuk Mencegah Transit Gratis Antar-ISP',
            alt: 'Diagram tiga jaringan penyedia A, B, C dan jaringan pelanggan w, x, y di mana B tidak mau mengiklankan rute B,A,w kepada C',
            caption: 'Karena A dan C bukan pelanggan berbayar bagi B, router gateway B menerapkan export policy untuk tidak mengiklankan rute A,w kepada C sehingga trafik C ke w tidak menumpang gratis di jaringan B.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Aturan Ekonomi Bisnis BGP:</strong> ISP mendapat uang dari pelanggan (<em>customer</em>), sedangkan hubungan sesama ISP setara (<em>peering</em>) bebas biaya transit. Karena itu, ISP tidak mau menjadi jaringan transit gratis bagi trafik antara dua <em>peer</em> atau dua <em>provider</em>.</li>
    <li><strong>Penegakan Import &amp; Export Policy (Soal Kuis 6 &amp; 11):</strong>
      <ul>
        <li>Saat <em>gateway</em> AS2 menerima rute <code>[AS3, X]</code> dari <em>peer</em> AS3, AS2 mengimpornya untuk internal dan pelanggannya.</li>
        <li>Pada <strong>export policy</strong> menuju <em>peer</em> lain (AS1), AS2 hanya mengekspor rute internal AS2 serta rute milik <em>customer</em>-nya, sambil memblokir rute yang berasal dari sesama <em>peer</em>.</li>
        <li>Pola yang sama berlaku bagi pelanggan <em>dual-homed</em> (<code>x</code> terhubung ke penyedia <code>B</code> dan <code>C</code> pada Slide 11.22): <code>x</code> menahan iklan rute <code>C</code> agar tidak dikirim ke <code>B</code>.</li>
      </ul>
    </li>
    <li><strong>3 Alasan Pemisahan Intra-AS vs Inter-AS:</strong>
      <ul>
        <li><em>Policy:</em> Antar-AS dikendalikan ketat oleh kebijakan bisnis; di dalam satu AS pemiliknya tunggal sehingga kebijakan tidak menjadi kendala utama.</li>
        <li><em>Scale:</em> Pemisahan hierarkis menekan ukuran tabel routing dan trafik pembaruan.</li>
        <li><em>Performance:</em> Intra-AS mengoptimalkan jalur tercepat, sedangkan Inter-AS sering mengorbankan jalur terpendek demi tunduk pada kebijakan bisnis.</li>
      </ul>
    </li>
  </ul>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 11</p>
  <p>Hafal mati urutan seleksi rute BGP: 1) LOCAL-PREF tertinggi, 2) AS-PATH terpendek, 3) Hot Potato Routing (biaya OSPF ke NEXT-HOP terkecil), 4) BGP ID terendah. Pahami juga kolaborasi iBGP+OSPF serta export policy yang menolak ekspor rute peer-ke-peer.</p>
</div>
`
      }
    ]
  },
  {
    id: 'm12',
    code: 'MODUL 12',
    title: 'SDN Control Plane, Diagnostik ICMP/Traceroute, & Manajemen Jaringan',
    duration: '30 menit',
    quizRefs: ['Fondasi SDN Soal 1', 'Ujian Uraian Wajib'],
    docs: {
      ppt: 'assets/docs/modul-12-ppt.pdf',
      pptLabel: '12. SDN, ICMP, Network Management.pdf (42 Slide PPT Dosen)',
      summary: 'assets/docs/modul-12-ringkasan.pdf',
      summaryLabel: 'Modul 12: SDN, ICMP, & Network Management (Ringkasan PDF)'
    },
    metrics: [
      { label: 'SDN Architecture', value: 'Centralized', desc: 'Pemisahan Logika & Hardware' },
      { label: 'Southbound API', value: 'OpenFlow', desc: 'Match-plus-Action Tables' },
      { label: 'ICMP Error Code', value: 'Type 11 & 3', desc: 'Pondasi Alat Traceroute' },
      { label: 'Modern Config', value: 'NETCONF/YANG', desc: 'Atomic Commits via XML RPC' }
    ],
    intro: 'Modul 12 membawa kamu ke arsitektur modern Software-Defined Networking (SDN) yang memindahkan otak jaringan ke controller terpusat, alat diagnostik ICMP/Traceroute, serta protokol manajemen SNMP dan NETCONF/YANG.',
    subtopics: [
      {
        id: 'm12-1',
        title: '12.1 Paradigma SDN & Keterbatasan Traffic Engineering pada Routing Tradisional',
        summary: 'SDN memisahkan total control plane dan data plane layaknya revolusi Mainframe ke PC, mengatasi tiga keterbatasan fatal Traffic Engineering pada routing tradisional berbasis bobot link.',
        figures: [
          {
            file: 'p12-s07-te-problem.png',
            title: 'Slide PPT 12.7: Kesulitan Traffic Engineering pada Perutean Tradisional',
            alt: 'Graf jaringan 6 simpul menunjukkan sulitnya memaksa trafik u ke z melewati jalur atas u-v-w-z alih-alih jalur terpendek u-x-y-z tanpa mengacaukan rute lain',
            caption: 'Pada perutean tradisional, satu-satunya tuas pengatur hanyalah bobot angka tautan; mengubah satu bobot bisa mengacaukan rute simpul lain dan tidak mendukung pembagian trafik berdasarkan sumber.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Revolusi Mainframe ke PC (SDN, mulai ~2005):</strong> Router tradisional menyatukan perangkat keras <em>switching</em>, OS tertutup (seperti Cisco IOS), dan protokol standar secara vertikal. SDN memisahkan perangkat keras <em>data plane</em> terbuka dari perangkat lunak <em>control plane</em> (Network OS terpusat secara logis) dan aplikasi pengendali pihak ketiga melalui antarmuka standar terbuka.</li>
    <li><strong>3 Keterbatasan Traffic Engineering pada Routing Tradisional (Slide 12.7-12.9):</strong>
      <ol>
        <li><strong>Mengubah Bobot Link Berisiko:</strong> Memaksa trafik <code>u-to-z</code> lewat jalur atas <code>u-v-w-z</code> alih-alih jalur termurah <code>u-x-y-z</code> hanya bisa dilakukan dengan mengubah bobot angka tautan, yang berisiko merusak rute terpendek router lain.</li>
        <li><strong>Gagal Load Balancing Lintas Jalur Tak Sama Biaya:</strong> Algoritma rute terpendek tidak sanggup membagi sebagian trafik <code>u-to-z</code> lewat jalur atas dan sebagian lewat jalur bawah bila total biayanya berbeda.</li>
        <li><strong>Buta terhadap Alamat Sumber:</strong> Router <code>w</code> tidak bisa membedakan paket dari sumber A (biru) dan sumber B (merah) yang sama-sama menuju <code>z</code> untuk dilewatkan ke jalur berbeda, karena penerusan tradisional hanya melihat IP tujuan.</li>
      </ol>
    </li>
    <li><strong>Solusi SDN:</strong> <em>Generalized forwarding</em> memungkinkan ketiga skenario tersebut diprogram secara presisi dari controller terpusat.</li>
  </ul>
</div>
`
      },
      {
        id: 'm12-2',
        title: '12.2 Arsitektur 3 Lapis SDN, Pesan OpenFlow, Pemulihan Link Putus, ONOS, & ORION',
        summary: 'Ekosistem SDN terdiri dari Data-Plane Switches, SDN Controller (lewat Southbound API seperti OpenFlow), dan Network Control Applications (lewat Northbound REST/Intent API). Controller bereaksi atas pesan port-status dari switch lalu memperbarui flow table via modify-state.',
        figures: [
          {
            file: 'r12-sdn-layers.png',
            title: 'Gambar 12.1 (Ringkasan): Arsitektur 3 Lapisan Utama SDN',
            alt: 'Tiga lapisan SDN: Network Control Applications di atas, SDN Controller (Network OS) di tengah dihubungkan Northbound API, dan Data-Plane Switches di bawah dihubungkan Southbound API OpenFlow',
            caption: 'Struktur tegas tiga lapis SDN: aplikasi kontrol berbicara ke controller lewat Northbound REST API, sementara controller memprogram switch fisik lewat Southbound API (OpenFlow).'
          },
          {
            file: 'p12-s14-sdn-controller.png',
            title: 'Slide PPT 12.14: Tiga Lapisan Internal di Dalam SDN Controller',
            alt: 'Komponen internal SDN controller meliputi lapisan komunikasi (OpenFlow/SNMP), lapisan manajemen state terdistribusi, dan lapisan antarmuka abstraksi ke aplikasi',
            caption: 'Di dalam SDN controller terdapat database terdistribusi yang menyimpan kondisi seluruh link, switch, dan host agar tahan terhadap kegagalan tunggal.'
          },
          {
            file: 'p12-s18-sdn-failure-1.png',
            title: 'Slide PPT 12.18: Interaksi Control/Data Plane Saat Link Putus (Langkah 1-4)',
            alt: 'Urutan langkah 1-4 ketika switch s1 mengirim pesan OpenFlow port-status ke controller dan aplikasi Dijkstra menghitung ulang rute',
            caption: 'Saat tautan antara s1 dan s2 terputus, s1 melapor ke controller lewat pesan asynchronous port-status, memicu aplikasi Dijkstra menghitung peta rute baru.'
          },
          {
            file: 'p12-s19-sdn-failure-2.png',
            title: 'Slide PPT 12.19: Pemasangan Flow Table Baru Saat Link Putus (Langkah 5-6)',
            alt: 'Urutan langkah 5-6 di mana controller mengubah tabel aliran di seluruh switch terdampak menggunakan pesan OpenFlow modify-state',
            caption: 'Setelah jalur baru dihitung, komponen pembentuk flow table di controller mengirim pesan modify-state untuk memperbarui tabel di switch yang terdampak.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>3 Lapisan Utama Arsitektur SDN:</strong>
      <ul>
        <li><strong>Lapisan Bawah (Data-Plane Switches):</strong> Perangkat keras cepat yang mengeksekusi tabel aturan <em>Match+Action</em> tanpa menjalankan algoritma routing sendiri.</li>
        <li><strong>Lapisan Tengah (SDN Controller / Network OS):</strong> Sistem terdistribusi (untuk kinerja, skala, dan toleransi kesalahan) berisi lapisan komunikasi perangkat (<em>OpenFlow/SNMP</em>), lapisan manajemen status terdistribusi (topologi tautan, host, statistik), dan lapisan abstraksi ke aplikasi.</li>
        <li><strong>Lapisan Atas (Network Control Applications):</strong> Aplikasi routing, <em>access control</em>, <em>load balancer</em>, dan <em>firewall</em> yang terhubung ke controller lewat <strong>Northbound API</strong> (REST API / Intent).</li>
      </ul>
    </li>
    <li><strong>Protokol OpenFlow (Southbound API di atas TCP):</strong>
      <ul>
        <li><em>Controller-to-Switch:</em> <code>features</code> (cek kapabilitas), <code>configure</code> (baca/atur parameter), <code>modify-state</code> (tambah/ubah/hapus baris <em>flow table</em>), <code>packet-out</code> (keluarkan paket lewat port tertentu).</li>
        <li><em>Switch-to-Controller (Asinkron):</em> <code>packet-in</code> (kirim paket tak dikenal ke controller), <code>flow-removed</code> (lapor penghapusan entri), <code>port-status</code> (lapor perubahan/putusnya tautan port).</li>
      </ul>
    </li>
    <li><strong>6 Langkah Pemulihan Saat Link <code>s1-s2</code> Putus (Slide 12.18-12.19):</strong>
      <ol>
        <li>Switch <code>s1</code> mengirim pesan OpenFlow <code>port-status</code> ke SDN Controller.</li>
        <li>Controller memperbarui basis data status tautan (<em>link-state info</em>) terdistribusinya.</li>
        <li>Controller memanggil aplikasi routing Dijkstra yang berlangganan notifikasi perubahan tautan.</li>
        <li>Aplikasi Dijkstra membaca topologi terbaru di controller dan menghitung ulang jalur terpendek.</li>
        <li>Aplikasi routing berinteraksi dengan komponen pembentuk <em>flow table</em> di controller untuk menyusun aturan tabel baru.</li>
        <li>Controller mengirim pesan OpenFlow <code>modify-state</code> ke seluruh switch yang terdampak.</li>
      </ol>
    </li>
    <li><strong>Implementasi Nyata &amp; Masa Depan:</strong> <strong>ONOS</strong> (populer dengan <em>Intent Framework</em>), <strong>Google ORION</strong> (mengendalikan data center Jupiter &amp; WAN global Google B4 lewat layanan mikro <em>pub-sub</em>), serta tantangan pengerasan keamanan/ketahanan controller, skalabilitas lintas-AS, dan jaringan seluler 5G.</li>
  </ul>
</div>
`
      },
      {
        id: 'm12-3',
        title: '12.3 ICMP (Internet Control Message Protocol) & Cara Kerja Diagnostik Traceroute',
        summary: 'ICMP membawa laporan galat dan informasi kontrol di dalam payload datagram IP menggunakan pasangan Type dan Code. Traceroute mengirim rangkaian 3 probe UDP dengan TTL naik bertahap (1, 2, ...) untuk memancing ICMP Type 11 Code 0 dari router hingga menerima Type 3 Code 3 dari host tujuan.',
        figures: [
          {
            file: 'p12-s26-icmp-table.png',
            title: 'Slide PPT 12.26: Daftar Pesan Penting ICMP (Type & Code)',
            alt: 'Tabel kode ICMP penting termasuk Echo Reply 0/0, Echo Request 8/0, Destination Port Unreachable 3/3, dan TTL Expired 11/0',
            caption: 'Pesan ICMP dibungkus langsung di dalam datagram IP (nilai kolom Protocol = 1) dan menyertakan Type, Code, serta 8 byte pertama datagram IP pemicu kesalahan.'
          },
          {
            file: 'p12-s27-traceroute.png',
            title: 'Slide PPT 12.27: Mekanisme Pengukuran Rute Menggunakan Traceroute & ICMP',
            alt: 'Diagram tiga probe UDP dikirim bertahap dengan TTL=1, TTL=2 hingga mencapai host tujuan yang membalas ICMP port unreachable Type 3 Code 3',
            caption: 'Router perantara membalas ICMP Time Exceeded (Type 11, Code 0), sedangkan host tujuan akhir membalas ICMP Port Unreachable (Type 3, Code 3) sebagai tanda berhenti.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Peran ICMP:</strong> Digunakan oleh host dan router untuk mengabarkan galat jaringan serta diagnostik (<code>ping</code>, <code>traceroute</code>).</li>
    <li><strong>Enkapsulasi &amp; Struktur:</strong> Pesan ICMP diangkut sebagai muatan di dalam datagram IP (nilai kolom <em>Upper-Layer Protocol</em> = <code>1</code>), membawa pasangan <strong>Type</strong>, <strong>Code</strong>, serta salinan <strong>8 byte pertama datagram IP</strong> pemicu kesalahan.</li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th>Type</th>
        <th>Code</th>
        <th>Deskripsi &amp; Penggunaan Utama</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="mono">0</td><td class="mono">0</td><td>Echo Reply (balasan perintah <code>ping</code>)</td></tr>
      <tr><td class="mono">3</td><td class="mono">0</td><td>Destination Network Unreachable</td></tr>
      <tr><td class="mono">3</td><td class="mono">1</td><td>Destination Host Unreachable</td></tr>
      <tr><td class="mono">3</td><td class="mono">2</td><td>Destination Protocol Unreachable</td></tr>
      <tr class="highlight-row"><td class="mono">3</td><td class="mono">3</td><td>Destination Port Unreachable (sinyal berhenti <code>traceroute</code>)</td></tr>
      <tr><td class="mono">3</td><td class="mono">6 / 7</td><td>Destination Network Unknown / Destination Host Unknown</td></tr>
      <tr><td class="mono">4</td><td class="mono">0</td><td>Source Quench (kontrol kongesti lama, sudah tidak dipakai)</td></tr>
      <tr><td class="mono">8</td><td class="mono">0</td><td>Echo Request (permintaan perintah <code>ping</code>)</td></tr>
      <tr><td class="mono">9 / 10</td><td class="mono">0</td><td>Router Advertisement / Router Discovery</td></tr>
      <tr class="highlight-row"><td class="mono">11</td><td class="mono">0</td><td>TTL Expired / Time Exceeded (sinyal tiap hop <code>traceroute</code>)</td></tr>
      <tr><td class="mono">12</td><td class="mono">0</td><td>Bad IP Header</td></tr>
    </tbody>
  </table>
</div>
<div class="prose-block">
  <p><strong>Cara Kerja Diagnostik Traceroute (4 Langkah):</strong></p>
  <ol>
    <li><strong>Probe Set Pertama (<code>TTL = 1</code>):</strong> Sumber mengirim 3 datagram berisi segmen UDP ke port tujuan yang sengaja tidak aktif dengan nilai <code>TTL = 1</code>.</li>
    <li><strong>Kedaluwarsa di Router Pertama:</strong> Router ke-1 mengurangi TTL menjadi <code>0</code>, membuang paket, dan membalas <strong>ICMP Time Exceeded (Type 11, Code 0)</strong> sehingga sumber mencatat IP router ke-1 dan RTT ketiga probe.</li>
    <li><strong>Kenaikan TTL Bertahap:</strong> Sumber mengulang pengiriman 3 probe dengan <code>TTL = 2</code>, <code>TTL = 3</code>, dan seterusnya untuk memetakan setiap lompatan router.</li>
    <li><strong>Berhenti di Host Tujuan:</strong> Saat menyentuh host tujuan, TTL belum habis tetapi port UDP tujuan kosong; host tujuan membalas <strong>ICMP Destination Port Unreachable (Type 3, Code 3)</strong> dan Traceroute berhenti.</li>
  </ol>
</div>
`
      },
      {
        id: 'm12-4',
        title: '12.4 Manajemen Jaringan: CLI vs SNMP/MIB vs NETCONF/YANG',
        summary: 'Manajemen jaringan bergeser dari CLI per-perangkat dan SNMP/MIB (Manager-Agent dengan Request/Response serta Trap spontan) menuju standar modern NETCONF & YANG berbasis RPC XML di atas TLS yang mendukung Atomic Commit.',
        figures: [
          {
            file: 'p12-s32-snmp-modes.png',
            title: 'Slide PPT 12.32: Dua Mode Operasi SNMP (Request/Response vs Trap)',
            alt: 'Diagram interaksi Managing Server dan Managed Device Agent dalam mode Request/Response dan Trap asinkron',
            caption: 'SNMP mendukung dua cara komunikasi: server aktif bertanya/mengubah nilai MIB (Request/Response), atau perangkat agen langsung melapor saat ada kejadian darurat (Trap).'
          },
          {
            file: 'p12-s37-netconf-session.png',
            title: 'Slide PPT 12.37: Siklus Sesi Protokol NETCONF (Hello, RPC, Close)',
            alt: 'Diagram pertukaran pesan XML antara manager dan agent dari hello, rpc/rpc-reply, notification, hingga close-session',
            caption: 'NETCONF berjalan dengan paradigma Remote Procedure Call (RPC) terenkripsi (TLS) untuk mengelola konfigurasi jaringan secara menyeluruh.'
          },
          {
            file: 'p12-s40-yang.png',
            title: 'Slide PPT 12.40: Peran Bahasa Pemodelan Data YANG bersama NETCONF',
            alt: 'Diagram bahasa pemodelan YANG yang menghasilkan dokumen XML valid dan memvalidasi konsistensi konfigurasi dalam pesan NETCONF edit-config',
            caption: 'YANG bertindak sebagai skema pemodelan data dan pemeriksa kendala validitas sebelum konfigurasi XML dikirimkan oleh protokol transport NETCONF.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>4 Komponen Manajemen Jaringan:</strong> <strong>Managing Server</strong> (pusat kendali administrator), <strong>Managed Devices</strong> (router/switch), <strong>Network Management Agent</strong> (agen perangkat lunak di tiap perangkat), dan <strong>Data State</strong> (konfigurasi serta statistik).</li>
    <li><strong>CLI (SSH):</strong> Konfigurasi manual satu per satu per perangkat, rawan salah ketik saat skala jaringan besar.</li>
    <li><strong>SNMP (Simple Network Management Protocol) &amp; MIB:</strong>
      <ul>
        <li>Data disimpan dalam basis data <strong>MIB (Management Information Base)</strong> yang strukturnya didefinisikan oleh <strong>SMI (Structure of Management Information)</strong> dan dialamati pohon OID (contoh OID <code>1.3.6.1.2.1.7.1</code> untuk <code>UDPInDatagrams</code>).</li>
        <li>Mode <strong>Request/Response</strong> (PDU 0-3): Manajer mengirim <code>GetRequest</code>, <code>GetNextRequest</code>, <code>GetBulkRequest</code>, atau <code>SetRequest</code>, lalu agen membalas <code>Response</code>.</li>
        <li>Mode <strong>Trap</strong> (PDU 4): Agen mengirim peringatan darurat spontan ke manajer saat terjadi kejadian kritis (misal tautan mati).</li>
      </ul>
    </li>
    <li><strong>NETCONF &amp; YANG (Standar Modern):</strong>
      <ul>
        <li><strong>YANG:</strong> Bahasa pemodelan data terstruktur (ekspor skema XML/JSON dan validasi konsistensi konfigurasi).</li>
        <li><strong>NETCONF:</strong> Protokol transport RPC berformat XML di atas koneksi aman TLS (siklus: <code>&lt;hello&gt;</code>, pasangan <code>&lt;rpc&gt;</code>/<code>&lt;rpc-reply&gt;</code> seperti <code>&lt;get-config&gt;</code>, <code>&lt;get&gt;</code>, <code>&lt;edit-config&gt;</code>, <code>&lt;lock&gt;</code>/<code>&lt;unlock&gt;</code>, <code>&lt;create-subscription&gt;</code>, hingga <code>&lt;close-session&gt;</code>).</li>
        <li><strong>Atomic Commit:</strong> Konfigurasi baru hanya aktif jika semua perangkat sukses menerimanya; jika satu gagal, seluruh jaringan melakukan <em>rollback</em> otomatis.</li>
      </ul>
    </li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Komponen / Protokol</th><th>Arsitektur &amp; Konsep Utama</th><th>Mekanisme Operasi Data</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>SNMP (Simple Network Management Protocol)</strong></td><td>Arsitektur Manager-Agent. Variabel data perangkat disimpan dalam MIB (Management Information Base) berbasis SMI.</td><td>GetRequest / SetRequest untuk baca/ubah variabel MIB; Trap untuk peringatan asinkron spontan dari agen ke manajer.</td></tr>
      <tr><td><strong>NETCONF / YANG</strong></td><td>Manajemen konfigurasi terpusat modern berbasis Remote Procedure Call (RPC) XML di atas SSH/TLS.</td><td>NETCONF mengirim transaksi Atomic Commit lintas banyak perangkat; YANG menjadi bahasa pemodelan dan validasi struktur data formal.</td></tr>
    </tbody>
  </table>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 12</p>
  <p>Pahami 3 alasan routing tradisional gagal di Traffic Engineering, 6 langkah reaksi SDN controller saat link putus (port-status ke modify-state), pasangan ICMP Traceroute (Type 11 Code 0 per hop, Type 3 Code 3 tanda berhenti), dan perbedaan SNMP/MIB (pemantauan Request/Trap) vs NETCONF/YANG (konfigurasi Atomic Commit RPC XML).</p>
</div>
`
      }
    ]
  },
  {
    id: 'm13',
    code: 'MODUL 13',
    title: 'Link Layer, Multiple Access, ARP, Ethernet Switch, VLAN, & MPLS',
    duration: '60 menit',
    quizRefs: ['Soal 2', 'Soal 3', 'Soal 7', 'Soal 8', 'Soal 12', 'Soal 13', 'Soal 16', 'Soal 17'],
    docs: {
      ppt: 'assets/docs/modul-13-ppt.pdf',
      pptLabel: '13. Link Layer and LANs.pdf (81 Slide PPT Dosen)',
      summary: 'assets/docs/modul-13-ringkasan.pdf',
      summaryLabel: 'Modul 13: Link Layer and LANs (Ringkasan PDF)'
    },
    metrics: [
      { label: 'MAC Address', value: '48-Bit Hex', desc: 'Alamat Fisik Unik di NIC' },
      { label: 'Random Access', value: 'CSMA/CD', desc: 'Binary Exponential Backoff' },
      { label: 'IP to MAC Lookup', value: 'ARP Protocol', desc: 'Broadcast Request + Unicast Reply' },
      { label: 'Ethernet Switch', value: 'Self-Learning', desc: 'Matriks L2 Filtering & Forwarding' }
    ],
    intro: 'Modul 13 menyumbang 8 dari 20 soal kuis! Kita membedah Lapisan Tautan Data (Link Layer): Multiple Access (CSMA/CD, ALOHA, DOCSIS), alamat MAC 48-bit & ARP lintas subnet, Self-Learning Switch, VLAN 802.1Q, VXLAN, dan MPLS.',
    subtopics: [
      {
        id: 'm13-1',
        title: '13.1 Layanan Link Layer & Implementasi pada Kartu NIC',
        summary: 'Link layer memindahkan datagram antar-node bertetangga yang terhubung langsung dalam satu link (diibaratkan moda transportasi berbeda tiap segmen perjalanan) dan diimplementasikan pada hardware/firmware Network Interface Card (NIC).',
        figures: [
          {
            file: 'p13-s09-nic.png',
            title: 'Slide PPT 13.9: Implementasi Link & Physical Layer pada Network Interface Card (NIC)',
            alt: 'Diagram arsitektur host menunjukkan CPU dan memori terhubung ke controller NIC lewat host system bus (PCI) untuk menangani link layer dan physical layer',
            caption: 'Sebagian besar fungsi Link Layer (framing, deteksi error CRC, akses kanal CSMA/CD) berjalan langsung di chip controller pada NIC, bukan membebani CPU utama.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Peran &amp; Analogi Link Layer (Layer 2):</strong> Memindahkan datagram IP dari satu <em>node</em> ke <em>node</em> tetangga yang terhubung langsung dalam satu tautan fisik dengan membungkusnya menjadi <strong>frame</strong> (analoginya seperti moda transportasi berbeda pada tiap segmen perjalanan turis Princeton-Lausanne: limosin, pesawat, lalu kereta).</li>
    <li><strong>6 Layanan Link Layer:</strong>
      <ul>
        <li><strong>Framing:</strong> Membungkus datagram dengan <em>header</em> + <em>trailer</em> serta alamat MAC sumber/tujuan.</li>
        <li><strong>Link Access:</strong> Mengatur giliran akses pada media siaran bersama (protokol MAC).</li>
        <li><strong>Reliable Delivery Between Adjacent Nodes:</strong> Jarang di kabel tembaga/serat (galat rendah), namun krusial di tautan nirkabel (WiFi) agar bit rusak langsung dikirim ulang di tautan lokal.</li>
        <li><strong>Flow Control:</strong> Menyelaraskan laju kirim antar-node pengirim dan penerima yang bertetangga langsung.</li>
        <li><strong>Error Detection &amp; Correction:</strong> Mendeteksi bit rusak lewat bit pemeriksa seperti CRC agar <em>frame</em> cacat dibuang, atau memperbaikinya tanpa kirim ulang.</li>
        <li><strong>Half-Duplex &amp; Full-Duplex:</strong> Mendukung komunikasi dua arah bergantian (<em>half</em>) maupun serentak (<em>full</em>).</li>
      </ul>
    </li>
    <li><strong>Implementasi pada NIC:</strong> Seluruh fungsi Link dan Physical Layer diimplementasikan sebagai gabungan hardware, software, dan firmware pada keping <strong>NIC (Network Interface Card)</strong> yang terhubung ke bus sistem CPU (PCI).</li>
  </ul>
  <div class="warning-box-red">
    <strong>Peringatan Prioritas UAS: Error Detection &amp; Error Correction</strong>
    Materi detail <strong>Error Detection &amp; Error Correction</strong> (perhitungan Parity, Checksum, dan matematika pembagian polinomial CRC) kemungkinan besar <strong>tidak muncul</strong> di ujian. Cukup pahami konsep dasarnya bahwa CRC dipakai NIC untuk mendeteksi frame cacat.
  </div>
</div>
`
      },
      {
        id: 'm13-2',
        title: '13.2 Multiple Access Protocols: TDMA/FDMA, ALOHA, CSMA/CD, Taking Turns, & DOCSIS',
        summary: 'Pada media broadcast bersama terjadi collision jika dua node mengirim serentak. Tiga kelas protokol MAC (Channel Partitioning, Random Access termasuk Slotted ALOHA 37% dan CSMA/CD Binary Exponential Backoff, serta Taking Turns) berpadu pada sistem kabel DOCSIS.',
        figures: [
          {
            file: 'r13-csmacd-flow.png',
            title: 'Gambar 13.1 (Ringkasan): Flowchart Tahapan Penanganan Tabrakan CSMA/CD',
            alt: 'Flowchart 5 kotak CSMA/CD: 1. NIC siap kirim frame, 2. Sense Cable Idle?, 3. Transmit & Listen Collision, 4. Collision Detected?, 5. Backoff & Retry',
            caption: 'Alur ringkas CSMA/CD pada Ethernet kabel: dengarkan sebelum mengirim, tetap dengarkan saat mengirim, lalu berhenti dan lakukan backoff bila terdeteksi tabrakan.'
          },
          {
            file: 'p13-s16-tdma.png',
            title: 'Slide PPT 13.16: Channel Partitioning TDMA',
            alt: 'Diagram frame 6 slot TDMA di mana stasiun 1, 3, 4 mengirim pada slotnya sementara slot 2, 5, 6 tetap menganggur',
            caption: 'TDMA mencegah tabrakan sepenuhnya saat beban tinggi, tetapi slot milik stasiun yang tidak punya data tetap terbuang menganggur (idle) saat beban rendah.'
          },
          {
            file: 'p13-s20-slotted-aloha.png',
            title: 'Slide PPT 13.20: Cara Kerja Slotted ALOHA & Efisiensi Maksimum 1/e (37%)',
            alt: 'Diagram 3 node Slotted ALOHA menunjukkan slot tabrakan (C), slot kosong (E), dan slot berhasil (S)',
            caption: 'Pada Slotted ALOHA, node langsung mengirim pada awal slot berikutnya dan memakai probabilitas acak p jika bertabrakan; efisiensi maksimumnya hanya sekitar 37%.'
          },
          {
            file: 'p13-s24-csmacd-collision.png',
            title: 'Slide PPT 13.24: Diagram Ruang-Waktu Terjadinya Tabrakan Akibat Propagation Delay',
            alt: 'Diagram posisi spasial empat node menunjukkan sinyal membutuhkan waktu rambat (propagation delay) sehingga tabrakan tetap terjadi pada CSMA, lalu segera dihentikan di CSMA/CD',
            caption: 'Walau node sudah mendengar kabel sepi sebelum mengirim, sinyal dari node lain mungkin masih di tengah jalan karena propagation delay; CSMA/CD memotong transmisi seketika tabrakan terdeteksi agar waktu kabel tidak terbuang.'
          },
          {
            file: 'p13-s30-docsis.png',
            title: 'Slide PPT 13.30: Sintesis FDM, TDM, & Random Access pada Jaringan Kabel DOCSIS',
            alt: 'Diagram arsitektur CMTS cable headend membagi kanal frekuensi downstream/upstream (FDM), menjadwalkan minislot via MAP frame (TDM), dan menyediakan minislot contention',
            caption: 'Di dunia nyata, jaringan akses internet kabel memadukan ketiganya: FDM untuk kanal frekuensi, TDM MAP frame untuk jatah minislot, dan random access binary backoff untuk meminta jatah slot.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Jenis Tautan &amp; Masalah Collision:</strong> Berbeda dari tautan <em>point-to-point</em> (PPP, switch-host), tautan <strong>broadcast</strong> (Ethernet koaksial lama, WiFi 802.11, seluler, satelit) dipakai bersama sehingga dua pengiriman serentak menimbulkan tabrakan (<em>collision</em>).</li>
    <li><strong>Kelas 1: Channel Partitioning (TDMA &amp; FDMA):</strong> Membagi waktu menjadi slot tetap (TDMA) atau spektrum menjadi pita frekuensi tetap (FDMA). Adil dan bebas tabrakan saat sibuk, tetapi boros saat beban rendah karena satu simpul aktif hanya mendapat $1/N$ kapasitas.</li>
    <li><strong>Kelas 3: Taking Turns (Polling &amp; Token Passing):</strong> <em>Polling</em> (pengendali pusat memanggil klien seperti Bluetooth, berisiko latensi polling &amp; titik gagal tunggal) dan <em>Token Passing</em> (mengedarkan token izin kirim seperti Token Ring/FDDI, berisiko token hilang &amp; overhead).</li>
    <li><strong>Kelas 2: Random Access (Slotted ALOHA):</strong> Simpul langsung mengirim pada laju penuh $R$ di awal slot tersinkronisasi; jika bertabrakan, ulangi di slot berikut dengan probabilitas $p$.</li>
  </ul>
  <div class="formula-box">
    <div class="formula-label">Rumus 13.1: Efisiensi Maksimum Slotted ALOHA &amp; Pure ALOHA</div>
    <div class="formula-math">$$E(p) = N \\cdot p \\cdot (1 - p)^{N - 1}, \\qquad \\lim_{N \\to \\infty} E(p^*) = \\frac{1}{e} \\approx 0{,}37 \\quad \\left(\\text{Pure ALOHA: } \\frac{1}{2e} \\approx 0{,}18\\right)$$</div>
    <p class="formula-legend">(di mana $N$ adalah jumlah simpul aktif yang selalu siap mengirim, $p$ adalah probabilitas transmisi per slot, $E(p)$ adalah peluang tepat satu simpul sukses mengirim di satu slot, $p^* = 1/N$ adalah probabilitas optimal, dan $e \\approx 2{,}71828$ adalah bilangan Euler).</p>
  </div>
  <ul>
    <li><strong>Ethernet CSMA/CD vs WiFi CSMA/CA:</strong> Pada CSMA biasa, tabrakan tetap terjadi karena <strong>propagation delay</strong> (sinyal pengirim A belum sampai ke D saat D mendengar kabel sepi). Ethernet kabel memakai <strong>CSMA/CD</strong> karena tegangan kabel saat tabrakan mudah dideteksi, sedangkan WiFi memakai <strong>CSMA/CA</strong> (Collision Avoidance) karena sinyal kirim lokal terlalu kuat menenggelamkan sinyal lemah dari jauh.</li>
    <li><strong>4 Tahap Algoritma Ethernet CSMA/CD:</strong>
      <ol>
        <li><strong>Carrier Sense:</strong> Dengarkan kabel; jika sepi (<em>idle</em>) langsung kirim, jika sibuk tunggu hingga sepi.</li>
        <li><strong>Transmit &amp; Collision Detection:</strong> Terus dengarkan kabel sambil mengirim; selesai tanpa tabrakan berarti sukses.</li>
        <li><strong>Abort &amp; Jamming Signal:</strong> Hentikan transmisi seketika bila terjadi tabrakan dan pancarkan <strong>Jamming Signal 48-bit</strong> ke seluruh LAN.</li>
        <li><strong>Binary Exponential Backoff:</strong> Pada tabrakan ke-$n$, pilih angka acak $K$ dan tunggu selama $T_{\\text{wait}}$ sebelum mengulang langkah 1.</li>
      </ol>
    </li>
  </ul>
  <div class="formula-box">
    <div class="formula-label">Rumus 13.2: Waktu Tunda Binary Exponential Backoff CSMA/CD</div>
    <div class="formula-math">$$T_{\\text{wait}} = K \\times 512\\text{ bit time}, \\qquad K \\in \\{0, 1, 2, \\dots, 2^k - 1\\}, \\qquad k = \\min(n, 10)$$</div>
    <p class="formula-legend">(di mana $T_{\\text{wait}}$ adalah waktu tunggu sebelum mencoba mendengar saluran lagi, $512\\text{ bit time}$ adalah durasi satu <em>slot time</em> Ethernet standar, $K$ adalah bilangan acak dari himpunan kandidat, $n$ adalah banyaknya tabrakan berturut-turut pada <em>frame</em> yang sama, dan $k$ adalah eksponen batas maksimal $10$).</p>
  </div>
  <ul>
    <li><strong>Sintesis DOCSIS (Internet Kabel):</strong> Memadukan <strong>FDM</strong> (kanal frekuensi <em>downstream</em>/<em>upstream</em>), <strong>TDM</strong> (<em>MAP frame</em> dari CMTS menjadwalkan <em>minislots</em>), dan <strong>Random Access</strong> (<em>binary backoff</em> di <em>contention minislots</em> untuk meminta slot).</li>
  </ul>
</div>
`
      },
      {
        id: 'm13-3',
        title: '13.3 Alamat MAC 48-Bit, ARP vs DNS, & Pelacakan Cold-Start Lintas Subnet',
        summary: 'Alamat MAC bersifat datar (48-bit heksadesimal permanen di NIC) untuk pengiriman lokal satu subnet lewat ARP broadcast, berbeda dari IP hierarkis dan DNS global. Pada skenario cold-start dua subnet, terjadi tepat 4 pesan ARP (2 di Subnet 1 untuk gateway eth0, 2 di Subnet 2 untuk Host B) dan header IP tetap utuh sementara header MAC berganti di Router R.',
        figures: [
          {
            file: 'p13-s37-arp-query.png',
            title: 'Slide PPT 13.37: ARP Broadcast Request di Dalam Satu Subnet Lokal',
            alt: 'Diagram ARP table kosong pada A yang mengirim Ethernet broadcast frame FF-FF-FF-FF-FF-FF menanyakan pemilik IP 137.196.7.14',
            caption: 'Pesan ARP Request dikirim menggunakan alamat MAC tujuan broadcast FF-FF-FF-FF-FF-FF sehingga semua node di LAN tersebut menerimanya, tetapi hanya pemilik IP target yang membalas secara unicast.'
          },
          {
            file: 'p13-s43-cross-subnet.png',
            title: 'Slide PPT 13.43: Perubahan Alamat MAC vs Kekekalan Alamat IP Lintas Router',
            alt: 'Diagram paket dari Host A (111.111.111.111) lewat Router R menuju Host B (222.222.222.222) menunjukkan perubahan MAC sumber/tujuan di setiap segmen sementara IP sumber/tujuan tetap',
            caption: 'Kunci menjawab Soal Kuis 7 dan 12: IP sumber dan IP tujuan tidak pernah berubah saat melewati router murni, sedangkan MAC sumber dan MAC tujuan diganti baru di setiap segmen subnet.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Alamat MAC 48-Bit vs Alamat IP:</strong> MAC (6 byte hex, misal <code>1A-2F-BB-76-09-AD</code>) bersifat <strong>datar (flat)</strong> dan permanen di NIC layaknya nomor KTP/NIK, sedangkan IP bersifat <strong>hierarkis</strong> dan berubah mengikuti lokasi subnet layaknya alamat pos.</li>
    <li><strong>ARP (Address Resolution Protocol) vs DNS (Soal Kuis 16 &amp; 17):</strong>
      <ul>
        <li><strong>ARP (Layer 2/Lokal):</strong> Menerjemahkan IP ke MAC dan menyimpan entri <code>&lt;IP; MAC; TTL&gt;</code> (~20 menit) di <em>ARP Cache</em>. Bekerja lewat <em>broadcast</em> lokal dan <strong>tidak pernah diteruskan melewati router</strong> agar tidak memicu <em>broadcast storm</em> global.</li>
        <li><strong>DNS (Layer 7/Global):</strong> Bersifat skalabel global berkat hierarki server terdistribusi dan komunikasi <strong>unicast</strong> berbasis IP tanpa bergantung pada <em>broadcast</em>.</li>
      </ul>
    </li>
    <li><strong>Alur Lengkap Cold-Start 2 Subnet (<code>Host A -&gt; Switch S1 -&gt; Router R -&gt; Switch S2 -&gt; Host B</code>, Soal Kuis 2, 3, 7, 8, 12, 13):</strong>
      <ol>
        <li><strong>Cek Subnet di Host A:</strong> Host A (<code>192.168.1.10/24</code>, MAC <code>AA-AA...</code>) melihat Host B (<code>192.168.2.20/24</code>, MAC <code>BB-BB...</code>) berbeda subnet, sehingga target pengiriman tahap 1 adalah <em>default gateway</em> <code>eth0</code> Router R (<code>192.168.1.1</code>).</li>
        <li><strong>ARP Request #1 &amp; Learning+Flooding S1:</strong> A mengirim ARP Request broadcast (<code>Dst MAC = FF-FF-FF-FF-FF-FF</code>) menanyakan pemilik <code>192.168.1.1</code>. Switch S1 mencatat <code>AA-AA... : Port 1</code> (<em>learning</em>) lalu mem-<em>flooding</em> ke Port 2 (berhenti di R).</li>
        <li><strong>ARP Reply #1 &amp; Learning+Filtering S1:</strong> Router R (<code>eth0</code>, MAC <code>11-11...</code>) membalas secara <strong>unicast</strong> ke <code>AA-AA...</code>. Switch S1 mencatat <code>11-11... : Port 2</code> lalu melakukan <strong>filtering &amp; selective forwarding</strong> hanya ke Port 1.</li>
        <li><strong>Datagram IP di Subnet 1:</strong> A mengirim frame (<code>Src IP = 192.168.1.10</code>, <code>Dst IP = 192.168.2.20</code>, <code>Src MAC = AA-AA...</code>, <code>Dst MAC = 11-11...</code>) melewati S1 ke Router R.</li>
        <li><strong>Pemrosesan di Router R:</strong> R membuka frame L2, mengurangi <code>TTL</code> sebesar 1, menghitung ulang <code>Header Checksum</code> IPv4, menjalankan lookup LPM ke <code>eth1</code> (<code>192.168.2.1</code>, MAC <code>22-22...</code>). <strong>IP sumber dan tujuan tetap utuh</strong>.</li>
        <li><strong>ARP Request #2 &amp; Reply #2 di Subnet 2:</strong> <code>eth1</code> mengirim ARP Request broadcast menanyakan <code>192.168.2.20</code> lewat Port 2 S2 (S2 mencatat <code>22-22... : Port 2</code>, flooding ke Port 1). Host B membalas ARP Reply unicast (S2 mencatat <code>BB-BB... : Port 1</code>, selective forward ke Port 2). <strong>Total = 4 pesan ARP</strong> (2 di Subnet 1 + 2 di Subnet 2).</li>
        <li><strong>Pengiriman Final &amp; Tabel Akhir:</strong> R mengirim frame baru (<code>Src MAC = 22-22...</code>, <code>Dst MAC = BB-BB...</code>). Tanpa trafik balasan, isi akhir Switch Table adalah S1: <code>(AA-AA...: Port 1, 11-11...: Port 2)</code> dan S2: <code>(22-22...: Port 2, BB-BB...: Port 1)</code>.</li>
      </ol>
    </li>
  </ul>
  <div class="callout-box">
    <span class="callout-title">Mekanisme Resolusi Alamat ARP (Alur Lokal Satu Subnet)</span>
    <p>(1) Host A mengirim ARP Request dengan <strong>Destination MAC = Broadcast (<span class="mono">FF:FF:FF:FF:FF:FF</span>)</strong> menanyakan pemilik IP B, (2) hanya Host B yang membalas <strong>ARP Reply Unicast</strong> ke MAC A, dan (3) Host A menyimpan pasangan <span class="mono">[IP B -&gt; MAC B]</span> di <em>ARP Cache Table</em> selama TTL (~20 menit).</p>
  </div>
</div>
<div id="sim-cross-mount"></div>
`
      },
      {
        id: 'm13-4',
        title: '13.4 Ethernet (IEEE 802.3), Self-Learning Switch, & Switch vs Router',
        summary: 'Switched Ethernet modern membuat tiap kabel ke port switch bebas tabrakan dan full-duplex. Switch belajar secara otomatis (plug-and-play) lewat mekanisme Learning, Filtering, Forwarding, dan Flooding berdasarkan alamat MAC Layer 2.',
        figures: [
          {
            file: 'p13-s49-ethernet-frame.png',
            title: 'Slide PPT 13.49: Struktur Frame Ethernet (IEEE 802.3)',
            alt: 'Layout frame Ethernet: Preamble 8 byte, Dest MAC 6 byte, Src MAC 6 byte, Type 2 byte, Data Payload, dan CRC 4 byte',
            caption: 'Preamble (7 byte 10101010 + 1 byte 10101011) menyelaraskan clock pengirim-penerima, bidang Type menunjuk protokol Layer 3 di atasnya, dan CRC mendeteksi bit rusak.'
          },
          {
            file: 'p13-s60-switch-learning.png',
            title: 'Slide PPT 13.60: Contoh Cara Kerja Self-Learning, Flooding, & Filtering Switch',
            alt: 'Switch 6 port mencatat lokasi pengirim A di port 1, melakukan flooding saat tujuan A aksen belum diketahui, lalu mengirim selektif saat A aksen membalas',
            caption: 'Switch tidak perlu dikonfigurasi manual: ia belajar alamat pengirim setiap ada frame masuk dan hanya melakukan flooding jika lokasi MAC tujuan belum ada di Switch Table.'
          },
          {
            file: 'p13-s65-switch-vs-router.png',
            title: 'Slide PPT 13.65: Perbandingan Arsitektural Switch (Layer 2) vs Router (Layer 3)',
            alt: 'Diagram tumpukan protokol menunjukkan Switch memeriksa hingga Layer 2 MAC sedangkan Router memeriksa hingga Layer 3 Network IP',
            caption: 'Keduanya merupakan perangkat store-and-forward, namun Switch menyusun tabel dari self-learning MAC sementara Router menyusun tabel lewat algoritma routing dan alamat IP.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Switched Ethernet Modern:</strong> Setiap <em>host</em> terhubung ke port switch terdedikasi dengan kemampuan <em>buffering</em>, menjadikan tiap kabel <em>collision domain</em> tersendiri yang bekerja <strong>full-duplex</strong> bebas tabrakan (contoh media fisik: <code>1000BASE-T</code>, <code>1000BASE-SX</code>, <code>1000BASE-LX</code>, <code>1000BASE-CX</code>).</li>
    <li><strong>Struktur &amp; Sifat Frame Ethernet:</strong>
      <ul>
        <li><strong>Preamble (8 byte):</strong> 7 byte pola <code>10101010</code> + 1 byte <code>10101011</code> untuk sinkronisasi jam.</li>
        <li><strong>Dest MAC (6 byte) &amp; Src MAC (6 byte)</strong> + <strong>Type (2 byte)</strong> penunjuk protokol atas (<code>IPv4 = 0x0800</code>, <code>ARP = 0x0806</code>) + <strong>Payload (46-1500 byte)</strong> + <strong>CRC (4 byte)</strong>.</li>
        <li>Bersifat <strong>connectionless</strong> (tanpa handshake NIC) dan <strong>unreliable</strong> (frame cacat CRC langsung dibuang tanpa ACK/NAK; pemulihan diserahkan ke TCP).</li>
      </ul>
    </li>
    <li><strong>Algoritma Self-Learning Switch (Plug-and-Play, berlaku juga pada rangkaian switch hierarkis):</strong>
      <ol>
        <li><strong>Learning:</strong> Catat pasangan <code>(MAC Asal A, Port Masuk X, TTL)</code> ke dalam <em>Switch Table</em>.</li>
        <li><strong>Lookup Tujuan:</strong> Cari MAC tujuan <code>B</code> di dalam <em>Switch Table</em>.</li>
        <li><strong>Decision (Drop / Forward / Flood):</strong> Drop jika tujuan ada di <code>Port X</code> yang sama; Forward selektif ke <code>Port Y</code> jika ditemukan (<strong>Filtering</strong>); atau sebarkan ke seluruh port selain <code>Port X</code> (<strong>Flooding</strong>) jika belum tercatat atau broadcast.</li>
      </ol>
    </li>
  </ul>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Kondisi Frame yang Tiba</th><th>Logika Tindakan Switch (Filtering &amp; Forwarding)</th><th>Pembaruan Switch Table</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Frame Tiba di Port X dari MAC Sumber A</strong></td><td>Switch mencatat bahwa Host A berada di Port X.</td><td>Tambahkan entri <span class="mono">[MAC A -&gt; Port X]</span> ke Switch Table.</td></tr>
      <tr><td><strong>MAC Tujuan B terdaftar pada Port Y (Y != X)</strong></td><td>Unicast Forwarding: meneruskan frame HANYA ke Port Y.</td><td>Port lain tidak terganggu trafik frame ini.</td></tr>
      <tr><td><strong>MAC Tujuan B belum terdaftar (atau Broadcast)</strong></td><td>Flooding: meneruskan salinan frame ke SELURUH port kecuali Port X.</td><td>Tabel terisi otomatis begitu Host B mengirim frame balasan.</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm13-5',
        title: '13.5 Virtual LANs (VLAN 802.1Q) & EVPN / VXLAN',
        summary: 'VLAN memecah satu switch fisik menjadi beberapa broadcast domain virtual yang terisolasi untuk alasan efisiensi, keamanan, dan fleksibilitas administrasi. Lintas banyak switch digunakan trunk port dengan tagging IEEE 802.1Q (TPID 0x8100), sementara VXLAN memperluas Layer 2 melampaui jaringan IP.',
        figures: [
          {
            file: 'p13-s72-8021q-vlan.png',
            title: 'Slide PPT 13.72: Perbandingan Frame 802.1 Standar vs Frame Tagged IEEE 802.1Q',
            alt: 'Diagram sisipan header 4 byte 802.1Q berisi TPID 81-00 dan Tag Control Information (12-bit VLAN ID + 3-bit priority) disertai penghitungan ulang CRC',
            caption: 'Saat melewati trunk port antar-switch, frame Ethernet standar disisipi 4 byte tag VLAN 802.1Q dan nilai CRC-nya wajib dihitung ulang.'
          },
          {
            file: 'p13-s74-vxlan.png',
            title: 'Slide PPT 13.74: Peregangan Layer 2 Antar-Datacenter via VXLAN Tunneling',
            alt: 'Diagram VXLAN yang membungkus frame Ethernet dari Host A di dalam segmen UDP dan datagram IP antara dua VTEP melintasi Internet',
            caption: 'EVPN/VXLAN membungkus frame Layer 2 di dalam paket UDP/IP sehingga switch di dua kota berbeda (misalnya Sunnyvale dan Bangalore) tampak berada dalam satu LAN virtual yang sama.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Masalah Single Broadcast Domain:</strong> Switch biasa tanpa sekat membuat seluruh gedung berbagi satu domain siaran ARP/DHCP (boros bandwidth, rawan privasi) serta menyulitkan perpindahan ruangan staf lintas gedung.</li>
    <li><strong>Virtual LAN (VLAN):</strong> Mengonfigurasi satu switch fisik menjadi beberapa switch virtual terisolasi (misal <em>Port-based VLAN</em> atau <em>MAC-based VLAN</em>: Port 1-8 untuk VLAN EE, Port 9-15 untuk VLAN CS). Komunikasi antar-VLAN <strong>wajib melewati Router Layer 3</strong> (atau <em>Layer-3 Switch</em>).</li>
    <li><strong>Trunk Port &amp; Tagging IEEE 802.1Q (Lintas Switch):</strong>
      <ul>
        <li>Switch terhubung melalui <strong>Trunk Port</strong> khusus dan menyisipkan header tambahan <strong>4 byte</strong> antara <em>Source MAC</em> dan <em>Type</em>.</li>
        <li>Berisi 2 byte <strong>TPID</strong> bernilai tetap <code>81-00</code> dan 2 byte <strong>TCI</strong> (<strong>12-bit VLAN ID</strong> + <strong>3-bit Priority</strong>), disertai <strong>penghitungan ulang CRC</strong> (tag dilepas lagi sebelum masuk port akses).</li>
      </ul>
    </li>
    <li><strong>EVPN / VXLAN (RFC 7348):</strong> Titik ujung terowongan (<strong>VTEP</strong>) membungkus seluruh <em>frame</em> Ethernet Layer 2 di dalam segmen UDP dan datagram IP sehingga LAN virtual dapat membentang antar-pusat data lintas kota.</li>
  </ul>
  <div class="warning-box-red">
    <strong>Peringatan Prioritas UAS: Data Center Networking</strong>
    Topik <strong>Data Center Networking</strong> (termasuk detail VXLAN antar-datacenter) kemungkinan besar <strong>tidak muncul</strong> di ujian. Fokuskan belajar ke <strong>VLAN 802.1Q (Trunk Port, TPID 0x8100, TCI, &amp; hitung ulang CRC)</strong>.
  </div>
</div>
`
      },
      {
        id: 'm13-6',
        title: '13.6 Link Virtualization: MPLS (Multiprotocol Label Switching)',
        summary: 'MPLS menyisipkan shim header 4 byte berisi label tetap 20-bit di antara header Ethernet dan IP agar Label Switched Router dapat meneruskan paket super cepat via pencocokan label tanpa LPM IP, sekaligus mendukung Traffic Engineering dan Fast Reroute.',
        figures: [
          {
            file: 'p13-s76-mpls-header.png',
            title: 'Slide PPT 13.76: Posisi & Bidang Shim Header MPLS (Layer 2.5)',
            alt: 'Diagram letak header MPLS 4 byte (20-bit label, 3-bit Exp, 1-bit S, 8-bit TTL) disisipkan di antara header Ethernet dan header IP',
            caption: 'Header MPLS disisipkan di antara header Link Layer dan IP Layer; Label Switched Router cukup membaca label 20-bit berpanjang tetap ini tanpa menyentuh header IP.'
          },
          {
            file: 'p13-s81-mpls-tables.png',
            title: 'Slide PPT 13.81: Cara Kerja Tabel Forwarding Label-Swapping pada Router MPLS',
            alt: 'Contoh jaringan R1 sampai R6 dengan tabel MPLS di tiap router berisi kolom in-label, out-label, dest, dan out-interface',
            caption: 'Di tiap lompatan, router mencocokkan label masuk (in-label), menukarnya dengan label baru (out-label), dan melempar ke interface keluar yang ditentukan.'
          }
        ],
        html: `
<div class="prose-block">
  <ul>
    <li><strong>Konsep MPLS (Layer 2.5):</strong> Menghindari pencarian LPM alamat IP 32/128-bit yang kompleks di inti ISP dengan menyisipkan <em>shim header</em> <strong>4 byte</strong> di antara <em>header</em> Ethernet dan <em>header</em> IP.</li>
    <li><strong>4 Bidang Shim Header MPLS (4 Byte):</strong> <strong>20-bit Label</strong> (pengenal pencocokan tabel berpanjang tetap), <strong>3-bit Exp</strong> (kelas prioritas QoS), <strong>1-bit S</strong> (<em>Bottom of Stack</em>), dan <strong>8-bit TTL</strong> (mencegah loop).</li>
    <li><strong>Label-Swapping di LSR (Label-Switched Router):</strong> LSR membaca <em>in-label</em> di <strong>MPLS Forwarding Table</strong>, menukarnya dengan <em>out-label</em> baru, lalu mengirimkannya ke interface keluar yang ditentukan.</li>
    <li><strong>Traffic Engineering &amp; Fast Reroute:</strong>
      <ul>
        <li>Memungkinkan pemisahan dua aliran menuju tujuan yang sama (misal trafik dari R5 dan R6 lewat R4 menuju A) melalui jalur fisik berbeda berdasarkan kombinasi sumber+tujuan.</li>
        <li>Mendukung jalur cadangan terhitung sebelumnya (<em>pre-computed backup paths</em>) saat link putus.</li>
        <li>Didukung perluasan flooding OSPF/IS-IS (membawa info sisa bandwidth) dan protokol pensinyalan <strong>RSVP-TE</strong> untuk memasang entri label di router hilir.</li>
      </ul>
    </li>
  </ul>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 13</p>
  <p>Kuasai CSMA/CD (Jamming 48-bit + Backoff $K \\times 512$ bit time), efisiensi Slotted ALOHA ($1/e \\approx 37\\%$), pelacakan ARP &amp; Self-Learning Switch lintas 2 subnet dari cold start (4 pesan ARP, IP tetap, MAC berganti tiap hop), tagging VLAN 802.1Q (TPID <code>0x8100</code> + hitung ulang CRC), dan MPLS label-swapping.</p>
</div>
`
      }
    ]
  }
];
