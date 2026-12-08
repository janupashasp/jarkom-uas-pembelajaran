// Bank Data Lengkap: 20 Soal Kuis -> Bedah Pengecoh -> Prediksi Uraian Dosen + Latihan Set A & B
window.JARKOM_QUIZ_DATA = [
  {
    num: 1,
    cluster: 'router-lpm',
    clusterLabel: 'Modul 08: Arsitektur Router & LPM',
    question: 'Dalam arsitektur lapisan jaringan (network layer), manakah pernyataan yang paling akurat membedakan antara fungsi forwarding dan routing?',
    options: [
      { key: 'A', text: 'Forwarding bekerja pada lapisan tautan (Layer 2) menggunakan alamat MAC, sedangkan routing bekerja pada lapisan jaringan (Layer 3) menggunakan alamat IP.', correct: false },
      { key: 'B', text: 'Forwarding menentukan jalur terbaik antar-Autonomous System, sedangkan routing hanya meneruskan paket di dalam satu subnet lokal.', correct: false },
      { key: 'C', text: 'Forwarding dijalankan oleh protokol seperti OSPF dan BGP, sedangkan routing dilakukan secara perangkat keras menggunakan tabel ARP.', correct: false },
      { key: 'D', text: 'Forwarding merupakan aksi lokal memindahkan paket antar-interface router (data plane), sedangkan routing adalah proses penentuan jalur end-to-end di seluruh jaringan (control plane).', correct: true }
    ],
    whyCorrect: 'Secara arsitektural, forwarding adalah aksi lokal di dalam satu router (Data Plane / hardware ASIC/FPGA dalam orde nanodetik) untuk memindahkan paket dari port masuk ke port keluar berdasarkan tabel penerusan. Routing adalah proses logika menyeluruh di seluruh jaringan (Control Plane / software prosesor dalam orde milidetik) untuk menentukan lintasan end-to-end dari sumber ke tujuan dan menghasilkan isi tabel tersebut.',
    distractors: 'Opsi A menukar peran Layer 2 (switching MAC) ke forwarding router padahal forwarding IP terjadi di Layer 3; Opsi B membalik ruang lingkup (antar-AS itu tugas routing BGP, bukan forwarding lokal); Opsi C menukar protokol Control Plane (OSPF/BGP) dengan mekanisme Link Layer (ARP).',
    essayPredictions: [
      'Jelaskan perbedaan mendasar antara forwarding dan routing pada router modern ditinjau dari bidang kerja (plane), waktu eksekusi, perangkat keras/lunak pelaksana, dan analogi perjalanannya!',
      'Bandingkan dua pendekatan arsitektur Control Plane dalam menghasilkan tabel penerusan: pendekatan tradisional per-router dan pendekatan terpusat secara logis pada SDN!'
    ],
    modelAnswer: 'Forwarding merupakan fungsi lokal Data Plane yang berjalan di perangkat keras (ASIC/FPGA) pada orde nanodetik untuk memindahkan satu datagram dari input port ke output port sesuai tabel penerusan (analoginya melewati satu persimpangan tol). Sebaliknya, routing merupakan fungsi global Control Plane yang berjalan di perangkat lunak prosesor pada orde milidetik untuk menghitung rute end-to-end terbaik di seluruh jaringan menggunakan protokol seperti OSPF atau BGP (analoginya merencanakan keseluruhan rute perjalanan sebelum berangkat).'
  },
  {
    num: 2,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Setelah Router R (eth0 MAC: 11-11-11-11-11-11, terhubung ke Port 2 Switch S1) menerima ARP Request dari Host A, Router R membalas dengan ARP Reply secara unicast. Bagaimana perilaku Switch S1 saat memproses frame ARP Reply tersebut?',
    options: [
      { key: 'A', text: 'S1 mengirimkan ARP Reply tersebut ke Port 1 dan mengirimkan salinannya kembali ke Port 2 sebagai konfirmasi.', correct: false },
      { key: 'B', text: 'S1 membuang (drop) frame tersebut karena port sumber (Port 2) berbeda dengan port tujuan (Port 1).', correct: false },
      { key: 'C', text: 'S1 kembali melakukan flooding ke seluruh port karena MAC eth0 baru pertama kali mengirimkan frame.', correct: false },
      { key: 'D', text: 'S1 mempelajari MAC eth0 pada Port 2, lalu melakukan forwarding selektif (filtering) hanya ke Port 1 karena MAC Host A sudah diketahui.', correct: true }
    ],
    whyCorrect: 'Mengikuti algoritma Self-Learning Switch: saat ARP Reply dari Router R (MAC sumber 11-11...) masuk ke Port 2 menuju Host A (MAC tujuan AA-AA...), langkah 1 S1 adalah mencatat (learning) pasangan 11-11... : Port 2. Langkah 2 S1 memeriksa MAC tujuan AA-AA... di Switch Table. Karena pada tahap ARP Request sebelumnya S1 sudah mempelajari bahwa AA-AA... berada di Port 1 (port yang berbeda dari Port 2), maka langkah 3 adalah melakukan selective forwarding (filtering) hanya ke Port 1.',
    distractors: 'Opsi A salah karena switch tidak pernah memantulkan frame kembali ke port datangnya; Opsi B membalik aturan drop (frame baru di-drop jika port tujuan SAMA dengan port masuk, bukan berbeda); Opsi C menjebak dengan mengira MAC sumber baru memicu flooding, padahal flooding hanya dipicu oleh MAC TUJUAN yang belum dikenal.',
    essayPredictions: [
      'Jelaskan langkah demi langkah algoritma Self-Learning Switch S1 saat memproses frame ARP Reply unicast dari Router R ke Host A, termasuk kondisi Switch Table sebelum dan sesudahnya!',
      'Kapan sebuah Ethernet switch memutuskan melakukan Drop, Filtering/Selective Forwarding, atau Flooding saat menerima sebuah frame?'
    ],
    modelAnswer: 'Ketika ARP Reply masuk di Port 2, Switch S1 pertama kali menjalankan proses learning dengan mencatat alamat MAC sumber eth0 (11-11-11-11-11-11) pada Port 2 ke Switch Table. Selanjutnya S1 memeriksa alamat MAC tujuan (Host A). Karena MAC Host A sudah tercatat di Port 1 dari proses ARP Request sebelumnya dan Port 1 berbeda dari Port 2, S1 mengeksekusi filtering dan forwarding selektif dengan mengirim frame hanya ke Port 1 tanpa membajiri port lainnya.'
  },
  {
    num: 3,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Dalam skenario cold start jaringan dua subnet (Host A -> Switch S1 -> Router R -> Switch S2 -> Host B), berapakah total pesan ARP (Request + Reply) yang dipertukarkan di seluruh jaringan sebelum datagram IP pertama dari Host A berhasil diterima oleh Host B?',
    options: [
      { key: 'A', text: '1 pesan ARP (Host A cukup melakukan broadcast sekali dan menerima jawaban dari semua perangkat)', correct: false },
      { key: 'B', text: '6 pesan ARP (karena Switch S1 dan Switch S2 juga mengirimkan ARP Request untuk mengisi switch table mereka)', correct: false },
      { key: 'C', text: '4 pesan ARP (1 Request dan 1 Reply di Subnet 1, serta 1 Request dan 1 Reply di Subnet 2)', correct: true },
      { key: 'D', text: '2 pesan ARP (1 Request dari Host A dan 1 Reply langsung dari Host B melewati Router R)', correct: false }
    ],
    whyCorrect: 'Karena ARP bekerja hanya di dalam satu subnet lokal dan semua tabel ARP masih kosong (cold start), resolusi alamat MAC harus terjadi dua kali secara terpisah: 1) Di Subnet 1, Host A mengirim 1 ARP Request broadcast mencari MAC gateway eth0 Router R, lalu R membalas dengan 1 ARP Reply unicast; 2) Di Subnet 2, setelah Router R menerima datagram IP dari A, interface eth1 R mengirim 1 ARP Request broadcast mencari MAC Host B, lalu B membalas dengan 1 ARP Reply unicast. Total tepat 4 pesan ARP.',
    distractors: 'Opsi A dan D salah karena mengira broadcast ARP dapat menembus Router R menuju Subnet 2; Opsi B menjebak dengan menyamakan Switch Table (Layer 2 yang belajar pasif dari frame lewat) dengan ARP (Layer 2/3 yang mengirim paket permintaan aktif).',
    essayPredictions: [
      'Rincikan seluruh pesan ARP yang terjadi secara berurutan pada kondisi cold start dua subnet (siapa pengirim, siapa target IP yang dicari, apa MAC tujuannya, dan siapa yang membalas) hingga paket IP pertama tiba di Host B!',
      'Apabila setelah menerima paket dari Host A, Host B langsung mengirim paket balasan ke Host A, apakah terjadi pesan ARP tambahan? Jelaskan!'
    ],
    modelAnswer: 'Terjadi total 4 pesan ARP. Di Subnet 1: (1) Host A mengirim ARP Request broadcast (MAC tujuan FF-FF-FF-FF-FF-FF) mencari pemilik IP gateway 192.168.1.1, (2) Router R eth0 membalas ARP Reply unicast ke MAC Host A. Di Subnet 2 setelah datagram IP tiba di R: (3) Router R eth1 mengirim ARP Request broadcast mencari pemilik IP 192.168.2.20, (4) Host B membalas ARP Reply unicast ke MAC eth1. Switch S1 dan S2 tidak mengirim pesan ARP karena mengisi tabelnya secara pasif lewat self-learning.'
  },
  {
    num: 4,
    cluster: 'routing-algo',
    clusterLabel: 'Modul 10: Dijkstra & Link-State',
    question: 'Diberikan graf jaringan berbobot tak berarah G=(N,E) dengan simpul N={u,v,w,x,y,z} dan biaya link: c(u,v)=3, c(u,x)=1, c(u,w)=6, c(v,x)=2, c(v,w)=2, c(x,w)=4, c(x,y)=1, c(w,y)=1, c(w,z)=5, c(y,z)=2. Jika algoritma Dijkstra dijalankan dari simpul sumber u (dengan aturan pemilihan simpul berbiaya sama berdasarkan urutan abjad), bagaimanakah urutan simpul yang dimasukkan ke himpunan simpul permanen N\'?',
    options: [
      { key: 'A', text: 'u, x, v, y, w, z', correct: false },
      { key: 'B', text: 'u, v, x, w, y, z', correct: false },
      { key: 'C', text: 'u, x, y, v, w, z', correct: true },
      { key: 'D', text: 'u, x, y, w, z, v', correct: false }
    ],
    whyCorrect: 'Penelusuran graf kuis ini dari sumber u: Step 0 N\'={u}, kandidat D(v)=3(u), D(w)=6(u), D(x)=1(u). Pilih x (1). Step 1 N\'={u,x}, relaksasi lewat x: D(v)=min(3,1+2)=3, D(w)=min(6,1+4)=5(x), D(y)=min(inf,1+1)=2(x). Pilih y (2). Step 2 N\'={u,x,y}, relaksasi lewat y: D(w)=min(5,2+1)=3(y), D(z)=min(inf,2+2)=4(y). Kini kandidat adalah v (3), w (3), z (4). Karena v dan w sama-sama bernilai 3, aturan abjad memilih v lebih dulu! Step 3 N\'={u,x,y,v}, relaksasi v: D(w)=min(3,3+2)=3. Berikutnya pilih w (3) di Step 4, dan z (4) di Step 5. Urutan final: u, x, y, v, w, z.',
    distractors: 'Opsi A (u, x, v, y, w, z) tertipu tabel Ringkasan Hal. 5 (atau bobot graf PPT lama c(u,v)=2); Opsi B langsung memilih v dari Step 0; Opsi D keliru meletakkan v di paling akhir.',
    essayPredictions: [
      'Jalankan algoritma Dijkstra pada graf tersebut dari simpul sumber yang berbeda (misal dari simpul v atau x) dengan aturan tie-breaking abjad, dan susun tabel lengkap Step 0 sampai Step 5 berisi N\', D(i), dan p(i)!',
      'Jika aturan tie-breaking diubah menjadi kebalikan abjad atau c(v,y) ditambahkan, bagaimana perubahan urutan simpul permanen N\'?'
    ],
    modelAnswer: 'Step 0: N\'={u}, D(v)=3(u), D(w)=6(u), D(x)=1(u), D(y)=inf, D(z)=inf. Step 1: x masuk (D=1), N\'={u,x}, update D(w)=5(x), D(y)=2(x). Step 2: y masuk (D=2), N\'={u,x,y}, update D(w)=3(y), D(z)=4(y). Step 3: terjadi seri antara v(3) dan w(3); berdasarkan urutan abjad, v dipilih lebih dulu sehingga N\'={u,x,y,v}. Step 4: w masuk (D=3), N\'={u,x,y,v,w}. Step 5: z masuk (D=4), N\'={u,x,y,v,w,z}.'
  },
  {
    num: 5,
    cluster: 'bgp-ospf',
    clusterLabel: 'Modul 11: BGP & Hot Potato',
    question: 'AS2 memiliki dua gateway router: 2a dan 2c. Router internal 2d menerima iklan iBGP untuk prefiks X dari kedua gateway dengan nilai LOCAL-PREF yang sama. Melalui 2a: AS-PATH = [AS1, AS4, AS3, X], biaya OSPF dari 2d ke 2a = 180. Melalui 2c: AS-PATH = [AS3, X], biaya OSPF dari 2d ke 2c = 250. Ke gateway router manakah router 2d akan meneruskan paket menuju prefiks X?',
    options: [
      { key: 'A', text: 'Ke gateway 2a, karena AS1 berada lebih dekat secara geografis dengan router 2a.', correct: false },
      { key: 'B', text: 'Ke gateway 2a, karena biaya OSPF menuju 2a (180) lebih rendah dibandingkan menuju 2c (250).', correct: false },
      { key: 'C', text: 'Ke gateway 2c, karena memiliki AS-PATH yang lebih pendek dibandingkan rute melalui 2a.', correct: true },
      { key: 'D', text: 'Ke kedua gateway secara seimbang (load balancing) karena nilai LOCAL-PREF keduanya sama.', correct: false }
    ],
    whyCorrect: 'Aturan seleksi rute BGP berurutan ketat: 1) LOCAL-PREF tertinggi (di sini sama), 2) AS-PATH terpendek, 3) Hot Potato Routing (biaya OSPF terkecil menuju NEXT-HOP). Karena AS-PATH lewat 2c hanya terdiri atas [AS3, X] (panjang 1 AS hop sebelum X) dibandingkan lewat 2a [AS1, AS4, AS3, X] (panjang 3 AS hop), proses seleksi langsung dimenangkan oleh 2c di aturan ke-2 sebelum sempat menyentuh pertimbangan biaya OSPF.',
    distractors: 'Opsi A mengarang jarak geografis yang tidak dikenal BGP; Opsi B adalah jebakan paling sering (mahasiswa terburu-buru menerapkan Hot Potato Routing padahal panjang AS-PATH belum sama!); Opsi D mengarang load balancing otomatis padahal BGP memilih satu rute terbaik.',
    essayPredictions: [
      'Diberikan data dua gateway BGP dengan LOCAL-PREF, AS-PATH, dan biaya OSPF tertentu, tentukan gateway pilihan dan uraikan secara berurutan 4 aturan seleksi rute BGP!',
      'Modifikasi nilai LOCAL-PREF atau panjang AS-PATH pada soal di atas agar router 2d justru memilih gateway 2a berdasarkan Hot Potato Routing!'
    ],
    modelAnswer: 'Router 2d akan meneruskan paket menuju prefiks X melalui gateway 2c. Dalam kriteria seleksi rute BGP, prioritas pertama adalah LOCAL-PREF tertinggi (seri pada kedua rute), diikuti prioritas kedua yaitu panjang AS-PATH terpendek. Rute melalui 2c memiliki AS-PATH [AS3, X] yang jauh lebih pendek dibanding rute melalui 2a [AS1, AS4, AS3, X]. Karena pemenang sudah ditentukan di tingkat kedua, kriteria ketiga (Hot Potato Routing berbasis biaya OSPF 180 vs 250) tidak digunakan.'
  },
  {
    num: 6,
    cluster: 'bgp-ospf',
    clusterLabel: 'Modul 11: BGP & Hot Potato',
    question: 'Misalkan AS2 adalah sebuah ISP komersial yang memiliki hubungan peering (bukan customer-provider) dengan AS1 dan AS3. Mengapa AS2 tidak boleh mengiklankan rute [AS2, AS3, X] kepada AS1?',
    options: [
      { key: 'A', text: 'Karena AS1 hanya dapat menerima iklan rute dari router internal AS2 melalui sesi iBGP.', correct: false },
      { key: 'B', text: 'Karena pengiklanan tersebut akan menyebabkan routing loop permanen antara AS1, AS2, dan AS4.', correct: false },
      { key: 'C', text: 'Agar AS2 tidak menjadi jaringan transit gratis bagi trafik antara AS1 dan AS3 tanpa memperoleh kompensasi finansial.', correct: true },
      { key: 'D', text: 'Karena protokol eBGP secara teknis melarang pengiklanan AS-PATH yang memiliki panjang lebih dari dua AS.', correct: false }
    ],
    whyCorrect: 'Secara teknis eBGP bisa saja mengiklankan rute tersebut, tetapi kebijakan bisnis ISP melarangnya. Karena AS1 dan AS3 berstatus peer (bukan pelanggan berbayar AS2), jika AS2 mengiklankan [AS2, AS3, X] kepada AS1, maka AS1 akan mengirimkan lalu lintas menuju X (di AS3) melewati infrastruktur AS2 sehingga AS2 memikul beban biaya bandwidth transit tanpa dibayar oleh siapa pun.',
    distractors: 'Opsi A memelintir iBGP (iBGP hanya internal satu AS, antar-AS selalu eBGP); Opsi B mengarang routing loop padahal mekanisme AS-PATH BGP mencegah loop; Opsi D mengarang batas panjang AS-PATH padahal jalur Internet nyata bisa belasan AS.',
    essayPredictions: [
      'Jelaskan alasan bisnis dan ekonomi mengapa sebuah ISP menolak mengiklankan rute yang dipelajari dari satu peer kepada peer lainnya, lalu kaitkan dengan kasus dual-homed customer network!',
      'Apa dampak operasional terhadap infrastruktur AS2 jika administrator AS2 salah mengonfigurasi BGP dan tidak sengaja mengiklankan seluruh tabel BGP peer-nya ke Internet?'
    ],
    modelAnswer: 'AS2 tidak mengiklankan rute [AS2, AS3, X] kepada AS1 karena alasan kebijakan ekonomi ISP (policy-based routing). Baik AS1 maupun AS3 berstatus sebagai peer, bukan customer berbayar milik AS2. Jika AS2 mengiklankan rute milik AS3 kepada AS1, AS1 akan menyalurkan trafik menuju AS3 melewati tulang punggung jaringan AS2 sehingga AS2 menjadi jaringan transit gratis yang menghabiskan kapasitas bandwidth tanpa menerima pendapatan.'
  },
  {
    num: 7,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Ketika Router R menerima datagram IP dari Host A pada eth0 dan hendak meneruskannya keluar melalui eth1 menuju Host B di Subnet 2, perubahan apa yang terjadi pada header paket di lapisan jaringan dan lapisan tautan?',
    options: [
      { key: 'A', text: 'IP sumber berubah menjadi 192.168.2.1, sedangkan MAC sumber tetap AA-AA-AA-AA-AA-AA.', correct: false },
      { key: 'B', text: 'IP sumber dan IP tujuan tetap sama (TTL berkurang 1), sedangkan MAC sumber berubah menjadi 22-22-22-22-22-22 dan MAC tujuan menjadi BB-BB-BB-BB-BB-BB.', correct: true },
      { key: 'C', text: 'IP tujuan berubah menjadi 192.168.2.1 dan MAC tujuan berubah menjadi FF-FF-FF-FF-FF-FF.', correct: false },
      { key: 'D', text: 'Baik alamat IP maupun alamat MAC sumber dan tujuan tidak mengalami perubahan sama sekali.', correct: false }
    ],
    whyCorrect: 'Pada router murni (tanpa NAT), alamat IP bersifat end-to-end sehingga IP sumber (Host A) dan IP tujuan (Host B) tetap sama sepanjang perjalanan, sementara nilai TTL dikurangi 1 (dan Header Checksum IPv4 dihitung ulang). Sebaliknya, alamat MAC bersifat lokal per-tautan (hop-by-hop): frame lama dari Subnet 1 dibuang di eth0, lalu Router R membungkus ulang datagram ke dalam frame Ethernet baru untuk Subnet 2 dengan MAC sumber interface keluar eth1 (22-22...) dan MAC tujuan Host B (BB-BB...).',
    distractors: 'Opsi A membalik sifat L3 dan L2 (mengubah IP sumber menjadi IP router seperti NAT tetapi membiarkan MAC sumber tetap); Opsi C menukar IP tujuan dengan IP gateway dan memakai MAC broadcast; Opsi D adalah sifat Layer 2 Switch yang transparan, bukan Router.',
    essayPredictions: [
      'Bandingkan isi kolom Source IP, Destination IP, TTL, Header Checksum, Source MAC, dan Destination MAC saat paket berada di segmen Subnet 1 vs setelah keluar dari eth1 Router R ke Subnet 2!',
      'Bagaimana perbedaan perubahan header tersebut apabila Router R juga menjalankan fungsi NAT (Network Address Translation)?'
    ],
    modelAnswer: 'Di lapisan jaringan (Layer 3), Router R mempertahankan IP sumber (Host A) dan IP tujuan (Host B) tetap sama, namun mengurangi nilai TTL sebanyak 1 dan menghitung ulang Header Checksum IPv4. Di lapisan tautan (Layer 2), Router R melepas frame dari Subnet 1 lalu membuat frame Ethernet baru untuk Subnet 2 dengan MAC sumber berubah menjadi MAC interface eth1 (22-22-22-22-22-22) dan MAC tujuan menjadi MAC Host B (BB-BB-BB-BB-BB-BB).'
  },
  {
    num: 8,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Saat Host A (MAC: AA-AA-AA-AA-AA-AA) terhubung ke Port 1 Switch S1 mengirimkan frame ARP Request (MAC tujuan FF-FF-FF-FF-FF-FF) dalam keadaan switch table kosong, tindakan apa saja yang dilakukan oleh Switch S1?',
    options: [
      { key: 'A', text: 'Meneruskan frame melewati Router R hingga sampai ke Switch S2 dan Host B.', correct: false },
      { key: 'B', text: 'Meneruskan frame ke Port 2 tanpa mencatat MAC Host A karena frame tersebut berjenis broadcast.', correct: false },
      { key: 'C', text: 'Mencatat MAC Host A pada Port 1 ke dalam switch table (learning), lalu meneruskan frame ke Port 2 (flooding).', correct: true },
      { key: 'D', text: 'Memblokir frame broadcast karena alamat tujuan FF-FF-FF-FF-FF-FF tidak terdaftar di switch table.', correct: false }
    ],
    whyCorrect: 'Switch bekerja dengan algoritma dua tahap pada setiap frame yang masuk: 1) Learning berdasarkan MAC SUMBER (AA-AA... masuk di Port 1 dicatat ke Switch Table tanpa peduli apakah tujuannya unicast atau broadcast); 2) Forwarding/Flooding berdasarkan MAC TUJUAN (karena tujuan FF-FF-FF-FF-FF-FF adalah alamat broadcast yang tidak pernah terdaftar sebagai satu port tunggal di tabel, S1 melakukan flooding ke semua port lain selain Port 1, yakni ke Port 2).',
    distractors: 'Opsi A salah karena Router R adalah batas Layer 3 yang menghentikan frame broadcast Layer 2; Opsi B salah karena learning selalu membaca MAC sumber pada setiap frame; Opsi D membalik fungsi broadcast (alamat tak dikenal atau broadcast justru di-flood, bukan diblokir).',
    essayPredictions: [
      'Jelaskan mengapa Switch S1 tetap mencatat alamat MAC Host A ke dalam tabelnya meski ARP Request memakai alamat tujuan broadcast, dan jelaskan mengapa frame broadcast tersebut berhenti di Router R!',
      'Apa yang dimaksud dengan broadcast domain, dan perangkat apa yang membatasi broadcast domain Layer 2?'
    ],
    modelAnswer: 'Switch S1 melakukan dua tindakan: pertama, mencatat pasangan MAC sumber Host A (AA-AA-AA-AA-AA-AA) dengan Port 1 ke dalam Switch Table (proses learning); kedua, karena alamat tujuan FF-FF-FF-FF-FF-FF merupakan alamat broadcast yang tidak memiliki entri port tunggal, S1 melakukan flooding dengan meneruskan frame ke seluruh port lain selain Port 1 (yaitu Port 2 menuju Router R). Frame ini berhenti di Router R karena router membatasi broadcast domain Layer 2.'
  },
  {
    num: 9,
    cluster: 'router-lpm',
    clusterLabel: 'Modul 08: Arsitektur Router & LPM',
    question: 'Sebuah router menggunakan tabel forwarding berbasis Longest Prefix Matching dengan entri berikut: 11001000 00010111 00010000 00000000/20 -> Interface 0; 11001000 00010111 00011000 00000000/21 -> Interface 1; 11001000 00010111 00011010 00000000/23 -> Interface 2; Default route (0.0.0.0/0) -> Interface 3. Jika router menerima paket dengan alamat IP tujuan 200.23.26.145, melalui interface manakah paket tersebut akan diteruskan?',
    options: [
      { key: 'A', text: 'Interface 3', correct: false },
      { key: 'B', text: 'Interface 1', correct: false },
      { key: 'C', text: 'Interface 2', correct: true },
      { key: 'D', text: 'Interface 0', correct: false }
    ],
    whyCorrect: 'Konversi IP 200.23.26.145 ke biner: 200 = 11001000, 23 = 00010111, 26 = 00011010, 145 = 10010001. Mari cocokkan 24 bit pertama (11001000 00010111 00011010) terhadap tabel: cocok dengan Interface 0 (/20 -> 11001000 00010111 0001), cocok pula dengan Interface 1 (/21 -> 11001000 00010111 00011), DAN cocok pula dengan Interface 2 (/23 -> 11001000 00010111 0001101). Karena aturan LPM memilih kecocokan prefiks terpanjang, 23 bit mengalahkan 21 bit dan 20 bit, sehingga dipilih Interface 2.',
    distractors: 'Opsi A (Interface 3) mengira tidak ada yang cocok; Opsi B (Interface 1) dan Opsi D (Interface 0) adalah jebakan bagi yang berhenti memeriksa setelah menemukan kecocokan pertama pada prefiks yang lebih pendek.',
    essayPredictions: [
      'Konversikan alamat IP 200.23.26.145 ke biner 32-bit, sebutkan seluruh entri tabel di atas yang cocok (matching) dengan alamat tersebut, dan jelaskan mengapa Interface 2 yang menang!',
      'Perangkat keras apa yang digunakan router modern agar pencarian Longest Prefix Matching pada jutaan baris tabel tetap berjalan dalam waktu konstan O(1)?'
    ],
    modelAnswer: 'Dalam bentuk biner, 200.23.26.145 adalah 11001000 00010111 00011010 10010001. Alamat ini sebenarnya cocok dengan keempat baris tabel: 20 bit pertama cocok dengan Interface 0 (/20), 21 bit pertama cocok dengan Interface 1 (/21), 23 bit pertama cocok dengan Interface 2 (/23), serta cocok dengan default route (/0). Berdasarkan algoritma Longest Prefix Matching (LPM), router memilih entri dengan panjang bit kecocokan paling panjang (paling spesifik), yaitu Interface 2 (/23).'
  },
  {
    num: 10,
    cluster: 'bgp-ospf',
    clusterLabel: 'Modul 11: BGP & Hot Potato',
    question: 'Pada skenario AS2 di atas, kapankah konsep Hot Potato Routing akan berperan menentukan keputusan router internal 2d dalam memilih antara gateway 2a (biaya OSPF 180) dan 2c (biaya OSPF 250)?',
    options: [
      { key: 'A', text: 'Ketika router 2d ingin memaksimalkan waktu transit paket di dalam AS2 agar kualitas layanan terjamin.', correct: false },
      { key: 'B', text: 'Ketika atribut-atribut BGP di atasnya (seperti LOCAL-PREF, panjang AS-PATH, ORIGIN, dan MED) bernilai sama, sehingga 2d akan memilih 2a karena biaya OSPF-nya lebih kecil (180 < 250).', correct: true },
      { key: 'C', text: 'Hanya ketika router 2d berkomunikasi langsung dengan router eksternal melalui sesi eBGP.', correct: false },
      { key: 'D', text: 'Setiap kali biaya OSPF antar-gateway memiliki selisih lebih dari 50, tanpa memedulikan panjang AS-PATH.', correct: false }
    ],
    whyCorrect: 'Hot Potato Routing berada pada tingkat prioritas ke-3 (atau setelah LOCAL-PREF, panjang AS-PATH, ORIGIN, dan MED pada implementasi BGP penuh bernilai seri). Ketika dua rute eksternal sama bagusnya secara kebijakan dan jumlah lompatan AS, router internal AS2 membuang "kentang panas" tersebut secepat mungkin keluar dari jaringannya sendiri lewat pintu gateway dengan biaya OSPF internal terkecil (2a berbiaya 180 < 250).',
    distractors: 'Opsi A membalik analogi Hot Potato (justru ingin meminimalkan transit di dalam AS sendiri, bukan memaksimalkan); Opsi C membatasi ke eBGP padahal keputusan dipilih oleh router internal memakai info iBGP + OSPF; Opsi D mengarang ambang angka 50 tanpa dasar.',
    essayPredictions: [
      'Jelaskan filosofi di balik istilah "Hot Potato Routing", serta syarat tepat kapan mekanisme ini menjadi penentu rute pada protokol BGP!',
      'Mengapa Hot Potato Routing dapat menyebabkan rute yang dipilih tidak optimal dari sudut pandang jumlah hop AS secara global?'
    ],
    modelAnswer: 'Hot Potato Routing adalah strategi agar router internal segera mengeluarkan paket keluar dari Autonomous System miliknya melalui gateway dengan biaya intra-domain (OSPF) paling murah, tanpa mempedulikan biaya hop di luar AS-nya. Dalam seleksi rute BGP, Hot Potato Routing baru berperan ketika seluruh atribut prioritas di atasnya (seperti LOCAL-PREF, panjang AS-PATH, ORIGIN, dan MED) bernilai sama. Pada kondisi tersebut, 2d akan memilih 2a karena biaya OSPF 180 lebih kecil dari 250.'
  },
  {
    num: 11,
    cluster: 'bgp-ospf',
    clusterLabel: 'Modul 11: BGP & Hot Potato',
    question: 'Bagaimana administrator jaringan pada AS2 menerapkan kebijakan impor/ekspor (import/export policy) BGP untuk mencegah terjadinya trafik transit tidak berbayar antar-peer?',
    options: [
      { key: 'A', text: 'Mengonfigurasi export policy pada router gateway AS2 untuk hanya mengiklankan rute internal AS2 dan rute dari customer-nya kepada peer, serta memblokir ekspor rute yang berasal dari peer lain.', correct: true },
      { key: 'B', text: 'Meningkatkan nilai atribut MED (Multi-Exit Discriminator) pada router 2a menjadi tak terhingga.', correct: false },
      { key: 'C', text: 'Mengonfigurasi import policy pada router 2d untuk menghapus nomor AS3 dari atribut AS-PATH sebelum dikirim ke AS1.', correct: false },
      { key: 'D', text: 'Menonaktifkan sesi iBGP antara router 2a dan router 2c di dalam AS2.', correct: false }
    ],
    whyCorrect: 'Jika AS2 tidak pernah mengiklankan prefiks milik AS3 kepada AS1 melalui konfigurasi export policy di gateway-nya (hanya mengekspor rute internal AS2 dan rute milik customer berbayarnya), maka AS1 tidak akan pernah tahu ada jalur menuju AS3 lewat AS2 sehingga tidak ada trafik transit antar-peer yang mengalir lewat AS2.',
    distractors: 'Opsi B memakai MED secara keliru; Opsi C menghapus AS-PATH adalah pelanggaran fatal yang merusak pencegah loop BGP dan tetap membuat AS1 mengirim trafik ke AS2; Opsi D justru merusak distribusi rute internal AS2.',
    essayPredictions: [
      'Jelaskan cara kerja aturan import policy dan export policy pada router gateway ISP untuk memastikan jaringan tetap memenuhi prinsip komersial (hanya mengangkut trafik customer, tidak membawa transit antar-peer)!',
      'Diberikan kasus pelanggan x yang terhubung ke dua provider B dan C (dual-homed): bagaimana kebijakan ekspor yang harus dipasang di x agar x tidak dijadikan jalur transit oleh B menuju C?'
    ],
    modelAnswer: 'Administrator mengonfigurasi export policy pada router gateway AS2 agar hanya mengekspor prefiks internal milik AS2 sendiri serta prefiks milik jaringan customer-nya kepada para peer (seperti AS1), sembari memblokir pengeksporan rute yang diterima dari peer lain (seperti AS3). Karena AS1 tidak menerima iklan rute menuju AS3 dari AS2, AS1 tidak akan mengirim trafik tujuan AS3 melewati AS2.'
  },
  {
    num: 12,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Diberikan jaringan dengan dua subnet: Subnet 1 (192.168.1.0/24) dan Subnet 2 (192.168.2.0/24) yang dihubungkan oleh Router R (eth0: 192.168.1.1, MAC 11-11...; eth1: 192.168.2.1, MAC 22-22...). Host A (192.168.1.10) ingin mengirim datagram IP ke Host B (192.168.2.20) dalam kondisi seluruh tabel-ARP dan tabel switch kosong (cold start). Alamat IP siapakah yang pertama kali dicari oleh Host A menggunakan paket ARP Request?',
    options: [
      { key: 'A', text: '192.168.1.1 (interface eth0 Router R sebagai default gateway)', correct: true },
      { key: 'B', text: '192.168.2.20 (alamat IP tujuan akhir Host B)', correct: false },
      { key: 'C', text: '192.168.2.1 (interface eth1 Router R yang terhubung ke Subnet 2)', correct: false },
      { key: 'D', text: '255.255.255.255 (alamat broadcast lapisan jaringan)', correct: false }
    ],
    whyCorrect: 'Sebelum mengirim paket, Host A membandingkan alamat tujuan 192.168.2.20 dengan subnet lokalnya 192.168.1.0/24. Karena tidak berada di subnet yang sama, A tahu ia tidak dapat menjangkau B secara langsung di Layer 2 dan wajib menitipkan datagram ke default gateway-nya di Subnet 1, yaitu interface eth0 Router R (192.168.1.1). Karena itu ARP Request pertama dari A menanyakan MAC pemilik 192.168.1.1.',
    distractors: 'Opsi B adalah jebakan paling klasik: menanyakan IP tujuan akhir lintas subnet via ARP tidak akan pernah dijawab karena broadcast ARP tidak melewati router; Opsi C keliru menunjuk interface eth1 yang berada di Subnet 2; Opsi D tertukar dengan IP broadcast DHCP.',
    essayPredictions: [
      'Bagaimana cara sistem operasi Host A memutuskan apakah ia harus mencari alamat MAC tujuan langsung lewat ARP atau harus mencari alamat MAC default gateway? Jelaskan menggunakan operasi subnet mask /24 pada skenario di atas!',
      'Apa akibatnya jika admin salah mengonfigurasi subnet mask pada Host A menjadi /16 (255.255.0.0) saat ingin menghubungi 192.168.2.20?'
    ],
    modelAnswer: 'Host A terlebih dahulu menerapkan subnet mask /24 terhadap IP miliknya (192.168.1.0) dan IP tujuan Host B (192.168.2.0). Karena hasil prefiks jaringannya berbeda, Host A menyimpulkan bahwa Host B berada di luar subnet lokalnya sehingga frame Layer 2 tidak dapat dikirim langsung ke B. Oleh karena itu, Host A merujuk tabel routing lokalnya untuk mengambil IP default gateway (192.168.1.1 milik eth0 Router R) dan mengirimkan ARP Request pertama untuk mencari alamat MAC milik 192.168.1.1.'
  },
  {
    num: 13,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Setelah datagram IP dari Host A berhasil diterima oleh Host B (tanpa adanya trafik balasan dari Host B), bagaimanakah isi akhir dari switch forwarding table pada Switch S1 dan Switch S2?',
    options: [
      { key: 'A', text: 'S1 memiliki entri (AA-AA...: Port 1, 11-11...: Port 2); S2 memiliki entri (22-22...: Port 2, BB-BB...: Port 1).', correct: true },
      { key: 'B', text: 'S1 memiliki entri (AA-AA...: Port 1, BB-BB...: Port 2); S2 memiliki entri (11-11...: Port 2, BB-BB...: Port 1).', correct: false },
      { key: 'C', text: 'S1 hanya menyimpan entri AA-AA...: Port 1, dan S2 hanya menyimpan entri 22-22...: Port 2.', correct: false },
      { key: 'D', text: 'S1 dan S2 sama-sama menyimpan keempat alamat MAC (AA-AA..., 11-11..., 22-22..., BB-BB...).', correct: false }
    ],
    whyCorrect: 'Setiap switch hanya melihat dan mempelajari MAC sumber dari frame yang benar-benar melintas di subnet-nya masing-masing. Di Subnet 1, S1 menerima ARP Request (MAC sumber AA-AA... di Port 1) dan ARP Reply (MAC sumber 11-11... di Port 2). Di Subnet 2, S2 menerima ARP Request dari eth1 (MAC sumber 22-22... di Port 2) dan ARP Reply dari Host B (MAC sumber BB-BB... di Port 1). Maka tiap switch memiliki tepat dua entri lokalnya.',
    distractors: 'Opsi B dan D melanggar isolasi Layer 2 router (MAC Host B tidak pernah menyeberangi Router R ke S1, dan MAC Host A tidak pernah menyeberang ke S2); Opsi C melupakan proses learning ketika frame ARP Reply dikirim balik.',
    essayPredictions: [
      'Tuliskan isi akhir ARP Cache di Host A, Router R, dan Host B serta isi Switch Table di S1 dan S2 setelah satu datagram IP dari Host A diterima oleh Host B!',
      'Bagaimana kondisi Switch Table dan jumlah pesan ARP yang terjadi jika setelah itu Host B langsung mengirim paket balasan ke Host A?'
    ],
    modelAnswer: 'Switch S1 hanya mencatat alamat MAC perangkat di Subnet 1 yang teramati dari frame masuk: AA-AA... (Host A) pada Port 1 lewat ARP Request, dan 11-11... (eth0 Router R) pada Port 2 lewat ARP Reply. Sementara Switch S2 mencatat 22-22... (eth1 Router R) pada Port 2 lewat ARP Request di Subnet 2, dan BB-BB... (Host B) pada Port 1 lewat ARP Reply. Karena frame Layer 2 dibuat ulang oleh Router R, alamat MAC dari subnet seberang tidak pernah terlihat oleh switch di sisi lain.'
  },
  {
    num: 14,
    cluster: 'routing-algo',
    clusterLabel: 'Modul 10: Dijkstra & Link-State',
    question: 'Setelah algoritma Dijkstra selesai dijalankan pada simpul sumber u untuk graf jaringan tersebut, ke link tetangga manakah simpul u akan meneruskan paket yang ditujukan ke w dan z dalam tabel forwarding-nya?',
    options: [
      { key: 'A', text: 'Tujuan w melalui (u, w) dan tujuan z melalui (u, y)', correct: false },
      { key: 'B', text: 'Tujuan w melalui (u, x) dan tujuan z melalui (u, v)', correct: false },
      { key: 'C', text: 'Tujuan w melalui (u, v) dan tujuan z melalui (u, x)', correct: false },
      { key: 'D', text: 'Keduanya diteruskan melalui link (u, x)', correct: true }
    ],
    whyCorrect: 'Pada graf kuis (Soal 4), kita merunut balik predecessor p() dari hasil iterasi: untuk w, p(w)=y, p(y)=x, p(x)=u -> lintasan terpendeknya adalah u -> x -> y -> w (biaya 1+1+1=3); untuk z, p(z)=y, p(y)=x, p(x)=u -> lintasan terpendeknya u -> x -> y -> z (biaya 1+1+2=4). Karena lompatan pertama setelah meninggalkan u untuk kedua tujuan sama-sama menuju x, forwarding table di u meneruskan w dan z melalui link keluar (u, x).',
    distractors: 'Opsi A mencantumkan (u, y) padahal u dan y tidak bertetangga langsung!; Opsi B dan C mengira lewat (u, v) seperti hasil graf Slide PPT lama (di mana u->v->w biayanya 2+3=5 atau v-w=2).',
    essayPredictions: [
      'Gambarkan Least-Cost-Path Tree dari simpul sumber u berdasarkan tabel Dijkstra sebelumnya, lalu tuliskan lengkap Forwarding Table di router u untuk seluruh tujuan v, w, x, y, dan z!',
      'Mengapa isi tabel forwarding router u cukup menyimpan link keluar pertamanya (outgoing link) saja, bukan seluruh daftar router hingga ke tujuan?'
    ],
    modelAnswer: 'Dengan menelusuri balik predecessor dari hasil Dijkstra pada graf kuis, jalur terpendek menuju w adalah u -> x -> y -> w (total biaya 3) dan jalur terpendek menuju z adalah u -> x -> y -> z (total biaya 4). Karena lompatan pertama dari simpul u pada kedua jalur tersebut sama-sama menuju simpul x, maka di dalam forwarding table router u, paket tujuan w maupun z keduanya diteruskan melalui link keluaran (u, x).'
  },
  {
    num: 15,
    cluster: 'router-lpm',
    clusterLabel: 'Modul 08: Arsitektur Router & LPM',
    question: 'Mengacu pada tabel forwarding Longest Prefix Matching yang sama, ke manakah paket dengan alamat IP tujuan 200.23.24.200 diteruskan dan mengapa?',
    options: [
      { key: 'A', text: 'Interface 2, karena tiga oktet pertama berada dalam rentang 200.23.24.0/23', correct: false },
      { key: 'B', text: 'Interface 0, karena oktet ketiga bernilai 24 hanya cocok pada 20 bit pertama', correct: false },
      { key: 'C', text: 'Interface 1, karena bit ke-23 bernilai 0 sehingga hanya cocok hingga prefiks /21', correct: true },
      { key: 'D', text: 'Interface 3, karena tidak ada prefiks /24 yang didefinisikan secara eksplisit', correct: false }
    ],
    whyCorrect: 'Ubah oktet ketiga angka 24 menjadi biner 8-bit: 24 = 00011000. Bandingkan dengan prefiks Interface 2 (/23) yang oktet ketiganya 0001101 (7 bit pertama di oktet ke-3 -> bit ke-17 sampai ke-23). Pada IP 200.23.24.200, bit ke-23 (bit ke-7 dari oktet ketiga) bernilai 0, sedangkan pada Interface 2 bit ke-23 bernilai 1! Karena gagal di bit ke-23, paket tidak cocok dengan Interface 2 dan hanya cocok hingga Interface 1 (/21: 11001000 00010111 00011) serta Interface 0 (/20). Pemenang terpanjang adalah Interface 1.',
    distractors: 'Opsi A mengira 24 masih masuk rentang /23 dari 26 (padahal /23 dari 00011010 hanya mencakup oktet ketiga 26 dan 27, bukan 24); Opsi B berhenti di /20 padahal bit ke-21 cocok dengan angka 1; Opsi D mengira semua entri tabel harus /24.',
    essayPredictions: [
      'Buktikan secara biner letak bit ke berapa yang menyebabkan IP 200.23.24.200 tidak masuk ke Interface 2 (/23) dan akhirnya diteruskan ke Interface 1 (/21)!',
      'Sebutkan rentang alamat IP lengkap (awal hingga akhir) yang ditangani oleh Interface 1 (/21) dikurangi rentang yang diambil alih oleh Interface 2 (/23)!'
    ],
    modelAnswer: 'Alamat 200.23.24.200 memiliki representasi biner 11001000 00010111 00011000 11001000. Saat dibandingkan dengan entri Interface 2 (11001000 00010111 00011010 00000000/23), 22 bit pertama cocok namun bit ke-23 berbeda (pada paket bernilai 0, sedangkan pada prefiks /23 bernilai 1). Paket tetap cocok pada 21 bit pertama untuk Interface 1 (/21) dan 20 bit pertama untuk Interface 0 (/20). Sesuai Longest Prefix Matching, paket diteruskan ke Interface 1.'
  },
  {
    num: 16,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Berbeda dengan ARP yang terbatas pada subnet lokal, protokol DNS (Domain Name System) di lapisan aplikasi mampu menerjemahkan nama domain menjadi alamat IP secara global melintasi batas jaringan. Faktor desain utama apakah yang memungkinkan DNS memiliki skalabilitas global tersebut?',
    options: [
      { key: 'A', text: 'DNS menggunakan struktur penamaan dan server terdistribusi yang hierarkis serta komunikasi unicast berbasis IP, sehingga tidak bergantung pada broadcast.', correct: true },
      { key: 'B', text: 'DNS menyimpan seluruh pemetaan nama domain dan alamat IP dunia di dalam cache setiap router lokal.', correct: false },
      { key: 'C', text: 'DNS bekerja langsung di atas lapisan fisik (Layer 1) sehingga terbebas dari batasan subnet lapisan jaringan.', correct: false },
      { key: 'D', text: 'DNS mengirimkan paket broadcast khusus yang diberi prioritas tertinggi oleh seluruh router BGP di Internet.', correct: false }
    ],
    whyCorrect: 'DNS mampu melayani miliaran perangkat secara global tanpa satu server tunggal jebol dan tanpa membanjiri Internet dengan broadcast karena dua prinsip desain: 1) Struktur penamaan dan database servernya tersusun secara hierarkis dan terdistribusi (Root -> TLD -> Authoritative); 2) Pertukaran pesan query dan respons DNS dilakukan lewat paket unicast berbasis IP (di atas UDP/TCP port 53) sehingga dapat dirutekan lintas router ke seluruh dunia.',
    distractors: 'Opsi B mustahil secara memori dan bukan fungsi router; Opsi C salah meletakkan DNS di Layer 1 padahal DNS adalah protokol Layer 7 (Aplikasi); Opsi D mengarang prioritas broadcast BGP.',
    essayPredictions: [
      'Bandingkan protokol ARP dan DNS dilihat dari fungsi resolusinya, lapisan arsitektur tempatnya bekerja, mekanisme transmisi paket, dan alasan mengapa satu bersifat lokal sementara satunya berskala global!'
    ],
    modelAnswer: 'DNS mencapai skalabilitas global karena berada di lapisan aplikasi dan berjalan menggunakan paket IP unicast yang dapat dirutekan melintasi batas-batas router, bukan paket broadcast Layer 2 seperti ARP. Selain itu, DNS tidak menumpuk seluruh data di satu tempat, melainkan membaginya ke dalam hierarki server terdistribusi (Root, TLD, dan Authoritative DNS servers) yang diperkuat oleh caching lokal.'
  },
  {
    num: 17,
    cluster: 'arp-switch',
    clusterLabel: 'Modul 13: ARP & Switch L2',
    question: 'Mengapa protokol ARP (Address Resolution Protocol) dirancang untuk bekerja secara broadcast hanya dalam satu subnet lokal dan tidak diteruskan melewati router?',
    options: [
      { key: 'A', text: 'Karena paket ARP tidak memiliki header IP sehingga router secara fisik tidak mampu membaca bit-bit di dalamnya.', correct: false },
      { key: 'B', text: 'Karena ukuran paket ARP melebihi Maximum Transmission Unit (MTU) standar jaringan WAN.', correct: false },
      { key: 'C', text: 'Karena alamat MAC setiap perangkat bersifat dinamis dan berubah setiap kali paket melewati router.', correct: false },
      { key: 'D', text: 'Karena alamat MAC hanya digunakan untuk pengiriman frame di dalam satu subnet lokal, dan penerusan broadcast ARP lintas router akan memicu broadcast storm global.', correct: true }
    ],
    whyCorrect: 'Ada dua alasan fundamental: pertama, secara kegunaan, alamat MAC (Layer 2) hanya relevan untuk memindahkan frame antar-interface yang terhubung langsung dalam satu subnet fisik (pengiriman ke subnet lain cukup memakai MAC default gateway lokal). Kedua, secara skalabilitas, jika paket broadcast ARP (FF-FF-FF-FF-FF-FF) diteruskan oleh router ke seluruh dunia, setiap permintaan ARP akan membanjiri seluruh Internet dan menyebabkan broadcast storm global.',
    distractors: 'Opsi A mengarang ketidakmampuan fisik router membaca frame ARP (padahal router justru membaca pesan ARP untuk dirinya sendiri!); Opsi B salah karena ukuran paket ARP sangat kecil (28 byte di dalam frame Ethernet); Opsi C membalik sifat MAC (MAC justru permanen di ROM NIC, sedangkan IP yang mengikuti lokasi subnet).',
    essayPredictions: [
      'Jelaskan dua alasan arsitektural mengapa router memblokir pesan broadcast ARP agar tidak menyebar ke subnet lain!',
      'Apa perbedaan mendasar sifat struktur pengalamatan MAC 48-bit (flat) dibanding pengalamatan IP 32-bit (hierarkis)?'
    ],
    modelAnswer: 'Pertama, alamat MAC hanya dibutuhkan untuk mengantar frame Layer 2 antar-perangkat di dalam satu segmen subnet lokal yang sama; untuk tujuan di subnet berbeda, pengirim hanya perlu mengetahui MAC default gateway lokalnya. Kedua, apabila router meneruskan frame broadcast ARP lintas jaringan, jutaan perangkat di Internet akan terus-menerus membanjiri tautan global dengan broadcast ARP (broadcast storm) yang melumpuhkan bandwidth jaringan.'
  },
  {
    num: 18,
    cluster: 'routing-algo',
    clusterLabel: 'Modul 10: Dijkstra & Link-State',
    question: 'Algoritma Dijkstra mendasari protokol perutean intra-domain seperti OSPF. Apa prasyarat utama agar algoritma Link-State dapat bekerja dengan konsisten di seluruh router dalam satu Autonomous System?',
    options: [
      { key: 'A', text: 'Router pusat (centralized controller) menghitung semua tabel forwarding dan mendistribusikannya menggunakan BGP.', correct: false },
      { key: 'B', text: 'Setiap router harus memiliki informasi topologi jaringan secara menyeluruh dan biaya semua link melalui proses link-state broadcast.', correct: true },
      { key: 'C', text: 'Setiap router hanya perlu bertukar vektor jarak dengan tetangga langsungnya secara periodik tanpa mengetahui topologi keseluruhan.', correct: false },
      { key: 'D', text: 'Biaya setiap link harus bernilai seragam (hop count = 1) agar algoritma Dijkstra konvergen.', correct: false }
    ],
    whyCorrect: 'Karena setiap router menjalankan algoritma Dijkstra secara lokal untuk menghitung jalur terpendek ke semua tujuan, hasil tabel penerusan seluruh router di dalam AS hanya akan konsisten (bebas routing loop) jika semua router memegang peta topologi dan biaya tautan yang lengkap serta identik melalui penyebaran paket Link-State Advertisement (link-state broadcast).',
    distractors: 'Opsi A mencampuradukkan SDN controller dan protokol inter-AS BGP; Opsi C mendeskripsikan algoritma Distance-Vector (Bellman-Ford/RIP), bukan Link-State; Opsi D salah karena OSPF justru mendukung metrik biaya bervariasi (seperti berdasarkan bandwidth atau delay).',
    essayPredictions: [
      'Bandingkan informasi awal yang harus dimiliki sebuah router pada algoritma Link-State (OSPF) dan Distance-Vector (Bellman-Ford), serta bagaimana dampaknya jika satu router dalam jaringan rusak atau mengirim informasi palsu!',
      'Berapakah kompleksitas jumlah pesan yang dibutuhkan untuk menyebarkan informasi link-state ke seluruh jaringan berjumlah n router?'
    ],
    modelAnswer: 'Prasyarat utama agar algoritma Link-State seperti Dijkstra pada OSPF menghasilkan jalur yang konsisten di semua router adalah tersedianya peta topologi jaringan lengkap beserta biaya seluruh tautan secara identik pada setiap router. Hal ini dicapai melalui proses link-state broadcast (flooding paket LSA ke seluruh AS) sebelum masing-masing router mengeksekusi perhitungan jalur terpendek secara independen.'
  },
  {
    num: 19,
    cluster: 'routing-algo',
    clusterLabel: 'Modul 10: Dijkstra & Link-State',
    question: 'Berdasarkan topologi graf jaringan pada soal sebelumnya dari simpul sumber u, berapakah biaya jalur terpendek dari u ke w dan dari u ke z?',
    options: [
      { key: 'A', text: 'D(w) = 5 dan D(z) = 4', correct: false },
      { key: 'B', text: 'D(w) = 3 dan D(z) = 8', correct: false },
      { key: 'C', text: 'D(w) = 3 dan D(z) = 4', correct: true },
      { key: 'D', text: 'D(w) = 5 dan D(z) = 10', correct: false }
    ],
    whyCorrect: 'Pada graf modifikasi kuis (Soal 4), lintasan langsung c(u,w)=6 dan lewat x saja c(u,x)+c(x,w)=1+4=5 kalah murah dibandingkan memutar lewat y: u -> x -> y -> w memiliki total biaya c(u,x)+c(x,y)+c(y,w) = 1 + 1 + 1 = 3. Sementara ke z, jalur termurah adalah u -> x -> y -> z dengan total biaya 1 + 1 + 2 = 4 (jauh lebih murah dari lewat w->z yang berbiaya 3+5=8).',
    distractors: 'Opsi A berhenti pada jalur sub-optimal u -> x -> w (biaya 5); Opsi B keliru mengira z lewat w->z (3+5=8); Opsi D menjumlahkan rute panjang lewat v atau w.',
    essayPredictions: [
      'Sebutkan lintasan simpul lengkap dan rincian penjumlahan biaya dari u ke w dan dari u ke z pada graf soal kuis, serta jelaskan mengapa rute langsung (u,w) dan rute dua-hop u-x-w kalah!',
      'Apa jadinya biaya D(w) dan D(z) apabila tautan (x, y) putus (biaya menjadi tak terhingga)?'
    ],
    modelAnswer: 'Biaya jalur terpendeknya adalah D(w) = 3 dan D(z) = 4. Jalur termurah menuju w bukan lewat link langsung (u,w)=6 atau lewat (u,x)+(x,w)=5, melainkan memutar melalui lintasan u -> x -> y -> w dengan total biaya 1 + 1 + 1 = 3. Sedangkan jalur termurah menuju z adalah u -> x -> y -> z dengan total biaya 1 + 1 + 2 = 4 (mengalahkan rute lewat w->z sebesar 3 + 5 = 8).'
  },
  {
    num: 20,
    cluster: 'router-lpm',
    clusterLabel: 'Modul 08: Arsitektur Router & LPM',
    question: 'Jika entri tabel forwarding diubah sehingga entri Interface 2 menjadi 11001000 00010111 00011000 00000000/22, maka untuk paket dengan alamat IP tujuan 200.23.27.5, interface manakah yang akan dipilih?',
    options: [
      { key: 'A', text: 'Interface 2, karena 22 bit pertama dari 200.23.27.5 cocok dengan prefiks /22 tersebut.', correct: true },
      { key: 'B', text: 'Interface 1, karena angka 27 berada di luar jangkauan prefiks /22 yang dimulai dari 24.', correct: false },
      { key: 'C', text: 'Interface 3, karena terjadi konflik panjang prefiks antara /21 dan /22.', correct: false },
      { key: 'D', text: 'Interface 0, karena bit ke-22 pada oktet ketiga bernilai 0.', correct: false }
    ],
    whyCorrect: 'Konversi IP 200.23.27.5 ke biner pada tiga oktet pertama: 200 = 11001000, 23 = 00010111, 27 = 00011011. Prefiks baru Interface 2 adalah /22 dari 11001000 00010111 00011000, artinya 22 bit yang harus persis sama adalah 11001000 00010111 000110 (6 bit awal di oktet ketiga, sehingga 2 bit terakhir oktet ketiga bebas 00, 01, 10, 11 yakni angka 24, 25, 26, dan 27!). Karena 6 bit awal pada 27 adalah 000110, 22 bit pertama cocok sempurna. Karena /22 lebih panjang daripada /21 (Interface 1) dan /20 (Interface 0), Interface 2 menang.',
    distractors: 'Opsi B keliru menghitung rentang /22 (mengira 27 di luar blok 24, padahal /22 mencakup 4 angka oktet ketiga: 24 sampai 27); Opsi C mengarang konflik LPM; Opsi D salah mengartikan nilai bit ke-22.',
    essayPredictions: [
      'Tentukan rentang alamat IP lengkap (dalam desimal) yang dicakup oleh prefiks 11001000 00010111 00011000 00000000/22, lalu buktikan mengapa 200.23.27.5 masuk ke Interface 2 sedangkan 200.23.28.5 tidak!',
      'Hitung berapa jumlah alamat host yang dapat ditampung di dalam blok /22 tersebut!'
    ],
    modelAnswer: 'Prefiks /22 pada 11001000 00010111 00011000 00000000 (200.23.24.0/22) mengunci 22 bit pertama dan membebaskan 2 bit terakhir pada oktet ketiga (00 sampai 11), sehingga mencakup rentang IP dari 200.23.24.0 hingga 200.23.27.255. Alamat 200.23.27.5 memiliki oktet ketiga 27 (00011011) yang 6 bit pertamanya (000110) cocok dengan 22 bit prefiks Interface 2. Karena panjang prefiks 22 bit lebih spesifik daripada /21 dan /20, paket diteruskan ke Interface 2.'
  }
];

