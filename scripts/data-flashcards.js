/* ==========================================================================
   DATA FLASHCARD REVIEW (MODUL 08-13, ANTI-TERTUKAR, ALGORITMA, & KUIS)
   ========================================================================== */

var FLASHCARDS = [
  // ======================== MODUL 08: ROUTER & DATA PLANE ========================
  {
    id: 'fc-m08-1',
    category: 'm08',
    tag: 'Modul 08 • Konsep Dasar',
    front: 'Apa perbedaan mendasar antara Forwarding dan Routing?',
    back: '<strong>Forwarding (Data Plane):</strong> Tindakan lokal di dalam satu router untuk memindahkan paket dari port input ke port output yang sesuai berdasarkan tabel forwarding (kecepatan nanodetik, hardware).<br><br><strong>Routing (Control Plane):</strong> Proses global antar-router untuk menentukan jalur ujung-ke-ujung (end-to-end) dari sumber ke tujuan menggunakan algoritma routing (OSPF, BGP, SDN).'
  },
  {
    id: 'fc-m08-2',
    category: 'm08',
    tag: 'Modul 08 • Algoritma Lookup',
    front: 'Bagaimana cara kerja Longest Prefix Matching (LPM) pada Input Port?',
    back: 'Ketika alamat IP tujuan cocok dengan lebih dari satu entri di tabel forwarding, router <strong>memilih entri dengan prefix (jumlah bit network / CIDR) terpanjang</strong>.<br><br><em>Contoh:</em> Jika IP cocok dengan <code>/16</code> dan <code>/24</code>, maka <code>/24</code> yang dipilih karena lebih spesifik.'
  },
  {
    id: 'fc-m08-3',
    category: 'm08',
    tag: 'Modul 08 • Arsitektur Router',
    front: 'Sebutkan 3 jenis Switching Fabric pada router dan urutkan dari yang paling lambat ke paling cepat!',
    back: '1. <strong>Via Memory:</strong> Paket disalin ke memori CPU lalu ke output port (paling lambat, dibatasi bandwidth memori).<br>2. <strong>Via Bus:</strong> Paket lewat satu shared bus (dibatasi kecepatan bus, 1 paket per waktu).<br>3. <strong>Via Interconnection Network (Crossbar):</strong> Jalur paralel multi-bus sehingga banyak paket bisa ditransfer bersamaan (paling cepat).'
  },
  {
    id: 'fc-m08-4',
    category: 'm08',
    tag: 'Modul 08 • Antrean (Queueing)',
    front: 'Apa itu Head-of-Line (HOL) Blocking dan di mana terjadinya?',
    back: '<strong>HOL Blocking</strong> terjadi di <strong>Input Port Queue</strong> ketika paket di posisi paling depan antrean tertahan (karena port output tujuannya sedang sibuk), sehingga ikut memblokir paket-paket di belakangnya meskipun port output tujuan paket di belakangnya sedang kosong.'
  },
  {
    id: 'fc-m08-5',
    category: 'm08',
    tag: 'Modul 08 • Penjadwalan',
    front: 'Apa perbedaan Drop-Tail, RED (Random Early Detection), dan WFQ (Weighted Fair Queueing)?',
    back: '• <strong>Drop-Tail:</strong> Membuang paket baru jika buffer sudah penuh 100%.<br>• <strong>RED:</strong> Membuang/menandai paket secara probabilistik <em>sebelum</em> buffer penuh untuk memberi sinyal kemacetan lebih awal ke TCP.<br>• <strong>WFQ:</strong> Membagi bandwidth output secara adil berdasarkan bobot (weight) tiap kelas/aliran trafik.'
  },

  // ======================== MODUL 09: IP, DHCP, NAT, IPV6 ========================
  {
    id: 'fc-m09-1',
    category: 'm09',
    tag: 'Modul 09 • Header IPv4',
    front: 'Apa fungsi field TTL (Time-To-Live) dan Protocol pada header IPv4?',
    back: '• <strong>TTL:</strong> Batas jumlah hop (router). Nilainya dikurangi 1 di setiap router; jika mencapai 0, paket dibuang dan router mengirim ICMP <em>Time Exceeded</em> (mencegah routing loop abadi).<br>• <strong>Protocol:</strong> Menunjukkan protokol transport layer tujuan di dalam payload IP (misal: <code>6</code> = TCP, <code>17</code> = UDP, <code>1</code> = ICMP).'
  },
  {
    id: 'fc-m09-2',
    category: 'm09',
    tag: 'Modul 09 • Subnetting & CIDR',
    front: 'Jika diberikan blok IP 192.168.10.0/26, berapa jumlah total IP, jumlah host usable, dan subnet mask-nya?',
    back: '• Prefix <code>/26</code> berarti sisa bit host = $32 - 26 = 6$ bit.<br>• Total IP = $2^6 = 64$ alamat.<br>• Host usable = $64 - 2 = 62$ host (dikurangi Network ID dan Broadcast).<br>• Subnet Mask = <code>255.255.255.192</code>.'
  },
  {
    id: 'fc-m09-3',
    category: 'm09',
    tag: 'Modul 09 • Protokol DHCP',
    front: 'Sebutkan 4 tahap pertukaran pesan DHCP (DORA) beserta sifatnya (Broadcast/Unicast)!',
    back: '1. <strong>Discover</strong> (Client $\\rightarrow$ Broadcast <code>255.255.255.255</code>): Mencari DHCP server.<br>2. <strong>Offer</strong> (Server $\\rightarrow$ Broadcast/Unicast): Menawarkan IP.<br>3. <strong>Request</strong> (Client $\\rightarrow$ Broadcast): Memilih/meminta IP yang ditawarkan.<br>4. <strong>ACK</strong> (Server $\\rightarrow$ Broadcast/Unicast): Mengonfirmasi peminjaman (lease) IP, subnet mask, gateway, dan DNS.'
  },
  {
    id: 'fc-m09-4',
    category: 'm09',
    tag: 'Modul 09 • NAT',
    front: 'Bagaimana cara kerja NAT (Network Address Translation) memetakan banyak host privat ke 1 IP publik?',
    back: 'Router NAT menggunakan <strong>NAT Translation Table</strong> yang memetakan pasangan <code>(IP Publik, Port Publik Baru)</code> ke <code>(IP Privat, Port Asli)</code>.<br><br>Saat paket keluar, IP & Port sumber diganti. Saat balasan masuk, router melihat Port tujuan pada tabel NAT untuk mengembalikannya ke host privat yang tepat.'
  },
  {
    id: 'fc-m09-5',
    category: 'm09',
    tag: 'Modul 09 • IPv6',
    front: 'Sebutkan 3 perbedaan utama IPv6 dibanding IPv4!',
    back: '1. <strong>Ukuran Alamat:</strong> 128-bit (vs 32-bit pada IPv4).<br>2. <strong>Header Tetap:</strong> Ukuran header tetap 40 byte (lebih cepat diproses).<br>3. <strong>Tanpa Fragmentasi di Router & Tanpa Checksum:</strong> Router tidak melakukan fragmentasi (dilakukan oleh pengirim via Path MTU Discovery) dan tidak menghitung ulang checksum di tiap hop.'
  },
  {
    id: 'fc-m09-6',
    category: 'm09',
    tag: 'Modul 09 • Transisi IPv6',
    front: 'Apa itu Tunneling pada transisi IPv4 ke IPv6?',
    back: '<strong>Tunneling</strong> adalah teknik membungkus (enkapsulasi) datagram <strong>IPv6 utuh sebagai payload di dalam datagram IPv4</strong> agar bisa melewati jaringan/router yang hanya mendukung IPv4.'
  },
  {
    id: 'fc-m09-7',
    category: 'm09',
    tag: 'Modul 09 • Generalized Forwarding',
    front: 'Apa konsep utama Generalized Forwarding (OpenFlow)?',
    back: 'Setiap switch/router memiliki <strong>Flow Table</strong> dengan pola <strong>Match + Action</strong>. Pencocokan (Match) bisa dilakukan pada berbagai field header (L2 MAC, L3 IP, L4 Port), dan aksinya (Action) bisa berupa <em>Forward</em>, <em>Drop</em>, atau <em>Modify Field</em>.'
  },

  // ======================== MODUL 10: ROUTING ALGORITHMS ========================
  {
    id: 'fc-m10-1',
    category: 'm10',
    tag: 'Modul 10 • Algoritma Dijkstra',
    front: 'Bagaimana prinsip kerja Link-State Routing (Algoritma Dijkstra) dan berapa kompleksitasnya?',
    back: '• <strong>Global Information:</strong> Semua router mengetahui topologi lengkap dan bobot seluruh link lewat <em>Link-State Broadcast</em>.<br>• <strong>Cara Kerja:</strong> Menghitung jalur terpendek dari 1 sumber ke semua node lain secara iteratif (greedy).<br>• <strong>Kompleksitas:</strong> $O(n^2)$ dengan implementasi array sederhana, atau $O(E \\log V)$ dengan min-heap.'
  },
  {
    id: 'fc-m10-2',
    category: 'm10',
    tag: 'Modul 10 • Masalah Dijkstra',
    front: 'Mengapa Link-State Routing bisa mengalami Route Oscillation?',
    back: 'Jika bobot (cost) link bergantung pada beban trafik yang sedang lewat, semua router akan serentak memindahkan trafik ke jalur yang tampak kosong, lalu jalur itu menjadi macet, dan mereka serentak pindah lagi secara bolak-balik (oscillation).'
  },
  {
    id: 'fc-m10-3',
    category: 'm10',
    tag: 'Modul 10 • Algoritma Bellman-Ford',
    front: 'Tuliskan persamaan Bellman-Ford pada Distance-Vector (DV) Routing!',
    back: '$$D_x(y) = \\min_v \\{ c(x,v) + D_v(y) \\}$$<br>Artinya: Jarak terpendek dari node $x$ ke $y$ adalah nilai minimum dari biaya ke tetangga langsung $v$ ditambah jarak terpendek yang dilaporkan tetangga $v$ ke $y$.<br>• <strong>Sifat:</strong> Terdistribusi, asinkron, dan hanya bertukar informasi dengan <strong>tetangga langsung</strong>.'
  },
  {
    id: 'fc-m10-4',
    category: 'm10',
    tag: 'Modul 10 • Masalah DV',
    front: 'Apa itu Count-to-Infinity pada Distance-Vector dan bagaimana Poisoned Reverse mengatasinya?',
    back: '• <strong>Count-to-Infinity:</strong> Berita buruk (link putus) menyebar lambat; dua router saling mengira bisa mencapai tujuan lewat satu sama lain sehingga biaya naik terus.<br>• <strong>Poisoned Reverse:</strong> Jika router $Z$ mencapai $X$ melalui $Y$, maka $Z$ akan mengiklankan jaraknya ke $X$ sebagai $\\infty$ (tak hingga) kepada $Y$ agar $Y$ tidak memutar balik lewat $Z$.'
  },

  // ======================== MODUL 11: OSPF & BGP ========================
  {
    id: 'fc-m11-1',
    category: 'm11',
    tag: 'Modul 11 • Autonomous System',
    front: 'Mengapa internet dibagi menjadi Autonomous System (AS)?',
    back: '1. <strong>Skalabilitas:</strong> Tabel routing tidak membengkak menyimpan jutaan router global.<br>2. <strong>Otonomi Administratif:</strong> Setiap organisasi/ISP bebas mengatur kebijakan dan protokol routing internalnya sendiri (Intra-AS).'
  },
  {
    id: 'fc-m11-2',
    category: 'm11',
    tag: 'Modul 11 • Hierarchical OSPF',
    front: 'Sebutkan komponen arsitektur Two-Level Hierarchical OSPF!',
    back: '1. <strong>Local Areas:</strong> Area-area lokal di mana router menjalankan OSPF hanya untuk topologi area tersebut.<br>2. <strong>Backbone Area (Area 0):</strong> Area pusat yang menghubungkan semua local area.<br>3. <strong>Area Border Router (ABR):</strong> Router perbatasan yang merangkum rute dari local area ke backbone.<br>4. <strong>AS Boundary Router (ASBR):</strong> Router yang terhubung ke AS lain (menjalankan BGP).'
  },
  {
    id: 'fc-m11-3',
    category: 'm11',
    tag: 'Modul 11 • Protokol BGP',
    front: 'Sebutkan 4 tipe pesan protokol BGP (berjalan di atas TCP port 179)!',
    back: '1. <strong>OPEN:</strong> Membuka sesi TCP dengan peer BGP dan autentikasi.<br>2. <strong>UPDATE:</strong> Mengiklankan rute baru atau mencabut (withdraw) rute lama.<br>3. <strong>KEEPALIVE:</strong> Menjaga koneksi tetap hidup jika tidak ada UPDATE.<br>4. <strong>NOTIFICATION:</strong> Melaporkan error atau menutup koneksi.'
  },
  {
    id: 'fc-m11-4',
    category: 'm11',
    tag: 'Modul 11 • Atribut BGP',
    front: 'Apa fungsi atribut BGP AS-PATH dan NEXT-HOP?',
    back: '• <strong>AS-PATH:</strong> Daftar AS yang telah dilewati iklan rute (digunakan untuk mendeteksi loop dan memilih jalur AS terpendek).<br>• <strong>NEXT-HOP:</strong> Alamat IP router perbatasan (gateway) pertama di AS berikutnya untuk menuju prefix tersebut.'
  },
  {
    id: 'fc-m11-5',
    category: 'm11',
    tag: 'Modul 11 • Seleksi Rute BGP',
    front: 'Urutkan prioritas seleksi rute BGP dari yang tertinggi ke terendah!',
    back: '1. <strong>LOCAL-PREF</strong> tertinggi (kebijakan lokal/bisnis).<br>2. <strong>AS-PATH</strong> terpendek.<br>3. <strong>Hot Potato Routing:</strong> Router NEXT-HOP terdekat berdasarkan biaya Intra-AS (OSPF).<br>4. <strong>Tie-breaker:</strong> BGP Identifier (IP) terkecil.'
  },
  {
    id: 'fc-m11-6',
    category: 'm11',
    tag: 'Modul 11 • Hot Potato Routing',
    front: 'Apa itu Hot Potato Routing pada BGP?',
    back: 'Strategi di mana sebuah AS berusaha <strong>mengeluarkan paket dari jaringannya sendiri secepat mungkin</strong> dengan memilih gateway keluar (NEXT-HOP) yang memiliki biaya Intra-AS (OSPF) paling kecil, tanpa peduli seberapa jauh sisa perjalanan di AS luar.'
  },
  {
    id: 'fc-m11-7',
    category: 'm11',
    tag: 'Modul 11 • Kebijakan BGP',
    front: 'Mengapa ISP B tidak mau mengiklankan rute dari ISP A ke ISP C jika A dan C adalah peer/kompetitor?',
    back: 'Untuk <strong>mencegah transit gratis (no free transit)</strong>. Jika B mengiklankan rute A ke C, maka trafik A $\\leftrightarrow$ C akan numpang lewat jaringan B tanpa B dibayar oleh A maupun C.'
  },

  // ======================== MODUL 12: SDN, ICMP, MANAJEMEN ========================
  {
    id: 'fc-m12-1',
    category: 'm12',
    tag: 'Modul 12 • Arsitektur SDN',
    front: 'Sebutkan 3 lapisan utama dalam arsitektur SDN (Software-Defined Networking)!',
    back: '1. <strong>Data Plane (Switches):</strong> Perangkat keras/lunak sederhana yang hanya melakukan Match+Action.<br>2. <strong>SDN Controller (Control Plane):</strong> Mengelola state jaringan, berkomunikasi dengan switch via <em>Southbound API (OpenFlow)</em>.<br>3. <strong>Network Control Applications:</strong> Aplikasi routing, firewall, load balancer yang berkomunikasi dengan controller via <em>Northbound API</em>.'
  },
  {
    id: 'fc-m12-2',
    category: 'm12',
    tag: 'Modul 12 • Pesan OpenFlow',
    front: 'Apa fungsi pesan OpenFlow: Packet-In, Flow-Mod, dan Port-Status?',
    back: '• <strong>Packet-In (Switch $\\rightarrow$ Controller):</strong> Mengirim paket yang tidak cocok dengan flow table ke controller.<br>• <strong>Flow-Mod (Controller $\\rightarrow$ Switch):</strong> Memasang, mengubah, atau menghapus aturan di flow table.<br>• <strong>Port-Status (Switch $\\rightarrow$ Controller):</strong> Melaporkan jika ada port/link yang mati atau hidup.'
  },
  {
    id: 'fc-m12-3',
    category: 'm12',
    tag: 'Modul 12 • ICMP & Traceroute',
    front: 'Bagaimana mekanisme Traceroute memetakan setiap router di sepanjang jalur?',
    back: 'Pengirim mengirim paket UDP/ICMP dengan nilai <strong>TTL = 1, 2, 3, ...</strong> secara bertahap.<br>Setiap router yang menurunkan TTL menjadi 0 akan membuang paket dan membalas dengan <strong>ICMP Time Exceeded (Type 11, Code 0)</strong> beserta IP router tersebut, sehingga RTT dan hop tercatat. Saat mencapai tujuan, tujuan membalas <strong>ICMP Port Unreachable (Type 3, Code 3)</strong>.'
  },
  {
    id: 'fc-m12-4',
    category: 'm12',
    tag: 'Modul 12 • SNMP vs NETCONF',
    front: 'Apa perbedaan cara kerja SNMP (MIB) dengan NETCONF/YANG dalam manajemen jaringan?',
    back: '• <strong>SNMP:</strong> Berbasis UDP, menggunakan <em>MIB</em> untuk membaca/menulis variabel perangkat satu per satu (Request/Response) dan <em>Trap</em> untuk notifikasi darurat. Kurang cocok untuk konfigurasi massal yang transaksional.<br>• <strong>NETCONF/YANG:</strong> Berbasis SSH/XML/RPC, mendukung transaksi (commit/rollback) dan validasi skema data menggunakan bahasa pemodelan <strong>YANG</strong>.'
  },

  // ======================== MODUL 13: LINK LAYER, MAC, SWITCH, VLAN, MPLS ========================
  {
    id: 'fc-m13-1',
    category: 'm13',
    tag: 'Modul 13 • Multiple Access',
    front: 'Bandingkan efisiensi maksimum Slotted ALOHA dan Pure ALOHA!',
    back: '• <strong>Slotted ALOHA:</strong> Waktu dibagi menjadi slot diskrit; efisiensi maksimum $= 1/e \\approx 37\\%$.<br>• <strong>Pure ALOHA:</strong> Kirim kapan saja tanpa sinkronisasi slot; rentan tabrakan 2x lebih lama, efisiensi maksimum $= 1/(2e) \\approx 18\\%$.'
  },
  {
    id: 'fc-m13-2',
    category: 'm13',
    tag: 'Modul 13 • CSMA/CD',
    front: 'Bagaimana cara kerja CSMA/CD (Ethernet) saat mendeteksi tabrakan (collision)?',
    back: '1. <strong>Carrier Sense:</strong> Dengarkan kanal sebelum mengirim.<br>2. <strong>Collision Detection:</strong> Jika ada tabrakan saat mengirim, hentikan transmisi dan kirim <em>Jam Signal</em>.<br>3. <strong>Binary Exponential Backoff:</strong> Tunggu waktu acak dari $\{0, 1, \\dots, 2^m - 1\}$ slot sebelum mencoba lagi (di mana $m$ adalah jumlah tabrakan).'
  },
  {
    id: 'fc-m13-3',
    category: 'm13',
    tag: 'Modul 13 • ARP',
    front: 'Bagaimana cara kerja ARP (Address Resolution Protocol) menerjemahkan IP ke MAC?',
    back: 'Host mengirim <strong>ARP Request secara Broadcast</strong> (<code>FF:FF:FF:FF:FF:FF</code>) di dalam subnet lokal: <em>"Siapa yang punya IP X?"</em>.<br>Hanya pemilik IP X yang membalas dengan <strong>ARP Reply secara Unicast</strong> berisi alamat MAC-nya, lalu disimpan di ARP Table (dengan TTL).'
  },
  {
    id: 'fc-m13-4',
    category: 'm13',
    tag: 'Modul 13 • Lintas Subnet',
    front: 'Saat paket melewati Router dari Subnet A ke Subnet B, alamat mana yang berubah dan mana yang tetap?',
    back: '• <strong>Alamat IP (Layer 3):</strong> <strong>TETAP</strong> (IP Sumber dan IP Tujuan tidak berubah dari awal sampai akhir).<br>• <strong>Alamat MAC (Layer 2):</strong> <strong>BERUBAH di setiap hop</strong> (MAC Sumber = interface router keluar, MAC Tujuan = MAC router berikutnya atau host tujuan).'
  },
  {
    id: 'fc-m13-5',
    category: 'm13',
    tag: 'Modul 13 • Self-Learning Switch',
    front: 'Bagaimana cara kerja Self-Learning Switch saat menerima frame?',
    back: '1. Catat <strong>MAC Sumber + Port Masuk</strong> ke dalam Switch Table.<br>2. Cek <strong>MAC Tujuan</strong> di tabel:<br>   • Jika ada dan portnya sama dengan port masuk $\\rightarrow$ <em>Drop</em>.<br>   • Jika ada dan portnya beda $\\rightarrow$ <em>Forward</em> ke port tersebut.<br>   • Jika tidak ada $\\rightarrow$ <em>Flood</em> (kirim ke semua port kecuali port masuk).'
  },
  {
    id: 'fc-m13-6',
    category: 'm13',
    tag: 'Modul 13 • VLAN & MPLS',
    front: 'Apa fungsi VLAN (IEEE 802.1Q) dan MPLS?',
    back: '• <strong>VLAN (802.1Q):</strong> Memisahkan 1 switch fisik menjadi beberapa broadcast domain logis; menggunakan tag 4-byte pada frame saat melewati <em>Trunk Port</em> antar-switch.<br>• <strong>MPLS:</strong> Meneruskan paket berdasarkan <strong>Label tetap</strong> (antara header L2 dan L3) tanpa perlu melakukan Longest Prefix Matching IP di setiap router inti.'
  },

  // ======================== ANTI-TERTUKAR (PERBANDINGAN ISTILAH) ========================
  {
    id: 'fc-diff-1',
    category: 'diff',
    tag: 'Anti-Tertukar • BGP',
    front: 'Apa perbedaan eBGP dan iBGP?',
    back: '• <strong>eBGP (External BGP):</strong> Berjalan antar-router yang berada di <strong>AS yang berbeda</strong> (biasanya terhubung langsung secara fisik).<br>• <strong>iBGP (Internal BGP):</strong> Berjalan antar-router di <strong>dalam AS yang sama</strong> untuk menyebarkan informasi rute eksternal yang didapat dari eBGP ke seluruh router internal.'
  },
  {
    id: 'fc-diff-2',
    category: 'diff',
    tag: 'Anti-Tertukar • Resolusi Alamat',
    front: 'Apa perbedaan ARP dan DNS?',
    back: '• <strong>ARP (Layer 2/3):</strong> Menerjemahkan <strong>IP Address $\\rightarrow$ MAC Address</strong>, bekerja hanya di <strong>satu subnet lokal</strong> (via Broadcast).<br>• <strong>DNS (Layer 7):</strong> Menerjemahkan <strong>Domain Name (URL) $\\rightarrow$ IP Address</strong>, bekerja secara <strong>global</strong> di seluruh internet.'
  },
  {
    id: 'fc-diff-3',
    category: 'diff',
    tag: 'Anti-Tertukar • Perangkat Jaringan',
    front: 'Apa perbedaan Switch (Layer 2) dan Router (Layer 3)?',
    back: '• <strong>Switch:</strong> Bekerja di Layer 2 (MAC), meneruskan frame dalam satu subnet, <strong>tidak memutus broadcast domain</strong>, plug-and-play (self-learning).<br>• <strong>Router:</strong> Bekerja di Layer 3 (IP), menghubungkan antar-subnet/jaringan berbeda, <strong>memutus broadcast domain</strong>, menjalankan algoritma routing.'
  },
  {
    id: 'fc-diff-4',
    category: 'diff',
    tag: 'Anti-Tertukar • Routing',
    front: 'Apa perbedaan Link-State (OSPF) dan Distance-Vector (RIP)?',
    back: '• <strong>Link-State (Dijkstra):</strong> Tiap router punya peta topologi <strong>lengkap</strong> (global), mengirim info ke <strong>seluruh jaringan</strong> (flooding), konvergensi cepat.<br>• <strong>Distance-Vector (Bellman-Ford):</strong> Tiap router hanya tahu jarak ke tujuan lewat tetangga, mengirim info <strong>hanya ke tetangga langsung</strong>, rentan <em>count-to-infinity</em>.'
  },
  {
    id: 'fc-diff-5',
    category: 'diff',
    tag: 'Anti-Tertukar • SNMP',
    front: 'Apa perbedaan SNMP Request/Response dan SNMP Trap?',
    back: '• <strong>Request/Response:</strong> Dimulai oleh <strong>Managing Server</strong> (polling berkala) untuk membaca/mengubah nilai MIB pada agent.<br>• <strong>Trap:</strong> Dimulai oleh <strong>Managed Device (Agent)</strong> secara proaktif untuk langsung melapor ke server saat terjadi kejadian abnormal/darurat.'
  },
  {
    id: 'fc-tugas1-1',
    category: 'm09',
    tag: 'Tugas 1 • Subnetting Cepat',
    front: 'Bagaimana cara cepat menentukan Block Size, Alamat Jaringan, Broadcast, dan Total Host dari IP/prefix?',
    back: '1. Tentukan oktet kritis: <strong>oktet ke-4</strong> jika <code>/25–/30</code> (sisa bit = <code>32 - prefix</code>) atau <strong>oktet ke-3</strong> jika <code>/17–/23</code> (sisa bit = <code>24 - prefix</code>).<br>2. <strong>Block Size</strong> = $2^{\\text{sisa bit}}$.<br>3. <strong>Alamat Jaringan</strong> = kelipatan Block Size $\\le$ angka IP (semua bit host = <code>0</code>).<br>4. <strong>Broadcast</strong> = Jaringan + Block Size - 1 (semua bit host = <code>1</code>).<br>5. <strong>Total Host</strong> = $2^{32 - \\text{prefix}} - 2$.'
  },
  {
    id: 'fc-tugas1-2',
    category: 'm09',
    tag: 'Tugas 1 • Desain Subnetting',
    front: 'Blok 192.168.100.0/24 dipakai untuk 4 LAN (25 host/LAN) + 1 kabel antar-router (R1-R2). Berapa bit yang dipinjam dan berapa prefix barunya?',
    back: '• Butuh <strong>5 subnet</strong> (4 LAN + <strong>1 kabel R1-R2</strong>).<br>• Cari $2^n \\ge 5 \\rightarrow n = 3$ bit ($2^3 = 8$ subnet terbentuk: 5 dipakai, 3 cadangan).<br>• Prefix baru = <code>/24 + 3 = /27</code> (block size <code>32</code>).<br>• Kapasitas host = $2^5 - 2 = 30$ host/subnet (cukup untuk 25 host/LAN).'
  },
  {
    id: 'fc-tugas1-3',
    category: 'm10',
    tag: 'Tugas 1 • Tabel Forwarding Router',
    front: 'Bagaimana aturan mengisi kolom Next Hop dan Interface pada Tabel Forwarding R1 & R2?',
    back: '• <strong>Subnet nempel langsung di router kita:</strong> <code>Next Hop = - (langsung)</code>, <code>Interface</code> = port tempat kabel terpasang (<em>Directly connected</em>).<br>• <strong>Subnet ada di router sebelah:</strong> <code>Interface</code> = port penghubung di router kita (<code>S0/0/0</code>), dan <code>Next Hop</code> = <strong>IP pintu router sebelah</strong> di ujung kabel itu (R1 lempar ke <code>.130</code> milik R2; R2 lempar ke <code>.129</code> milik R1).'
  },
  {
    id: 'fc-tugas1-4',
    category: 'diff',
    tag: 'Anti-Tertukar • Nama Interface',
    front: 'Mengapa nama interface di soal bisa berbeda (G0/0, S0/0/0, eth0)? Apakah aturannya berubah?',
    back: 'Nama interface hanya label colokan fisik tergantung vendor/buku:<br>• <strong>Cisco:</strong> <code>G0/0</code>, <code>Fa0/0</code> (LAN), <code>S0/0/0</code> (Serial antar-router).<br>• <strong>Linux / Kurose-Ross:</strong> <code>eth0</code>, <code>eth1</code>, <code>wlan0</code>.<br>Aturannya tetap sama: <code>Interface</code> = port keluar di router kita, <code>Next Hop</code> = IP port router tetangga.'
  }
];
