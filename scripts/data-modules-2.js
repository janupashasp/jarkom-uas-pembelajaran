// Konten Lengkap Modul 11, Modul 12, dan Modul 13 (100% Cakupan PPT + Modul Ringkasan)
window.JARKOM_MODULES_2 = [
  {
    id: 'm11',
    code: 'MODUL 11',
    title: 'Inter and Intra AS Routing: OSPF Hierarkis & Protokol BGP',
    duration: '35 menit',
    quizRefs: ['Soal 5', 'Soal 6', 'Soal 10', 'Soal 11'],
    metrics: [
      { label: 'OSPF Protocol', value: 'Intra-AS', desc: 'Link-State Dijkstra dalam 1 AS' },
      { label: 'BGP Protocol', value: 'Inter-AS', desc: 'Path-Vector antar ISP Global' },
      { label: 'Loop Prevention', value: 'AS-PATH', desc: 'Daftar AS yang dilewati' },
      { label: 'Routing Efficiency', value: 'Hot Potato', desc: 'Pilih Gateway Keluar Terdekat' }
    ],
    intro: 'Algoritma Dijkstra dan Bellman-Ford di Modul 10 masih menganggap seluruh router di dunia rata dan seragam. Nyatanya Internet punya miliaran tujuan dan dikelola ribuan perusahaan ISP yang saling bersaing secara bisnis. Modul 11 membedah pembagian Internet menjadi Autonomous System (AS), cara kerja OSPF di dalam satu AS, hingga aturan seleksi rute dan kebijakan bisnis BGP antar-AS.',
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
  <p>Mengapa kita tidak menjalankan algoritma Dijkstra saja secara datar di seluruh router di Bumi? Ada dua kendala besar yang membuat pendekatan datar (<em>flat routing</em>) mustahil diterapkan. Pertama adalah masalah <strong>Skala (Scale)</strong>: dengan miliaran alamat tujuan di Internet, tabel routing akan meledak melampaui memori router dan pertukaran pesan pembaruan antar-router akan membanjiri seluruh kapasitas kabel. Kedua adalah masalah <strong>Otonomi Administratif (Administrative Autonomy)</strong>: Internet adalah "jaringan dari jaringan" yang dimiliki ribuan perusahaan, kampus, dan ISP independen; setiap pengelola ingin bebas memilih protokol internalnya dan menyembunyikan struktur jaringannya dari pihak luar.</p>
  <p>Solusinya adalah mengelompokkan router ke dalam kawasan administratif independen bernama <strong>Autonomous System (AS)</strong> atau <em>domain</em>. Dari pemisahan ini lahir dua tingkatan perutean. <strong>Intra-AS Routing (Interior Gateway Protocol / IGP)</strong> mengatur rute di antara router-router di dalam satu AS yang sama; seluruh router di satu AS wajib menjalankan protokol intra-AS yang seragam dengan fokus utama pada kecepatan dan kinerja. Sementara itu, <strong>Inter-AS Routing (Exterior Gateway Protocol / EGP)</strong> mengatur rute antar-AS melalui <strong>gateway router</strong> (router di tepi AS yang memiliki sambungan fisik ke router milik AS tetangga) dengan fokus utama pada kebijakan bisnis (<em>policy</em>).</p>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Kategori Routing</th><th>Ruang Lingkup</th><th>Fokus Utama</th><th>Protokol Standar</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Intra-AS Routing (Intra-Domain)</strong></td><td>Routing di dalam satu domain administratif tunggal.</td><td>Performa tinggi, latensi terendah, penggunaan bandwidth optimal.</td><td>OSPF, RIP, EIGRP, IS-IS</td></tr>
      <tr><td><strong>Inter-AS Routing (Inter-Domain)</strong></td><td>Routing antar domain administratif ISP yang berbeda secara global.</td><td>Kebijakan bisnis (Policy-Based), kedaulatan politik, skalabilitas.</td><td>BGP (Border Gateway Protocol v4)</td></tr>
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
  <p>Tiga protokol intra-AS yang paling terkenal dalam sejarah Internet adalah <strong>RIP (RFC 1723)</strong> yang berbasis Distance-Vector klasik (bertukar vektor setiap 30 detik), <strong>EIGRP (RFC 7868)</strong> yang juga berbasis Distance-Vector (dahulu milik eksklusif Cisco sebelum dibuka pada 2013), serta <strong>OSPF (Open Shortest Path First, RFC 2328)</strong> beserta saudaranya <strong>IS-IS</strong> (standar ISO) yang menggunakan algoritma Link-State.</p>
  <p>Sesuai namanya, OSPF bersifat terbuka (<em>open</em>) dan mengirimkan pesan <em>Link-State Advertisement (LSA)</em> langsung di atas datagram IP menggunakan <strong>nomor protokol IP 89</strong> (tanpa melewati TCP maupun UDP). Setiap router membanjiri seluruh AS dengan LSA sehingga memegang peta lengkap dan menjalankan Dijkstra untuk membangun tabel penerusan. Operator bebas mengatur bobot biaya tautan berdasarkan <em>bandwidth</em> atau <em>delay</em>, mengaktifkan penyeimbangan beban pada beberapa jalur berbiaya sama (<strong>Equal-Cost Multi-Path / ECMP</strong>), serta menjaga keamanan menggunakan autentikasi seluruh pesan OSPF agar tidak disusupi paket palsu.</p>
  <p>Untuk organisasi atau ISP yang sangat besar, menyiarkan LSA ke ribuan router sekaligus tetap memberatkan jaringan. Oleh karena itu diterapkan <strong>Hierarchical OSPF</strong> dua tingkat yang memisahkan <strong>Local Areas</strong> (area cabang yang mengisolasi penyebaran LSA hanya di dalam area lokal masing-masing) dan satu <strong>Backbone Area (Area 0)</strong> sebagai tulang punggung utama penghubung antar-area. Di dalamnya terdapat empat peran router: <em>Internal/Local Routers</em> yang menghitung rute di dalam areanya saja, <strong>Area Border Routers (ABR)</strong> yang berdiri di perbatasan untuk meringkas jarak tujuan areanya lalu mengiklankannya ke Backbone Area 0, <em>Backbone Routers</em> yang menjalankan OSPF terbatas di Area 0, dan <strong>AS Boundary Routers (ASBR)</strong> di tepi AS yang menghubungkan domain OSPF ke domain luar (BGP).</p>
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
  <p>Jika OSPF mengurus jalanan di dalam satu kota, maka <strong>BGP (Border Gateway Protocol)</strong> adalah sistem jalan tol antar-negara yang sering dijuluki sebagai <em>"perekat Internet"</em>. BGP menggunakan algoritma <strong>Path Vector</strong> dan berjalan melalui koneksi <strong>TCP port 179</strong> yang bersifat semi-permanen untuk bertukar pesan pengiklanan keterjangkauan prefiks subnet (<em>"Aku di sini, aku bisa menjangkau prefiks ini lewat jalur AS sekian"</em>).</p>
  <p>Di dalam arsitektur BGP terdapat dua jenis sesi yang wajib dibedakan fungsinya. <strong>eBGP (External BGP)</strong> adalah sesi pertukaran informasi keterjangkauan prefiks secara langsung antara dua router <em>gateway</em> milik dua AS yang berbeda. Setelah sebuah <em>gateway</em> menerima rute eksternal lewat eBGP dan menerimanya berdasarkan kebijakan, informasi tersebut harus disebarkan ke seluruh router internal di dalam AS-nya sendiri melalui sesi logis <strong>iBGP (Internal BGP)</strong>. Oleh karena itu, setiap router <em>gateway</em> menjalankan eBGP sekaligus iBGP. Dalam standar RFC 4271, komunikasi antar-peer BGP di atas koneksi TCP memakai empat jenis pesan baku: <strong>OPEN</strong> (membuka koneksi TCP ke <em>peer</em> dan mengautentikasi identitas BGP), <strong>UPDATE</strong> (mengiklankan jalur rute baru atau menarik kembali/<em>withdraw</em> rute lama yang tidak lagi berlaku), <strong>KEEPALIVE</strong> (menjaga sesi tetap hidup saat tidak ada pembaruan sekaligus mengonfirmasi pesan OPEN), dan <strong>NOTIFICATION</strong> (melaporkan galat pada pesan sebelumnya sekaligus menutup koneksi).</p>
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
  <p>Sebuah pesan iklan BGP (<code>UPDATE</code>) tidak hanya berisi prefiks tujuan, tetapi juga ditempeli atribut rute yang menjadi penentu keputusan. Dua atribut inti yang selalu dibawa adalah <strong>AS-PATH</strong> (daftar nomor AS yang telah dilintasi iklan tersebut, misalnya <code>[AS1, AS4, AS3, X]</code>, yang sekaligus dipakai untuk mendeteksi dan mencegah <em>routing loop</em> antar-AS apabila sebuah AS melihat nomornya sendiri sudah ada di daftar) dan <strong>NEXT-HOP</strong> (alamat IP spesifik dari interface router <em>gateway</em> pintu masuk menuju AS berikutnya).</p>
  <p>Bagaimana seorang router internal (misalnya router <code>1d</code>) akhirnya tahu harus melempar paket menuju prefiks eksternal <code>X</code> ke port kabel mana? Di sinilah BGP dan OSPF berkolaborasi. Pertama, lewat iBGP, router <code>1d</code> mendapat informasi bahwa jalur menuju <code>X</code> harus melewati router <em>gateway</em> <code>1c</code> (<code>NEXT-HOP</code>). Kedua, router <code>1d</code> mengecek tabel OSPF internalnya untuk mengetahui port keluar tercepat menuju <code>1c</code> (misalnya <em>interface 1</em>). Terakhir, ia menuliskan entri di <em>forwarding table</em> lokalnya: tujuan <code>X</code> keluar lewat <em>interface 1</em>.</p>
  <p>Apabila sebuah router menerima lebih dari satu iklan rute menuju prefiks tujuan yang sama (seperti skenario Soal Kuis 5 dan 10), router BGP tidak pernah membagi beban secara otomatis atau menebak jarak geografis, melainkan menjalankan <strong>urutan seleksi rute BGP secara bertingkat</strong>:</p>
  <ol>
    <li><strong>LOCAL-PREF (Local Preference) Tertinggi:</strong> Rute dengan nilai atribut <em>local preference</em> paling tinggi selalu menang mutlak karena mencerminkan kebijakan administratif atau kontrak bisnis pemilik jaringan.</li>
    <li><strong>Panjang AS-PATH Terpendek:</strong> Jika nilai <em>LOCAL-PREF</em> seri, router memilih rute yang melintasi jumlah Autonomous System paling sedikit (seperti pada <strong>Soal Kuis 5</strong>: <code>[AS3, X]</code> lewat <code>2c</code> mengalahkan <code>[AS1, AS4, AS3, X]</code> lewat <code>2a</code> walaupun biaya OSPF ke <code>2a</code> lebih murah!).</li>
    <li><strong>NEXT-HOP Terdekat Menurut OSPF (Hot Potato Routing):</strong> Baru ketika <em>LOCAL-PREF</em> dan panjang <em>AS-PATH</em> (serta atribut lain di atasnya seperti ORIGIN dan MED) sama persis, router internal menerapkan <strong>Hot Potato Routing</strong>. Prinsipnya seperti memegang kentang panas: router ingin sesegera mungkin membuang paket keluar dari jaringan AS-nya sendiri lewat <em>gateway</em> dengan biaya OSPF internal paling kecil (misal memilih <code>2a</code> berbiaya <code>180</code> daripada <code>2c</code> berbiaya <code>250</code>), tanpa mempedulikan biaya hop di luar AS-nya.</li>
    <li><strong>Kriteria Tambahan (Tie-Breaker):</strong> Jika masih seri, pemilihan diteruskan ke kriteria penentu akhir seperti BGP Identifier atau alamat IP terendah.</li>
  </ol>
  <div class="callout-box">
    <span class="callout-title">Mekanisme &amp; Prinsip Hot Potato Routing</span>
    <p>Router lokal memilih gateway keluar BGP yang memiliki biaya intra-domain OSPF paling murah dari posisinya, tanpa memedulikan berapa banyak lompatan AS yang harus ditempuh di luar jaringan. Tujuannya adalah melempar paket keluar dari AS lokal secepat mungkin (seperti memegang kentang panas), dan prinsip ini hanya berlaku ketika atribut di atasnya (LOCAL-PREF dan panjang AS-PATH) bernilai sama.</p>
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
  <p>Di dunia nyata, koneksi BGP bukan sekadar masalah kabel tersambung, melainkan masalah uang dan kontrak bisnis. Sebuah ISP memperoleh pendapatan dari para pelanggannya (<em>customer networks</em>), sementara hubungan dengan ISP lain yang setara (<em>peering</em>) umumnya dilakukan secara timbal balik tanpa biaya transit untuk saling mengakses pelanggan masing-masing. Oleh sebab itu, berlaku aturan emas kebijakan ekonomi BGP: sebuah ISP hanya bersedia menyalurkan lalu lintas dari atau menuju jaringan pelanggannya, dan <strong>tidak mau menjadi jaringan transit gratis</strong> bagi lalu lintas antara dua <em>peer</em> maupun dua <em>provider</em>.</p>
  <p>Bagaimana aturan bisnis ini ditegakkan secara teknis di router? Melalui konfigurasi <strong>Import Policy</strong> dan <strong>Export Policy</strong> pada sesi eBGP di router <em>gateway</em>. Seperti pada kasus ISP <code>A, B, C</code> di Slide 11.21 (dan skenario <strong>Soal Kuis 6 &amp; 11</strong> antara AS1, AS2, AS3), saat gateway AS2 menerima rute <code>[AS3, X]</code> dari <em>peer</em>-nya AS3, AS2 boleh mengimpor rute itu untuk kebutuhan internal dan pelanggannya, tetapi pada <strong>export policy</strong> menuju <em>peer</em> lain (AS1), AS2 hanya mengizinkan ekspor rute internal AS2 sendiri serta rute milik para <em>customer</em>-nya sambil memblokir rute yang dipelajari dari sesama <em>peer</em>. Pola yang sama berlaku bagi pelanggan <em>dual-homed</em> (<code>x</code> yang terhubung ke dua penyedia <code>B</code> dan <code>C</code> pada Slide 11.22): agar <code>x</code> tidak dipakai sebagai jembatan transit antara pelanggan <code>B</code> dan <code>C</code>, <code>x</code> cukup menahan iklan rute milik <code>C</code> agar tidak dikirim ke <code>B</code>.</p>
  <p>Sebagai penutup modul ini, ingatlah tiga alasan mendasar mengapa protokol Intra-AS dan Inter-AS sengaja dibedakan: dari sisi <strong>Policy</strong> (kebijakan), perutean antar-AS amat ketat mengendalikan siapa yang boleh lewat, sedangkan di dalam satu AS pemiliknya tunggal sehingga kebijakan bukan masalah utama; dari sisi <strong>Scale</strong>, pemisahan hierarkis menekan ukuran tabel dan pesan pembaruan; dan dari sisi <strong>Performance</strong>, protokol intra-AS bebas mengoptimalkan kecepatan jalur terpendek, sedangkan protokol inter-AS sering mengorbankan jarak terpendek demi tunduk pada kebijakan bisnis.</p>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 11</p>
  <p>Hafal mati urutan seleksi rute BGP: 1) LOCAL-PREF tertinggi, 2) AS-PATH terpendek, 3) Hot Potato Routing (biaya OSPF ke NEXT-HOP terkecil), 4) BGP ID terendah. Pahami juga kolaborasi iBGP+OSPF serta cara export policy menolak ekspor rute peer-ke-peer.</p>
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
    metrics: [
      { label: 'SDN Architecture', value: 'Centralized', desc: 'Pemisahan Logika & Hardware' },
      { label: 'Southbound API', value: 'OpenFlow', desc: 'Match-plus-Action Tables' },
      { label: 'ICMP Error Code', value: 'Type 11 & 3', desc: 'Pondasi Alat Traceroute' },
      { label: 'Modern Config', value: 'NETCONF/YANG', desc: 'Atomic Commits via XML RPC' }
    ],
    intro: 'Sampai Modul 11, kita melihat Control Plane yang tersebar di dalam masing-masing router. Modul 12 membawa kamu ke arsitektur modern Software-Defined Networking (SDN) yang memindahkan otak jaringan ke controller terpusat, lalu mempelajari alat detektif ICMP/Traceroute untuk melacak kerusakan jalur, serta membandingkan protokol pengelola jaringan SNMP dan NETCONF/YANG.',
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
  <p>Selama puluhan tahun, router dan perangkat <em>middlebox</em> Internet dibuat seperti komputer <em>mainframe</em> kuno: perangkat keras <em>switching</em>, sistem operasi tertutup (seperti Cisco IOS), dan implementasi protokol standar (OSPF, BGP) disatukan secara vertikal di dalam kotak yang sama sehingga inovasi lambat dan kesalahan konfigurasi mudah terjadi. Mulai sekitar tahun 2005, lahir gerakan <strong>Software-Defined Networking (SDN)</strong> yang mereplikasi revolusi komputer PC: memisahkan perangkat keras <em>data plane</em> terbuka dari perangkat lunak <em>control plane</em> (sistem operasi jaringan terpusat secara logis) dan aplikasi pengendali jaringan pihak ketiga melalui antarmuka terbuka yang terstandarisasi.</p>
  <p>Mengapa kontrol terpusat SDN begitu dibutuhkan untuk rekayasa lalu lintas (<strong>Traffic Engineering</strong>)? Perhatikan tiga skenario yang membuat protokol routing tradisional seperti OSPF kewalahan pada graf Slide 12.7 sampai 12.9. Pertama, apabila operator ingin mengarahkan lalu lintas dari <code>u</code> ke <code>z</code> melewati jalur atas <code>u-v-w-z</code> alih-alih jalur termurah <code>u-x-y-z</code>, satu-satunya tombol pengatur pada perutean tradisional hanyalah mengubah bobot link, yang berisiko merusak rute terpendek milik router lain. Kedua, apabila operator ingin membagi beban (<em>load balancing</em>) trafik <code>u-to-z</code> sebagian lewat jalur atas dan sebagian lewat jalur bawah yang total biayanya tidak sama, algoritma rute terpendek tradisional tidak sanggup melakukannya. Ketiga, apabila router <code>w</code> ingin merutekan paket berwarna biru (dari sumber A) dan paket berwarna merah (dari sumber B) yang sama-sama menuju <code>z</code> melalui dua jalur berbeda, penerusan berbasis IP tujuan tradisional mustahil membedakannya. Dengan <em>generalized forwarding</em> dan SDN, ketiga skenario tersebut dapat diprogram secara presisi.</p>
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
  <p>Arsitektur SDN dibangun di atas empat pilar: penerusan berbasis aliran umum (<em>generalized flow-based forwarding</em>), pemisahan tegas <em>control plane</em> dan <em>data plane</em>, pemindahan fungsi kontrol ke luar perangkat <em>switch</em>, serta aplikasi kontrol yang dapat diprogram secara bebas. Susunan ini terbagi menjadi tiga lapisan utama yang dijembatani dua antarmuka pemrograman:</p>
  <p>Di lapisan paling bawah berdiri <strong>Data-Plane Switches</strong>, yakni perangkat keras cepat dan sederhana yang mengeksekusi tabel aturan <em>Match+Action</em> di perangkat keras tanpa menjalankan algoritma routing apa pun. Di lapisan tengah duduk <strong>SDN Controller (Network Operating System)</strong> yang diimplementasikan sebagai sistem terdistribusi (demi kinerja, skala, dan toleransi kesalahan) berisi tiga komponen internal: lapisan komunikasi perangkat (<em>OpenFlow/SNMP</em>), lapisan manajemen status jaringan terdistribusi (menyimpan topologi tautan, informasi host, dan statistik), serta lapisan abstraksi ke aplikasi. Controller berkomunikasi dengan switch di bawahnya lewat <strong>Southbound API</strong> (umumnya protokol <strong>OpenFlow</strong> di atas koneksi TCP) dan melayani aplikasi manajemen jaringan di atasnya (seperti aplikasi routing, <em>access control</em>, <em>load balancer</em>, dan <em>firewall</em>) melalui <strong>Northbound API</strong> berbasis REST API maupun spesifikasi tingkat tinggi (<em>Intent</em>).</p>
  <p>Penting untuk membedakan <em>OpenFlow API</em> (format aturan tabel <em>Match+Action</em>) dari <strong>OpenFlow Protocol</strong> (pesan komunikasi antara controller dan switch di atas TCP). Pesan dari controller ke switch (<em>controller-to-switch</em>) mencakup <code>features</code> (memeriksa kapabilitas switch), <code>configure</code> (membaca/mengatur parameter konfigurasi), <code>modify-state</code> (menambah, mengubah, atau menghapus baris <em>flow table</em>), dan <code>packet-out</code> (memerintahkan switch mengeluarkan paket tertentu lewat port spesifik). Sebaliknya, pesan asinkron dari switch ke controller (<em>switch-to-controller</em>) mencakup <code>packet-in</code> (menyerahkan paket yang belum punya aturan di tabel kepada controller), <code>flow-removed</code> (melaporkan penghapusan entri tabel), dan <code>port-status</code> (melaporkan perubahan atau putusnya tautan pada port).</p>
  <p>Ketika sebuah tautan fisik mengalami kerusakan di tengah jaringan SDN (contoh Slide 12.18-12.19 saat link <code>s1-s2</code> putus), pemulihannya berlangsung dalam 6 langkah terkoordinasi:</p>
  <ol>
    <li>Switch <code>s1</code> yang mendeteksi tautan putus segera mengirim pesan OpenFlow <code>port-status</code> ke SDN Controller.</li>
    <li>Controller menerima pesan tersebut dan langsung memperbarui basis data status tautan (<em>link-state info</em>) di memori terdistribusinya.</li>
    <li>Aplikasi algoritma routing Dijkstra yang sebelumnya telah mendaftar untuk menerima notifikasi perubahan status tautan dipanggil oleh controller.</li>
    <li>Aplikasi Dijkstra membaca grafik topologi dan status tautan terbaru di controller, lalu menghitung ulang jalur terpendek.</li>
    <li>Aplikasi routing berinteraksi dengan komponen penyusun <em>flow table</em> di dalam SDN Controller untuk menerjemahkan rute baru menjadi entri tabel aliran.</li>
    <li>Controller mengirimkan pesan OpenFlow <code>modify-state</code> melalui Southbound API untuk memasang aturan tabel baru pada seluruh switch yang terdampak.</li>
  </ol>
  <p>Di dunia nyata, konsep ini terbukti pada pengontrol sumber terbuka <strong>ONOS</strong> (yang terkenal dengan <em>Intent Framework</em> untuk menentukan <em>apa</em> layanan yang diinginkan bukan <em>bagaimana</em> merakit pesannya) serta <strong>Google ORION</strong> yang mengendalikan jaringan pusat data raksasa Jupiter dan jaringan WAN global Google B4 melalui layanan mikro <em>pub-sub</em>. Ke depan, tantangan SDN terus berpusat pada pengerasan ketahanan dan keamanan sistem terdistribusi controller, skalabilitas lintas-AS di Internet publik, serta perannya yang krusial pada jaringan seluler 5G.</p>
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
  <p>Protokol IP didesain ramping dan tidak tahu cara melaporkan kesalahan sendiri. Untuk mengabarkan masalah jaringan kepada pengirim maupun menguji konektivitas (seperti perintah <code>ping</code> dan <code>traceroute</code>), digunakan protokol pembantu bernama <strong>ICMP (Internet Control Message Protocol)</strong>. Meskipun secara logis berada "di atas" IP karena pesan ICMP diangkut sebagai muatan (<em>payload</em>) di dalam datagram IP (dengan nilai kolom <em>Upper-Layer Protocol</em> = <code>1</code>), ICMP adalah bagian integral dari lapisan jaringan. Setiap pesan ICMP membawa bilangan <strong>Type</strong>, <strong>Code</strong>, serta salinan 8 byte pertama dari datagram IP yang memicu kesalahan tersebut agar pengirim tahu paket mana yang bermasalah.</p>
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
  <p>Bagaimana program diagnostik <strong>Traceroute</strong> memetakan daftar seluruh router yang dilewati paket hingga ke komputer tujuan tanpa adanya dukungan khusus di router? Ia memanfaatkan mekanisme pengurangan <strong>TTL</strong> pada datagram IP dan pesan ICMP secara cerdik melalui langkah-langkah berikut:</p>
  <ol>
    <li><strong>Pengiriman Probe Set Pertama (TTL = 1):</strong> Host sumber mengirimkan sekumpulan 3 buah datagram berisi segmen UDP yang sengaja diarahkan ke nomor port tidak aktif (tidak ada aplikasi yang mendengar di tujuan) dengan nilai <code>TTL = 1</code>.</li>
    <li><strong>Kedaluwarsa di Router Pertama:</strong> Begitu tiba di router pertama, router mengurangi TTL menjadi <code>0</code>, membuang paket tersebut, lalu mengirim balasan <strong>ICMP Time Exceeded (Type 11, Code 0)</strong> ke sumber. Dari balasan ini, Traceroute mencatat nama, alamat IP router ke-1, dan waktu tempuh bolak-balik (RTT) ketiga probe.</li>
    <li><strong>Kenaikan TTL Bertahap:</strong> Sumber mengulangi pengiriman 3 probe dengan <code>TTL = 2</code> untuk memancing balasan Type 11 Code 0 dari router ke-2, lalu <code>TTL = 3</code> untuk router ke-3, dan seterusnya hingga paket mencapai lompatan terakhir.</li>
    <li><strong>Kondisi Berhenti di Host Tujuan:</strong> Ketika nilai TTL sudah cukup besar sehingga paket akhirnya menyentuh <em>host</em> tujuan akhir, paket tidak dibuang karena TTL habis. Namun, ketika dibuka di <em>host</em> tujuan, tidak ada aplikasi di port UDP tujuan tersebut sehingga <em>host</em> membalas pesan <strong>ICMP Destination Port Unreachable (Type 3, Code 3)</strong>. Saat menerima pesan inilah program Traceroute tahu ia telah sampai di tujuan dan menghentikan pelacakan.</li>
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
  <p>Mengelola AS berisi ribuan router dan switch menuntut sistem pemantauan serta konfigurasi terkoordinasi yang terdiri atas empat komponen: <strong>Managing Server</strong> (pusat kendali bersama administrator), <strong>Managed Devices</strong> (router/switch yang dikelola), <strong>Network Management Agent</strong> (perangkat lunak agen di tiap perangkat), dan <strong>Data State</strong> (konfigurasi, statistik operasional) yang dipertukarkan melalui protokol manajemen. Di luar cara manual mengetik perintah satu per satu lewat <strong>CLI (SSH)</strong>, terdapat dua standar protokol utama yang wajib kamu bedakan.</p>
  <p>Standar klasik yang amat luas digunakan untuk pemantauan adalah <strong>SNMP (Simple Network Management Protocol)</strong>. Data operasional dan konfigurasi pada setiap perangkat disimpan di dalam basis data terstruktur bernama <strong>MIB (Management Information Base)</strong> yang strukturnya didefinisikan menggunakan bahasa definisi data <strong>SMI (Structure of Management Information)</strong> dan dialamati melalui angka pohon OID (contohnya OID <code>1.3.6.1.2.1.7.1</code> untuk penghitung <code>UDPInDatagrams</code>). SNMP bekerja dalam dua mode: mode <strong>Request/Response</strong> di mana manajer mengirim pesan <code>GetRequest</code>, <code>GetNextRequest</code>, atau <code>GetBulkRequest</code> untuk membaca variabel MIB maupun <code>SetRequest</code> untuk mengubah nilai lalu agen menjawab lewat <code>Response</code> (tipe PDU 0-3), serta mode <strong>Trap</strong> (tipe PDU 4) di mana agen secara spontan mengirim peringatan darurat ke manajer begitu terjadi kejadian luar biasa seperti tautan mati.</p>
  <p>Walaupun bagus untuk memantau statistik, SNMP lemah saat dipakai mengonfigurasi ulang ratusan perangkat secara serentak karena rentan menyebabkan konfigurasi setengah jalan jika satu router gagal merespons. Kelemahan ini dijawab oleh pasangan standar modern <strong>NETCONF &amp; YANG</strong>. <strong>YANG</strong> adalah bahasa pemodelan data terstruktur (mampu mengekspor skema XML/JSON serta memeriksa aturan konsistensi konfigurasi agar tidak cacat logika), sedangkan <strong>NETCONF</strong> adalah protokol transport berbasis <em>Remote Procedure Call (RPC)</em> berformat XML yang dikirimkan di atas transport aman seperti TLS. Siklus sesinya dimulai dari negosiasi kapabilitas <code>&lt;hello&gt;</code>, pertukaran perintah seperti <code>&lt;get-config&gt;</code>, <code>&lt;get&gt;</code>, <code>&lt;edit-config&gt;</code>, <code>&lt;lock&gt;</code>/<code>&lt;unlock&gt;</code>, dan <code>&lt;create-subscription&gt;</code> lewat pasangan <code>&lt;rpc&gt;</code>/<code>&lt;rpc-reply&gt;</code>, hingga penutupan <code>&lt;close-session&gt;</code>. Keunggulan terbesar NETCONF adalah dukungan <strong>Atomic Commit</strong> beserta mekanisme <em>rollback</em> otomatis ke seluruh perangkat: konfigurasi baru hanya diaktifkan jika semua perangkat berhasil menerimanya secara bersih; bila satu saja gagal, seluruh jaringan kembali ke kondisi awal yang aman.</p>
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
    metrics: [
      { label: 'MAC Address', value: '48-Bit Hex', desc: 'Alamat Fisik Unik di NIC' },
      { label: 'Random Access', value: 'CSMA/CD', desc: 'Binary Exponential Backoff' },
      { label: 'IP to MAC Lookup', value: 'ARP Protocol', desc: 'Broadcast Request + Unicast Reply' },
      { label: 'Ethernet Switch', value: 'Self-Learning', desc: 'Matriks L2 Filtering & Forwarding' }
    ],
    intro: 'Modul 13 adalah lumbung nilai terbanyak di bank kuis (8 dari 20 soal berasal langsung dari sini!). Kita turun ke Lapisan Tautan Data (Link Layer) yang memindahkan datagram antar-perangkat bertetangga di satu jaringan lokal: mulai dari cara berbagi kabel/udara tanpa tabrakan (CSMA/CD, ALOHA, DOCSIS), pengalamatan MAC 48-bit & ARP lintas subnet, kerja Self-Learning Switch, hingga VLAN 802.1Q, VXLAN, dan percepatan penerusan label lewat MPLS.',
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
  <p>Jika Network Layer mengurus perjalanan jarak jauh dari ujung ke ujung melintasi benua, maka <strong>Link Layer (Layer 2)</strong> bertanggung jawab memindahkan datagram IP dari satu <em>node</em> (host atau router) ke <em>node</em> berikutnya yang terhubung langsung secara fisik di atas satu tautan (<em>link</em>) dengan membungkusnya ke dalam <strong>frame</strong>. Analogi paling tepat adalah perjalanan seorang turis dari Princeton ke Lausanne: turis adalah datagram IP, agen perjalanan adalah algoritma routing, setiap segmen perjalanan (naik limosin ke bandara JFK, naik pesawat ke Jenewa, lalu naik kereta ke Lausanne) adalah tautan fisik yang berbeda, dan masing-masing moda transportasi (limosin, pesawat, kereta) adalah protokol <em>link layer</em> berbeda yang melayani satu segmen saja.</p>
  <p>Enam layanan yang dapat disediakan oleh Link Layer meliputi: <strong>framing</strong> (membungkus datagram dengan <em>header</em> dan <em>trailer</em> serta menyertakan alamat MAC sumber/tujuan), <strong>link access</strong> (mengatur giliran akses bila memakai media siaran bersama), <strong>reliable delivery between adjacent nodes</strong> (jarang dipakai di kabel tembaga atau serat optik karena tingkat galatnya sangat rendah, namun amat penting di tautan nirkabel seperti WiFi agar bit rusak langsung dikirim ulang di tautan lokal tanpa menunggu TCP mengulang dari ujung ke ujung), <strong>flow control</strong>, <strong>error detection dan error correction</strong> (mendeteksi derau sinyal lewat bit pemeriksa seperti CRC agar <em>frame</em> cacat langsung dibuang, atau memperbaikinya langsung tanpa kirim ulang), serta dukungan komunikasi <strong>half-duplex</strong> (bergantian) maupun <strong>full-duplex</strong> (kirim-terima bersamaan). Seluruh mekanisme <em>link</em> dan <em>physical layer</em> ini diimplementasikan sebagai gabungan perangkat keras, perangkat lunak, dan <em>firmware</em> di dalam keping <strong>NIC (Network Interface Card)</strong> yang tersambung ke bus sistem CPU (seperti PCI).</p>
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
  <p>Tautan lapisan data terdiri atas dua jenis: tautan <em>point-to-point</em> (kabel tunggal antara satu port switch ke satu host, atau protokol PPP) dan tautan <strong>broadcast</strong> (saluran bersama yang digunakan banyak simpul sekaligus, seperti kabel koaksial Ethernet lama, WiFi 802.11, jaringan seluler 4G/5G, atau satelit). Apabila dua simpul memancarkan sinyal pada saat yang sama di atas saluran bersama tersebut, sinyal saling bertumpuk dan rusak membentuk tabrakan (<strong>collision</strong>). Protokol ideal pada saluran berkapasitas $R$ bps menginginkan 1 simpul aktif bisa memakai laju penuh $R$, $M$ simpul aktif rata-rata mendapat $R/M$, bekerja terdesentralisasi penuh tanpa jam terpusat, dan sederhana.</p>
  <p>Protokol akses jamak (<strong>Multiple Access Protocols</strong>) terbagi menjadi tiga kelas besar. Kelas pertama adalah <strong>Channel Partitioning</strong> seperti <strong>TDMA</strong> (membagi waktu menjadi putaran slot tetap; slot milik simpul yang diam terbuang percuma) dan <strong>FDMA</strong> (membagi spektrum menjadi pita frekuensi tetap). Kelas ini sangat adil dan bebas tabrakan ketika semua simpul sibuk, tetapi boros saat beban rendah karena satu simpul aktif tetap hanya mendapat $1/N$ bagian kapasitas. Kelas ketiga adalah <strong>Taking Turns</strong> yang berusaha mengambil sisi baik kedua dunia lewat mekanisme <strong>Polling</strong> (pengendali pusat memanggil klien satu per satu seperti pada Bluetooth, berisiko latensi <em>polling</em> dan titik kegagalan tunggal di <em>master</em>) dan <strong>Token Passing</strong> (pesan token izin kirim diedarkan berurutan antar-simpul seperti Token Ring/FDDI, berisiko token hilang dan <em>overhead</em> token).</p>
  <p>Kelas kedua yang paling terkenal pada Ethernet dan nirkabel adalah <strong>Random Access</strong>: simpul langsung mengirim pada laju penuh $R$ tanpa koordinasi awal, lalu memulihkan diri jika bertabrakan. Pada <strong>Slotted ALOHA</strong>, waktu dibagi dalam slot seragam tersinkronisasi; apabila terjadi tabrakan, tiap simpul mengulang pengiriman di slot berikutnya dengan probabilitas $p$. Secara matematis, efisiensi jangka panjang maksimumnya terbatasi hanya 37%:</p>
  <div class="formula-box">
    <div class="formula-label">Rumus 13.1: Efisiensi Maksimum Slotted ALOHA &amp; Pure ALOHA</div>
    <div class="formula-math">$$E(p) = N \\cdot p \\cdot (1 - p)^{N - 1}, \\qquad \\lim_{N \\to \\infty} E(p^*) = \\frac{1}{e} \\approx 0{,}37 \\quad \\left(\\text{Pure ALOHA: } \\frac{1}{2e} \\approx 0{,}18\\right)$$</div>
    <p class="formula-legend">(di mana $N$ adalah jumlah simpul aktif yang selalu siap mengirim, $p$ adalah probabilitas transmisi per slot, $E(p)$ adalah peluang tepat satu simpul sukses mengirim di satu slot, $p^* = 1/N$ adalah probabilitas optimal, dan $e \\approx 2{,}71828$ adalah bilangan Euler).</p>
  </div>
  <p>Untuk memperbaiki efisiensi tersebut, Ethernet kabel memakai protokol <strong>CSMA/CD (Carrier Sense Multiple Access with Collision Detection)</strong>. Mengapa pada CSMA biasa ("dengarkan kabel sebelum bicara") tabrakan tetap bisa terjadi? Karena ada <strong>propagation delay</strong>: saat simpul A mulai mengirim, sinyal listrik butuh waktu untuk merambat menyentuh simpul D; jika sesaat sebelum sinyal A tiba simpul D mendengar kabel masih sunyi lalu ikut mengirim, kedua sinyal bertabrakan di tengah kabel. Pada Ethernet kabel, deteksi tabrakan dilakukan sambil mengirim dengan membandingkan tegangan listrik kabel (sedangkan pada WiFi nirkabel, sinyal kirim sendiri jauh lebih kuat menenggelamkan sinyal lemah dari jauh sehingga deteksi tabrakan nyaris mustahil dan WiFi memakai <strong>CSMA/CA / Collision Avoidance</strong>). Algoritma lengkap Ethernet CSMA/CD berjalan dalam 5 langkah:</p>
  <ol>
    <li><strong>Carrier Sense:</strong> Adaptor NIC mendengarkan saluran kabel; jika terasa sepi (<em>idle</em>), NIC langsung memulai transmisi <em>frame</em>. Jika sibuk, NIC menunggu hingga sepi.</li>
    <li><strong>Transmit &amp; Collision Detection:</strong> Selama memancarkan bit, NIC terus mendengarkan kabel; jika seluruh <em>frame</em> selesai dikirim tanpa tabrakan, pengiriman sukses.</li>
    <li><strong>Abort &amp; Jamming Signal:</strong> Begitu terdeteksi sinyal lain bertabrakan saat masih mengirim, NIC menghentikan transmisi seketika dan memancarkan sinyal pengacau (<strong>Jamming Signal 48-bit</strong>) agar semua simpul di LAN menyadari terjadinya tabrakan.</li>
    <li><strong>Binary Exponential Backoff:</strong> Setelah mengalami tabrakan beruntun ke-$n$, NIC memilih bilangan acak $K$ lalu menunggu selama $T_{\\text{wait}}$ sebelum kembali ke langkah 1 (semakin sering bertabrakan, rentang tunggu melebar eksponensial hingga batas eksponen 10):</li>
  </ol>
  <div class="formula-box">
    <div class="formula-label">Rumus 13.2: Waktu Tunda Binary Exponential Backoff CSMA/CD</div>
    <div class="formula-math">$$T_{\\text{wait}} = K \\times 512\\text{ bit time}, \\qquad K \\in \\{0, 1, 2, \\dots, 2^k - 1\\}, \\qquad k = \\min(n, 10)$$</div>
    <p class="formula-legend">(di mana $T_{\\text{wait}}$ adalah waktu tunggu sebelum mencoba mendengar saluran lagi, $512\\text{ bit time}$ adalah durasi satu <em>slot time</em> Ethernet standar, $K$ adalah bilangan acak dari himpunan kandidat, $n$ adalah banyaknya tabrakan berturut-turut pada <em>frame</em> yang sama, dan $k$ adalah eksponen batas maksimal $10$).</p>
  </div>
  <p>Sebagai sintesis nyata, jaringan internet kabel modern (<strong>DOCSIS</strong>) menggabungkan ketiga kelas protokol MAC ini sekaligus: <strong>FDM</strong> membagi pita frekuensi <em>downstream</em> dan <em>upstream</em>, <strong>TDM</strong> membagi waktu <em>upstream</em> menjadi <em>minislots</em> yang dijadwalkan oleh <em>MAP frame</em> dari pengendali CMTS, dan <strong>Random Access</strong> (dengan <em>binary backoff</em>) digunakan modem rumah untuk berebut mengirim permintaan jatah slot di <em>contention minislots</em>.</p>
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
  <p>Setiap kartu jaringan NIC memiliki <strong>alamat MAC (Media Access Control) 48-bit</strong> (6 byte ditulis dalam format heksadesimal seperti <code>1A-2F-BB-76-09-AD</code>) yang dikelola oleh IEEE dan ditanam permanen oleh pabrik. Analogi terbaiknya: <strong>alamat MAC seperti nomor KTP/NIK</strong> yang bersifat <strong>datar (flat)</strong> dan melekat portabel pada perangkat keras ke mana pun laptop dibawa, sedangkan <strong>alamat IP seperti alamat pos rumah</strong> yang bersifat <strong>hierarkis</strong> dan berubah mengikuti lokasi subnet jaringan tempat laptop menumpang.</p>
  <p>Untuk mengirim <em>frame</em> Ethernet di jaringan lokal, kartu jaringan membutuhkan alamat MAC tujuan, padahal lapisan aplikasi dan jaringan hanya tahu alamat IP tujuan. Di sinilah <strong>ARP (Address Resolution Protocol)</strong> bekerja menerjemahkan alamat IP menjadi alamat MAC lalu menyimpannya di dalam <strong>ARP Cache Table</strong> berformat <code>&lt;IP Address; MAC Address; TTL&gt;</code> (TTL tipikal sekitar 20 menit sebelum entri kadaluarsa). Mengapa ARP dirancang bekerja secara <em>broadcast</em> lokal dan <strong>tidak pernah diteruskan melewati router</strong>? Karena alamat MAC hanya bermakna secara fisik di dalam satu subnet lokal saja; apabila paket <em>broadcast</em> ARP diizinkan menyebar melintasi seluruh router di dunia, jutaan perangkat akan memicu badai siaran global (<em>broadcast storm</em>) yang melumpuhkan Internet. Bandingkan dengan <strong>DNS</strong> di Layer 7 yang sanggup menerjemahkan nama domain ke IP secara global: skalabilitas global DNS tercapai berkat struktur penamaan serta server terdistribusi yang hierarkis dan komunikasi <strong>unicast</strong> berbasis IP tanpa bergantung pada <em>broadcast</em>.</p>
  <p>Kuasai betul alur lengkap <strong>skenario Cold Start dua subnet</strong> (<code>Host A -&gt; Switch S1 -&gt; Router R -&gt; Switch S2 -&gt; Host B</code>) dengan seluruh tabel ARP dan tabel switch masih kosong, karena skenario ini langsung diuji pada <strong>Soal Kuis 2, 3, 7, 8, 12, dan 13</strong>:</p>
  <ol>
    <li><strong>Cek Subnet di Host A:</strong> Host A (<code>192.168.1.10/24</code>, MAC <code>AA-AA...</code>) ingin mengirim datagram IP ke Host B (<code>192.168.2.20/24</code>, MAC <code>BB-BB...</code>). Setelah membandingkan prefiks <code>/24</code>, Host A sadar Host B berada di subnet berbeda sehingga paket harus dititipkan ke <em>default gateway</em>, yakni <code>eth0</code> Router R (<code>192.168.1.1</code>).</li>
    <li><strong>ARP Request #1 &amp; Learning+Flooding S1:</strong> Karena ARP cache A kosong, A mengirim frame ARP Request ber-MAC asal <code>AA-AA...</code> ke MAC tujuan broadcast <code>FF-FF-FF-FF-FF-FF</code> menanyakan siapa pemilik <code>192.168.1.1</code>. Switch S1 (di Port 1) melakukan <strong>learning</strong> (mencatat <code>AA-AA... : Port 1</code>) lalu melakukan <strong>flooding</strong> ke Port 2 menuju Router R (dan berhenti di R; tidak pernah diteruskan ke S2).</li>
    <li><strong>ARP Reply #1 &amp; Learning+Filtering S1:</strong> Router R (<code>eth0</code>, MAC <code>11-11...</code>) membalas secara <strong>unicast</strong> ke MAC tujuan <code>AA-AA...</code>. Switch S1 (di Port 2) melakukan <strong>learning</strong> (mencatat <code>11-11... : Port 2</code>), mengecek tabelnya dan menemukan <code>AA-AA...</code> sudah ada di Port 1, sehingga melakukan <strong>filtering &amp; selective forwarding</strong> hanya ke Port 1. Host A kini tahu MAC <code>eth0</code> = <code>11-11...</code>.</li>
    <li><strong>Pengiriman Datagram IP di Subnet 1:</strong> Host A mengirim frame berisi datagram IP (<code>Src IP = 192.168.1.10</code>, <code>Dst IP = 192.168.2.20</code>) dengan <code>Src MAC = AA-AA...</code> dan <code>Dst MAC = 11-11...</code>. Switch S1 meneruskannya presisi ke Port 2.</li>
    <li><strong>Pemrosesan di Router R:</strong> Router R membuka frame L2, memeriksa datagram IP, mengurangi <code>TTL</code> sebanyak 1, menghitung ulang <code>Header Checksum</code> IPv4, menjalankan lookup LPM untuk tujuan <code>192.168.2.20</code> dan memilih port keluar <code>eth1</code> (<code>192.168.2.1</code>, MAC <code>22-22...</code>). Alamat <strong>IP sumber dan IP tujuan tetap utuh</strong>.</li>
    <li><strong>ARP Request #2 &amp; Reply #2 di Subnet 2:</strong> Karena ARP cache Router R di Subnet 2 masih kosong, <code>eth1</code> mengirim ARP Request broadcast menanyakan pemilik <code>192.168.2.20</code> lewat Port 2 Switch S2. Switch S2 mencatat <code>22-22... : Port 2</code> lalu mem-flooding ke Port 1. Host B membalas ARP Reply unicast ke <code>22-22...</code>, membuat Switch S2 mencatat <code>BB-BB... : Port 1</code> dan meneruskan selektif ke Port 2. (Total di seluruh jaringan terjadi tepat <strong>4 pesan ARP</strong>: 1 Request + 1 Reply di Subnet 1, dan 1 Request + 1 Reply di Subnet 2).</li>
    <li><strong>Pengiriman Final di Subnet 2 &amp; Kondisi Akhir Tabel:</strong> Router R membungkus ulang datagram IP yang sama ke dalam frame Ethernet baru dengan <code>Src MAC = 22-22...</code> dan <code>Dst MAC = BB-BB...</code>. Setelah Host B menerima paket (tanpa balasan balik), isi akhir Switch Table adalah: S1 menyimpan <code>(AA-AA...: Port 1, 11-11...: Port 2)</code> dan S2 menyimpan <code>(22-22...: Port 2, BB-BB...: Port 1)</code>.</li>
  </ol>
  <div class="callout-box">
    <span class="callout-title">Mekanisme Resolusi Alamat ARP (Alur Lokal Satu Subnet)</span>
    <p>Di dalam satu LAN tunggal (misal A ingin mengirim ke B di subnet yang sama), alur dasarnya terdiri atas: (1) Host A mengirim paket ARP Request dengan <strong>Destination MAC = Broadcast (<span class="mono">FF:FF:FF:FF:FF:FF</span>)</strong> menanyakan siapa pemilik IP B, (2) seluruh host di LAN menerima tetapi hanya Host B yang cocok yang membalas <strong>ARP Reply Unicast</strong> langsung ke MAC A, dan (3) Host A menyimpan pasangan <span class="mono">[IP B -&gt; MAC B]</span> di <em>ARP Cache Table</em> lokalnya selama masa TTL (sekitar 20 menit).</p>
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
  <p>Sejak era 1990-an, topologi fisik kabel bus koaksial bersama telah digantikan oleh <strong>Switched Ethernet</strong>. Pada arsitektur modern ini, setiap <em>host</em> terhubung melalui kabel terdedikasi langsung ke satu port pada <em>Layer-2 Switch</em>. Karena tiap jalur hanya menghubungkan satu <em>host</em> dan satu port switch yang mampu melakukan <em>buffering</em>, masing-masing kabel menjadi <em>collision domain</em> tersendiri yang bekerja <strong>full-duplex</strong> tanpa tabrakan sinyal. Akibatnya, pengiriman <code>A -&gt; A'</code> dan <code>B -&gt; B'</code> bisa berlangsung serentak tanpa gangguan (hanya <code>A -&gt; A'</code> dan <code>C -&gt; A'</code> yang tetap harus mengantre bergiliran keluar ke port milik <code>A'</code>).</p>
  <p>Struktur <em>frame</em> Ethernet (yang dipakai lintas standar fisik tembaga maupun serat optik seperti <code>1000BASE-T</code>, <code>1000BASE-SX</code>, <code>1000BASE-LX</code>, dan <code>1000BASE-CX</code>) diawali oleh <strong>Preamble</strong> (7 byte pola <code>10101010</code> diikuti 1 byte penanda awal <code>10101011</code> untuk sinkronisasi jam), diikuti <strong>Destination MAC (6 byte)</strong>, <strong>Source MAC (6 byte)</strong>, <strong>Type (2 byte)</strong> penunjuk protokol lapisan atas untuk demultipleks (seperti <code>IPv4 = 0x0800</code> atau <code>ARP = 0x0806</code>), <strong>Data/Payload</strong> (46 sampai 1500 byte), dan ditutup <strong>CRC (4 byte)</strong>. Perlu diingat bahwa layanan Ethernet bersifat <strong>connectionless</strong> (tanpa <em>handshake</em> antar-NIC) dan <strong>unreliable</strong> (NIC penerima tidak mengirim ACK/NAK; jika CRC mendeteksi galat, <em>frame</em> langsung dibuang dan pemulihan sepenuhnya diserahkan ke protokol lapisan atas seperti TCP).</p>
  <p>Cara kerja <strong>Ethernet Switch</strong> bersifat transparan dan <em>plug-and-play</em> berkat algoritma <strong>Self-Learning</strong>. Setiap kali sebuah <em>frame</em> dari MAC asal <code>A</code> menuju MAC tujuan <code>B</code> tiba di port <code>X</code>, switch selalu mengeksekusi aturan berurutan berikut:</p>
  <ol>
    <li><strong>Learning:</strong> Switch mencatat pasangan <code>(MAC Asal A, Port Masuk X, Timestamp/TTL)</code> ke dalam <em>Switch Table</em>-nya.</li>
    <li><strong>Lookup Tujuan:</strong> Switch mencari alamat MAC tujuan <code>B</code> di dalam <em>Switch Table</em>.</li>
    <li><strong>Decision (Drop / Forward / Flood):</strong> Jika <code>B</code> ditemukan di port yang sama (<code>Port X</code>), switch langsung membuang (<em>drop</em>) <em>frame</em> karena pengirim dan penerima berada di segmen kabel yang sama. Jika <code>B</code> ditemukan pada port berbeda (<code>Port Y</code>), switch meneruskan <em>frame</em> secara presisi hanya ke <code>Port Y</code> (<strong>Filtering &amp; Forwarding</strong>). Namun jika <code>B</code> belum ada di tabel (atau berupa alamat broadcast), switch meneruskan salinan <em>frame</em> ke seluruh port lain kecuali <code>Port X</code> (<strong>Flooding</strong>).</li>
  </ol>
  <p>Desain <em>self-learning</em> ini tetap bekerja identik meski banyak switch dirangkai saling terhubung secara hierarkis (seperti topologi kampus UMass dengan ribuan switch Layer-2 Ethernet di tingkat akses yang terhubung ke router inti IS-IS/OSPF dan border BGP).</p>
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
  <p>Apabila seluruh gedung kampus dihubungkan menggunakan switch biasa tanpa sekat, seluruh ribuan komputer berada dalam satu <strong>single broadcast domain</strong> yang sama: setiap pesan siaran ARP, DHCP, maupun <em>unknown MAC flooding</em> membanjiri semua ruangan, memicu masalah efisiensi, keamanan, dan privasi. Selain itu muncul masalah administratif: jika staf Teknik Informatika pindah ruangan dan mencolokkan kabel ke switch di gedung Teknik Elektro, ia ingin tetap tergabung secara logis ke jaringan TI.</p>
  <p>Solusinya adalah <strong>Virtual LAN (VLAN)</strong>, yang mengonfigurasi perangkat lunak switch agar satu switch fisik beroperasi layaknya beberapa switch virtual terpisah. Pada <strong>Port-based VLAN</strong> (atau <em>MAC-based VLAN</em>), misalnya port 1-8 dimasukkan ke VLAN EE dan port 9-15 ke VLAN CS. Lalu lintas dari port 1-8 terisolasi hanya bisa menjangkau port 1-8; agar perangkat di VLAN EE bisa berbicara ke VLAN CS, paket <strong>wajib melewati Router Layer 3</strong> (di dunia nyata banyak vendor menjual switch dan router tergabung dalam satu boks <em>Layer-3 Switch</em>).</p>
  <p>Bagaimana jika satu VLAN tersebar di beberapa switch fisik berbeda? Switch-switch tersebut dihubungkan melalui sebuah <strong>Trunk Port</strong> khusus. Karena <em>frame</em> yang melintasi kabel <em>trunk</em> membawa trafik gabungan dari berbagai VLAN, protokol <strong>IEEE 802.1Q</strong> menyisipkan bidang penanda tambahan sepanjang 4 byte di antara <em>Source MAC</em> dan <em>Type</em> pada frame yang keluar dari <em>trunk port</em>: 2 byte <strong>Tag Protocol Identifier (TPID)</strong> bernilai heksadesimal tetap <code>81-00</code> serta 2 byte <strong>Tag Control Information (TCI)</strong> yang memuat <strong>12-bit VLAN ID</strong> dan <strong>3-bit Priority</strong> (mirip ToS IP), diikuti <strong>penghitungan ulang nilai CRC</strong> (lalu tag tersebut dilepas kembali oleh switch penerima sebelum dikirim ke port akses pengguna). Untuk skala pusat data modern lintas kota di atas jaringan IP (Layer 3 <em>underlay</em>), digunakan teknik <strong>EVPN / VXLAN (RFC 7348)</strong> di mana titik ujung terowongan (<strong>VTEP</strong>) membungkus seluruh <em>frame</em> Ethernet di dalam segmen UDP dan datagram IP sehingga seolah-olah membentangkan jaringan Layer 2 melintasi Internet.</p>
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
  <p>Topik penutup Modul 13 menjembatani Layer 2 dan Layer 3 melalui teknologi <strong>MPLS (Multiprotocol Label Switching)</strong>. Gagasan awalnya terinspirasi dari jaringan sirkuit virtual: daripada setiap router di tulang punggung ISP yang padat harus melakukan pencarian prefiks terpanjang (<em>Longest Prefix Matching</em>) pada alamat IP 32-bit atau 128-bit yang rumit, router MPLS (disebut <strong>Label-Switched Router / LSR</strong>) cukup menyisipkan sebuah <em>header</em> tipis berukuran <strong>4 byte</strong> (sering dijuluki Layer 2.5) tepat di antara <em>header</em> Ethernet dan <em>header</em> IP saat paket masuk ke domain MPLS.</p>
  <p>Isi <em>shim header</em> MPLS tersebut ringkas namun sangat kuat: <strong>20-bit Label</strong> sebagai pengenal tetap untuk pencocokan indeks tabel yang super cepat, <strong>3-bit Exp</strong> (untuk kelas prioritas QoS eksperimental), <strong>1-bit S</strong> (<em>Bottom of Stack</em> penanda bila ada tumpukan label), dan <strong>8-bit TTL</strong> (mencegah paket berputar selamanya). Di sepanjang inti jaringan, LSR hanya memeriksa nilai <em>in-label</em> di dalam <strong>MPLS Forwarding Table</strong> yang terpisah dari tabel IP, menukarnya dengan <em>out-label</em> baru (<em>label swapping</em>), dan mengirimkannya ke antarmuka keluar yang sesuai.</p>
  <p>Selain kecepatan pencarian label berpanjang tetap, kekuatan sejati MPLS adalah kemampuannya melakukan <strong>Traffic Engineering</strong> dan <strong>Fast Reroute</strong> jauh sebelum era SDN populer. Jika pada IP routing murni rute dari R4 menuju A hanya ditentukan oleh alamat IP tujuan A saja (sehingga paket dari R5 dan R6 dipaksa melewati jalan yang sama), pada MPLS router pintu masuk R4 dapat memasang label berbeda berdasarkan kombinasi alamat sumber dan tujuan sehingga dua aliran ke tujuan A dapat dipisahkan melewati jalur fisik atas dan jalur fisik bawah sekaligus, lengkap dengan jalur cadangan yang sudah dihitung terlebih dahulu (<em>pre-computed backup paths</em>) apabila suatu tautan tiba-tiba putus. Agar jalur-jalur ini terbentuk, protokol <em>link-state flooding</em> (OSPF/IS-IS) dimodifikasi untuk ikut menyebarkan info kapasitas dan sisa <em>bandwidth</em> tautan, lalu router pintu masuk memakai protokol pensinyalan <strong>RSVP-TE</strong> untuk memasang entri tabel label di seluruh router hilir sepanjang lintasan.</p>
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