window.JARKOM_ESSAY_RADAR = [
  {
    title: 'Radar 1: Bellman-Ford, Count-to-Infinity, & Poisoned Reverse (Modul 10)',
    reason: 'Di kuis baru muncul Dijkstra (LS), sedangkan di PPT dan Modul Ringkasan porsi Distance-Vector dan Poisoned Reverse sangat besar.',
    prompt: 'Diberikan graf segitiga x, y, z dengan c(x,y)=4, c(y,z)=1, c(z,x)=50. Tiba-tiba biaya c(x,y) naik drastis menjadi 60. Telusuri 4 iterasi awal Count-to-Infinity antara y dan z, lalu jelaskan bagaimana Poisoned Reverse memutus loop tersebut dan kapan Poisoned Reverse gagal!'
  },
  {
    title: 'Radar 2: Subnetting CIDR, Tabel Translasi NAT, & Tunneling IPv6 (Modul 09)',
    reason: 'Modul 09 hampir belum diuji di 20 PG kuis, sehingga sangat berpeluang keluar sebagai soal hitungan CIDR atau studi kasus NAT/IPv6.',
    prompt: 'Pecah blok ISP 200.23.16.0/20 menjadi blok /23, hitung alamat usable host-nya, lalu lacak perubahan (Source IP, Source Port) dan (Dest IP, Dest Port) pada tabel NAT serta bungkus header IPv6 di dalam terowongan IPv4.'
  },
  {
    title: 'Radar 3: Kapasitas Buffer Router, HOL Blocking, & Hitungan WFQ (Modul 08)',
    reason: 'Di PPT Slide 08.30 tertulis catatan dosen "This is a really important slide" dan ada rumus eksak RTT x C serta WFQ.',
    prompt: 'Hitung ukuran buffer ideal tautan 10 Gbps (RTT = 250 ms) untuk 1 aliran vs 100 aliran TCP, jelaskan fenomena Bufferbloat dan HOL Blocking, serta hitung alokasi bandwidth tiap kelas pada WFQ berbobot 3 : 2 : 1.'
  },
  {
    title: 'Radar 4: SDN OpenFlow Match+Action & Pemulihan Link Putus (Modul 12)',
    reason: 'SDN menyumbang porsi slide terbanyak di Modul 12 dan digabungkan dengan Generalized Forwarding di Modul 09.',
    prompt: 'Rancang 3 baris aturan Match+Action OpenFlow untuk memblokir SSH (port 22) dan meneruskan lalu lintas spesifik antar-switch, lalu uraikan 6 langkah interaksi controller saat tautan s1-s2 putus.'
  },
  {
    title: 'Radar 5: Diagnostik Traceroute ICMP & SNMP vs NETCONF/YANG (Modul 12)',
    reason: 'Topik favorit soal uraian konseptual: membaca angka Type/Code ICMP dan membandingkan protokol manajemen klasik vs modern.',
    prompt: 'Mengapa Traceroute berhenti ketika menerima ICMP Type 3 Code 3 setelah sebelumnya mengumpulkan ICMP Type 11 Code 0? Lalu jelaskan keunggulan Atomic Commit pada NETCONF/YANG dibanding SNMP SetRequest.'
  },
  {
    title: 'Radar 6: Binary Exponential Backoff CSMA/CD, VLAN 802.1Q, & MPLS (Modul 13)',
    reason: 'Satu-satunya bagian Modul 13 yang memiliki rumus hitungan slot time selain ARP/Switch.',
    prompt: 'Hitung himpunan nilai acak K dan rentang waktu tunda pada tabrakan ke-3 Ethernet CSMA/CD, jelaskan fungsi TPID 0x8100 dan hitung ulang CRC pada trunk 802.1Q, serta baca tabel label-swapping MPLS.'
  }
];

