// Konten Lengkap Modul 08, Modul 09, dan Modul 10 (100% Cakupan PPT + Modul Ringkasan)
window.JARKOM_MODULES_1 = [
  {
    id: 'm08',
    code: 'MODUL 08',
    title: 'Inside a Router: Arsitektur & Mekanisme Interfaces',
    duration: '35 menit',
    quizRefs: ['Soal 1', 'Soal 9', 'Soal 15', 'Soal 20'],
    metrics: [
      { label: 'Data Plane Speed', value: 'Hardware (ns)', desc: 'Lookup & Switching nanodetik' },
      { label: 'Control Plane Speed', value: 'Software (ms)', desc: 'OSPF / BGP Processor milidetik' },
      { label: 'Lookup Speed', value: 'TCAM Memory', desc: '1 Clock Cycle O(1) Search' },
      { label: 'Buffer Scheduling', value: 'WFQ & RED', desc: 'Mencegah Congestion & Loss' }
    ],
    intro: 'Bayangkan sebuah router bukan sebagai kotak hitam ajaib, melainkan sebagai persimpangan jalan tol super sibuk. Agar paket data dari satu benua bisa mendarat tepat di laptop kamu tanpa macet parah, router memisahkan tegas antara otak perencana rute (Control Plane) dan otot pemindah paket (Data Plane). Di modul ini kita bedah isi dalam router dari port masuk, cara memilih port keluar lewat bit biner terpanjang, jenis lintasan penyeberangan di tengahnya, hingga aturan antrean di port keluar.',
    subtopics: [
      {
        id: 'm08-1',
        title: '8.1 Pemisahan Utama: Forwarding vs Routing (Data Plane vs Control Plane)',
        summary: 'Forwarding adalah aksi lokal per-router di Data Plane (hardware, orde nanodetik) untuk memindahkan paket dari port masuk ke port keluar, sedangkan Routing adalah proses skala jaringan di Control Plane (software, orde milidetik) untuk menentukan rute end-to-end.',
        figures: [
          {
            file: 'r08-router-arch.png',
            title: 'Gambar 8.1 (Ringkasan): Pemisahan Control Plane dan Data Plane pada Router',
            alt: 'Diagram arsitektur router yang memisahkan Routing Processor sebagai Control Plane di atas dan Input Ports, Switching Fabric, serta Output Ports sebagai Data Plane di bawah',
            caption: 'Perhatikan garis batasnya: Routing Processor di atas menjalankan perangkat lunak OSPF/BGP (Control Plane), lalu hasilnya diturunkan menjadi instruksi tabel penerusan di perangkat keras Data Plane di bawah.'
          },
          {
            file: 'p08-s07-per-router.png',
            title: 'Slide PPT 08.7: Pendekatan Control Plane Per-Router Tradisional',
            alt: 'Diagram per-router control plane di mana setiap router menjalankan algoritma routing dan saling bertukar pesan kontrol',
            caption: 'Pada arsitektur tradisional, setiap router fisik membawa komponen algoritma routing sendiri dan saling mengobrol untuk menyusun tabel penerusan lokalnya.'
          },
          {
            file: 'p08-s08-sdn-plane.png',
            title: 'Slide PPT 08.8: Pendekatan Control Plane SDN Terpusat Secara Logis',
            alt: 'Diagram SDN control plane di mana remote controller menghitung dan memasang tabel forwarding ke seluruh router',
            caption: 'Pada arsitektur SDN, perhitungan rute dipindahkan ke Remote Controller terpisah yang memasang tabel ke tiap perangkat melalui agen kontrol (CA).'
          }
        ],
        html: `
<div class="prose-block">
  <p>Di lapisan jaringan (<em>Network Layer</em>), setiap perangkat punya tugas spesifik. Pada sisi pengirim, komputer atau <em>host</em> membungkus segmen lapisan transport (TCP/UDP) menjadi <strong>datagram IP</strong> lalu meneruskannya ke <em>link layer</em>. Di sisi penerima, datagram dibuka kembali untuk diserahkan ke lapisan transport. Sementara itu, di sepanjang jalur antara pengirim dan penerima berdiri ribuan <strong>router</strong> yang tugas utamanya memeriksa kolom <em>header</em> pada setiap datagram IP yang lewat agar paket bergerak selangkah demi selangkah menuju tujuan akhir.</p>
  <p>Dosen sangat sering menguji ketajaman pemahaman kamu soal perbedaan dua istilah inti yang terdengar mirip tetapi berbeda total dalam arsitektur jaringan: <strong>Forwarding</strong> dan <strong>Routing</strong>. Analogi paling mudah adalah perjalanan darat jarak jauh. <strong>Routing</strong> ibarat proses merencanakan keseluruhan rute perjalanan dari Jakarta ke Surabaya di atas peta sebelum berangkat, memilih kota mana saja yang harus dilewati agar total jarak dan kemacetannya paling rendah. Dalam jaringan, <em>routing</em> adalah logika skala jaringan (<em>network-wide logic</em>) yang menentukan jalur <em>end-to-end</em> dari <em>source host</em> sampai <em>destination host</em> menggunakan algoritma seperti OSPF atau BGP. Karena melibatkan koordinasi antar-router dan penyusunan tabel routing (<em>Routing Information Base / RIB</em>), fungsi ini bekerja pada lapisan perangkat lunak prosesor router (<strong>Control Plane</strong>) dalam skala waktu <strong>milidetik (ms)</strong>.</p>
  <p>Sebaliknya, <strong>Forwarding</strong> ibarat aksi lokal melewati satu simpang susun tol tertentu: ketika mobil tiba di pintu masuk persimpangan, petugas hanya melihat papan penunjuk arah untuk mengarahkan mobil ke jalur keluar yang tepat dalam hitungan detik tanpa perlu memikirkan peta seluruh Pulau Jawa. Pada router, <em>forwarding</em> adalah aksi lokal memindahkan satu paket dari <em>input link</em> ke <em>output link</em> yang sesuai berdasarkan nilai di dalam <em>header</em> paket dan salinan tabel penerusan (<em>forwarding table</em>). Agar sanggup menangani jutaan paket per detik pada kecepatan kabel optik, fungsi ini berjalan langsung di perangkat keras khusus seperti <strong>ASIC</strong> atau <strong>FPGA</strong> (<strong>Data Plane / Forwarding Plane</strong>) dalam orde waktu <strong>nanodetik (ns)</strong>.</p>
  <p>Secara historis maupun modern, terdapat dua cara mengorganisasi <em>Control Plane</em>. Pendekatan pertama adalah <em>Per-Router Control Plane</em> tradisional, di mana setiap router menjalankan proses algoritma routing sendiri dan saling bertukar informasi untuk menghitung tabel penerusannya masing-masing. Pendekatan kedua adalah <em>Software-Defined Networking (SDN) Control Plane</em>, di mana perhitungan rute dipusatkan secara logis pada <em>remote controller</em> perangkat lunak yang kemudian memasang tabel penerusan ke switch maupun router di lapangan.</p>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Bidang Fungsional</th><th>Skala Waktu</th><th>Implementasi</th><th>Tugas Utama &amp; Fungsi</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Control Plane (Routing)</strong></td>
        <td>Milidetik (ms)</td>
        <td>Software / Routing Processor</td>
        <td>Menjalankan algoritma routing (Dijkstra, Bellman-Ford, OSPF, BGP), mengelola tabel routing (RIB), dan menyusun Forwarding Table.</td>
      </tr>
      <tr>
        <td><strong>Data Plane (Forwarding)</strong></td>
        <td>Nanodetik (ns)</td>
        <td>Hardware ASIC / FPGA / Line Cards</td>
        <td>Memindahkan paket dari input port ke output port berdasarkan instruksi Forwarding Table yang disiapkan Control Plane.</td>
      </tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm08-2',
        title: '8.2 Network Service Models & Alasan Sukses Best-Effort',
        summary: 'Internet memakai layanan Best-Effort tanpa jaminan bandwidth, kehilangan paket, urutan, atau waktu tiba, namun sukses besar karena sederhana, didukung kapasitas jaringan yang memadai, layanan terdistribusi di edge, dan kontrol kongesti elastis.',
        figures: [
          {
            file: 'p08-s11-qos-models.png',
            title: 'Slide PPT 08.11: Perbandingan Model Layanan Network Layer & Jaminan QoS',
            alt: 'Tabel perbandingan arsitektur Internet best effort, ATM Constant Bit Rate, ATM Available Bit Rate, Internet Intserv, dan Diffserv berdasarkan jaminan bandwidth, loss, order, dan timing',
            caption: 'Perhatikan baris pertama: Internet best-effort tidak memberi jaminan apa pun (none/no) di lapisan jaringan, berbeda jauh dengan arsitektur ATM CBR maupun Intserv.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Ketika kita membahas "saluran" lapisan jaringan yang mengangkut datagram dari pengirim ke penerima, muncul pertanyaan mendasar mengenai model layanan (<em>Network Service Model</em>) yang disediakan. Untuk satu datagram tunggal, jaringan sebenarnya bisa saja dirancang menjanjikan pengiriman pasti (<em>guaranteed delivery</em>) atau pengiriman dengan batas keterlambatan di bawah 40 milidetik. Untuk satu aliran datagram beruntun, jaringan bisa pula menjanjikan kedatangan terurut (<em>in-order delivery</em>), lebar pita minimum yang dipesan khusus, atau batasan jarak waktu antar-paket.</p>
  <p>Namun kenyataannya, arsitektur Internet utama memilih model layanan <strong>Best-Effort</strong>. Dalam model <em>best-effort</em>, lapisan jaringan Internet berusaha sebaik mungkin mengirimkan datagram, tetapi <strong>sama sekali tidak memberikan jaminan</strong> bahwa datagram pasti sampai ke tujuan, tidak menjamin urutan kedatangan, tidak menjamin batas waktu tunda (<em>timing</em>), dan tidak menjanjikan porsi <em>bandwidth</em> tetap bagi suatu aliran. Berbeda dengan arsitektur <strong>ATM Constant Bit Rate (CBR)</strong> yang menjamin laju tetap, bebas kehilangan, terurut, dan tepat waktu, atau <strong>Internet Intserv (RFC 1633)</strong> yang berupaya menyediakan jaminan keras di atas IP.</p>
  <p>Mengapa model yang "tidak menjamin apa-apa" seperti <em>best-effort</em> justru memenangkan persaingan global mengalahkan arsitektur yang penuh jaminan QoS? Ada empat faktor saling menguatkan di balik kesuksesannya. Pertama, kesederhanaan mekanisme <em>best-effort</em> membuat router tetap murah, cepat, dan mudah diadopsi secara massal di seluruh dunia tanpa harus menyimpan status ribuan koneksi per pengguna. Kedua, penyediaan kapasitas <em>bandwidth</em> yang cukup lapang (<em>sufficient provisioning</em>) membuat aplikasi <em>real-time</em> seperti panggilan suara dan video sudah berjalan cukup baik hampir sepanjang waktu. Ketiga, layanan aplikasi modern banyak direplikasi di server terdistribusi seperti <em>datacenter</em> dan <em>Content Distribution Network (CDN)</em> yang diletakkan sangat dekat dengan jaringan pengguna sehingga jarak tempuh dan gangguan lintas inti jaringan berkurang drastis. Keempat, mekanisme kontrol kongesti di ujung pengirim (seperti TCP pada aplikasi elastis) mampu beradaptasi secara otomatis ketika jaringan mulai padat.</p>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th>Arsitektur Jaringan</th>
        <th>Model Layanan</th>
        <th>Bandwidth</th>
        <th>Jaminan Loss</th>
        <th>Urutan (Order)</th>
        <th>Waktu (Timing)</th>
      </tr>
    </thead>
    <tbody>
      <tr class="highlight-row">
        <td>Internet</td>
        <td>Best Effort</td>
        <td>Tidak ada</td>
        <td>Tidak</td>
        <td>Tidak</td>
        <td>Tidak</td>
      </tr>
      <tr>
        <td>ATM</td>
        <td>Constant Bit Rate (CBR)</td>
        <td>Laju konstan</td>
        <td>Ya</td>
        <td>Ya</td>
        <td>Ya</td>
      </tr>
      <tr>
        <td>ATM</td>
        <td>Available Bit Rate (ABR)</td>
        <td>Minimum terjamin</td>
        <td>Tidak</td>
        <td>Ya</td>
        <td>Tidak</td>
      </tr>
      <tr>
        <td>Internet</td>
        <td>Intserv (RFC 1633)</td>
        <td>Ya</td>
        <td>Ya</td>
        <td>Ya</td>
        <td>Ya</td>
      </tr>
      <tr>
        <td>Internet</td>
        <td>Diffserv (RFC 2475)</td>
        <td>Dimungkinkan</td>
        <td>Dimungkinkan</td>
        <td>Dimungkinkan</td>
        <td>Tidak</td>
      </tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm08-3',
        title: '8.3 Input Port, Longest Prefix Matching (LPM), TCAM, & HOL Blocking',
        summary: 'Input port menjalankan tiga langkah berurutan hingga line speed memakai memori TCAM berkecepatan O(1) untuk Longest Prefix Matching. Jika switching fabric lambat atau port keluar berebut, muncul Head-of-the-Line (HOL) Blocking di antrean masuk.',
        figures: [
          {
            file: 'p08-s14-router-overview.png',
            title: 'Slide PPT 08.14: Gambaran Umum Arsitektur Internal Router',
            alt: 'Diagram komponen utama router: routing processor di control plane, input ports, high-speed switching fabric, dan output ports di data plane',
            caption: 'Setiap input port memiliki salinan forwarding table sendiri agar keputusan pemindahan paket ke switching fabric terjadi secara terdesentralisasi tanpa bertanya ke CPU.'
          },
          {
            file: 'p08-s15-input-port.png',
            title: 'Slide PPT 08.15: Tiga Tahap Pemrosesan di Input Port',
            alt: 'Diagram alur input port dari line termination, link layer protocol receive, lookup and forwarding, menuju antrean ke switch fabric',
            caption: 'Urutan kerja di dalam satu port masukan: terminasi sinyal fisik, pelepasan pembungkus Layer 2, lalu pencarian tabel penerusan.'
          },
          {
            file: 'p08-s29-hol-blocking.png',
            title: 'Slide PPT 08.29: Fenomena Input Port Queuing & Head-of-the-Line (HOL) Blocking',
            alt: 'Ilustrasi antrean input port di mana dua paket merah menuju output port yang sama menyebabkan paket hijau di belakangnya ikut tertahan',
            caption: 'Paket merah di port bawah terblokir karena port keluar atas sudah melayani paket merah lain; akibatnya paket hijau di belakangnya tidak bisa menyeberang meski port keluarnya kosong.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Saat sinyal listrik atau cahaya menyentuh port masukan (<em>input port</em>) sebuah router, paket tidak langsung dilempar ke CPU utama karena prosesor utama terlalu lambat untuk kecepatan kabel modern. Sebagai gantinya, setiap <em>input port</em> melakukan pemrosesan terdesentralisasi (<em>decentralized switching</em>) menggunakan salinan tabel penerusan yang tersimpan di memori port itu sendiri dengan target menyelesaikan seluruh pemrosesan secepat kecepatan kabel masuk (<em>line speed</em>). Proses di dalam <em>input port</em> berjalan melalui tiga tahapan berurutan:</p>
  <ol>
    <li><strong>Physical Layer Termination (Line Termination):</strong> Komponen penerima fisik menangkap bit sinyal mentah dari media kabel tembaga, serat optik, atau gelombang radio dan mengubahnya kembali menjadi deretan bit digital.</li>
    <li><strong>Link Layer Decapsulation (Receive):</strong> Lapisan tautan membuka pembungkus <em>frame</em> (misalnya <em>header</em> dan <em>trailer</em> Ethernet, memeriksa galat CRC) lalu mengekstrak <strong>datagram IP</strong> di dalamnya.</li>
    <li><strong>Decentralized Lookup &amp; Forwarding:</strong> Perangkat keras mencocokkan nilai <em>header</em> datagram (pada penerusan tradisional berupa alamat IP tujuan, sedangkan pada <em>generalized forwarding</em> bisa berupa kombinasi banyak kolom <em>header</em>) terhadap tabel penerusan lokal untuk menentukan port keluaran mana yang harus dituju.</li>
  </ol>
  <p>Dalam penerusan berbasis IP tradisional, rentang alamat yang dikelola router sering kali bertumpuk akibat alokasi blok hierarkis dan perpindahan pelanggan antar-ISP. Oleh sebab itu, router menggunakan algoritma <strong>Longest Prefix Matching (LPM)</strong>: ketika satu alamat IP tujuan cocok dengan lebih dari satu baris di tabel penerusan, router wajib memilih entri yang memiliki <strong>jumlah bit prefiks kecocokan terpanjang</strong> (paling spesifik). Agar pencarian LPM di antara ratusan ribu hingga sekitar satu juta rute (seperti pada seri Cisco Catalyst) tetap selesai dalam waktu konstan $O(1)$ atau satu siklus <em>clock</em> tanpa terpengaruh besarnya tabel, router modern menyimpan tabel tersebut di dalam chip memori khusus bernama <strong>TCAM (Ternary Content Addressable Memory)</strong> yang mampu membandingkan semua baris tabel secara paralel terhadap bit <code>0</code>, <code>1</code>, dan <em>wildcard</em> <code>*</code> sekaligus.</p>
  <p>Meskipun pencarian sudah cepat, antrean tetap bisa terbentuk di port masukan apabila laju <em>switching fabric</em> lebih lambat daripada gabungan laju seluruh port masuk, atau ketika beberapa paket dari port masuk berbeda ingin keluar melalui port keluaran yang sama secara bersamaan. Keadaan inilah yang memicu masalah klasik bernama <strong>Head-of-the-Line (HOL) Blocking</strong>: bayangkan paket merah di antrean terdepan port masuk paling bawah harus menunggu karena port masuk paling atas sedang mengirimkan paket merah ke port keluar yang sama. Walaupun di belakang paket merah bawah ada paket hijau yang tujuan port keluarnya sedang kosong melompong, paket hijau tersebut tidak dapat mendahului dan ikut tertahan hanya karena posisinya berada di belakang paket yang sedang terblokir.</p>
  <div class="callout-box">
    <span class="callout-title">Mekanisme Pencocokan Longest Prefix Matching (Contoh Konkret)</span>
    <p>Misalkan tabel forwarding memiliki 2 entri: (1) <span class="mono">11001000 00010111 00010000 /20 -&gt; Link Interface 1</span>, dan (2) <span class="mono">11001000 00010111 00011000 /21 -&gt; Link Interface 2</span>.</p>
    <p>Jika paket tiba dengan IP Tujuan <span class="mono">11001000 00010111 00011000 10100001</span>, alamat ini cocok dengan kedua entri sekaligus! Namun karena Entri 2 memiliki panjang prefiks kecocokan lebih panjang (21 bit dibanding 20 bit), router wajib memilih <strong>Link Interface 2</strong>.</p>
  </div>
</div>
<div id="sim-lpm-mount"></div>
`
      },
      {
        id: 'm08-4',
        title: '8.4 Tiga Arsitektur Switching Fabrics',
        summary: 'Switching fabric menghubungkan port masukan ke port keluaran dengan target laju N x R melalui tiga generasi desain: Memory (lewat CPU dan bus 2 kali), Bus (shared bus tunggal dengan kontensi), dan Interconnection Network / Crossbar paralel.',
        figures: [
          {
            file: 'p08-s24-switching-fabrics.png',
            title: 'Slide PPT 08.24: Tiga Arsitektur Utama Switching Fabric',
            alt: 'Perbandingan diagram switching via memory, switching via bus, dan switching via interconnection network crossbar',
            caption: 'Dari kiri ke kanan: melewati RAM sistem (terbatas dua lintasan bus memori), melewati bus tunggal bersama, dan melewati matriks jaringan interkoneksi paralel.'
          },
          {
            file: 'p08-s27-crossbar.png',
            title: 'Slide PPT 08.27: Matriks Crossbar & Multistage Interconnection Network',
            alt: 'Diagram crossbar 3x3 dan jaringan multistage 8x8 yang dibangun dari switch berukuran lebih kecil',
            caption: 'Jaringan interkoneksi memanfaatkan paralelisme: datagram sering dipecah menjadi sel berukuran tetap saat masuk fabric lalu dirakit ulang di sisi keluar.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Inti perangkat keras yang benar-benar memindahkan paket menyeberangi bagian dalam router dari port masukan ke port keluaran disebut <strong>switching fabric</strong>. Jika sebuah router memiliki $N$ buah port masukan dan setiap port bekerja pada laju jalur $R_{\\text{line}}$, maka kondisi ideal yang ingin dicapai agar tidak terjadi kemacetan internal adalah memiliki laju transfer gabungan sebesar $N$ kali lipat laju satu port:</p>
  <div class="formula-box">
    <div class="formula-label">Rumus 8.1: Laju Ideal Switching Fabric</div>
    <div class="formula-math">$$R_{\\text{fabric}} = N \\cdot R_{\\text{line}}$$</div>
    <p class="formula-legend">(di mana $R_{\\text{fabric}}$ adalah total kapasitas transfer internal <em>switching fabric</em> dalam bit per detik, $N$ adalah jumlah port masukan atau keluaran pada router, dan $R_{\\text{line}}$ adalah laju transmisi satu port tautan fisik).</p>
  </div>
  <p>Dalam evolusi desain router, terdapat tiga arsitektur <em>switching fabric</em> utama dengan kemampuan paralelisme yang makin tinggi. Arsitektur generasi pertama adalah <strong>Switching via Memory</strong>, yakni router berbentuk komputer tradisional di mana pemindahan paket dikendalikan langsung oleh CPU. Ketika paket tiba di port masukan, interupsi dikirim ke prosesor, paket disalin dari port masuk ke memori utama (RAM) melalui bus sistem, lalu disalin kembali dari RAM menuju port keluaran yang dituju. Karena setiap satu datagram harus menyeberangi bus memori sebanyak dua kali, laju transfer maksimumnya tidak pernah bisa melampaui setengah dari total <em>bandwidth</em> bus memori sistem.</p>
  <p>Arsitektur kedua adalah <strong>Switching via a Bus</strong>, di mana port masukan langsung mentransfer paket menuju memori port keluaran melalui satu <em>shared bus</em> bersama tanpa campur tangan CPU per-paket (port masukan menempelkan label internal agar hanya port keluar tujuan yang mengambil paket tersebut). Meskipun menghilangkan lintasan bolak-balik ke RAM, hanya satu paket yang diizinkan melintasi bus bersama pada satu waktu. Terjadilah persaingan penggunaan bus atau <em>bus contention</em> sehingga kecepatan router dibatasi oleh kapasitas bus tunggal tersebut (misalnya bus 32 Gbps pada router akses Cisco 5600).</p>
  <p>Arsitektur ketiga yang digunakan pada router inti berkecepatan tinggi adalah <strong>Switching via Interconnection Network</strong>, seperti matriks <strong>Crossbar $N \\times N$</strong> dan jaringan bertingkat (<em>multistage switch</em> seperti jaringan <strong>Clos</strong>). Crossbar terdiri atas $2N$ jalur horizontal dan vertikal yang saling bersilangan sehingga beberapa pasangan port masukan dan keluaran dapat berkomunikasi <strong>secara bersamaan</strong> selama port keluarannya berbeda. Untuk mengeksploitasi paralelisme secara maksimal, router skala raksasa (seperti Cisco CRS dengan 8 <em>switching planes</em> paralel berkapasitas hingga ratusan Tbps) memecah datagram IP yang panjangnya bervariasi menjadi potongan sel berukuran tetap (<em>fixed-length cells</em>) saat memasuki <em>fabric</em>, menyalurkan sel-sel tersebut lewat berbagai bidang paralel, lalu merakitnya kembali menjadi datagram utuh di port keluaran.</p>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Jenis Switching Fabric</th><th>Mekanisme Kerja</th><th>Keterbatasan Utama</th><th>Skalabilitas &amp; Penggunaan</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Via Memory</strong></td><td>Paket disalin ke RAM utama oleh CPU di bawah kendali interupsi I/O.</td><td>Laju switching dibatasi bandwidth bus memori (2 kali lintas bus per paket).</td><td>Router generasi awal / Low-end.</td></tr>
      <tr><td><strong>Via Bus</strong></td><td>Paket ditransfer langsung dari port input ke output lewat shared bus bersama.</td><td>Hanya 1 paket bisa melintasi bus pada satu waktu (Bus Contention).</td><td>Router kapasitas menengah (misal 32 Gbps Cisco 5600).</td></tr>
      <tr><td><strong>Via Crossbar / Multistage</strong></td><td>Matriks sakelar paralel N x N (Crossbar / Clos); pecah jadi sel tetap.</td><td>Membutuhkan penjadwalan kompleks di titik silang (cross-point) dan antisipasi HOL.</td><td>Router High-End / Core Data Center (hingga ratusan Tbps).</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm08-5',
        title: '8.5 Output Port Queuing, Ukuran Buffer, Bufferbloat, & Kebijakan Drop/Marking',
        summary: 'Antrean di output port terjadi saat laju kedatangan fabric (NR) melebihi kapasitas link keluar (R). Kapasitas buffer klasik memakai RTT x C dan versi modern untuk N aliran dibagi akar N, sedangkan penumpukan berlebih memicu bufferbloat.',
        figures: [
          {
            file: 'p08-s30-output-queuing.png',
            title: 'Slide PPT 08.30: Mengapa Output Port Membutuhkan Buffering & Scheduling',
            alt: 'Diagram output port yang menerima paket berkecepatan NR dari switching fabric dan memasukkannya ke buffer antrean sebelum dikirim pada laju link R',
            caption: 'Walaupun switching fabric sangat cepat, apabila beberapa port masuk mengirim ke satu port keluar secara bersamaan, paket wajib ditampung di buffer output agar tidak langsung hilang.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Ironisnya, mempercepat <em>switching fabric</em> hingga mencapai $N \\cdot R_{\\text{line}}$ justru memunculkan tantangan baru di sisi keluaran (<strong>output port queuing</strong>). Apabila beberapa port masukan secara serentak mengirimkan paket yang semuanya menuju ke satu port keluaran yang sama, paket akan tiba di memori port keluaran jauh lebih cepat daripada kemampuan kabel keluar yang hanya berkecepatan $R$. Akibatnya, paket harus menunggu di dalam <em>output buffer</em>. Jika lalu lintas yang datang melebihi kapasitas tampung hingga <em>buffer</em> penuh sesak, terjadi kondisi <strong>Buffer Overflow</strong> yang memaksa router membuang paket (<em>packet loss</em>).</p>
  <p>Berapa besar memori <em>buffer</em> yang sebaiknya dipasang pada sebuah port keluaran? Pedoman klasik berdasarkan <strong>RFC 3439</strong> menyatakan bahwa kapasitas rata-rata <em>buffer</em> harus sebanding dengan hasil kali <em>round-trip time</em> tipikal jaringan (biasanya diambil $250\\text{ ms}$) dengan kapasitas tautan keluar $C$, sedangkan rekomendasi riset yang lebih baru memperhitungkan jumlah aliran TCP independen $N$ yang berbagi tautan tersebut:</p>
  <div class="formula-box">
    <div class="formula-label">Rumus 8.2: Ukuran Kapasitas Buffer Output Router</div>
    <div class="formula-math">$$B_{\\text{klasik}} = \\text{RTT} \\cdot C \\qquad \\text{dan} \\qquad B_{\\text{modern}} = \\frac{\\text{RTT} \\cdot C}{\\sqrt{N}}$$</div>
    <p class="formula-legend">(di mana $B$ adalah ukuran kapasitas <em>buffer</em> dalam bit, $\\text{RTT}$ adalah <em>round-trip time</em> rata-rata jaringan dalam detik misalnya $0{,}25\\text{ s}$, $C$ adalah kapasitas transmisi tautan keluar dalam bit per detik misalnya $10\\text{ Gbps}$ yang menghasilkan $2{,}5\\text{ Gbit}$ pada rumus klasik, dan $N$ adalah banyaknya aliran TCP independen yang melewati tautan tersebut).</p>
  </div>
  <p>Meskipun tampak logis bahwa memori yang lebih besar selalu lebih baik, memasang <em>buffer</em> secara berlebihan justru memicu penyakit performa bernama <strong>Bufferbloat</strong> (terutama pada router rumahan). <em>Buffer</em> yang terlalu gemuk membuat paket tertahan sangat lama sebelum dibuang, sehingga nilai RTT melonjak tinggi, aplikasi interaktif seperti panggilan video atau gim daring menjadi patah-patah, dan protokol TCP terlambat mendapat sinyal untuk menurunkan laju pengirimannya.</p>
  <p>Untuk mengendalikan antrean tersebut, manajemen <em>buffer</em> menerapkan dua jenis kebijakan: kebijakan pembuangan (<em>drop policy</em>) dan kebijakan penandaan (<em>marking</em>). Pada kebijakan pembuangan, <strong>Tail Drop</strong> membuang paket baru yang paling akhir tiba ketika antrean sudah penuh, sedangkan <strong>Priority Drop</strong> membuang paket berprioritas rendah yang sudah ada di dalam antrean demi memberi tempat bagi paket berprioritas lebih tinggi. Sementara itu, mekanisme <em>Active Queue Management</em> seperti <strong>RED (Random Early Detection)</strong> dan <strong>ECN (Explicit Congestion Notification)</strong> memilih untuk menandai bit khusus di <em>header</em> IP paket sebelum <em>buffer</em> benar-benar penuh agar pengirim segera memperlambat laju kirimnya tanpa menunggu terjadinya <em>packet loss</em>.</p>
</div>
`
      },
      {
        id: 'm08-6',
        title: '8.6 Disiplin Penjadwalan Paket (FCFS, Priority, RR, WFQ) & Network Neutrality',
        summary: 'Setelah paket masuk ke antrean output, packet scheduler memilih paket berikutnya yang dikirim menggunakan FCFS/FIFO, Priority Queueing, Round Robin, atau Weighted Fair Queueing (WFQ), yang juga menjadi mekanisme teknis di balik debat Network Neutrality.',
        figures: [
          {
            file: 'p08-s35-priority-sched.png',
            title: 'Slide PPT 08.35: Priority Scheduling dengan Dua Kelas Antrean',
            alt: 'Diagram Priority Scheduling menunjukkan paket 1, 3 masuk antrean prioritas tinggi dan paket 2, 4, 5 masuk prioritas rendah, keluar berurutan 1, 3, 2, 4, 5',
            caption: 'Perhatikan urutan keberangkatan: paket 2 yang datang lebih awal daripada paket 3 tetap harus menunggu di antrean rendah karena paket 3 masuk ke antrean prioritas tinggi.'
          },
          {
            file: 'p08-s37-wfq.png',
            title: 'Slide PPT 08.37: Weighted Fair Queueing (WFQ) dengan Bobot Per-Kelas',
            alt: 'Diagram WFQ dengan tiga kelas antrean berbobot w1, w2, w3 menuju link keluaran R',
            caption: 'WFQ merupakan bentuk umum Round Robin yang menjamin tiap kelas antrean memperoleh porsi bandwidth minimum sesuai rasio bobotnya.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Ketika beberapa paket mengantre di port keluaran, komponen penjadwal (<em>packet scheduler</em>) bertugas memutuskan paket mana yang paling berhak ditransmisikan ke kabel berikutnya. Ada empat disiplin penjadwalan utama yang wajib kamu bedakan cara kerjanya:</p>
  <p>Disiplin paling dasar adalah <strong>FCFS (First-Come First-Served)</strong> atau <strong>FIFO (First-In First-Out)</strong>, yang mengirim paket murni sesuai urutan kedatangannya di port keluar tanpa membedakan jenis aplikasi. Sebaliknya, pada <strong>Priority Queueing</strong>, paket yang datang diklasifikasikan terlebih dahulu berdasarkan nilai kolom <em>header</em> tertentu (misalnya alamat IP atau nomor port) lalu dimasukkan ke kelas antrean prioritas tinggi atau rendah. Penjadwal selalu mengirim paket dari antrean berprioritas paling tinggi yang tidak kosong, dan memakai aturan FCFS di dalam satu kelas yang sama. Pada ilustrasi slide perkuliahan, apabila paket <code>1</code> (tinggi), <code>2</code> (rendah), <code>3</code> (tinggi) datang berurutan saat paket 1 sedang dilayani lalu disusul paket <code>4</code> dan <code>5</code> (rendah), maka paket <code>3</code> akan melompati paket <code>2</code> sehingga urutan keberangkatannya menjadi <code>1, 3, 2, 4, 5</code>.</p>
  <p>Kelemahan <em>Priority Queueing</em> adalah antrean prioritas rendah bisa mengalami kelaparan (<em>starvation</em>) jika trafik prioritas tinggi terus berdatangan tanpa henti. Masalah ini diatasi oleh <strong>Round Robin (RR)</strong> yang memindai setiap antrean kelas secara bergiliran dan melingkar, mengirim satu paket utuh dari tiap kelas yang tersedia sehingga tidak ada kelas yang diabaikan selamanya. Pengembangan lanjutan dari Round Robin adalah <strong>Weighted Fair Queueing (WFQ)</strong> yang memberikan bobot berbeda $w_i$ pada setiap kelas $i$ agar kelas penting memperoleh jaminan minimum porsi laju transmisi secara proporsional:</p>
  <div class="formula-box">
    <div class="formula-label">Rumus 8.3: Jaminan Bandwidth Minimum per Kelas pada WFQ</div>
    <div class="formula-math">$$R_i = \\frac{w_i}{\\sum_{j} w_j} \\cdot R$$</div>
    <p class="formula-legend">(di mana $R_i$ adalah porsi <em>bandwidth</em> minimum yang dijamin bagi kelas trafik ke-$i$, $w_i$ adalah bobot numerik kelas ke-$i$, $\\sum_{j} w_j$ adalah total penjumlahan bobot seluruh kelas yang sedang memiliki paket aktif di antrean, dan $R$ adalah kapasitas total tautan keluar).</p>
  </div>
  <p>Menariknya, mekanisme teknis manajemen <em>buffer</em> dan penjadwalan paket inilah yang menjadi alat utama dalam perdebatan kebijakan publik bernama <strong>Network Neutrality</strong> (netralitas internet). Secara prinsip sosial-ekonomi, netralitas jaringan menuntut agar penyedia layanan internet (ISP) memperlakukan seluruh lalu lintas data secara setara demi melindungi kebebasan berekspresi dan persaingan inovasi. Pada tahun 2015, regulator komunikasi Amerika Serikat (FCC) menetapkan tiga aturan tegas: <em>no blocking</em> (dilarang memblokir konten atau aplikasi legal), <em>no throttling</em> (dilarang memperlambat lalu lintas berdasarkan sumber konten atau layanan), dan <em>no paid prioritization</em> (dilarang membuat "jalur cepat" berbayar bagi perusahaan tertentu melalui pengaturan prioritas antrean router). Aturan tersebut sempat dicabut pada tahun 2017 sebelum akhirnya dipulihkan kembali pada tahun 2024, dengan perdebatan regulasi yang berpusat pada apakah ISP dikategorikan sebagai <em>Telecommunications Service</em> (Title II dalam UU Telekomunikasi AS yang mengikat kewajiban <em>common carrier</em> non-diskriminatif) atau sekadar <em>Information Service</em> (Title I yang bebas dari regulasi tarif dan prioritas).</p>
  <div class="callout-box">
    <span class="callout-title">Alur Kerja Lengkap Pemrosesan Paket di Router (Step-by-Step)</span>
    <ol>
      <li>Paket tiba di port input sebagai sinyal fisik dan dikonversi menjadi bit oleh Physical Layer.</li>
      <li>Link Layer membuka header frame Ethernet untuk mengekstrak Datagram IP.</li>
      <li>Unit Lookup membaca IP Tujuan dan melakukan pencarian paralel di memori TCAM menggunakan Longest Prefix Matching.</li>
      <li>Router menentukan nomor Port Output tujuan dan menyalurkan paket menyeberangi Switching Fabric Crossbar.</li>
      <li>Paket memasuki Buffer Output Port dan diatur gilirannya oleh penjadwal (seperti WFQ).</li>
      <li>Saat mendapat giliran transmisi, Link Layer output membungkus datagram dengan header frame baru dan mengirimkannya ke media fisik berikutnya.</li>
    </ol>
  </div>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 08</p>
  <p>Data Plane bekerja di hardware (ASIC/FPGA, nanodetik) untuk forwarding lokal via TCAM Longest Prefix Matching, sementara Control Plane bekerja di software (milidetik) untuk routing. Kemacetan bisa terjadi di input port (HOL blocking) maupun output port (buffer overflow atau bufferbloat), dengan pengiriman keluar diatur oleh FIFO, Priority, RR, atau WFQ.</p>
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
    metrics: [
      { label: 'Panjang IP', value: '32-Bit / 128-Bit', desc: 'IPv4 (32b) vs IPv6 (128b)' },
      { label: 'Ukuran Header', value: '20B / 40B', desc: 'Header IPv4 vs Fixed IPv6' },
      { label: 'Mekanisme DHCP', value: '4 Langkah DORA', desc: 'Discover-Offer-Request-ACK' },
      { label: 'Mekanisme NAT', value: '1 IP Publik', desc: 'Translasi IP Privat + Port' }
    ],
    intro: 'Kalau Modul 08 membahas mesin penggerak di dalam router, Modul 09 membedah "surat" yang dibawa oleh mesin tersebut, yaitu Datagram IPv4 dan IPv6, cara komputer baru meminta alamat secara otomatis lewat DHCP, cara ribuan perangkat rumahan bersembunyi di balik satu IP publik melalui NAT, hingga bagaimana OpenFlow memperluas aturan penerusan ke luar batas alamat IP.',
    subtopics: [
      {
        id: 'm09-1',
        title: '9.1 Anatomi Header Datagram IPv4, Fragmentasi, & Overhead Standar',
        summary: 'Datagram IPv4 memiliki header dasar 20 byte dengan kolom krusial seperti IHL, Type of Service (DiffServ+ECN), Total Length, bidang fragmentasi, TTL (dikurangi 1 di tiap router), Upper-Layer Protocol, dan Header Checksum yang wajib dihitung ulang di setiap hop.',
        figures: [
          {
            file: 'r09-ipv4-header.png',
            title: 'Gambar 9.1 (Ringkasan): Struktur Layout 32-Bit Header IPv4 (20 Byte Dasar)',
            alt: 'Tabel struktur header IPv4 20 byte menunjukkan Ver, IHL, Type of Service, Total Length, Identification, Flags, Fragment Offset, TTL, Protocol, Header Checksum, dan alamat IP sumber/tujuan',
            caption: 'Setiap baris pada layout standar memiliki lebar 32 bit (4 byte); lima baris pertama tanpa kolom Options membentuk header dasar berukuran 20 byte.'
          },
          {
            file: 'p09-s03-ipv4-format.png',
            title: 'Slide PPT 09.3: Penjelasan Detail Bidang Header IPv4 & Total Overhead TCP+IP',
            alt: 'Slide kuliah menunjukkan struktur datagram IPv4 beserta catatan overhead 20 byte TCP + 20 byte IP = 40 byte',
            caption: 'Perhatikan catatan overhead: setiap segmen TCP yang dibungkus datagram IPv4 membawa beban header minimal 40 byte di luar payload data aplikasi.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Setiap datagram IPv4 terbagi menjadi dua bagian besar: <em>header</em> dan muatan data (<em>payload</em> yang biasanya berisi segmen TCP atau UDP). Tanpa tambahan kolom opsional (<em>Options</em>), <em>header</em> dasar IPv4 tepat berukuran <strong>20 byte</strong> yang tersusun atas lima baris selebar 32 bit. Apabila digabungkan dengan <em>header</em> dasar segmen TCP yang juga 20 byte, maka total beban <em>overhead</em> protokol sebelum data aplikasi dapat dihitung langsung:</p>
  <div class="formula-box">
    <div class="formula-label">Rumus 9.1: Ukuran Header IPv4 &amp; Overhead Standar TCP+IP</div>
    <div class="formula-math">$$L_{\\text{header}} = \\text{IHL} \\times 4\\text{ byte}, \\qquad L_{\\text{payload}} = L_{\\text{total}} - L_{\\text{header}}, \\qquad O_{\\text{TCP+IP}} = 20 + 20 = 40\\text{ byte}$$</div>
    <p class="formula-legend">(di mana $L_{\\text{header}}$ adalah panjang <em>header</em> IPv4 dalam byte, $\\text{IHL}$ adalah nilai 4-bit <em>Internet Header Length</em> yang menghitung jumlah baris kata 32-bit dengan nilai standar $5$, $L_{\\text{payload}}$ adalah ukuran muatan data di atas IP, $L_{\\text{total}}$ adalah nilai 16-bit <em>Total Length</em> dalam byte dengan batas teoritis $64\\text{ KB}$ dan ukuran umum $\\le 1500\\text{ byte}$ mengikuti MTU Ethernet, serta $O_{\\text{TCP+IP}}$ adalah beban minimum gabungan <em>header</em> IPv4 dan TCP).</p>
  </div>
  <p>Setiap bidang di dalam <em>header</em> IPv4 memiliki peran spesifik yang wajib kamu kenali untuk soal uraian. Kolom <strong>Version (4-bit)</strong> bernilai <code>4</code> agar router tahu cara menafsirkan sisa bit di belakangnya. Kolom <strong>Type of Service (8-bit)</strong> saat ini terbagi menjadi 6 bit teratas untuk penandaan kelas prioritas <strong>DiffServ</strong> (bit 0 sampai 5) dan 2 bit sisanya untuk sinyal kemacetan <strong>ECN</strong> (bit 6 sampai 7). Tiga kolom berikutnya, yakni <strong>16-bit Identifier</strong>, <strong>Flags</strong>, dan <strong>13-bit Fragment Offset</strong>, digunakan untuk memecah datagram besar menjadi fragmen kecil ketika harus melintasi tautan dengan MTU lebih kecil dan menyatukannya kembali di <em>host</em> tujuan.</p>
  <p>Kolom yang paling aktif berubah selama perjalanan adalah <strong>Time to Live / TTL (8-bit)</strong> dan <strong>Header Checksum (16-bit)</strong>. Nilai TTL menentukan batas maksimum lompatan (<em>hops</em>) agar paket tidak berputar selamanya jika terjadi <em>routing loop</em>. Setiap kali datagram melewati satu router, router tersebut mengurangi nilai TTL sebanyak 1; jika nilai TTL mencapai <code>0</code>, router membuang paket dan mengirim pesan galat <em>ICMP Time Exceeded</em> kembali ke pengirim. Karena nilai TTL berubah di tiap router, maka nilai <strong>Header Checksum</strong> yang melindungi integritas <em>header</em> IPv4 <strong>wajib dihitung ulang di setiap router</strong>. Terakhir, kolom <strong>Upper-Layer Protocol (8-bit)</strong> berfungsi sebagai penunjuk demultipleks di sisi penerima agar OS tahu apakah muatan di dalamnya harus diserahkan ke protokol lapisan atas <strong>ICMP (kode 1)</strong>, <strong>TCP (kode 6)</strong>, atau <strong>UDP (kode 17)</strong>, tepat sebelum baris 32-bit <em>Source IP Address</em> dan 32-bit <em>Destination IP Address</em>.</p>
  <div class="callout-box">
    <span class="callout-title">Aturan Fragmentasi &amp; Reassembly (Contoh 4000 Byte pada MTU 1500 Byte)</span>
    <p>Jika datagram IP berukuran 4000 byte harus melintasi tautan Ethernet dengan MTU maksimum 1500 byte, router perantara memotong datagram menjadi beberapa fragmen dengan menyamakan nilai <em>Identification</em>, menyalin 20-byte header IPv4, menyetel bit <em>More Fragments (MF) = 1</em> (kecuali fragmen terakhir = 0), serta menghitung <em>Fragment Offset</em> dalam satuan blok 8 byte (misalnya muatan data 1480 byte menggeser offset sebesar $1480 / 8 = 185$). Penggabungan ulang (<strong>Reassembly</strong>) <strong>hanya</strong> dilakukan di <em>host</em> tujuan akhir agar router perantara tetap cepat.</p>
  </div>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Nama Field Header</th><th>Ukuran</th><th>Fungsi &amp; Penjelasan Detail dalam Komunikasi</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Version</strong></td><td>4 Bit</td><td>Menentukan versi protokol IP yang digunakan (Nilai = 4 untuk IPv4).</td></tr>
      <tr><td><strong>Header Length (IHL)</strong></td><td>4 Bit</td><td>Panjang header dalam satuan kata 32-bit (Standar = 5, artinya 5 x 4 = 20 byte).</td></tr>
      <tr><td><strong>Type of Service (TOS)</strong></td><td>8 Bit</td><td>Membedakan kualitas layanan (6-bit DiffServ) dan sinyal kemacetan (2-bit ECN).</td></tr>
      <tr><td><strong>Total Length</strong></td><td>16 Bit</td><td>Ukuran total datagram (Header + Payload) dalam byte. Maksimum 65.535 byte.</td></tr>
      <tr><td><strong>ID, Flags, Offset</strong></td><td>16, 3, 13 Bit</td><td>Untuk pemotongan paket (Fragmentasi) dan penggabungan ulang (Reassembly).</td></tr>
      <tr><td><strong>Time to Live (TTL)</strong></td><td>8 Bit</td><td>Batas jumlah hop router. Dikurangi 1 di tiap router; TTL = 0 membuang paket.</td></tr>
      <tr><td><strong>Upper Layer Protocol</strong></td><td>8 Bit</td><td>Menunjuk protokol Layer 4 tujuan (TCP = 6, UDP = 17, ICMP = 1).</td></tr>
      <tr><td><strong>Header Checksum</strong></td><td>16 Bit</td><td>Deteksi eror header IP. Dihitung ulang di setiap router karena TTL berubah.</td></tr>
      <tr><td><strong>Source &amp; Dest IP</strong></td><td>Masing 32 Bit</td><td>Alamat IP asal pengirim dan alamat IP tujuan akhir paket (4 Byte).</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm09-2',
        title: '9.2 Konsep Interface, Resep Menentukan Subnet, & Pengalamatan CIDR',
        summary: 'Alamat IP sebenarnya menempel pada interface jaringan, bukan sekadar perangkat. Dengan resep melepas seluruh interface, pulau jaringan yang terbentuk disebut subnet, dan notasi CIDR a.b.c.d/x membagi alamat secara fleksibel.',
        figures: [
          {
            file: 'p09-s08-subnets.png',
            title: 'Slide PPT 09.8: Resep Praktis Mendefinisikan Pulau Subnet',
            alt: 'Diagram topologi tiga subnet yang dipisahkan oleh satu router pusat dengan subnet mask /24',
            caption: 'Aturan emas soal topologi: lepaskan setiap interface dari host dan router; setiap pulau kabel/radio terisolasi yang bisa saling menjangkau tanpa melewati router adalah satu subnet.'
          },
          {
            file: 'p09-s09-subnets-6.png',
            title: 'Slide PPT 09.9: Latihan Topologi 6 Subnet (Termasuk Link Antar-Router)',
            alt: 'Diagram tiga router terhubung segitiga yang terhubung ke tiga LAN lokal sehingga membentuk total 6 subnet /24',
            caption: 'Jebakan klasik UAS: tautan point-to-point antar-router (223.1.7/24, 223.1.8/24, 223.1.9/24) masing-masing juga dihitung sebagai subnet terpisah sehingga total ada 6 subnet, bukan 3.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Banyak mahasiswa pemula mengira satu perangkat komputer atau router hanya memiliki satu alamat IP. Padahal secara teknis, alamat IP 32-bit menempel pada setiap <strong>interface</strong> (titik sambungan fisik antara perangkat dan kabel/nirkabel). Sebuah laptop biasanya memiliki satu atau dua <em>interface</em> (kartu Ethernet dan kartu WiFi), sedangkan sebuah router pasti memiliki banyak <em>interface</em> karena tugasnya menyambungkan beberapa jaringan berbeda sekaligus. Setiap alamat IPv4 dituliskan dalam format <em>dotted-decimal</em> (empat angka desimal 0 sampai 255 yang masing-masing mewakili 8 bit, misalnya <code>223.1.1.1</code> setara <code>11011111 00000001 00000001 00000001</code>).</p>
  <p>Dari konsep <em>interface</em> ini lahirlah definisi presisi dari <strong>Subnet</strong>: sekumpulan <em>interface</em> perangkat yang dapat saling berkomunikasi secara fisik langsung tanpa melewati satu pun router perantara. Jika dosen menampilkan gambar jaringan kompleks lalu bertanya ada berapa subnet pada gambar tersebut, terapkan resep berikut: bayangkan kamu mencabut setiap <em>interface</em> dari bodi <em>host</em> dan routernya. Setiap "pulau" jaringan terisolasi yang tertinggal merupakan satu subnet. Ingat baik-baik bahwa kabel penghubung langsung antar dua router (tautan <em>point-to-point</em>) juga membentuk satu pulau terisolasi, sehingga dihitung sebagai satu subnet tersendiri.</p>
  <p>Di Internet modern, sistem pembagian kelas kaku (Kelas A, B, C) sudah digantikan oleh <strong>CIDR (Classless Inter-Domain Routing)</strong> dengan format <code>a.b.c.d/x</code>. Angka <code>/x</code> menunjukkan berapa banyak bit terdepan (<em>high-order bits</em>) yang menjadi bagian identitas jaringan (<em>subnet part</em>), sementara sisa bit belakang sebanyak $32 - x$ menjadi bagian identitas perangkat (<em>host part</em>). Dari panjang prefiks <code>/x</code> ini, kapasitas ruang alamatnya dihitung dengan rumus:</p>
  <div class="formula-box">
    <div class="formula-label">Rumus 9.2: Kapasitas Alamat IP Total &amp; Usable Host pada CIDR /x</div>
    <div class="formula-math">$$N_{\\text{total}} = 2^{32 - x} \\qquad \\text{dan} \\qquad N_{\\text{usable}} = 2^{32 - x} - 2$$</div>
    <p class="formula-legend">(di mana $x$ adalah panjang bit prefiks jaringan dalam notasi CIDR <code>/x</code>, $N_{\\text{total}}$ adalah jumlah seluruh kombinasi alamat IP di dalam blok subnet tersebut, dan $N_{\\text{usable}}$ adalah jumlah alamat IP yang benar-benar boleh dipasang ke perangkat setelah menyisihkan $1$ alamat paling awal sebagai <em>Network ID</em> dan $1$ alamat paling akhir sebagai <em>Broadcast ID</em>).</p>
  </div>
  <div class="callout-box">
    <span class="callout-title">Langkah Kalkulasi Subnetting CIDR (Contoh 223.1.1.0/24)</span>
    <p>Subnet Mask berjumlah 24 bit angka 1 (<span class="mono">255.255.255.0</span>), menyisakan bit Host sebanyak $32 - 24 = 8\\text{ bit}$. Maka total alamatnya $2^8 = 256$ alamat, dengan <strong>Network ID</strong> <span class="mono">223.1.1.0</span> (tidak bisa dipakai host), <strong>Broadcast ID</strong> <span class="mono">223.1.1.255</span> (alamat siaran seluruh host), serta alamat <strong>Usable Host</strong> mulai <span class="mono">223.1.1.1</span> sampai <span class="mono">223.1.1.254</span> (254 host).</p>
  </div>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th>Notasi CIDR</th>
        <th>Subnet Mask Desimal</th>
        <th>Total Alamat IP</th>
        <th>Usable Host</th>
        <th>Penggunaan Khas</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="mono">/24</td>
        <td class="mono">255.255.255.0</td>
        <td>256 IP</td>
        <td>254 Host</td>
        <td>Jaringan LAN Kantor / Rumah</td>
      </tr>
      <tr>
        <td class="mono">/28</td>
        <td class="mono">255.255.255.240</td>
        <td>16 IP</td>
        <td>14 Host</td>
        <td>Subnet Server Terisolasi / DMZ</td>
      </tr>
      <tr>
        <td class="mono">/30</td>
        <td class="mono">255.255.255.252</td>
        <td>4 IP</td>
        <td>2 Host</td>
        <td>Koneksi Point-to-Point antar-Router</td>
      </tr>
      <tr>
        <td class="mono">/32</td>
        <td class="mono">255.255.255.255</td>
        <td>1 IP</td>
        <td>1 Host (Single IP)</td>
        <td>Loopback Interface / Host Route</td>
      </tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm09-3',
        title: '9.3 Alur DHCP (DORA) serta Alokasi Hierarkis ISP, Agregasi Rute, & ICANN',
        summary: 'Host memperoleh IP dan konfigurasi gateway secara otomatis via 4 langkah DHCP DORA di atas UDP port 67/68, sementara jaringan memperoleh blok alamat hierarkis dari ISP dan ICANN yang mendukung Route Aggregation dan More Specific Route.',
        figures: [
          {
            file: 'p09-s14-dhcp-dora.png',
            title: 'Slide PPT 09.14: Sekuens 4 Tahap Handshake DHCP (DORA)',
            alt: 'Diagram urutan pesan DHCP Discover, DHCP Offer, DHCP Request, dan DHCP ACK lengkap dengan port 67/68, yiaddr, dan transaction ID',
            caption: 'Karena klien belum memiliki IP saat baru menyala, pesan dikirim dengan IP sumber 0.0.0.0 ke alamat broadcast 255.255.255.255 (dan frame Ethernet FF-FF-FF-FF-FF-FF).'
          },
          {
            file: 'p09-s19-route-agg.png',
            title: 'Slide PPT 09.19: Hierarchical Addressing & Route Aggregation',
            alt: 'Diagram ISP Fly-By-Night-ISP yang menggabungkan delapan organisasi /23 menjadi satu iklan prefiks agregat 200.23.16.0/20 ke Internet',
            caption: 'Dengan alamat hierarkis, ISP cukup mengumumkan satu baris prefiks /20 untuk mewakili delapan blok organisasi /23 sehingga tabel routing global tetap ringkas.'
          },
          {
            file: 'p09-s21-more-specific.png',
            title: 'Slide PPT 09.21: Penanganan Perpindahan Organisasi lewat More Specific Route',
            alt: 'Diagram ketika Organisasi 1 (200.23.18.0/23) pindah dari Fly-By-Night-ISP ke ISPs-R-Us sehingga router global memakai Longest Prefix Matching',
            caption: 'Saat Organisasi 1 pindah ISP, ISPs-R-Us mengiklankan rute lebih spesifik 200.23.18.0/23. Router di Internet tetap mengarahkan paket dengan benar berkat Longest Prefix Matching (/23 mengalahkan /20).'
          }
        ],
        html: `
<div class="prose-block">
  <p>Mendapatkan alamat IP sebenarnya menjawab dua pertanyaan berbeda: bagaimana satu <em>host</em> mendapat bagian alamat <em>host</em> di jaringan lokalnya, dan bagaimana satu organisasi atau ISP mendapat blok alamat jaringan dari Internet? Untuk pertanyaan pertama, daripada admin mengetik alamat secara manual di setiap laptop, jaringan modern memakai protokol <em>plug-and-play</em> bernama <strong>DHCP (Dynamic Host Configuration Protocol)</strong> yang berjalan di lapisan aplikasi menggunakan protokol UDP (server mendengar di port <strong>67</strong>, klien di port <strong>68</strong>). DHCP memungkinkan pemakaian ulang alamat lewat masa sewa (<em>lease time</em>) dan mengembalikan empat informasi penting sekaligus: alamat IP klien, <em>subnet mask</em>, alamat IP <em>first-hop router (default gateway)</em>, serta nama dan alamat IP server DNS.</p>
  <p>Ketika komputer klien baru bergabung ke jaringan tanpa alamat IP, pertukaran pesan DHCP berlangsung dalam 4 langkah sekuensial yang dikenal dengan singkatan <strong>DORA</strong>:</p>
  <ol>
    <li><strong>DHCP Discover (Client ke Server):</strong> Klien mengirim pesan siaran (<em>broadcast</em>) dengan IP sumber <code>0.0.0.0:68</code> menuju IP tujuan <code>255.255.255.255:67</code> (dibungkus dalam <em>frame</em> Ethernet broadcast <code>FF-FF-FF-FF-FF-FF</code>) beserta sebuah <em>Transaction ID</em> untuk mencari server DHCP yang aktif.</li>
    <li><strong>DHCP Offer (Server ke Client):</strong> Server DHCP yang mendengar membalas (juga secara broadcast ke port 68) dengan menawarkan kandidat alamat IP pada bidang <code>yiaddr</code> (misalnya <code>223.1.2.4</code>) disertai masa sewa (<em>lifetime</em>, contoh 3600 detik).</li>
    <li><strong>DHCP Request (Client ke Server):</strong> Klien memilih salah satu tawaran yang diterima dan mengirimkan konfirmasi bahwa ia menyetujui pemakaian IP tersebut (catatan RFC 2131: dua langkah awal Discover dan Offer boleh dilewati apabila klien mengingat IP lama yang masih ingin diperbarui sewanya).</li>
    <li><strong>DHCP ACK (Server ke Client):</strong> Server mengirimkan pengesahan final berisi alamat IP resmi, <em>subnet mask</em>, <em>default gateway</em>, dan alamat server DNS sehingga klien siap berselancar di jaringan.</li>
  </ol>
  <p>Untuk pertanyaan kedua (bagaimana jaringan mendapatkan blok IP-nya), pembagian dimulai dari badan global <strong>ICANN</strong> yang mendistribusikan blok alamat IP ke lima lembaga registri regional (<em>Regional Internet Registries / RIR</em>), yang kemudian membaginya kepada para ISP (seluruh stok blok IPv4 dari ICANN ke RIR sudah habis dialokasikan pada tahun 2011). Selanjutnya ISP memecah blok besarnya secara hierarkis, misalnya blok <code>200.23.16.0/20</code> dipecah menjadi delapan blok organisasi berukuran <code>/23</code> (Organisasi 0 sampai Organisasi 7). Berkat pembagian hierarkis ini, ISP dapat melakukan <strong>Route Aggregation</strong> (mengumumkan satu rute ringkas <code>200.23.16.0/20</code> ke seluruh Internet tanpa perlu menyiarkan delapan rute terpisah). Dan jika suatu saat Organisasi 1 (<code>200.23.18.0/23</code>) pindah ke ISP pesaing seperti <code>ISPs-R-Us</code>, ISP baru cukup mengumumkan rute spesifik <code>200.23.18.0/23</code>; mekanisme <strong>Longest Prefix Matching</strong> di semua router dunia otomatis memenangkan prefiks <code>/23</code> dibanding <code>/20</code>.</p>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Langkah Pesan DHCP</th><th>Arah Komunikasi</th><th>Alamat IP Asal &amp; Tujuan</th><th>Fungsi &amp; Isi Pesan</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>1. DHCP Discover</strong></td><td>Client -&gt; Server</td><td class="mono">Src: 0.0.0.0:68 -&gt; Dest: 255.255.255.255:67</td><td>Client menyebarkan broadcast mencari server DHCP yang aktif.</td></tr>
      <tr><td><strong>2. DHCP Offer</strong></td><td>Server -&gt; Client</td><td class="mono">Src: IP Server:67 -&gt; Dest: 255.255.255.255:68</td><td>Server menawarkan opsi IP (misal yiaddr 223.1.2.4) dan Lease Time.</td></tr>
      <tr><td><strong>3. DHCP Request</strong></td><td>Client -&gt; Server</td><td class="mono">Src: 0.0.0.0:68 -&gt; Dest: 255.255.255.255:67</td><td>Client mengonfirmasi memilih penawaran IP dari server tertentu.</td></tr>
      <tr><td><strong>4. DHCP ACK</strong></td><td>Server -&gt; Client</td><td class="mono">Src: IP Server:67 -&gt; Dest: 255.255.255.255:68</td><td>Server memberi pengesahan final IP, subnet mask, gateway, dan DNS.</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm09-4',
        title: '9.4 NAT (Network Address Translation): Cara Kerja & Kontroversi Arsitektural',
        summary: 'NAT memetakan banyak IP Privat lokal ke satu IP Publik WAN melalui NAT Translation Table berbasis pasangan IP dan nomor port, meski menuai kontroversi karena melanggar batas layer dan prinsip end-to-end.',
        figures: [
          {
            file: 'p09-s27-nat-table.png',
            title: 'Slide PPT 09.27: Penelusuran 4 Langkah NAT & Tabel Translasi',
            alt: 'Diagram rumah tangga LAN 10.0.0.0/24 di balik NAT router ber-IP publik 138.76.29.7 saat menghubungi server 128.119.40.186 port 80',
            caption: 'NAT router mengganti pasangan (IP Privat, Port Asal) saat paket keluar dan mengembalikannya menggunakan tabel translasi saat paket balasan tiba.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Karena alamat IPv4 32-bit terbatas, jaringan rumah, kampus, dan seluler menggunakan teknik <strong>NAT (Network Address Translation)</strong> agar ratusan perangkat di dalam jaringan lokal dapat berbagi satu saja alamat IP publik untuk mengakses Internet. Di dalam LAN, seluruh perangkat memakai ruang alamat <strong>IP Privat</strong> yang hanya berlaku di lingkungan lokal (<code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, atau <code>192.168.0.0/16</code>). Keuntungannya sangat praktis: organisasi cukup menyewa satu IP publik dari ISP, bebas mengganti skema IP lokal tanpa melapor ke dunia luar, dapat berganti ISP tanpa mengubah konfigurasi perangkat internal, dan perangkat di dalam LAN lebih terlindung karena tidak bisa dihubungi langsung dari luar.</p>
  <p>Bagaimana router NAT tahu harus mengirim paket balasan ke laptop yang mana jika semua paket keluar memakai IP publik yang sama? Jawabannya ada pada kombinasi <strong>nomor port</strong> dan <strong>NAT Translation Table</strong> yang bekerja dalam 4 langkah berurutan (lihat contoh angka pada Slide 09.27):</p>
  <ol>
    <li><strong>Pengiriman dari Host Lokal:</strong> Host lokal <code>10.0.0.1</code> mengirim datagram dari port sumber <code>3345</code> menuju server web <code>128.119.40.186</code> port <code>80</code>.</li>
    <li><strong>Translasi Keluar &amp; Pencatatan Tabel:</strong> Router NAT menangkap paket tersebut, memilih nomor port publik baru yang belum dipakai (misal <code>5001</code>), mencatat pasangan <code>WAN (138.76.29.7, 5001) &lt;-&gt; LAN (10.0.0.1, 3345)</code> di <em>NAT translation table</em>, lalu mengubah alamat sumber paket menjadi <code>138.76.29.7:5001</code> sebelum meneruskannya ke Internet.</li>
    <li><strong>Balasan dari Server Luar:</strong> Server luar membalas dengan menaruh tujuan <code>138.76.29.7</code> port <code>5001</code> karena server mengira berkomunikasi langsung dengan alamat publik router NAT.</li>
    <li><strong>Translasi Masuk ke Host Asli:</strong> Router NAT memeriksa kolom WAN pada tabel translasinya, menemukan kecocokan untuk port <code>5001</code>, lalu mengganti alamat tujuan paket menjadi <code>10.0.0.1:3345</code> dan mengirimkannya ke host yang tepat di dalam LAN.</li>
  </ol>
  <p>Meskipun digunakan secara masif di dunia nyata (termasuk jaringan seluler 4G/5G), NAT sejak awal menuai kritik keras dari arsitek Internet karena empat alasan: secara aturan lapisan jaringan router seharusnya hanya memeriksa hingga Layer 3 (bukan mengubah nomor port Layer 4), kelangkaan alamat seharusnya diselesaikan secara tuntas dengan migrasi ke IPv6, manipulasi nomor port oleh perangkat tengah melanggar prinsip <em>end-to-end argument</em>, serta menimbulkan masalah <em>NAT traversal</em> ketika aplikasi <em>peer-to-peer</em> atau server di balik NAT perlu dihubungi langsung dari luar.</p>
</div>
`
      },
      {
        id: 'm09-5',
        title: '9.5 IPv6: Struktur Header 40-Byte, 3 Fitur yang Dihapus, & Tunneling',
        summary: 'IPv6 memperluas ruang alamat menjadi 128 bit dengan header tetap 40 byte tanpa checksum maupun fragmentasi perantara untuk mempercepat forwarding router, dan bertransisi dari IPv4 melalui teknik Tunneling.',
        figures: [
          {
            file: 'p09-s30-ipv6-header.png',
            title: 'Slide PPT 09.30: Format Datagram IPv6 (40-Byte Fixed Header)',
            alt: 'Diagram layout header IPv6 40 byte dengan alamat sumber dan tujuan 128 bit serta perbandingan fitur IPv4 yang dihapus',
            caption: 'Desain IPv6 memangkas kerumitan router: panjang header selalu tetap 40 byte dan tidak ada lagi perhitungan ulang checksum di tiap hop.'
          },
          {
            file: 'p09-s34-ipv6-tunneling.png',
            title: 'Slide PPT 09.34: IPv6-in-IPv4 Tunneling (Tampilan Logis vs Fisik)',
            alt: 'Diagram tunneling di mana datagram IPv6 dari A ke F dibungkus sebagai payload di dalam datagram IPv4 dari router B menuju router E',
            caption: 'Perhatikan alamatnya: di dalam terowongan IPv4 (B ke C ke D ke E), header luar memakai sumber B dan tujuan E, sedangkan datagram IPv6 di dalamnya tetap menyimpan sumber A dan tujuan F.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Untuk mengatasi habisnya ruang alamat 32-bit secara permanen sekaligus mempercepat pemrosesan paket di router, dirancangkan <strong>IPv6</strong> yang memperbesar panjang alamat menjadi <strong>128 bit</strong> (ditulis dalam format heksadesimal). Selain memperluas kapasitas alamat secara luar biasa, perancang IPv6 merombak struktur <em>header</em> menjadi <strong>panjang tetap (Fixed Header) 40 byte</strong> dan menyediakan bidang <em>Priority</em> serta <em>Flow Label</em> (untuk membedakan perlakuan terhadap aliran paket tertentu, bersama kolom <em>Payload Length</em>, <em>Next Header</em>, dan <em>Hop Limit</em> pengganti TTL).</p>
  <p>Poin yang kerap ditanyakan pada ujian uraian adalah tiga fitur IPv4 yang <strong>sengaja dihapus</strong> dari <em>header</em> dasar IPv6 beserta alasan desainnya. Pertama, <strong>tanpa Header Checksum</strong>, agar router tidak lagi membuang waktu menghitung ulang <em>checksum</em> setiap kali mengurangi nilai <em>Hop Limit</em> di setiap lompatan (deteksi galat cukup ditangani oleh CRC <em>link layer</em> dan <em>checksum</em> TCP/UDP di lapisan transport). Kedua, <strong>tanpa fragmentasi dan reassembly di router perantara</strong>; apabila datagram IPv6 terlalu besar bagi suatu tautan, router langsung membuangnya dan mengirim pesan ICMP "Packet Too Big" agar pengirim asal yang memperkecil ukuran paket. Ketiga, <strong>tanpa bidang Options di header utama</strong> sehingga ukuran header selalu 40 byte; opsi tambahan dipindahkan menjadi bagian rantai protokol yang ditunjuk oleh bidang <em>Next Header</em>.</p>
  <p>Karena miliaran perangkat di Internet tidak mungkin dimatikan serentak pada satu hari ("tidak ada <em>flag day</em>"), jaringan IPv6 dan IPv4 harus hidup berdampingan melalui metode <strong>Tunneling</strong>. Ketika dua router berkemampuan IPv6 (misalnya router <code>B</code> dan <code>E</code>) dipisahkan oleh sekumpulan router lama yang hanya memahami IPv4 (<code>C</code> dan <code>D</code>), router pintu masuk <code>B</code> membungkus seluruh datagram IPv6 asli (yang membawa alamat sumber <code>A</code> dan tujuan <code>F</code>) sebagai <em>payload</em> di dalam datagram IPv4 baru ber-alamat sumber <code>B</code> dan tujuan <code>E</code>. Router IPv4 di tengah jalan meneruskan paket itu layaknya paket IPv4 biasa tanpa sadar ada datagram IPv6 di perutnya, hingga router <code>E</code> membuka bungkus IPv4 tersebut dan melanjutkan datagram IPv6 menuju tujuan <code>F</code>. Meski sudah berjalan lebih dari 25 tahun, adopsi IPv6 masih berlangsung bertahap (sekitar 40% klien mengakses layanan Google lewat IPv6 per data tahun 2023).</p>
</div>
`
      },
      {
        id: 'm09-6',
        title: '9.6 Generalized Forwarding (OpenFlow), Middleboxes, & Prinsip Arsitektur Internet',
        summary: 'OpenFlow menyatukan fungsi router, switch, firewall, dan NAT melalui tabel Match-plus-Action lintas Layer 2-4, sementara Middleboxes (NFV) memperluas fungsi inti IP Hourglass yang berpegang pada End-to-End Argument.',
        figures: [
          {
            file: 'p09-s41-openflow-fields.png',
            title: 'Slide PPT 09.41: 12 Kolom Pencocokan & 4 Aksi pada OpenFlow Flow Table',
            alt: 'Diagram entry flow table OpenFlow menampilkan Match (Ingress Port, MAC, VLAN, IP, TCP/UDP Port), Action, dan Stats',
            caption: 'Berbeda dengan router tradisional yang hanya melihat IP Tujuan, OpenFlow dapat mencocokkan bit header dari Layer 2, Layer 3, dan Layer 4 sekaligus.'
          },
          {
            file: 'p09-s46-openflow-multi.png',
            title: 'Slide PPT 09.46: Orkestrasi Flow Table OpenFlow pada Tiga Switch (s1, s2, s3)',
            alt: 'Contoh topologi tiga switch s1, s2, s3 yang diatur controller agar trafik dari 10.3.*.* menuju 10.2.*.* melewati s3 -> s1 -> s2',
            caption: 'Dengan menyelaraskan aturan Match+Action di tiap switch, pengelola dapat mengarahkan rute berdasarkan kombinasi IP sumber dan IP tujuan (bukan tujuan saja).'
          },
          {
            file: 'p09-s53-ip-hourglass.png',
            title: 'Slide PPT 09.53: Model IP Hourglass & Hadirnya Middleboxes',
            alt: 'Diagram jam pasir IP sebagai pinggang sempit yang dikelilingi oleh middleboxes seperti NAT, Firewall, Caching, dan NFV',
            caption: 'IP menjadi satu-satunya protokol pemersatu (thin waist) di tengah keragaman aplikasi di atas dan media fisik di bawah, walau kini di kelilingi middleboxes.'
          },
          {
            file: 'p09-s55-end-to-end.png',
            title: 'Slide PPT 09.55: Perbandingan End-to-End vs Hop-by-Hop (Saltzer, Reed, Clark 1981)',
            alt: 'Diagram perbandingan implementasi keandalan data di titik ujung aplikasi vs di setiap hop dalam jaringan',
            caption: 'Argumen End-to-End menyatakan fungsi yang hanya bisa dijamin secara utuh oleh aplikasi di ujung pengirim-penerima sebaiknya diletakkan di tepi jaringan, bukan membebani inti jaringan.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Pada akhir Modul 09 di slide perkuliahan, kita diajak melampaui router IP biasa menuju konsep <strong>Generalized Forwarding</strong>. Apabila router klasik hanya menerapkan pencocokan berdasarkan satu kolom (alamat IP tujuan), paradigma <em>generalized forwarding</em> mengabstraksikan setiap perangkat jaringan menjadi mesin aturan <strong>Match-plus-Action</strong> melalui tabel aliran (<em>flow table</em>). Pada standar <strong>OpenFlow</strong>, satu baris aturan terdiri atas tiga komponen: <strong>Match</strong> (mencocokkan pola bit hingga 12 bidang lintas lapisan, mulai dari <em>Ingress Port</em>, <em>Src/Dst MAC</em>, <em>Eth Type</em>, <em>VLAN ID/Priority</em> di Layer 2, <em>IP Src/Dst</em>, <em>Proto</em>, <em>ToS</em> di Layer 3, hingga <em>TCP/UDP Src/Dst Port</em> di Layer 4 dengan dukungan <em>wildcard</em> <code>*</code>), <strong>Action</strong> (meneruskan ke port tertentu, membuang paket / <em>drop</em>, memodifikasi isi <em>header</em>, atau membungkus dan mengirimkannya ke <em>controller</em>), dan <strong>Stats</strong> (penghitung jumlah paket dan byte), disertai nilai <em>priority</em> untuk menengahi aturan yang tumpang-tindih.</p>
  <p>Kehebatan abstraksi <em>match+action</em> ini adalah kemampuannya menyatukan peran empat perangkat yang dahulu terpisah. Jika ia mencocokkan prefiks IP tujuan terpanjang lalu meneruskan ke port keluar, ia bertindak sebagai <strong>Router</strong>. Jika ia mencocokkan alamat MAC tujuan untuk meneruskan atau melakukan <em>flooding</em>, ia bertindak sebagai <strong>Switch</strong>. Jika ia mencocokkan nomor port TCP <code>22</code> (SSH) atau IP pengirim tertentu lalu mengambil aksi <code>drop</code>, ia bertindak sebagai <strong>Firewall</strong>. Dan jika ia mencocokkan IP dan port lalu menuliskan ulang alamat di <em>header</em>, ia bertindak sebagai <strong>NAT</strong>. Pemrograman tingkat lanjut di atas konsep ini terus berkembang hingga melahirkan bahasa pemrograman <em>data plane</em> modern bernama <strong>P4</strong>.</p>
  <p>Seluruh perangkat perantara di luar fungsi dasar router IP murni tersebut (seperti Firewall, IDS, NAT, Load Balancer, dan Cache CDN) dikenal dalam RFC 3234 sebagai <strong>Middleboxes</strong>. Awalnya <em>middleboxes</em> dijual sebagai kotak perangkat keras tertutup (<em>proprietary</em>), tetapi kini bergeser ke perangkat keras terbuka (<em>whitebox</em>) dengan kontrol perangkat lunak terpusat (SDN) dan virtualisasi layanan jaringan di atas server standar yang disebut <strong>NFV (Network Functions Virtualization)</strong>.</p>
  <p>Secara keseluruhan, evolusi Internet tetap berdiri di atas tiga prinsip arsitektur <strong>RFC 1958</strong> dan model <strong>IP Hourglass</strong>: konektivitas sederhana, protokol IP tunggal sebagai "pinggang sempit" (<em>thin waist</em>) yang harus didukung semua perangkat di dunia, serta peletakan kecerdasan dan kompleksitas di tepi jaringan (<em>edge</em>). Prinsip tersebut berakar pada <strong>The End-to-End Argument</strong> (Saltzer, Reed, Clark, 1981) yang menegaskan bahwa fungsi seperti keandalan pengiriman data yang sempurna hanya dapat dijamin secara penuh oleh aplikasi di kedua titik ujung komunikasi; jika diletakkan di tengah jaringan secara <em>hop-by-hop</em>, jaringan menjadi lambat dan tetap tidak dapat menjamin keamanan ujung-ke-ujung. Meskipun kini muncul banyak <em>middleboxes</em> dan infrastruktur komputasi <em>cloud</em> di tepi jaringan pasca-2005, menjaga inti jaringan tetap cepat dan sederhana tetap menjadi kunci skalabilitas Internet.</p>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 09</p>
  <p>Kuasai struktur header 20B IPv4 (terutama TTL dan Checksum), resep menghitung pulau subnet + CIDR, 4 pesan DORA DHCP, tabel translasi IP+Port pada NAT, alasan dihapusnya checksum &amp; fragmentasi pada header 40B IPv6 + konsep Tunneling, serta unifikasi perangkat oleh Match+Action OpenFlow dan End-to-End Argument.</p>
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
    metrics: [
      { label: 'Link State (LS)', value: 'Dijkstra', desc: 'Global Topology Info O(n^2)' },
      { label: 'Distance Vector (DV)', value: 'Bellman-Ford', desc: 'Pertukaran Vektor Tetangga' },
      { label: 'Solusi Loop DV', value: 'Poisoned Rev.', desc: 'Mencegah Count-to-Infinity' },
      { label: 'Kelemahan LS', value: 'Oscillation', desc: 'Ayunan Rute Berbasis Trafik' }
    ],
    intro: 'Sekarang kita naik ke Control Plane di dalam satu jaringan: bagaimana router-router menyusun peta dan menghitung jalur termurah? Di sini ada dua mazhab besar, yaitu Link-State (Dijkstra, pegang peta utuh) dan Distance-Vector (Bellman-Ford, tanya-tanya ke tetangga). Modul ini menyertakan catatan khusus soal graf yang dimodifikasi dosen di Soal Kuis 4, 14, dan 19 agar kamu tidak salah hitung saat UAS.',
    subtopics: [
      {
        id: 'm10-1',
        title: '10.1 Abstraksi Graf Jaringan & Klasifikasi Algoritma Routing',
        summary: 'Jaringan dimodelkan sebagai graf berbobot G=(N,E). Algoritma routing diklasifikasikan menjadi Global (Link-State) vs Decentralized (Distance-Vector), serta Statis vs Dinamis.',
        html: `
<div class="prose-block">
  <p>Tujuan protokol perutean adalah menemukan jalur "terbaik" (biaya terendah, tercepat, atau paling longgar) dari router sumber ke router tujuan. Untuk menghitungnya secara matematis, jaringan dimodelkan sebagai graf berbobot $G = (N, E)$, di mana $N$ adalah himpunan simpul (<em>nodes</em>) yang mewakili router dan $E$ adalah himpunan sisi (<em>links</em>) yang menghubungkan sepasang router. Setiap tautan memiliki bobot biaya $c(a, b)$ yang ditetapkan operator jaringan: nilainya bisa disetel seragam bernilai $1$ (menghitung jumlah lompatan), berbanding terbalik dengan kapasitas <em>bandwidth</em> tautan, atau berbanding lurus dengan tingkat kepadatan trafik. Jika dua simpul tidak terhubung secara langsung, biaya tautannya bernilai tak terhingga ($\\infty$).</p>
  <p>Algoritma routing diklasifikasikan sepanjang dua sumbu utama. Pada sumbu persebaran informasi, terdapat algoritma <strong>Global (Link-State)</strong> di mana setiap router memiliki peta topologi lengkap dan biaya seluruh tautan di jaringan, serta algoritma <strong>Terdesentralisasi (Distance-Vector)</strong> di mana setiap router mula-mula hanya mengetahui biaya ke tetangga langsungnya lalu bertukar perkiraan jarak secara bertahap dengan para tetangganya. Sementara pada sumbu kecepatan adaptasi, rute bisa bersifat <strong>Statis</strong> (berubah lambat, sering kali diatur manual) atau <strong>Dinamis</strong> (diperbarui cepat secara berkala maupun seketika saat ada tautan putus atau perubahan biaya).</p>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Kategori Algoritma</th><th>Penjelasan Informasi Topologi</th><th>Algoritma Utama</th><th>Protokol Internet</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Global / Link State (LS)</strong></td><td>Setiap router memiliki peta topologi menyeluruh melalui broadcast Link-State Advertisements (LSA).</td><td>Dijkstra's Algorithm</td><td>OSPF, IS-IS</td></tr>
      <tr><td><strong>Decentralized / Distance Vector (DV)</strong></td><td>Router hanya mengetahui biaya ke tetangga langsung dan bertukar vektor jarak secara bertahap.</td><td>Bellman-Ford Algorithm</td><td>RIP, EIGRP, BGP (Path-Vector)</td></tr>
    </tbody>
  </table>
</div>
`
      },
      {
        id: 'm10-2',
        title: '10.2 Algoritma Link-State (Dijkstra), Graf Kuis vs Graf Slide, & Route Oscillations',
        summary: 'Dijkstra membutuhkan Link-State Broadcast agar semua router punya peta identik, bekerja dengan kompleksitas komputasi O(n^2) dan pesan O(n^2). Wajib perhatikan perbedaan 3 bobot sisi antara Graf PPT dan Graf Kuis Soal 4/14/19.',
        figures: [
          {
            file: 'r10-dijkstra-graph.png',
            title: 'Gambar 10.1 (Ringkasan): Topologi Graf Standar Slide PPT Kurose-Ross',
            alt: 'Graf jaringan 6 simpul u, v, w, x, y, z pada Modul Ringkasan dengan biaya c(u,v)=2, c(u,w)=5, c(x,w)=3',
            caption: 'Ini adalah graf versi Slide PPT/Ringkasan (c(u,v)=2, c(u,w)=5, c(x,w)=3). Hati-hati, pada Soal Kuis 4, 14, dan 19 dosen mengubah bobot tiga sisi graf ini!'
          },
          {
            file: 'p10-s25-dijkstra-table.png',
            title: 'Slide PPT 10.25: Tabel Penuh Iterasi Dijkstra (Versi Graf Slide PPT)',
            alt: 'Tabel langkah Step 0 sampai Step 5 algoritma Dijkstra pada graf slide PPT menghasilkan urutan u, x, y, v, w, z',
            caption: 'Pada Slide PPT (Slide 25), Step 2 memilih y sebelum v karena urutan abjad/pilihan seri di biaya 2; sebagai catatan, tabel di PDF Ringkasan Hal. 5 sempat menuliskan v sebelum y.'
          },
          {
            file: 'p10-s26-dijkstra-tree.png',
            title: 'Slide PPT 10.26: Least-Cost-Path Tree & Tabel Forwarding Simpul u',
            alt: 'Pohon jalur terpendek dari simpul u beserta tabel forwarding tujuan ke outgoing link',
            caption: 'Setelah tabel iterasi selesai, router menelusuri balik predecessor p(v) untuk membangun pohon jalur terpendek dan menurunkan outgoing link pada forwarding table.'
          },
          {
            file: 'p10-s29-oscillations.png',
            title: 'Slide PPT 10.29: Route Oscillations Akibat Biaya Bergantung Volume Trafik',
            alt: 'Empat fase jaringan berarah menunjukkan trafik yang terus berpindah bolak-balik searah jarum jam dan berlawanan arah jarum jam',
            caption: 'Jika biaya tautan ditentukan langsung oleh beban trafik saat ini, semua router serentak pindah ke jalur kosong sehingga jalur itu langsung penuh dan memicu osilasi terus-menerus.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Algoritma <strong>Link-State (Dijkstra)</strong> hanya bisa bekerja dengan benar dan konsisten apabila terpenuhi prasyarat utamanya: setiap router di dalam satu Autonomous System wajib memiliki peta topologi jaringan secara menyeluruh beserta biaya seluruh tautan melalui mekanisme <strong>Link-State Broadcast</strong> (penyebaran paket LSA ke seluruh jaringan). Dengan peta lengkap yang sama, tiap router menghitung jalur berbiaya terendah dari dirinya (simpul asal $u$) ke semua simpul lain menggunakan empat notasi baku: $c(x, y)$ untuk biaya tautan langsung antara $x$ dan $y$, $D(v)$ untuk estimasi biaya jalur terpendek saat ini dari asal $u$ ke $v$, $p(v)$ untuk simpul pendahulu (<em>predecessor</em>) sebelum $v$ pada jalur tersebut, serta $N'$ untuk himpunan simpul yang biaya terpendeknya sudah dipastikan final.</p>
  <p>Prosedur algoritma Dijkstra berjalan secara terstruktur sebagai berikut:</p>
  <ol>
    <li><strong>Inisialisasi (Step 0):</strong> Tetapkan $N' = \\{u\\}$. Untuk setiap simpul $v$ lainnya, jika $v$ bertetangga langsung dengan $u$ maka isi $D(v) = c(u, v)$ dan $p(v) = u$; jika tidak bertetangga langsung isi $D(v) = \\infty$.</li>
    <li><strong>Pemilihan Simpul Minimum:</strong> Cari satu simpul $w$ yang belum berada di dalam $N'$ dengan nilai $D(w)$ paling kecil, lalu masukkan $w$ ke dalam $N'$ (bila ada nilai seri, ikuti aturan pemecah seri seperti urutan abjad).</li>
    <li><strong>Pembaruan Jarak (Relaxation):</strong> Perbarui $D(v)$ dan $p(v)$ untuk seluruh tetangga $v$ milik $w$ yang belum masuk ke $N'$ menggunakan rumus relaksasi berikut, lalu ulangi langkah 2 dan 3 sampai semua simpul masuk ke $N'$:</li>
  </ol>
  <div class="formula-box">
    <div class="formula-label">Rumus 10.1: Persamaan Relaksasi &amp; Kompleksitas Algoritma Dijkstra</div>
    <div class="formula-math">$$D(v) = \\min\\bigl(D(v),\\; D(w) + c(w, v)\\bigr) \\qquad \\text{dengan} \\qquad T_{\\text{komparasi}} = \\frac{n(n + 1)}{2} \\in O(n^2)$$</div>
    <p class="formula-legend">(di mana $D(v)$ adalah estimasi biaya jalur terpendek menuju simpul $v$, $D(w)$ adalah biaya pasti simpul $w$ yang baru masuk ke $N'$, $c(w, v)$ adalah biaya langsung dari $w$ ke $v$, dan $n$ adalah jumlah total simpul router; dengan <em>priority queue</em> kompleksitas komputasi dapat ditekan menjadi $O(n \\log n)$, sedangkan kompleksitas total pesan <em>link-state broadcast</em> di jaringan berjumlah $n$ router adalah $O(n^2)$).</p>
  </div>
  <div class="warning-box">
    <strong>Temuan Kritis Fact-Check: Perbedaan Bobot Graf Slide PPT vs Graf Kuis (Soal 4, 14, 19)</strong>
    Jangan pernah menghafal buta hasil tabel dari slide! Pada Slide PPT 10.15 dan Modul Ringkasan Hal. 5, bobot grafnya adalah $c(u,v)=2$, $c(u,w)=5$, $c(x,w)=3$, dan $c(v,w)=3$ (bahkan pada tabel Ringkasan Hal. 5 ada selisih penulisan urutan <code>v</code> sebelum <code>y</code> dibanding PPT Slide 25). Pada <strong>Soal Kuis 4, 14, dan 19</strong>, dosen mengubah 4 sisi menjadi $c(u,v)=3$, $c(u,w)=6$, $c(x,w)=4$, dan $c(v,w)=2$ dengan aturan <em>tie-breaking</em> abjad! Ketika Step 2 tiba dengan kandidat $D(v)=3$ dan $D(w)=3$, aturan abjad memilih <code>v</code> lebih dulu sebelum <code>w</code>, menghasilkan urutan $N' = \\{u, x, y, v, w, z\\}$, biaya $D(w)=3$ ($u \\to x \\to y \\to w$) dan $D(z)=4$ ($u \\to x \\to y \\to z$), serta keduanya keluar dari link <code>(u, x)</code>. Gunakan simulator di bawah ini untuk membandingkan kedua versi graf tersebut!
  </div>
  <p>Terakhir, ada satu kelemahan unik yang dapat menimpa algoritma Link-State seperti Dijkstra yang dikenal sebagai <strong>Route Oscillations</strong>. Apabila operator menetapkan biaya tautan secara dinamis berdasarkan volume trafik saat ini dan arah lalu lintasnya, seluruh router bisa secara serempak melihat jalur atas sedang sepi lalu memindahkan semua trafik ke jalur atas. Akibatnya jalur atas mendadak macet dan mahal, sehingga pada siklus berikutnya seluruh router kembali berbondong-bondong pindah ke jalur bawah, berosilasi tanpa henti. Solusi praktisnya adalah menghindari penetapan biaya link yang hanya bergantung pada beban trafik sesaat atau memberi jeda acak antar-router saat mengirim LSA.</p>
</div>
<div id="sim-dijkstra-mount"></div>
`
      },
      {
        id: 'm10-3',
        title: '10.3 Algoritma Distance-Vector (Bellman-Ford) & Difusi Informasi',
        summary: 'Distance-Vector bersifat terdesentralisasi, iteratif, asinkron, dan self-stopping menggunakan persamaan Bellman-Ford tanpa pernah memiliki peta topologi utuh.',
        figures: [
          {
            file: 'p10-s32-bellman-ford.png',
            title: 'Slide PPT 10.32: Contoh Perhitungan Persamaan Bellman-Ford pada Simpul u',
            alt: 'Contoh penghitungan Du(z) = min(2+5, 1+3, 5+3) = 4 dari tetangga v, x, w',
            caption: 'Router u tidak perlu tahu peta seluruh jaringan; ia cukup menanyakan jarak terpendek masing-masing tetangganya (v, x, w) ke z, lalu menjumlahkannya dengan biaya link ke tetangga tersebut.'
          },
          {
            file: 'p10-s48-dv-diffusion.png',
            title: 'Slide PPT 10.48: Difusi Informasi State pada Jaringan Grid 9 Simpul',
            alt: 'Grid 9 simpul a sampai i menunjukkan informasi perubahan di node c menyebar 1 hop per iterasi t=0 hingga t=4',
            caption: 'Karena pertukaran vektor jarak hanya dilakukan ke tetangga langsung, informasi dari simpul c merambat maksimal satu lompatan (hop) pada setiap putaran waktu.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Berbeda total dengan Link-State yang menuntut semua router menyebarkan peta lengkap ke seluruh penjuru jaringan, algoritma <strong>Distance-Vector (DV)</strong> mengambil pendekatan terdesentralisasi: setiap router hanya tahu biaya tautan menuju tetangga langsungnya saja, lalu berulang kali saling bertukar vektor estimasi jarak dengan para tetangganya menggunakan persamaan pemrograman dinamis <strong>Bellman-Ford</strong>:</p>
  <div class="formula-box">
    <div class="formula-label">Rumus 10.2: Persamaan Dinamis Bellman-Ford</div>
    <div class="formula-math">$$D_x(y) = \\min_{v \\in \\mathcal{N}(x)} \\bigl\\{ c(x, v) + D_v(y) \\bigr\\}$$</div>
    <p class="formula-legend">(di mana $D_x(y)$ adalah estimasi biaya rute terpendek dari simpul asal $x$ menuju tujuan $y$, $\\mathcal{N}(x)$ adalah himpunan seluruh tetangga yang terhubung langsung dengan $x$, $c(x, v)$ adalah biaya tautan langsung dari $x$ ke tetangganya $v$, dan $D_v(y)$ adalah estimasi biaya dari tetangga $v$ menuju tujuan $y$ yang diterima melalui pesan vektor jarak).</p>
  </div>
  <p>Cara kerja protokol Distance-Vector memiliki empat sifat operasional penting: <strong>iteratif</strong> dan <strong>asinkron</strong> (router tidak harus menunggu jam serempak; ia langsung menghitung ulang setiap kali biaya tautan lokalnya berubah atau menerima pesan pembaruan vektor jarak dari tetangga), <strong>terdistribusi</strong> (tiap router hanya berkomunikasi dengan tetangga langsungnya), serta <strong>self-stopping</strong> (apabila hasil hitungan ulang tidak mengubah satu pun entri jarak di vektor jaraknya, router berhenti mengirim pesan pemberitahuan ke tetangga sehingga lalu lintas kontrol otomatis senyap saat jaringan sudah konvergen).</p>
</div>
`
      },
      {
        id: 'm10-4',
        title: '10.4 Perubahan Biaya Link: Count-to-Infinity & Solusi Poisoned Reverse',
        summary: 'Pada Distance-Vector, penurunan biaya (good news) menyebar cepat, tetapi kenaikan biaya tajam (bad news) memicu routing loop Count-to-Infinity yang dapat diredam untuk 2 simpul memakai teknik Poisoned Reverse.',
        figures: [
          {
            file: 'p10-s50-count-to-infinity.png',
            title: 'Slide PPT 10.50: Masalah Bad News Travels Slow (Count-to-Infinity)',
            alt: 'Graf segitiga x, y, z di mana biaya c(x,y) naik dari 4 menjadi 60 sementara c(y,z)=1 dan c(z,x)=50 memicu loop saling memperbarui 6, 7, 8, 9',
            caption: 'Karena z sebelumnya mengiklankan rute ke x berbiaya 5 (yang aslinya melewati y!), ketika link x-y melonjak jadi 60, y malah mengirim ke z sehingga keduanya terjebak dalam loop saling menaikkan biaya.'
          }
        ],
        html: `
<div class="prose-block">
  <p>Kelemahan terbesar Distance-Vector muncul ketika kondisi tautan berubah secara dinamis. Saat biaya tautan turun (misalnya $c(x, y)$ membaik dari $4$ menjadi $1$), kabar baik ini merambat sangat cepat (<em>good news travels fast</em>) dan konvergen hanya dalam dua langkah pertukaran pesan. Sebaliknya, ketika biaya tautan naik drastis (misalnya $c(x, y)$ melonjak dari $4$ menjadi $60$ sementara $c(y, z) = 1$ dan $c(z, x) = 50$), kabar buruk merambat sangat lambat (<em>bad news travels slow</em>) dan menimbulkan masalah <strong>Count-to-Infinity</strong>.</p>
  <p>Mengapa bisa terjadi <em>looping</em>? Sebelum kerusakan terjadi, $z$ mengetahui bahwa rute termurahnya ke $x$ adalah $5$ (yakni $z \\to y \\to x$ sebesar $1 + 4 = 5$). Begitu $c(x, y)$ berubah menjadi $60$, $y$ tidak lagi mau lewat tautan langsung sebesar $60$, lalu ia melihat catatan lamanya bahwa $z$ punya jalan ke $x$ dengan biaya $5$ (padahal jalan itu dulu melewati $y$ sendiri!). Maka $y$ mengira bisa lewat $z$ dengan biaya $1 + 5 = 6$ lalu menyiarkan $D_y(x) = 6$ ke $z$. Mendengar rute lewat $y$ naik menjadi $6$, $z$ memperbarui biayanya menjadi $1 + 6 = 7$ dan mengirim balik ke $y$. Mereka berdua terus berbalas pantun menaikkan angka menjadi $8, 9, 10, \\dots$ hingga akhirnya melampaui angka $50$ ketika $z$ baru sadar lebih murah memakai tautan langsungnya $c(z, x) = 50$.</p>
  <p>Untuk memotong siklus pantul antara dua router yang bertetangga, digunakan teknik <strong>Poisoned Reverse</strong>: apabila simpul $z$ meneruskan paket ke tujuan $x$ dengan cara melewati tetangganya $y$, maka $z$ akan "meracuni" iklannya kepada $y$ dengan berpura-pura mengaku bahwa biayanya menuju $x$ adalah tak terhingga ($D_z(x) = \\infty$). Akibatnya, ketika $c(x, y)$ melonjak jadi $60$, $y$ melihat $D_z(x) = \\infty$ dan tidak pernah mencoba memutar balik paket lewat $z$. Namun perlu dicatat sebagai kedalaman materi UAS: <em>Poisoned Reverse</em> hanya ampuh memutus <em>loop</em> yang melibatkan dua simpul bertetangga langsung, dan tetap dapat ditembus apabila terjadi siklus putaran yang melibatkan tiga simpul atau lebih.</p>
</div>
<div id="sim-dv-mount"></div>
`
      },
      {
        id: 'm10-5',
        title: '10.5 Perbandingan Menyeluruh Link-State vs Distance-Vector',
        summary: 'Link-State unggul dalam konvergensi deterministik dan ketahanan terhadap peretasan router, sedangkan Distance-Vector hanya bertukar data lokal dengan tetangga namun rentan terhadap loop dan black-holing.',
        html: `
<div class="prose-block">
  <p>Sebelum melangkah ke protokol dunia nyata di Modul 11, pastikan kamu menguasai perbandingan tiga aspek utama antara <em>Link-State (LS)</em> dan <em>Distance-Vector (DV)</em>, terutama aspek ketahanan (<em>robustness</em>) yang sangat bagus diangkat menjadi pertanyaan analisis uraian:</p>
</div>
<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th>Kriteria Perbandingan</th>
        <th>Link-State (Dijkstra / OSPF)</th>
        <th>Distance-Vector (Bellman-Ford / RIP)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Kompleksitas Pesan</strong></td>
        <td>Setiap $n$ router menyiarkan LSA melintasi $O(n)$ tautan sehingga total pesan sebesar $O(n^2)$.</td>
        <td>Pertukaran vektor jarak hanya terjadi antara dua tetangga yang terhubung langsung.</td>
      </tr>
      <tr>
        <td><strong>Kecepatan Konvergensi</strong></td>
        <td>Algoritma $O(n^2)$ (atau $O(n \\log n)$), cepat konvergen, tetapi berisiko mengalami <em>route oscillations</em> jika biaya bergantung trafik.</td>
        <td>Waktu konvergensi bervariasi; rentan terhadap <em>routing loops</em> dan lambat saat kabar buruk (<em>count-to-infinity</em>).</td>
      </tr>
      <tr>
        <td><strong>Robustness (Jika Router Rusak / Diretas)</strong></td>
        <td>Router rusak hanya dapat menyiarkan biaya tautan yang melekat padanya saja. Setiap router lain menghitung tabel forwarding miliknya sendiri secara independen sehingga kerusakan lebih terisolasi.</td>
        <td>Router rusak dapat mengaku punya rute berbiaya sangat murah (misal 0) ke mana saja sehingga menyedot trafik jaringan (<strong>black-holing</strong>). Kesalahan tersebar luas karena hasil hitungan satu router langsung dipakai oleh router lain.</td>
      </tr>
    </tbody>
  </table>
</div>
<div class="takeaway-box">
  <p class="takeaway-title">Inti Siap Ujian Modul 10</p>
  <p>Ingat rumus relaksasi Dijkstra dan bedakan bobot Graf Slide vs Graf Kuis (4, 14, 19). Pada Distance-Vector, kuasai mengapa kabar buruk memicu Count-to-Infinity, cara kerja Poisoned Reverse, serta mengapa LS lebih tahan terhadap error propagasi black-holing dibanding DV.</p>
</div>
`
      }
    ]
  }
];