window.JARKOM_DRILLS = {
  analytical: [
    {
      id: 'drill-a1',
      title: 'Latihan Hitung A1: Kapasitas Buffer Router (RFC 3439 vs N Aliran TCP) & WFQ',
      statement: 'Sebuah port keluar router memiliki kapasitas tautan $C = 10\\text{ Gbps}$ ($10{.}000\\text{ Mbps}$) dan waktu tempuh bolak-balik rata-rata $\\text{RTT} = 200\\text{ ms}$ ($0{,}2\\text{ detik}$). Berapakah kapasitas buffer (dalam <strong>Megabit / Mbit</strong>) menurut pedoman klasik RFC 3439, berapakah rekomendasi modern jika ada $N = 100$ aliran TCP aktif, dan jika port tersebut menjalankan WFQ dengan 3 kelas berbobot $w_1=5, w_2=3, w_3=2$, berapakah bandwidth minimum kelas 1 (dalam <strong>Mbps</strong>)?',
      fields: [
        { key: 'b_klasik', label: 'Buffer Klasik (Mbit)', expected: 2000, unit: 'Mbit' },
        { key: 'b_modern', label: 'Buffer Modern N=100 (Mbit)', expected: 200, unit: 'Mbit' },
        { key: 'wfq_1', label: 'Bandwidth Kelas 1 WFQ (Mbps)', expected: 5000, unit: 'Mbps' }
      ],
      solutionHtml: `
        <p><strong>1. Buffer Klasik (RFC 3439):</strong></p>
        <p>$$B_{\\text{klasik}} = \\text{RTT} \\cdot C = 0{,}2\\text{ s} \\times 10{.}000\\text{ Mbps} = 2{.}000\\text{ Mbit} = 2\\text{ Gbit}$$</p>
        <p>(di mana $\\text{RTT}=0{,}2\\text{ s}$ adalah waktu bolak-balik dan $C=10{.}000\\text{ Mbps}$ adalah laju link).</p>
        <p><strong>2. Buffer Modern ($N = 100$ aliran):</strong></p>
        <p>$$B_{\\text{modern}} = \\frac{\\text{RTT} \\cdot C}{\\sqrt{N}} = \\frac{2{.}000\\text{ Mbit}}{\\sqrt{100}} = \\frac{2{.}000}{10} = 200\\text{ Mbit}$$</p>
        <p><strong>3. Porsi Bandwidth Minimum Kelas 1 pada WFQ:</strong></p>
        <p>$$R_1 = \\frac{w_1}{w_1 + w_2 + w_3} \\cdot R = \\frac{5}{5 + 3 + 2} \\times 10{.}000\\text{ Mbps} = 0{,}5 \\times 10{.}000 = 5{.}000\\text{ Mbps}$$</p>
      `
    },
    {
      id: 'drill-a2',
      title: 'Latihan Hitung A2: Subnetting CIDR & Konversi Blok /22',
      statement: 'Diketahui blok alamat jaringan perusahaan adalah <code>192.168.40.0/22</code>. Hitunglah: (1) total alamat IP di dalam blok tersebut ($N_{\\text{total}}$), (2) jumlah alamat host yang dapat dipakai perangkat ($N_{\\text{usable}}$), dan (3) nilai oktet ketiga maksimum pada blok tersebut (misalnya pada <code>192.168.[X].255</code>).',
      fields: [
        { key: 'total_ip', label: 'Total Alamat IP', expected: 1024, unit: 'IP' },
        { key: 'usable_ip', label: 'Usable Host', expected: 1022, unit: 'Host' },
        { key: 'oktet3_max', label: 'Oktet ke-3 Terakhir', expected: 43, unit: '' }
      ],
      solutionHtml: `
        <p>Dengan panjang prefiks $x = 22$, sisa bit <em>host</em> adalah $32 - 22 = 10$ bit:</p>
        <p>$$N_{\\text{total}} = 2^{32 - 22} = 2^{10} = 1{.}024\\text{ alamat IP}, \\qquad N_{\\text{usable}} = 1{.}024 - 2 = 1{.}022\\text{ host}$$</p>
        <p>Pada oktet ketiga, 6 bit teratas dikunci ($22 - 16 = 6$ bit), menyisakan 2 bit terakhir bebas ($2^2 = 4$ blok oktet ketiga berurutan): dimulai dari $40$, maka empat nilainya adalah $40, 41, 42, 43$. Jadi alamat terakhirnya adalah <code>192.168.43.255</code> (oktet ke-3 terakhir = <strong>43</strong>).</p>
      `
    },
    {
      id: 'drill-a3',
      title: 'Latihan Hitung A3: Binary Exponential Backoff CSMA/CD',
      statement: 'Sebuah adaptor Ethernet 100 Mbps ($1\\text{ bit time} = 0{,}01\\,\\mu\\text{s}$) mengalami tabrakan berturut-turut sebanyak $n = 4$ kali pada frame yang sama. Berapakah nilai $k$ pada rumus backoff, berapakah nilai $K$ maksimum yang mungkin dipilih dari himpunan kandidat, dan berapakah waktu tunggu maksimumnya dalam satuan <strong>mikrodetik ($\\mu\\text{s}$)</strong>?',
      fields: [
        { key: 'k_val', label: 'Nilai eksponen k = min(n, 10)', expected: 4, unit: '' },
        { key: 'K_max', label: 'Nilai K maksimum (2^k - 1)', expected: 15, unit: '' },
        { key: 't_max', label: 'Waktu tunggu maks (mikrodetik)', expected: 76.8, unit: 'us' }
      ],
      solutionHtml: `
        <p>Untuk tabrakan ke-$n = 4$, nilai $k = \\min(4, 10) = 4$. Maka himpunan kandidat $K$ adalah $\\{0, 1, 2, \\dots, 2^4 - 1\\} = \\{0, 1, \\dots, 15\\}$ sehingga $K_{\\text{maks}} = 15$.</p>
        <p>$$T_{\\text{wait, maks}} = 15 \\times 512\\text{ bit time} = 7{.}680\\text{ bit time} = 7{.}680 \\times 0{,}01\\,\\mu\\text{s} = 76{,}8\\,\\mu\\text{s}$$</p>
        <p>(di mana $1\\text{ bit time}$ pada laju $100\\text{ Mbps}$ bernilai $1 / 10^8\\text{ s} = 0{,}01\\,\\mu\\text{s}$).</p>
      `
    }
  ],
  caseStudies: [
    {
      id: 'case-b1',
      title: 'Studi Kasus B1: Pelacakan Paket Penuh 2 Subnet + NAT Router (Pergi & Pulang)',
      scenario: 'Host A (IP Privat <code>10.0.0.10</code>, Port <code>4123</code>, MAC <code>AA-AA</code>) terhubung lewat Switch S1 ke Router NAT R (LAN <code>eth0</code>: <code>10.0.0.1</code>, MAC <code>11-11</code>; WAN <code>eth1</code>: IP Publik <code>138.76.29.7</code>, MAC <code>22-22</code>). Router R terhubung ke Gateway ISP (MAC <code>99-99</code>) menuju Web Server (IP <code>128.119.40.186</code>, Port <code>80</code>). Router NAT memetakan sesi ke Port Publik <code>5001</code>. Susunlah perubahan Header Layer 2 (MAC) dan Layer 3/4 (IP &amp; Port) di segmen LAN saat berangkat dan saat balasan pulang!',
      rubricHtml: `
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Segmen Perjalanan</th><th>Src MAC / Dst MAC</th><th>Src IP : Port</th><th>Dst IP : Port</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>1. Berangkat di LAN (A -&gt; R)</td>
                <td class="mono">AA-AA -&gt; 11-11</td>
                <td class="mono">10.0.0.10 : 4123</td>
                <td class="mono">128.119.40.186 : 80</td>
              </tr>
              <tr>
                <td>2. Berangkat di WAN (R -&gt; ISP)</td>
                <td class="mono">22-22 -&gt; 99-99</td>
                <td class="mono">138.76.29.7 : 5001</td>
                <td class="mono">128.119.40.186 : 80</td>
              </tr>
              <tr>
                <td>3. Balasan di WAN (ISP -&gt; R)</td>
                <td class="mono">99-99 -&gt; 22-22</td>
                <td class="mono">128.119.40.186 : 80</td>
                <td class="mono">138.76.29.7 : 5001</td>
              </tr>
              <tr>
                <td>4. Balasan di LAN (R -&gt; A)</td>
                <td class="mono">11-11 -&gt; AA-AA</td>
                <td class="mono">128.119.40.186 : 80</td>
                <td class="mono">10.0.0.10 : 4123</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Poin Nilai Penuh Uraian:</strong> Jelaskan bahwa di setiap segmen router, alamat MAC selalu diganti (<em>hop-by-hop</em>) dan TTL berkurang 1. Berbeda dengan router biasa yang menjaga IP sumber dan tujuan tetap utuh, NAT Router secara khusus menulis ulang pasangan <code>[IP, Port]</code> di Layer 3 dan Layer 4 berdasarkan entri tabel translasi <code>WAN (138.76.29.7, 5001) &lt;-&gt; LAN (10.0.0.10, 4123)</code>.</p>
      `
    },
    {
      id: 'case-b2',
      title: 'Studi Kasus B2: Perancangan Flow Table OpenFlow & Pemulihan Kegagalan Link SDN',
      scenario: 'Sebuah organisasi mengganti router dan firewall lamanya dengan satu OpenFlow Switch bersandi s1 yang terhubung ke SDN Controller. Buatlah 3 baris aturan Match+Action pada s1 dengan prioritas berurutan: (1) memblokir seluruh trafik menuju port SSH (TCP 22), (2) meneruskan paket tujuan IP 10.2.0.5 ke Port 4, dan (3) menyerahkan paket lain yang tidak cocok ke SDN Controller. Kemudian jelaskan apa yang terjadi jika kabel pada Port 4 tiba-tiba putus!',
      rubricHtml: `
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Priority</th><th>Match Fields</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr><td class="mono">300 (Tertinggi)</td><td class="mono">IP Proto = 6 (TCP), TCP Dst Port = 22, lainnya *</td><td class="mono">drop</td></tr>
              <tr><td class="mono">200</td><td class="mono">IP Dst = 10.2.0.5, lainnya *</td><td class="mono">forward(4)</td></tr>
              <tr><td class="mono">100 (Terendah)</td><td class="mono">* (semua field wildcard)</td><td class="mono">send to controller (packet-in)</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Poin Nilai Penuh Uraian:</strong> Saat kabel Port 4 putus, switch <code>s1</code> mengirim pesan asinkron OpenFlow <code>port-status</code> ke SDN Controller. Controller memperbarui database topologi terdistribusi, memicu aplikasi routing (misal Dijkstra) menghitung jalur cadangan baru, lalu mengirimkan pesan <code>modify-state</code> melalui Southbound API untuk memperbarui baris tabel di switch terkait.</p>
      `
    },
    {
      id: 'case-b3',
      title: 'Studi Kasus B3: Diagnosis Log Traceroute & Pemilihan NETCONF/YANG vs SNMP',
      scenario: 'Seorang teknisi menjalankan perintah <code>traceroute</code> ke server tujuan dan mendapati hop 1 sampai 3 menjawab normal, namun pada hop ke-4 tiba-tiba proses pelacakan berhenti. Sementara itu, ia juga harus mengubah konfigurasi MTU antarmuka pada 50 router sekaligus secara konsisten agar tidak ada router yang tertinggal setengah terkonfigurasi. Jelaskan pesan ICMP apa yang diterima pada hop 1-3 vs hop ke-4, dan mengapa ia wajib memilih NETCONF/YANG dibanding SNMP!',
      rubricHtml: `
        <p><strong>Analisis Traceroute (ICMP):</strong> Pada probe untuk hop ke-1, ke-2, dan ke-3, nilai TTL datagram UDP sengaja dibuat bernilai 1, 2, dan 3 sehingga kedaluwarsa di tiap router tersebut dan memancing balasan <strong>ICMP Time Exceeded (Type 11, Code 0)</strong>. Pada hop ke-4, paket berhasil tiba di <em>host</em> tujuan akhir (atau terhenti pada perangkat tujuan); karena port UDP tujuan tidak aktif, penerima membalas <strong>ICMP Destination Port Unreachable (Type 3, Code 3)</strong> yang menjadi sinyal resmi bagi Traceroute untuk berhenti.</p>
        <p><strong>Analisis Manajemen Jaringan:</strong> Untuk mengonfigurasi 50 router serentak, protokol SNMP kurang aman karena bekerja per-perangkat dengan pesan <code>SetRequest</code> independen tanpa jaminan transaksi lintas router. Sebaliknya, pasangan <strong>NETCONF &amp; YANG</strong> memodelkan data dan memeriksa batasan konsistensi konfigurasi secara ketat dengan YANG sebelum dikirim memakai RPC XML di atas TLS, serta mendukung <strong>Atomic Commit dengan rollback otomatis</strong> sehingga konfigurasi hanya aktif jika ke-50 router berhasil menerimanya secara penuh.</p>
      `
    },
    {
      id: 'tugas-1',
      title: 'Soal Tugas 1: Subnetting CIDR, Desain 5 Subnet (/27), & Tabel Forwarding R1-R2',
      scenario: '<strong>1. Analisis IP &amp; Subnet Mask:</strong> Tentukan alamat jaringan, alamat broadcast, jumlah bit host, dan total jumlah host dari: (a) <code>192.168.100.25/28</code>, (b) <code>172.30.10.130/30</code>, (c) <code>10.1.113.75/19</code>, (d) <code>198.133.219.250/24</code>, (e) <code>128.107.14.191/22</code>, (f) <code>172.16.104.99/27</code>, serta (g) jika netmask soal 1d diubah ke <code>255.255.255.224</code>.<br><br><strong>2. Desain Subnetting:</strong> Dari blok <code>192.168.100.0/24</code>, dibutuhkan 4 LAN (masing-masing 25 host) + 1 koneksi antar-router (R1-R2). Tentukan jumlah subnet dibutuhkan, bit subnet yang dipinjam, jumlah subnet terbentuk, maks host/subnet, dan tabel lengkap 8 subnet.<br><br><strong>3. Tabel Forwarding R1 &amp; R2:</strong> R1 (<code>G0/0=.1</code>, <code>G0/1=.33</code>, <code>S0/0/0=.129</code>) dan R2 (<code>G0/0=.65</code>, <code>G0/1=.97</code>, <code>S0/0/0=.130</code>). Susun tabel forwarding R1 &amp; R2!',
      rubricHtml: `
        <p><strong>1. Kunci Jawaban Analisis IP (Soal 1a-1g):</strong></p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Soal</th><th>Alamat Jaringan</th><th>Broadcast</th><th>Bit Host</th><th>Total Host</th></tr>
            </thead>
            <tbody>
              <tr><td class="mono">1a (/28)</td><td class="mono">192.168.100.16</td><td class="mono">192.168.100.31</td><td class="mono">4 bit</td><td class="mono">14 host</td></tr>
              <tr><td class="mono">1b (/30)</td><td class="mono">172.30.10.128</td><td class="mono">172.30.10.131</td><td class="mono">2 bit</td><td class="mono">2 host</td></tr>
              <tr><td class="mono">1c (/19)</td><td class="mono">10.1.96.0</td><td class="mono">10.1.127.255</td><td class="mono">13 bit</td><td class="mono">8.190 host</td></tr>
              <tr><td class="mono">1d (/24)</td><td class="mono">198.133.219.0</td><td class="mono">198.133.219.255</td><td class="mono">8 bit</td><td class="mono">254 host</td></tr>
              <tr><td class="mono">1e (/22)</td><td class="mono">128.107.12.0</td><td class="mono">128.107.15.255</td><td class="mono">10 bit</td><td class="mono">1.022 host</td></tr>
              <tr><td class="mono">1f (/27)</td><td class="mono">172.16.104.96</td><td class="mono">172.16.104.127</td><td class="mono">5 bit</td><td class="mono">30 host</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>1g (<code>198.133.219.250/24</code> -&gt; <code>/27</code>):</strong> Bit subnet = $27 - 24 = 3$ bit ($2^3 = 8$ subnet), bit host = $5$ bit ($30$ host/subnet), Alamat jaringan = <code>198.133.219.224</code>, Host pertama = <code>.225</code>, Host terakhir = <code>.254</code>, Broadcast = <code>.255</code>.</p>
        <p><strong>2. Desain Subnetting (<code>192.168.100.0/24</code>):</strong> Butuh <strong>5 subnet</strong> (4 LAN + 1 link R1-R2) &rarr; pinjam <strong>$n = 3$ bit</strong> ($2^3 = 8$ subnet terbentuk: 5 dipakai, 3 cadangan) &rarr; prefix baru <strong><code>/27</code></strong> (block size 32), maks <strong>$2^5 - 2 = 30$ host/subnet</strong>.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Subnet</th><th>Alamat Jaringan</th><th>Host Pertama</th><th>Host Terakhir</th><th>Broadcast</th></tr>
            </thead>
            <tbody>
              <tr><td class="mono">0</td><td class="mono">192.168.100.0/27</td><td class="mono">.1</td><td class="mono">.30</td><td class="mono">.31</td></tr>
              <tr><td class="mono">1</td><td class="mono">192.168.100.32/27</td><td class="mono">.33</td><td class="mono">.62</td><td class="mono">.63</td></tr>
              <tr><td class="mono">2</td><td class="mono">192.168.100.64/27</td><td class="mono">.65</td><td class="mono">.94</td><td class="mono">.95</td></tr>
              <tr><td class="mono">3</td><td class="mono">192.168.100.96/27</td><td class="mono">.97</td><td class="mono">.126</td><td class="mono">.127</td></tr>
              <tr><td class="mono">4</td><td class="mono">192.168.100.128/27</td><td class="mono">.129</td><td class="mono">.158</td><td class="mono">.159</td></tr>
              <tr><td class="mono">5</td><td class="mono">192.168.100.160/27</td><td class="mono">.161</td><td class="mono">.190</td><td class="mono">.191</td></tr>
              <tr><td class="mono">6</td><td class="mono">192.168.100.192/27</td><td class="mono">.193</td><td class="mono">.222</td><td class="mono">.223</td></tr>
              <tr><td class="mono">7</td><td class="mono">192.168.100.224/27</td><td class="mono">.225</td><td class="mono">.254</td><td class="mono">.255</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>3. Tabel Forwarding R1 &amp; R2:</strong></p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Router</th><th>Tujuan</th><th>Next Hop</th><th>Interface</th><th>Keterangan</th></tr>
            </thead>
            <tbody>
              <tr><td class="mono">R1</td><td class="mono">192.168.100.0/27</td><td class="mono">- (langsung)</td><td class="mono">G0/0</td><td>Directly connected</td></tr>
              <tr><td class="mono">R1</td><td class="mono">192.168.100.32/27</td><td class="mono">- (langsung)</td><td class="mono">G0/1</td><td>Directly connected</td></tr>
              <tr><td class="mono">R1</td><td class="mono">192.168.100.128/27</td><td class="mono">- (langsung)</td><td class="mono">S0/0/0</td><td>Directly connected</td></tr>
              <tr><td class="mono">R1</td><td class="mono">192.168.100.64/27</td><td class="mono">192.168.100.130</td><td class="mono">S0/0/0</td><td>LAN R2 G0/0 (via R2)</td></tr>
              <tr><td class="mono">R1</td><td class="mono">192.168.100.96/27</td><td class="mono">192.168.100.130</td><td class="mono">S0/0/0</td><td>LAN R2 G0/1 (via R2)</td></tr>
              <tr><td class="mono">R2</td><td class="mono">192.168.100.64/27</td><td class="mono">- (langsung)</td><td class="mono">G0/0</td><td>Directly connected</td></tr>
              <tr><td class="mono">R2</td><td class="mono">192.168.100.96/27</td><td class="mono">- (langsung)</td><td class="mono">G0/1</td><td>Directly connected</td></tr>
              <tr><td class="mono">R2</td><td class="mono">192.168.100.128/27</td><td class="mono">- (langsung)</td><td class="mono">S0/0/0</td><td>Directly connected</td></tr>
              <tr><td class="mono">R2</td><td class="mono">192.168.100.0/27</td><td class="mono">192.168.100.129</td><td class="mono">S0/0/0</td><td>LAN R1 G0/0 (via R1)</td></tr>
              <tr><td class="mono">R2</td><td class="mono">192.168.100.32/27</td><td class="mono">192.168.100.129</td><td class="mono">S0/0/0</td><td>LAN R1 G0/1 (via R1)</td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ]
};
