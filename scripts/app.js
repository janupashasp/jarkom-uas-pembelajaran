// Pengendali Utama Aplikasi Diktat Interaktif UAS Jaringan Komputer
(function () {
  'use strict';

  var MODULES = [].concat(window.JARKOM_MODULES_1 || [], window.JARKOM_MODULES_2 || []);
  var PARAGRAPH_HTML = window.JARKOM_PARAGRAPH_HTML || {};
  var QUIZZES = window.JARKOM_QUIZ_DATA || [];
  var RADARS = window.JARKOM_ESSAY_RADAR || [];
  var DRILLS = window.JARKOM_DRILLS || { analytical: [], caseStudies: [] };
  var IMG_META = window.JARKOM_IMAGES || {};

  var STORAGE_KEY = 'jarkom_uas_state_v1';
  var IS_LOCAL_HOST = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:';
  var REMOTE_DOCS_BASE = 'https://cdn.jsdelivr.net/gh/janupashasp/jarkom-uas-pembelajaran@a99cc70/';

  function resolveDocUrl(relPath) {
    return IS_LOCAL_HOST ? relPath : (REMOTE_DOCS_BASE + relPath);
  }

  var state = loadState();
  var activeLightboxTrigger = null;
  var activeQuizTab = {};
  var activeModDoc = {};
  var activeLibraryPdf = {
    url: 'assets/docs/modul-integrasi-ringkasan.pdf',
    title: 'Modul 08-13: Panduan Lengkap Integrasi UAS (PDF)'
  };

  var confettiParticles = [];
  var confettiCanvas = null;
  var confettiRaf = 0;

  function launchConfetti(originEl) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var vw = window.innerWidth || 1024;
    var vh = window.innerHeight || 768;
    var ox = vw * 0.5;
    var oy = vh * 0.35;
    if (originEl && typeof originEl.getBoundingClientRect === 'function') {
      var rect = originEl.getBoundingClientRect();
      if (rect.width > 0 || rect.height > 0) {
        ox = Math.max(40, Math.min(vw - 40, rect.left + rect.width * 0.5));
        oy = Math.max(40, Math.min(vh - 40, rect.top + rect.height * 0.5));
      }
    }

    if (!confettiCanvas) {
      confettiCanvas = document.createElement('canvas');
      confettiCanvas.id = 'confetti-canvas';
      confettiCanvas.setAttribute('aria-hidden', 'true');
      confettiCanvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
      document.body.appendChild(confettiCanvas);
    }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.floor(vw * dpr);
    confettiCanvas.height = Math.floor(vh * dpr);

    var palette = ['#0E7490', '#38BDF8', '#F59E0B', '#FBBF24', '#15803D', '#4ADE80', '#2563EB'];
    var count = 58;
    for (var i = 0; i < count; i++) {
      var angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.15;
      var speed = 4.5 + Math.random() * 8.5;
      confettiParticles.push({
        x: ox + (Math.random() - 0.5) * 28,
        y: oy + (Math.random() - 0.5) * 14,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (1.5 + Math.random() * 2.5),
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 4,
        color: palette[i % palette.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        tilt: Math.random() * Math.PI * 2,
        vtilt: 0.1 + Math.random() * 0.14,
        shape: i % 4 === 0 ? 'circle' : 'rect',
        life: 0,
        maxLife: 70 + Math.floor(Math.random() * 40)
      });
    }

    if (!confettiRaf) {
      var step = function () {
        if (!confettiCanvas) {
          confettiRaf = 0;
          return;
        }
        var ctx = confettiCanvas.getContext('2d');
        var curW = window.innerWidth || 1024;
        var curH = window.innerHeight || 768;
        var curDpr = Math.min(window.devicePixelRatio || 1, 2);
        if (confettiCanvas.width !== Math.floor(curW * curDpr) || confettiCanvas.height !== Math.floor(curH * curDpr)) {
          confettiCanvas.width = Math.floor(curW * curDpr);
          confettiCanvas.height = Math.floor(curH * curDpr);
        }
        ctx.setTransform(curDpr, 0, 0, curDpr, 0, 0);
        ctx.clearRect(0, 0, curW, curH);

        for (var k = confettiParticles.length - 1; k >= 0; k--) {
          var p = confettiParticles[k];
          p.life++;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy = p.vy * 0.985 + 0.26;
          p.rot += p.vrot;
          p.tilt += p.vtilt;

          var alpha = 1;
          if (p.life > p.maxLife * 0.68) {
            alpha = Math.max(0, 1 - (p.life - p.maxLife * 0.68) / (p.maxLife * 0.32));
          }

          if (p.life >= p.maxLife || p.y > curH + 40 || alpha <= 0.01) {
            confettiParticles.splice(k, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.h * 0.6, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(p.tilt))));
            ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
          }
          ctx.restore();
        }

        if (confettiParticles.length > 0) {
          confettiRaf = window.requestAnimationFrame(step);
        } else {
          confettiRaf = 0;
          if (confettiCanvas && confettiCanvas.parentNode) {
            confettiCanvas.parentNode.removeChild(confettiCanvas);
          }
          confettiCanvas = null;
        }
      };
      confettiRaf = window.requestAnimationFrame(step);
    }
  }

  function loadState() {
    var def = {
      theme: 'light',
      contentMode: 'diagram',
      view: 'home',
      activeSub: '',
      completed: {},
      quizFilter: 'all',
      quizMode: 'interactive',
      quizLayout: 'focus',
      quizAnswers: {},
      quizRevealed: {},
      quizOrder: [],
      quizFocusNum: 1,
      searchQuery: '',
      revealedCases: {},
      revealedDrills: {},
      flashcardMastered: {},
      flashcardFilter: 'all',
      flashcardStatus: 'all',
      flashcardIndex: 0
    };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      return Object.assign(def, parsed);
    } catch (e) {
      return def;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Abaikan jika penyimpanan lokal diblokir
    }
  }

  function getTotalSubtopics() {
    return MODULES.reduce(function (acc, m) { return acc + m.subtopics.length; }, 0);
  }

  function getCompletedCount() {
    var count = 0;
    MODULES.forEach(function (m) {
      m.subtopics.forEach(function (s) {
        if (state.completed[s.id]) count++;
      });
    });
    return count;
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    var btns = document.querySelectorAll('[data-theme-toggle]');
    btns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', state.theme === 'dark' ? 'true' : 'false');
      btn.textContent = state.theme === 'dark' ? 'Mode Terang' : 'Mode Malam';
    });
  }

  function renderMath(target) {
    if (typeof window.renderMathInElement === 'function' && target) {
      window.renderMathInElement(target, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildFiguresHtml(figures, isFirstBlock) {
    if (!figures || !figures.length) return '';
    var items = figures.map(function (fig, idx) {
      var meta = IMG_META[fig.file] || { w: 1100, h: 582 };
      var priorityAttr = (isFirstBlock && idx === 0) ? 'fetchpriority="high"' : 'loading="lazy"';
      return '<figure class="slide-figure">' +
        '  <button type="button" class="figure-img-btn" data-zoom-file="' + escapeHtml(fig.file) + '" data-zoom-title="' + escapeHtml(fig.title) + '" data-zoom-caption="' + escapeHtml(fig.caption) + '" aria-label="Perbesar gambar: ' + escapeHtml(fig.title) + '">' +
        '    <img src="assets/slides/' + escapeHtml(fig.file) + '" width="' + meta.w + '" height="' + meta.h + '" alt="' + escapeHtml(fig.alt) + '" ' + priorityAttr + ' onerror="this.parentNode.innerHTML=\'<div class=img-error-fallback>Gambar tidak dapat dimuat: ' + escapeHtml(fig.file) + '</div>\'">' +
        '  </button>' +
        '  <figcaption><strong>' + escapeHtml(fig.title) + '</strong>' + escapeHtml(fig.caption) + '</figcaption>' +
        '</figure>';
    }).join('');
    return '<div class="figures-grid">' + items + '</div>';
  }

  function renderSidebar() {
    var done = getCompletedCount();
    var total = getTotalSubtopics();
    var pill = document.getElementById('progress-pill');
    if (pill) pill.textContent = done + ' / ' + total + ' Sub-Topik';

    var nav = document.getElementById('sidebar-nav');
    if (!nav) return;

    var modItems = MODULES.map(function (m) {
      var isActiveMod = state.view === m.id;
      var modDone = m.subtopics.filter(function (s) { return !!state.completed[s.id]; }).length;
      var subHtml = '';
      if (isActiveMod) {
        subHtml = '<ul class="nav-sub-list">' + m.subtopics.map(function (s) {
          var isDone = !!state.completed[s.id];
          var isCur = state.activeSub === s.id;
          return '<li><button type="button" class="nav-sub-btn ' + (isDone ? 'is-done-sub ' : '') + (isCur ? 'is-active-sub' : '') + '" data-jump-mod="' + m.id + '" data-jump-sub="' + s.id + '">' +
            '<span>' + escapeHtml(s.title) + '</span>' +
            '<span class="sub-status">' + (isDone ? '[OK]' : '') + '</span>' +
            '</button></li>';
        }).join('') + '</ul>';
      }
      return '<li>' +
        '<button type="button" class="nav-item-btn ' + (isActiveMod ? 'is-active' : '') + '" data-nav="' + m.id + '">' +
        '  <span>' + escapeHtml(m.code) + ': ' + escapeHtml(m.title.split(':')[0]) + '</span>' +
        '  <span class="sub-status">' + modDone + '/' + m.subtopics.length + '</span>' +
        '</button>' + subHtml + '</li>';
    }).join('');

    nav.innerHTML =
      '<div class="nav-group-label">Peta Belajar</div>' +
      '<ul class="nav-list">' +
      '  <li><button type="button" class="nav-item-btn ' + (state.view === 'home' ? 'is-active' : '') + '" data-nav="home"><span>Beranda &amp; Rencana 1/2 Malam</span></button></li>' +
      '</ul>' +
      '<div class="nav-group-label">Materi Lengkap (Modul 08-13)</div>' +
      '<ul class="nav-list">' + modItems + '</ul>' +
      '<div class="nav-group-label">Lab Ujian &amp; Latihan</div>' +
      '<ul class="nav-list">' +
      '  <li><button type="button" class="nav-item-btn ' + (state.view === 'quiz' ? 'is-active' : '') + '" data-nav="quiz"><span>Kuis Interaktif &amp; Bedah 20 Soal</span><span class="sub-status">' + Object.keys(state.quizAnswers || {}).length + '/' + QUIZZES.length + '</span></button></li>' +
      '  <li><button type="button" class="nav-item-btn ' + (state.view === 'flashcard' ? 'is-active' : '') + '" data-nav="flashcard"><span>Flashcard Review (Bab &amp; Kuis)</span><span class="sub-status">' + Object.keys(state.flashcardMastered || {}).length + '/' + (FLASHCARDS.length + QUIZZES.length) + '</span></button></li>' +
      '  <li><button type="button" class="nav-item-btn ' + (state.view === 'practice' ? 'is-active' : '') + '" data-nav="practice"><span>Latihan Hitungan &amp; Studi Kasus</span><span class="sub-status">6</span></button></li>' +
      '  <li><button type="button" class="nav-item-btn ' + (state.view === 'docs' ? 'is-active' : '') + '" data-nav="docs"><span>Sumber PDF Asli (PPT &amp; Modul)</span><span class="sub-status">13</span></button></li>' +
      '</ul>';

    nav.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.view = btn.getAttribute('data-nav');
        state.activeSub = '';
        saveState();
        closeDrawer();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    });

    nav.querySelectorAll('[data-jump-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modId = btn.getAttribute('data-jump-mod');
        var subId = btn.getAttribute('data-jump-sub');
        state.view = modId;
        state.activeSub = subId;
        // Sidebar bebas lompat: pastikan sub-topik tujuan beserta prasyaratnya dapat langsung dibaca
        var mod = MODULES.find(function (m) { return m.id === modId; });
        if (mod) {
          var idx = mod.subtopics.findIndex(function (s) { return s.id === subId; });
          for (var i = 0; i < idx; i++) {
            state.completed[mod.subtopics[i].id] = true;
          }
        }
        saveState();
        closeDrawer();
        renderAll();
        setTimeout(function () {
          var el = document.getElementById(subId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
    });
  }

  function renderHome(mainEl) {
    var done = getCompletedCount();
    var total = getTotalSubtopics();
    mainEl.innerHTML =
      '<div class="module-banner">' +
      '  <span class="banner-kicker">MODUL PERSIAPAN UAS - S1 TEKNIK INFORMATIKA / SISTEM INFORMASI</span>' +
      '  <h1>Diktat Kebut 1/2 Malam: Paham Fundamental, Visualisasi Slide, &amp; Bedah 20 Kuis ke Uraian</h1>' +
      '  <p class="banner-subtitle">Merangkum utuh 12 halaman Modul Ringkasan, 296 halaman slide kuliah Kurose-Ross (Modul 08 sampai 13), gaya visualisasi modul referensi, serta 20 soal kuis dosen. Setiap sub-topik dibuka bertahap lewat tombol konfirmasi, sementara daftar isi tetap bebas diklik kapan saja.</p>' +
      '</div>' +
      '<div class="metric-strip">' +
      '  <div class="metric-card"><span class="metric-label">Cakupan Materi</span><span class="metric-value">Modul 08 - 13</span><span class="metric-desc">6 modul lengkap + 65 diagram asli</span></div>' +
      '  <div class="metric-card"><span class="metric-label">Laboratorium Kuis</span><span class="metric-value">20 Soal + Radar</span><span class="metric-desc">Bedah 3 pengecoh &amp; prediksi uraian</span></div>' +
      '  <div class="metric-card"><span class="metric-label">Simulator Aktif</span><span class="metric-value">4 Workbench</span><span class="metric-desc">LPM, Dijkstra/DV, BGP, &amp; ARP/Switch</span></div>' +
      '  <div class="metric-card"><span class="metric-label">Target Belajar</span><span class="metric-value">300 Menit</span><span class="metric-desc">Peta belajar intensif 1/2 malam</span></div>' +
      '</div>' +
      '<div class="home-summary-grid">' +
      '  <div class="summary-box">' +
      '    <h2>Progres Belajar Kamu Saat Ini</h2>' +
      '    <p>Tercatat <strong>' + done + ' dari ' + total + ' sub-topik</strong> telah kamu konfirmasi paham. Lanjutkan sesuai peta waktu di bawah atau langsung bedah pola soal uraian dari 20 kuis dosen.</p>' +
      '    <button type="button" class="btn btn-primary" data-go="m08">Mulai dari Modul 08</button>' +
      '  </div>' +
      '  <div class="summary-box">' +
      '    <h2>Kuis Interaktif &amp; Bedah 20 Soal</h2>' +
      '    <p>Uji pemahamanmu secara langsung dengan 20 soal kuis interaktif (skor otomatis, umpan balik instan, acak soal), lalu bedah 3 opsi pengecoh dan prediksi soal uraian dosen.</p>' +
      '    <button type="button" class="btn btn-secondary" data-go="quiz">Mulai Kuis Interaktif (20 Soal)</button>' +
      '  </div>' +
      '</div>' +
      '<h2>Peta Rencana Belajar 300 Menit (5 Jam Efektif)</h2>' +
      '<div class="study-roadmap">' +
      '  <div class="roadmap-block">' +
      '    <div class="roadmap-time">Menit 0-60</div>' +
      '    <div class="roadmap-desc"><h3>Blok 1: Arsitektur Router, LPM, ARP, &amp; Switch L2 (Modul 08 + 13.3-13.4)</h3><p>Mengamankan pondasi bagi 11 dari 20 soal kuis (Soal 1, 2, 3, 7, 8, 9, 12, 13, 15, 16, 17, 20) sekaligus melatih pelacakan paket cold start lintas dua subnet.</p></div>' +
      '    <button type="button" class="btn btn-sm" data-go="m08">Buka Modul 08</button>' +
      '  </div>' +
      '  <div class="roadmap-block">' +
      '    <div class="roadmap-time">Menit 60-115</div>' +
      '    <div class="roadmap-desc"><h3>Blok 2: IPv4/IPv6, Subnetting CIDR, DHCP, NAT, &amp; OpenFlow (Modul 09)</h3><p>Menguasai hitung-hitungan CIDR, 4 tahap DORA, tabel translasi IP+Port pada NAT, Tunneling IPv6-in-IPv4, Match+Action OpenFlow, dan End-to-End Argument.</p></div>' +
      '    <button type="button" class="btn btn-sm" data-go="m09">Buka Modul 09</button>' +
      '  </div>' +
      '  <div class="roadmap-block">' +
      '    <div class="roadmap-time">Menit 115-170</div>' +
      '    <div class="roadmap-desc"><h3>Blok 3: Algoritma Dijkstra, Bellman-Ford, OSPF, &amp; BGP (Modul 10 + 11)</h3><p>Mengamankan 8 soal kuis (Soal 4, 5, 6, 10, 11, 14, 18, 19) plus materi hitungan wajib UAS: Graf Kuis vs Graf Slide, Count-to-Infinity, Poisoned Reverse, dan Hot Potato.</p></div>' +
      '    <button type="button" class="btn btn-sm" data-go="m10">Buka Modul 10</button>' +
      '  </div>' +
      '  <div class="roadmap-block">' +
      '    <div class="roadmap-time">Menit 170-215</div>' +
      '    <div class="roadmap-desc"><h3>Blok 4: SDN, Traceroute ICMP, SNMP/NETCONF, Multiple Access, VLAN, &amp; MPLS (Modul 12 + 13)</h3><p>Menuntaskan alur link failure SDN, Traceroute Type 11/Type 3, Atomic Commit NETCONF/YANG, CSMA/CD Backoff, Slotted ALOHA, 802.1Q, VXLAN, dan MPLS.</p></div>' +
      '    <button type="button" class="btn btn-sm" data-go="m12">Buka Modul 12</button>' +
      '  </div>' +
      '  <div class="roadmap-block">' +
      '    <div class="roadmap-time">Menit 215-300</div>' +
      '    <div class="roadmap-desc"><h3>Blok 5: Bedah 20 Soal Kuis &amp; Latihan Perhitungan Analitikal / Studi Kasus</h3><p>Drilling aktif menuliskan variasi soal uraian dosen dan mengecek ketelitian angka menggunakan simulator dan kalkulator latihan.</p></div>' +
      '    <button type="button" class="btn btn-sm btn-primary" data-go="practice">Mulai Latihan</button>' +
      '  </div>' +
      '</div>';

    mainEl.querySelectorAll('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.view = b.getAttribute('data-go');
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    });
  }

  function renderModule(mainEl, mod) {
    var modIndex = MODULES.findIndex(function (m) { return m.id === mod.id; });
    var nextMod = MODULES[modIndex + 1] || null;
    var allDoneInMod = mod.subtopics.every(function (s) { return !!state.completed[s.id]; });

    var subtopicsHtml = mod.subtopics.map(function (sub, idx) {
      var prevDone = idx === 0 ? true : !!state.completed[mod.subtopics[idx - 1].id];
      var isDone = !!state.completed[sub.id];
      var isUnlocked = prevDone || isDone || state.activeSub === sub.id;

      if (!isUnlocked) {
        return '<section class="subtopic-card is-locked" id="' + sub.id + '" aria-label="' + escapeHtml(sub.title) + '">' +
          '  <div class="subtopic-header">' +
          '    <h2>' + escapeHtml(sub.title) + '</h2>' +
          '    <span class="subtopic-badge">Menunggu Konfirmasi Sub-Topik Sebelumnya</span>' +
          '  </div>' +
          '  <div class="locked-notice">' +
          '    <span>Selesaikan dan klik tombol konfirmasi paham pada sub-topik sebelumnya untuk membuka bagian ini secara bertahap, atau buka langsung bila sedang mode review cepat.</span>' +
          '    <button type="button" class="btn btn-sm" data-force-open="' + sub.id + '">Buka Sub-Topik Ini</button>' +
          '  </div>' +
          '</section>';
      }

      var hasNextSub = idx < mod.subtopics.length - 1;
      var confirmBtnLabel = isDone
        ? 'Sudah Dikonfirmasi Paham'
        : (hasNextSub ? 'Aku Sudah Paham, Buka Sub-Topik Berikutnya' : 'Aku Sudah Paham, Tuntaskan ' + mod.code);

      var isDiagramMode = state.contentMode !== 'paragraph';
      var bodyHtml = isDiagramMode ? sub.html : (PARAGRAPH_HTML[sub.id] || sub.html);
      var figsHtml = buildFiguresHtml(sub.figures, idx === 0);

      return '<section class="subtopic-card ' + (isDone ? 'is-completed' : '') + '" id="' + sub.id + '">' +
        '  <div class="subtopic-header">' +
        '    <h2>' + escapeHtml(sub.title) + '</h2>' +
        '    <span class="subtopic-badge ' + (isDone ? 'done' : '') + '">' + (isDone ? 'Status: Paham' : 'Status: Sedang Dipelajari') + '</span>' +
        '  </div>' +
        (isDiagramMode ? (figsHtml + bodyHtml) : (bodyHtml + figsHtml)) +
        '  <div class="checkpoint-bar">' +
        '    <span style="font-size:0.9rem;color:var(--text-secondary);">Ringkasan Checkpoint: ' + escapeHtml(sub.summary) + '</span>' +
        '    <button type="button" class="btn ' + (isDone ? '' : 'btn-primary') + '" data-confirm-sub="' + sub.id + '"' + (isDone ? ' disabled' : '') + '>' + escapeHtml(confirmBtnLabel) + '</button>' +
        '  </div>' +
        '</section>';
    }).join('');

    var nextActionHtml = '<div class="checkpoint-bar" style="margin-top:12px;">' +
      (nextMod
        ? '<button type="button" class="btn btn-primary" data-go="' + nextMod.id + '">Lanjut ke ' + escapeHtml(nextMod.code) + ': ' + escapeHtml(nextMod.title.split(':')[0]) + '</button>'
        : '<button type="button" class="btn btn-primary" data-go="quiz">Lanjut ke Lab Bedah 20 Soal Kuis</button>') +
      '<button type="button" class="btn" data-go="practice">Buka Latihan Hitungan &amp; Studi Kasus</button>' +
      '</div>';

    var metricsHtml = (mod.metrics && mod.metrics.length)
      ? '<div class="metric-strip">' + mod.metrics.map(function (mt) {
          return '<div class="metric-card">' +
            '<span class="metric-label">' + escapeHtml(mt.label) + '</span>' +
            '<span class="metric-value">' + escapeHtml(mt.value) + '</span>' +
            '<span class="metric-desc">' + escapeHtml(mt.desc) + '</span>' +
            '</div>';
        }).join('') + '</div>'
      : '';

    var selectedDocKey = activeModDoc[mod.id] || '';
    var pdfPanelHtml = '';
    if (mod.docs) {
      var docMap = {
        summary: { url: resolveDocUrl(mod.docs.summary), label: mod.docs.summaryLabel },
        ppt: { url: resolveDocUrl(mod.docs.ppt), label: mod.docs.pptLabel },
        integrasi: { url: resolveDocUrl('assets/docs/modul-integrasi-ringkasan.pdf'), label: 'Modul 08-13: Panduan Lengkap UAS (PDF)' }
      };
      var activeDocObj = selectedDocKey ? docMap[selectedDocKey] : null;
      var sumHref = resolveDocUrl(mod.docs.summary);
      var pptHref = resolveDocUrl(mod.docs.ppt);
      pdfPanelHtml =
        '<section class="pdf-panel" aria-label="Sumber PDF Asli Modul">' +
        '  <div class="module-toolbar" style="border:none;padding:0;background:transparent;">' +
        '    <div>' +
        '      <strong style="display:block;font-size:0.95rem;">Sumber PDF Asli Modul Ini (PPT Dosen &amp; Modul Ringkasan)</strong>' +
        '      <span class="quiz-links-inline">Buka pratinjau langsung di web atau unduh file PDF asli untuk dipelajari offline.</span>' +
        '    </div>' +
        '    <div style="display:flex;flex-wrap:wrap;gap:8px;">' +
        '      <button type="button" class="btn btn-sm ' + (selectedDocKey === 'summary' ? 'btn-primary' : '') + '" data-mod-pdf-tab="summary">Pratinjau Modul Ringkasan</button>' +
        '      <button type="button" class="btn btn-sm ' + (selectedDocKey === 'ppt' ? 'btn-primary' : '') + '" data-mod-pdf-tab="ppt">Pratinjau PPT Dosen</button>' +
        '      <button type="button" class="btn btn-sm ' + (selectedDocKey === 'integrasi' ? 'btn-primary' : '') + '" data-mod-pdf-tab="integrasi">Ringkasan Integrasi 08-13</button>' +
        (activeDocObj ? '<button type="button" class="btn btn-sm" id="close-mod-pdf">Tutup Pratinjau</button>' : '') +
        '    </div>' +
        '  </div>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:10px;font-size:0.84rem;">' +
        '    <a class="btn btn-sm" href="' + escapeHtml(sumHref) + '" target="_blank" rel="noopener">Buka Ringkasan (Tab Baru)</a>' +
        '    <a class="btn btn-sm" href="' + escapeHtml(sumHref) + '" download>Unduh Ringkasan</a>' +
        '    <a class="btn btn-sm" href="' + escapeHtml(pptHref) + '" target="_blank" rel="noopener">Buka PPT Dosen (Tab Baru)</a>' +
        '    <a class="btn btn-sm" href="' + escapeHtml(pptHref) + '" download>Unduh PPT Dosen</a>' +
        '  </div>' +
        (activeDocObj
          ? '<p style="margin:12px 0 0;font-size:0.85rem;color:var(--text-secondary);">Menampilkan: <strong>' + escapeHtml(activeDocObj.label) + '</strong></p>' +
            '<iframe class="pdf-viewer-frame" src="' + escapeHtml(activeDocObj.url) + '" title="' + escapeHtml(activeDocObj.label) + '"></iframe>'
          : '') +
        '</section>';
    }

    mainEl.innerHTML =
      '<div class="module-banner">' +
      '  <span class="banner-kicker">MODUL PERSIAPAN UAS | ' + escapeHtml(mod.code) + ' | ESTIMASI ' + escapeHtml(mod.duration.toUpperCase()) + '</span>' +
      '  <h1>' + escapeHtml(mod.title) + '</h1>' +
      '  <p class="banner-subtitle">' + escapeHtml(mod.intro) + '</p>' +
      '</div>' +
      metricsHtml +
      '<div class="page-header">' +
      '  <div class="module-toolbar">' +
      '    <span class="quiz-links-inline">Keterkaitan Kuis: <strong>' + escapeHtml(mod.quizRefs.join(', ')) + '</strong></span>' +
      '    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
      '      <button type="button" class="btn btn-sm ' + (state.contentMode !== 'paragraph' ? 'btn-primary' : '') + '" data-content-mode="diagram">Mode Diagram &amp; Poin</button>' +
      '      <button type="button" class="btn btn-sm ' + (state.contentMode === 'paragraph' ? 'btn-primary' : '') + '" data-content-mode="paragraph">Mode Paragraf</button>' +
      '      <button type="button" class="btn btn-sm" id="unlock-all-mod"' + (allDoneInMod ? ' disabled' : '') + '>Buka Semua Sub-Topik Modul Ini</button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      pdfPanelHtml +
      subtopicsHtml +
      nextActionHtml;

    mainEl.querySelectorAll('[data-content-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.contentMode = btn.getAttribute('data-content-mode');
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-mod-pdf-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-mod-pdf-tab');
        activeModDoc[mod.id] = (activeModDoc[mod.id] === key) ? '' : key;
        renderAll();
      });
    });

    var closePdfBtn = mainEl.querySelector('#close-mod-pdf');
    if (closePdfBtn) {
      closePdfBtn.addEventListener('click', function () {
        activeModDoc[mod.id] = '';
        renderAll();
      });
    }

    if (window.JARKOM_SIMULATORS) {
      window.JARKOM_SIMULATORS.mountAllInElement(mainEl);
    }

    mainEl.querySelectorAll('[data-confirm-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-confirm-sub');
        launchConfetti(btn);
        state.completed[id] = true;
        var curIdx = mod.subtopics.findIndex(function (s) { return s.id === id; });
        var nextSub = mod.subtopics[curIdx + 1];
        state.activeSub = nextSub ? nextSub.id : id;
        saveState();
        renderAll();
        if (nextSub) {
          setTimeout(function () {
            var el = document.getElementById(nextSub.id);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 40);
        }
      });
    });

    mainEl.querySelectorAll('[data-force-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-force-open');
        var idx = mod.subtopics.findIndex(function (s) { return s.id === id; });
        for (var i = 0; i < idx; i++) {
          state.completed[mod.subtopics[i].id] = true;
        }
        state.activeSub = id;
        saveState();
        renderAll();
      });
    });

    var unlockAllBtn = mainEl.querySelector('#unlock-all-mod');
    if (unlockAllBtn) {
      unlockAllBtn.addEventListener('click', function () {
        mod.subtopics.forEach(function (s) { state.completed[s.id] = true; });
        saveState();
        renderAll();
      });
    }

    mainEl.querySelectorAll('[data-go]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.view = btn.getAttribute('data-go');
        state.activeSub = '';
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    });
  }

  function isQuizAnswerCorrect(q, key) {
    if (!q || !key) return false;
    var opt = q.options.find(function (o) { return o.key === key; });
    return !!(opt && opt.correct);
  }

  function getOrderedQuizzes() {
    if (Array.isArray(state.quizOrder) && state.quizOrder.length === QUIZZES.length) {
      var byNum = {};
      QUIZZES.forEach(function (q) { byNum[q.num] = q; });
      var ordered = state.quizOrder.map(function (n) { return byNum[n]; }).filter(Boolean);
      if (ordered.length === QUIZZES.length) return ordered;
    }
    return QUIZZES.slice();
  }

  function getFilteredQuizzes() {
    var answers = state.quizAnswers || {};
    return getOrderedQuizzes().filter(function (q) {
      if (state.quizFilter === 'all') return true;
      if (state.quizFilter === 'wrong-unanswered') {
        var chosen = answers[q.num];
        return !chosen || !isQuizAnswerCorrect(q, chosen);
      }
      return q.cluster === state.quizFilter;
    });
  }

  function getQuizStats(list) {
    var answers = state.quizAnswers || {};
    var answered = 0;
    var correct = 0;
    var wrong = 0;
    list.forEach(function (q) {
      var chosen = answers[q.num];
      if (chosen) {
        answered++;
        if (isQuizAnswerCorrect(q, chosen)) correct++;
        else wrong++;
      }
    });
    var accuracy = answered ? Math.round((correct / answered) * 100) : 0;
    return { total: list.length, answered: answered, correct: correct, wrong: wrong, accuracy: accuracy };
  }

  function shuffleQuizOrder() {
    var nums = QUIZZES.map(function (q) { return q.num; });
    for (var i = nums.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = nums[i];
      nums[i] = nums[j];
      nums[j] = tmp;
    }
    state.quizOrder = nums;
    var filtered = getFilteredQuizzes();
    if (filtered.length) state.quizFocusNum = filtered[0].num;
    saveState();
  }

  function buildQuizCardHtml(q, displayIndex, totalInFilter) {
    var isReview = state.quizMode === 'review';
    var answers = state.quizAnswers || {};
    var revealedMap = state.quizRevealed || {};
    var chosenKey = answers[q.num] || '';
    var isAnswered = !!chosenKey;
    var isCorrect = isAnswered && isQuizAnswerCorrect(q, chosenKey);
    var showAnalysis = isReview || isAnswered || !!revealedMap[q.num];
    var tab = activeQuizTab[q.num] || 'answer';

    var panelContent = '';
    if (tab === 'answer') {
      panelContent = '<p><strong>Mengapa Jawaban Ini Benar:</strong> ' + escapeHtml(q.whyCorrect) + '</p>';
    } else if (tab === 'distractors') {
      panelContent = '<p><strong>Anatomi Jebakan Opsi Salah (Cara Dosen Membuat Pengecoh):</strong> ' + escapeHtml(q.distractors) + '</p>';
    } else if (tab === 'essay') {
      panelContent = '<p><strong>Prediksi Variasi Soal Uraian UAS:</strong></p><ol style="margin:6px 0 0;padding-left:20px;">' +
        q.essayPredictions.map(function (ep) { return '<li style="margin-bottom:6px;">' + escapeHtml(ep) + '</li>'; }).join('') +
        '</ol>';
    } else {
      panelContent = '<p><strong>Contoh Jawaban Uraian Poin Penuh (Standar Dosen):</strong></p><p>' + escapeHtml(q.modelAnswer) + '</p>';
    }

    var optsHtml = '';
    if (isReview) {
      optsHtml = q.options.map(function (o) {
        return '<li class="quiz-option ' + (o.correct ? 'is-correct' : '') + '"><strong>' + o.key + '.</strong> ' + escapeHtml(o.text) + (o.correct ? ' <strong>[BENAR]</strong>' : '') + '</li>';
      }).join('');
    } else {
      optsHtml = q.options.map(function (o) {
        var cls = 'quiz-option-btn';
        var tagHtml = '';
        if (isAnswered) {
          if (o.correct && o.key === chosenKey) {
            cls += ' is-correct';
            tagHtml = '<span class="quiz-option-tag">BENAR</span>';
          } else if (o.correct) {
            cls += ' is-correct';
            tagHtml = '<span class="quiz-option-tag">KUNCI</span>';
          } else if (o.key === chosenKey) {
            cls += ' is-wrong';
            tagHtml = '<span class="quiz-option-tag">SALAH</span>';
          } else {
            cls += ' is-muted';
          }
        }
        return '<li>' +
          '<button type="button" class="' + cls + '" data-qpick="' + q.num + ':' + o.key + '"' + (isAnswered ? ' disabled' : '') + '>' +
          '  <span class="quiz-option-key">' + o.key + '</span>' +
          '  <span class="quiz-option-text">' + escapeHtml(o.text) + '</span>' +
          tagHtml +
          '</button>' +
          '</li>';
      }).join('');
    }

    var feedbackHtml = '';
    if (!isReview && isAnswered) {
      var correctOpt = q.options.find(function (o) { return o.correct; });
      feedbackHtml = '<div class="quiz-feedback-banner ' + (isCorrect ? 'is-correct' : 'is-wrong') + '" role="status">' +
        '<span>' + (isCorrect
          ? 'Tepat! Jawabanmu (' + escapeHtml(chosenKey) + ') benar. Pembahasan &amp; prediksi uraian sudah terbuka di bawah.'
          : 'Belum tepat. Kamu memilih ' + escapeHtml(chosenKey) + ', sedangkan kunci benarnya adalah ' + escapeHtml(correctOpt ? correctOpt.key : '') + '. Pelajari bedah pengecoh di bawah!') + '</span>' +
        '<button type="button" class="btn btn-sm" data-qretry="' + q.num + '">Coba Ulang Soal Ini</button>' +
        '</div>';
    }

    var analysisHtml = showAnalysis
      ? '<div class="quiz-tabs" role="tablist" aria-label="Analisis Soal ' + q.num + '">' +
        '  <button type="button" class="quiz-tab-btn ' + (tab === 'answer' ? 'is-active' : '') + '" data-qnum="' + q.num + '" data-qtab="answer">1. Penjelasan Jawaban</button>' +
        '  <button type="button" class="quiz-tab-btn ' + (tab === 'distractors' ? 'is-active' : '') + '" data-qnum="' + q.num + '" data-qtab="distractors">2. Bedah 3 Pengecoh</button>' +
        '  <button type="button" class="quiz-tab-btn ' + (tab === 'essay' ? 'is-active' : '') + '" data-qnum="' + q.num + '" data-qtab="essay">3. Prediksi Soal Uraian</button>' +
        '  <button type="button" class="quiz-tab-btn ' + (tab === 'model' ? 'is-active' : '') + '" data-qnum="' + q.num + '" data-qtab="model">4. Jawaban Uraian Poin Penuh</button>' +
        '</div>' +
        '<div class="quiz-panel">' + panelContent + '</div>'
      : '<div class="quiz-locked-analysis">' +
        '  <span>Pilih salah satu opsi A-D di atas untuk melihat skor dan membuka pembahasan lengkap + prediksi soal uraian.</span>' +
        '  <button type="button" class="btn btn-sm" data-qreveal="' + q.num + '">Intip Pembahasan</button>' +
        '</div>';

    var statusBadge = '';
    if (!isReview && isAnswered) {
      statusBadge = isCorrect
        ? '<span class="subtopic-badge done">[BENAR]</span>'
        : '<span class="subtopic-badge" style="color:var(--danger);">[PERLU REVIEW]</span>';
    }

    return '<article class="quiz-card" id="quiz-' + q.num + '">' +
      '  <div class="quiz-meta">' +
      '    <span class="quiz-num">SOAL KUIS #' + q.num + (totalInFilter ? ' (' + (displayIndex + 1) + ' / ' + totalInFilter + ')' : '') + '</span>' +
      '    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">' +
      statusBadge +
      '      <span class="subtopic-badge">' + escapeHtml(q.clusterLabel) + '</span>' +
      '    </div>' +
      '  </div>' +
      '  <p class="quiz-question">' + escapeHtml(q.question) + '</p>' +
      '  <ul class="quiz-options">' + optsHtml + '</ul>' +
      feedbackHtml +
      analysisHtml +
      '</article>';
  }

  function renderQuizLab(mainEl) {
    if (!state.quizAnswers) state.quizAnswers = {};
    if (!state.quizRevealed) state.quizRevealed = {};
    if (!state.quizMode) state.quizMode = 'interactive';
    if (!state.quizLayout) state.quizLayout = 'focus';

    var allStats = getQuizStats(QUIZZES);
    var filters = [
      { key: 'all', label: 'Semua 20 Soal' },
      { key: 'router-lpm', label: 'Modul 08: Router & LPM (4)' },
      { key: 'routing-algo', label: 'Modul 10: Dijkstra (4)' },
      { key: 'bgp-ospf', label: 'Modul 11: BGP & Policy (4)' },
      { key: 'arp-switch', label: 'Modul 13: ARP, DNS & Switch (8)' },
      { key: 'wrong-unanswered', label: 'Belum Benar (' + (QUIZZES.length - allStats.correct) + ')' }
    ];

    var filtered = getFilteredQuizzes();
    var stats = getQuizStats(filtered);
    var isReview = state.quizMode === 'review';
    var isFocus = !isReview && state.quizLayout === 'focus';
    var isShuffled = Array.isArray(state.quizOrder) && state.quizOrder.length === QUIZZES.length;

    var pctDone = stats.total ? Math.round((stats.answered / stats.total) * 100) : 0;

    var scoreboardHtml =
      '<div class="metric-strip">' +
      '  <div class="metric-card"><span class="metric-label">Progres Kuis</span><span class="metric-value">' + stats.answered + ' / ' + stats.total + ' Soal</span><span class="metric-desc">' + pctDone + '% selesai pada filter aktif</span></div>' +
      '  <div class="metric-card"><span class="metric-label">Jawaban Benar</span><span class="metric-value" style="color:var(--semantic-green);">' + stats.correct + ' Benar</span><span class="metric-desc">Tersimpan otomatis di browser</span></div>' +
      '  <div class="metric-card"><span class="metric-label">Jawaban Salah</span><span class="metric-value" style="color:var(--danger);">' + stats.wrong + ' Salah</span><span class="metric-desc">Klik ulangi untuk latihan lagi</span></div>' +
      '  <div class="metric-card"><span class="metric-label">Akurasi Skor</span><span class="metric-value">' + (stats.answered ? (stats.accuracy + '%') : '—') + '</span><span class="metric-desc">' + (stats.answered ? (stats.correct + ' dari ' + stats.answered + ' terjawab') : 'Belum ada soal dijawab') + '</span></div>' +
      '</div>' +
      '<div class="quiz-progress-track" role="progressbar" aria-valuenow="' + pctDone + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progres menjawab kuis">' +
      '  <div class="quiz-progress-fill" style="width:' + pctDone + '%;"></div>' +
      '</div>';

    var toolbarHtml =
      '<div class="quiz-toolbar">' +
      '  <div class="quiz-toolbar-group" role="group" aria-label="Mode Kuis">' +
      '    <button type="button" class="btn btn-sm ' + (!isReview ? 'btn-primary' : '') + '" data-qmode="interactive">Mode Kuis Interaktif</button>' +
      '    <button type="button" class="btn btn-sm ' + (isReview ? 'btn-primary' : '') + '" data-qmode="review">Mode Bedah Kunci</button>' +
      (!isReview
        ? '<button type="button" class="btn btn-sm ' + (isFocus ? 'btn-secondary' : '') + '" data-qlayout="focus">1 Soal / Layar</button>' +
          '<button type="button" class="btn btn-sm ' + (!isFocus ? 'btn-secondary' : '') + '" data-qlayout="list">Daftar Semua</button>'
        : '') +
      '  </div>' +
      '  <div class="quiz-toolbar-group">' +
      '    <button type="button" class="btn btn-sm" id="quiz-shuffle-btn">' + (isShuffled ? 'Acak Ulang Soal' : 'Acak Urutan Soal') + '</button>' +
      (isShuffled ? '<button type="button" class="btn btn-sm" id="quiz-unshuffle-btn">Urutan Asli (1-20)</button>' : '') +
      '    <button type="button" class="btn btn-sm" id="quiz-reset-btn"' + (allStats.answered === 0 && Object.keys(state.quizRevealed).length === 0 ? ' disabled' : '') + '>Reset Jawaban</button>' +
      '  </div>' +
      '</div>';

    var filterHtml = '<div class="quiz-filter-bar" role="group" aria-label="Filter klaster kuis">' +
      filters.map(function (f) {
        return '<button type="button" class="filter-chip ' + (state.quizFilter === f.key ? 'is-active' : '') + '" data-qfilter="' + f.key + '">' + escapeHtml(f.label) + '</button>';
      }).join('') + '</div>';

    var summaryHtml = '';
    if (!isReview && stats.total > 0 && stats.answered === stats.total) {
      var clusters = [
        { key: 'router-lpm', label: 'Modul 08: Router & LPM' },
        { key: 'routing-algo', label: 'Modul 10: Dijkstra' },
        { key: 'bgp-ospf', label: 'Modul 11: BGP & Policy' },
        { key: 'arp-switch', label: 'Modul 13: ARP & Switch' }
      ];
      var breakdownHtml = clusters.map(function (cl) {
        var cList = filtered.filter(function (q) { return q.cluster === cl.key; });
        if (!cList.length) return '';
        var cStats = getQuizStats(cList);
        return '<div class="quiz-cluster-item"><strong>' + escapeHtml(cl.label) + '</strong><span>' + cStats.correct + ' / ' + cStats.total + ' benar (' + cStats.accuracy + '%)</span></div>';
      }).join('');

      summaryHtml =
        '<section class="quiz-summary-card" aria-label="Ringkasan Skor Kuis">' +
        '  <h2>Hasil Kuis Selesai: Skor ' + stats.accuracy + '% (' + stats.correct + ' / ' + stats.total + ' Benar)</h2>' +
        '  <p style="margin:0;color:var(--text-secondary);">' +
        (stats.wrong === 0
          ? 'Luar biasa! Semua soal pada filter ini terjawab benar. Siap lanjut ke latihan uraian!'
          : 'Masih ada ' + stats.wrong + ' soal yang keliru. Gunakan tombol di bawah untuk mengulang khusus soal yang salah.') +
        '  </p>' +
        (breakdownHtml ? '<div class="quiz-cluster-breakdown">' + breakdownHtml + '</div>' : '') +
        '  <div class="quiz-toolbar-group">' +
        (stats.wrong > 0 ? '<button type="button" class="btn btn-primary" id="quiz-retry-wrong-btn">Ulangi ' + stats.wrong + ' Soal yang Salah</button>' : '') +
        '    <button type="button" class="btn" id="quiz-retry-all-btn">Ulangi Semua Soal</button>' +
        '    <button type="button" class="btn btn-secondary" data-qmode="review">Buka Mode Bedah Kunci</button>' +
        '  </div>' +
        '</section>';
    }

    var bodyHtml = '';
    if (!filtered.length) {
      bodyHtml =
        '<div class="empty-state">' +
        '  <p><strong>Semua 20 soal kuis sudah kamu jawab dengan benar!</strong> Kamu bisa mengulang kuis dari awal atau beralih ke filter Semua 20 Soal untuk meninjau prediksi uraian dosen.</p>' +
        '  <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
        '    <button type="button" class="btn btn-primary" data-qfilter="all">Lihat Semua 20 Soal</button>' +
        '    <button type="button" class="btn" id="quiz-empty-reset-btn">Reset Semua Jawaban</button>' +
        '  </div>' +
        '</div>';
    } else if (isFocus) {
      var curIdx = filtered.findIndex(function (q) { return q.num === state.quizFocusNum; });
      if (curIdx === -1) {
        curIdx = 0;
        state.quizFocusNum = filtered[0].num;
      }
      var currentQ = filtered[curIdx];
      var navDotsHtml = '<div class="quiz-nav-grid" role="navigation" aria-label="Navigasi Nomor Soal">' +
        filtered.map(function (q, idx) {
          var ans = state.quizAnswers[q.num];
          var cls = 'quiz-nav-dot';
          if (ans) cls += isQuizAnswerCorrect(q, ans) ? ' is-correct' : ' is-wrong';
          if (idx === curIdx) cls += ' is-current';
          return '<button type="button" class="' + cls + '" data-qjump="' + q.num + '" aria-label="Soal #' + q.num + '"' + (idx === curIdx ? ' aria-current="step"' : '') + '>' + q.num + '</button>';
        }).join('') +
        '</div>';

      var nextUnanswered = filtered.find(function (q, idx) { return idx > curIdx && !state.quizAnswers[q.num]; }) ||
        filtered.find(function (q) { return !state.quizAnswers[q.num]; });

      var stepFooterHtml =
        '<div class="quiz-step-footer">' +
        '  <div class="quiz-toolbar-group">' +
        '    <button type="button" class="btn btn-sm" id="quiz-prev-btn"' + (curIdx === 0 ? ' disabled' : '') + '>&larr; Soal Sebelumnya</button>' +
        '    <button type="button" class="btn btn-sm btn-primary" id="quiz-next-btn"' + (curIdx === filtered.length - 1 ? ' disabled' : '') + '>Soal Berikutnya &rarr;</button>' +
        (nextUnanswered && nextUnanswered.num !== currentQ.num
          ? '<button type="button" class="btn btn-sm btn-secondary" data-qjump="' + nextUnanswered.num + '">Lompat ke Belum Dijawab (#' + nextUnanswered.num + ')</button>'
          : '') +
        '  </div>' +
        '  <span class="quiz-kbd-hint">Pintasan keyboard: <kbd>A</kbd>-<kbd>D</kbd> pilih jawaban, <kbd>&larr;</kbd> <kbd>&rarr;</kbd> pindah soal</span>' +
        '</div>';

      bodyHtml = navDotsHtml + buildQuizCardHtml(currentQ, curIdx, filtered.length) + stepFooterHtml;
    } else {
      bodyHtml = filtered.map(function (q, idx) {
        return buildQuizCardHtml(q, idx, filtered.length);
      }).join('');
    }

    var radarHtml = '<section style="margin-top:40px;">' +
      '<h2>Radar Soal Uraian Tambahan (Materi Slide yang Belum Muncul di 20 Kuis)</h2>' +
      '<p class="lead-text" style="margin-bottom:18px;">Selain memodifikasi 20 soal kuis di atas menjadi soal uraian, dosen kerap mengambil topik besar dari slide perkuliahan yang belum sempat diujikan di pilihan ganda kuis.</p>' +
      RADARS.map(function (r) {
        return '<div class="drill-card">' +
          '<h3 style="margin-top:0;">' + escapeHtml(r.title) + '</h3>' +
          '<p><strong>Alasan Peluang Tinggi:</strong> ' + escapeHtml(r.reason) + '</p>' +
          '<p style="margin-bottom:0;"><strong>Contoh Soal Uraian:</strong> ' + escapeHtml(r.prompt) + '</p>' +
          '</div>';
      }).join('') +
      '</section>';

    mainEl.innerHTML =
      '<div class="module-banner">' +
      '  <span class="banner-kicker">KUIS INTERAKTIF &amp; LABORATORIUM BEDAH URAIAN</span>' +
      '  <h1>Kuis Interaktif 20 Soal, Anatomi Pengecoh, &amp; Prediksi Uraian Dosen</h1>' +
      '  <p class="banner-subtitle">Jawab soal secara langsung di Mode Kuis Interaktif untuk melihat skor dan membuka pembahasan otomatis, atau beralih ke Mode Bedah Kunci untuk meninjau seluruh jawaban dan prediksi soal uraian dosen.</p>' +
      '</div>' +
      scoreboardHtml +
      toolbarHtml +
      filterHtml +
      summaryHtml +
      bodyHtml +
      radarHtml;

    mainEl.querySelectorAll('[data-qmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.quizMode = btn.getAttribute('data-qmode');
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-qlayout]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.quizLayout = btn.getAttribute('data-qlayout');
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-qfilter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.quizFilter = btn.getAttribute('data-qfilter');
        var nextList = getFilteredQuizzes();
        if (nextList.length && !nextList.some(function (q) { return q.num === state.quizFocusNum; })) {
          state.quizFocusNum = nextList[0].num;
        }
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-qpick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-qpick').split(':');
        var num = Number(parts[0]);
        var key = parts[1];
        var qObj = QUIZZES.find(function (item) { return item.num === num; });
        if (qObj && isQuizAnswerCorrect(qObj, key)) {
          launchConfetti(btn);
        }
        state.quizAnswers[num] = key;
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-qretry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = Number(btn.getAttribute('data-qretry'));
        delete state.quizAnswers[num];
        delete state.quizRevealed[num];
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-qreveal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = Number(btn.getAttribute('data-qreveal'));
        state.quizRevealed[num] = true;
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-qtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = Number(btn.getAttribute('data-qnum'));
        activeQuizTab[num] = btn.getAttribute('data-qtab');
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-qjump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.quizFocusNum = Number(btn.getAttribute('data-qjump'));
        saveState();
        renderAll();
      });
    });

    var prevBtn = mainEl.querySelector('#quiz-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        var idx = filtered.findIndex(function (q) { return q.num === state.quizFocusNum; });
        if (idx > 0) {
          state.quizFocusNum = filtered[idx - 1].num;
          saveState();
          renderAll();
        }
      });
    }

    var nextBtn = mainEl.querySelector('#quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var idx = filtered.findIndex(function (q) { return q.num === state.quizFocusNum; });
        if (idx >= 0 && idx < filtered.length - 1) {
          state.quizFocusNum = filtered[idx + 1].num;
          saveState();
          renderAll();
        }
      });
    }

    var shuffleBtn = mainEl.querySelector('#quiz-shuffle-btn');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', function () {
        shuffleQuizOrder();
        renderAll();
      });
    }

    var unshuffleBtn = mainEl.querySelector('#quiz-unshuffle-btn');
    if (unshuffleBtn) {
      unshuffleBtn.addEventListener('click', function () {
        state.quizOrder = [];
        var list = getFilteredQuizzes();
        if (list.length) state.quizFocusNum = list[0].num;
        saveState();
        renderAll();
      });
    }

    function resetAllQuizAnswers() {
      state.quizAnswers = {};
      state.quizRevealed = {};
      if (state.quizFilter === 'wrong-unanswered') state.quizFilter = 'all';
      var list = getFilteredQuizzes();
      if (list.length) state.quizFocusNum = list[0].num;
      saveState();
      renderAll();
    }

    var resetBtn = mainEl.querySelector('#quiz-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetAllQuizAnswers);

    var retryAllBtn = mainEl.querySelector('#quiz-retry-all-btn');
    if (retryAllBtn) retryAllBtn.addEventListener('click', resetAllQuizAnswers);

    var emptyResetBtn = mainEl.querySelector('#quiz-empty-reset-btn');
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllQuizAnswers);

    var retryWrongBtn = mainEl.querySelector('#quiz-retry-wrong-btn');
    if (retryWrongBtn) {
      retryWrongBtn.addEventListener('click', function () {
        var firstWrong = null;
        filtered.forEach(function (q) {
          var chosen = state.quizAnswers[q.num];
          if (chosen && !isQuizAnswerCorrect(q, chosen)) {
            if (!firstWrong) firstWrong = q.num;
            delete state.quizAnswers[q.num];
            delete state.quizRevealed[q.num];
          }
        });
        if (firstWrong) state.quizFocusNum = firstWrong;
        saveState();
        renderAll();
      });
    }
  }

  function renderPractice(mainEl) {
    var analyticalHtml = DRILLS.analytical.map(function (d) {
      var revealed = !!state.revealedDrills[d.id];
      var inputsHtml = d.fields.map(function (f) {
        return '<div class="drill-field-group">' +
          '  <label for="' + d.id + '-' + f.key + '">' + escapeHtml(f.label) + (f.unit ? ' (' + escapeHtml(f.unit) + ')' : '') + '</label>' +
          '  <input id="' + d.id + '-' + f.key + '" class="input-field mono-input" type="text" inputmode="decimal" placeholder="Isi angka jawaban">' +
          '</div>';
      }).join('');

      return '<article class="drill-card" id="' + d.id + '">' +
        '  <h3 style="margin-top:0;">' + escapeHtml(d.title) + '</h3>' +
        '  <p>' + d.statement + '</p>' +
        '  <form class="drill-form" data-drill-id="' + d.id + '" novalidate>' +
        '    <div class="drill-input-row">' + inputsHtml + '</div>' +
        '    <div class="sim-controls">' +
        '      <button type="submit" class="btn btn-primary">Periksa Hitungan</button>' +
        '      <button type="button" class="btn" data-toggle-drill="' + d.id + '">' + (revealed ? 'Sembunyikan Langkah Rumus' : 'Buka Langkah Rumus &amp; Kunci') + '</button>' +
        '    </div>' +
        '    <div class="drill-feedback" id="fb-' + d.id + '"></div>' +
        '  </form>' +
        (revealed ? '<div class="solution-reveal">' + d.solutionHtml + '</div>' : '') +
        '</article>';
    }).join('');

    var casesHtml = DRILLS.caseStudies.map(function (c) {
      var open = !!state.revealedCases[c.id];
      return '<article class="drill-card" id="' + c.id + '">' +
        '  <h3 style="margin-top:0;">' + escapeHtml(c.title) + '</h3>' +
        '  <p>' + c.scenario + '</p>' +
        '  <div class="drill-field-group" style="margin:12px 0;">' +
        '    <label for="ans-' + c.id + '">Catatan Draf Jawaban Uraian Kamu (Opsional untuk Latihan)</label>' +
        '    <textarea id="ans-' + c.id + '" class="input-field" rows="3" placeholder="Tulis poin-poin langkah atau rincian jawabanmu di sini sebelum membuka rubrik dosen..."></textarea>' +
        '  </div>' +
        '  <button type="button" class="btn btn-secondary" data-toggle-case="' + c.id + '">' + (open ? 'Tutup Kunci &amp; Rubrik Poin' : 'Buka Kunci &amp; Rubrik Poin Penuh') + '</button>' +
        (open ? '<div class="solution-reveal">' + c.rubricHtml + '</div>' : '') +
        '</article>';
    }).join('');

    mainEl.innerHTML =
      '<div class="module-banner">' +
      '  <span class="banner-kicker">BANK LATIHAN ANALITIKAL &amp; STUDI KASUS</span>' +
      '  <h1>Set A: Perhitungan Analitikal &amp; Set B: Studi Kasus Uraian Terpadu</h1>' +
      '  <p class="banner-subtitle">Uji ketelitian angka dan struktur penjelasan uraian kamu sebelum masuk ruang ujian. Seluruh perhitungan dilengkapi penurunan langkah rumus LaTeX lengkap beserta keterangan simbolnya.</p>' +
      '</div>' +
      '<h2>Set Latihan A: Perhitungan Analitikal (Buffer, WFQ, CIDR, &amp; CSMA/CD Backoff)</h2>' +
      analyticalHtml +
      '<h2 style="margin-top:36px;">Set Latihan B: Studi Kasus Uraian Komprehensif</h2>' +
      casesHtml;

    mainEl.querySelectorAll('.drill-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var id = form.getAttribute('data-drill-id');
        var drill = DRILLS.analytical.find(function (x) { return x.id === id; });
        var fb = document.getElementById('fb-' + id);
        if (!drill || !fb) return;

        var errors = [];
        var allMatch = true;
        drill.fields.forEach(function (f) {
          var inputEl = document.getElementById(id + '-' + f.key);
          var raw = (inputEl ? inputEl.value : '').trim().replace(',', '.');
          if (!raw) {
            errors.push(f.label + ' masih kosong.');
            allMatch = false;
            return;
          }
          var val = Number(raw);
          if (isNaN(val)) {
            errors.push(f.label + ' harus berupa angka valid.');
            allMatch = false;
            return;
          }
          if (Math.abs(val - f.expected) > 0.05) {
            errors.push(f.label + ' belum tepat (jawabanmu: ' + raw + ').');
            allMatch = false;
          }
        });

        if (allMatch) {
          fb.innerHTML = '<div class="feedback-ok">Seluruh hitungan tepat! Kamu bisa membuka langkah penulisan rumus lengkap untuk memastikan penyajian di lembar uraian sudah rapi.</div>';
        } else {
          fb.innerHTML = '<div class="error-msg" role="alert">' + errors.map(escapeHtml).join(' ') + '</div>';
        }
      });
    });

    mainEl.querySelectorAll('[data-toggle-drill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-toggle-drill');
        state.revealedDrills[id] = !state.revealedDrills[id];
        saveState();
        renderAll();
      });
    });

    mainEl.querySelectorAll('[data-toggle-case]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-toggle-case');
        state.revealedCases[id] = !state.revealedCases[id];
        saveState();
        renderAll();
      });
    });
  }

  function renderSearchResults(mainEl) {
    var q = state.searchQuery.trim().toLowerCase();
    var subMatches = [];
    MODULES.forEach(function (m) {
      m.subtopics.forEach(function (s) {
        var hay = (m.code + ' ' + s.title + ' ' + s.summary + ' ' + s.html).toLowerCase();
        if (hay.indexOf(q) !== -1) {
          subMatches.push({ mod: m, sub: s });
        }
      });
    });

    var quizMatches = QUIZZES.filter(function (qz) {
      var hay = (qz.question + ' ' + qz.whyCorrect + ' ' + qz.distractors + ' ' + qz.modelAnswer).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (!subMatches.length && !quizMatches.length) {
      mainEl.innerHTML =
        '<div class="page-header">' +
        '  <span class="module-kicker">PENCARIAN CEPAT MATERI &amp; KUIS</span>' +
        '  <h1>Hasil Pencarian: "' + escapeHtml(state.searchQuery) + '"</h1>' +
        '</div>' +
        '<div class="empty-state">' +
        '  <p>Tidak ditemukan materi modul maupun soal kuis untuk kata kunci <strong>"' + escapeHtml(state.searchQuery) + '"</strong>. Coba istilah yang lebih ringkas seperti <em>Dijkstra</em>, <em>Hot Potato</em>, <em>TCAM</em>, <em>DORA</em>, <em>NAT</em>, atau <em>802.1Q</em>.</p>' +
        '  <button type="button" class="btn btn-primary" id="reset-search-btn">Reset Pencarian</button>' +
        '</div>';
      mainEl.querySelector('#reset-search-btn').addEventListener('click', resetSearch);
      return;
    }

    var subHtml = subMatches.map(function (item) {
      return '<div class="summary-box" style="margin-bottom:12px;">' +
        '<span class="subtopic-badge">' + escapeHtml(item.mod.code) + '</span>' +
        '<h3 style="margin:4px 0 6px;">' + escapeHtml(item.sub.title) + '</h3>' +
        '<p style="margin:0 0 12px;">' + escapeHtml(item.sub.summary) + '</p>' +
        '<button type="button" class="btn btn-sm btn-secondary" data-open-sub="' + item.mod.id + ':' + item.sub.id + '">Buka Sub-Topik Ini</button>' +
        '</div>';
    }).join('');

    var qHtml = quizMatches.map(function (qz) {
      return '<div class="summary-box" style="margin-bottom:12px;">' +
        '<span class="subtopic-badge">SOAL KUIS #' + qz.num + '</span>' +
        '<p style="margin:6px 0 10px;color:var(--text-primary);font-weight:600;">' + escapeHtml(qz.question) + '</p>' +
        '<button type="button" class="btn btn-sm btn-secondary" data-open-quiz="' + qz.num + '">Lihat Bedah Soal #' + qz.num + '</button>' +
        '</div>';
    }).join('');

    mainEl.innerHTML =
      '<div class="page-header">' +
      '  <span class="module-kicker">PENCARIAN CEPAT MATERI &amp; KUIS</span>' +
      '  <h1>Ditemukan ' + (subMatches.length + quizMatches.length) + ' hasil untuk "' + escapeHtml(state.searchQuery) + '"</h1>' +
      '  <div class="module-toolbar"><button type="button" class="btn btn-sm" id="reset-search-btn">Tutup &amp; Reset Pencarian</button></div>' +
      '</div>' +
      (subMatches.length ? '<h2>Sub-Topik Materi (' + subMatches.length + ')</h2>' + subHtml : '') +
      (quizMatches.length ? '<h2 style="margin-top:24px;">Soal Kuis (' + quizMatches.length + ')</h2>' + qHtml : '');

    mainEl.querySelector('#reset-search-btn').addEventListener('click', resetSearch);
    mainEl.querySelectorAll('[data-open-sub]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-open-sub').split(':');
        state.view = parts[0];
        state.activeSub = parts[1];
        var mod = MODULES.find(function (m) { return m.id === parts[0]; });
        if (mod) {
          var idx = mod.subtopics.findIndex(function (s) { return s.id === parts[1]; });
          for (var i = 0; i < idx; i++) state.completed[mod.subtopics[i].id] = true;
        }
        saveState();
        renderAll();
        setTimeout(function () {
          var el = document.getElementById(parts[1]);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
    });
    mainEl.querySelectorAll('[data-open-quiz]').forEach(function (b) {
      b.addEventListener('click', function () {
        var num = Number(b.getAttribute('data-open-quiz'));
        state.view = 'quiz';
        state.quizFilter = 'all';
        state.quizFocusNum = num;
        saveState();
        renderAll();
        setTimeout(function () {
          var el = document.getElementById('quiz-' + num);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
    });
  }

  function renderDocsLibrary(mainEl) {
    var rowsHtml = MODULES.map(function (m) {
      if (!m.docs) return '';
      var isSumActive = activeLibraryPdf.url === m.docs.summary;
      var isPptActive = activeLibraryPdf.url === m.docs.ppt;
      var sumHref = resolveDocUrl(m.docs.summary);
      var pptHref = resolveDocUrl(m.docs.ppt);
      return '<tr>' +
        '<td><strong>' + escapeHtml(m.code) + '</strong><br><span style="font-size:0.84rem;color:var(--text-secondary);">' + escapeHtml(m.title) + '</span></td>' +
        '<td>' +
        '  <div style="font-size:0.85rem;margin-bottom:6px;">' + escapeHtml(m.docs.summaryLabel) + '</div>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:6px;">' +
        '    <button type="button" class="btn btn-sm ' + (isSumActive ? 'btn-primary' : '') + '" data-lib-pdf="' + escapeHtml(m.docs.summary) + '" data-lib-title="' + escapeHtml(m.docs.summaryLabel) + '">Pratinjau</button>' +
        '    <a class="btn btn-sm" href="' + escapeHtml(sumHref) + '" target="_blank" rel="noopener">Tab Baru</a>' +
        '    <a class="btn btn-sm" href="' + escapeHtml(sumHref) + '" download>Unduh</a>' +
        '  </div>' +
        '</td>' +
        '<td>' +
        '  <div style="font-size:0.85rem;margin-bottom:6px;">' + escapeHtml(m.docs.pptLabel) + '</div>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:6px;">' +
        '    <button type="button" class="btn btn-sm ' + (isPptActive ? 'btn-primary' : '') + '" data-lib-pdf="' + escapeHtml(m.docs.ppt) + '" data-lib-title="' + escapeHtml(m.docs.pptLabel) + '">Pratinjau</button>' +
        '    <a class="btn btn-sm" href="' + escapeHtml(pptHref) + '" target="_blank" rel="noopener">Tab Baru</a>' +
        '    <a class="btn btn-sm" href="' + escapeHtml(pptHref) + '" download>Unduh</a>' +
        '  </div>' +
        '</td>' +
        '</tr>';
    }).join('');

    var isIntActive = activeLibraryPdf.url === 'assets/docs/modul-integrasi-ringkasan.pdf';
    var activeLibHref = resolveDocUrl(activeLibraryPdf.url);
    var intHref = resolveDocUrl('assets/docs/modul-integrasi-ringkasan.pdf');

    mainEl.innerHTML =
      '<div class="module-banner">' +
      '  <span class="banner-kicker">PUSTAKA DOKUMEN ASLI | 13 FILE PDF LENGKAP</span>' +
      '  <h1>Sumber PDF Asli: PPT Bapak Dosen &amp; Modul Ringkasan per Bab</h1>' +
      '  <p class="banner-subtitle">Lihat langsung seluruh 6 slide presentasi dosen, 6 modul ringkasan per bab, dan 1 modul panduan integrasi UAS langsung dari browser atau unduh untuk belajar offline.</p>' +
      '</div>' +
      '<div class="pdf-panel" id="library-pdf-viewer">' +
      '  <div class="module-toolbar" style="border:none;padding:0;background:transparent;">' +
      '    <div>' +
      '      <span class="quiz-links-inline">Sedang Ditampilkan:</span><br>' +
      '      <strong>' + escapeHtml(activeLibraryPdf.title) + '</strong>' +
      '    </div>' +
      '    <div style="display:flex;flex-wrap:wrap;gap:8px;">' +
      '      <button type="button" class="btn btn-sm ' + (isIntActive ? 'btn-primary' : '') + '" data-lib-pdf="assets/docs/modul-integrasi-ringkasan.pdf" data-lib-title="Modul 08-13: Panduan Lengkap Integrasi UAS (PDF)">Pratinjau Panduan Integrasi (08-13)</button>' +
      '      <a class="btn btn-sm" href="' + escapeHtml(activeLibHref) + '" target="_blank" rel="noopener">Buka Tab Baru</a>' +
      '      <a class="btn btn-sm" href="' + escapeHtml(activeLibHref) + '" download>Unduh PDF Aktif</a>' +
      '    </div>' +
      '  </div>' +
      '  <iframe class="pdf-viewer-frame" src="' + escapeHtml(activeLibHref) + '" title="' + escapeHtml(activeLibraryPdf.title) + '"></iframe>' +
      '</div>' +
      '<div class="table-wrap">' +
      '  <table>' +
      '    <thead>' +
      '      <tr><th>Modul</th><th>Modul Ringkasan per Bab (Dosen)</th><th>Slide Presentasi PPT (Dosen)</th></tr>' +
      '    </thead>' +
      '    <tbody>' +
      '      <tr class="highlight-row">' +
      '        <td><strong>INTEGRASI 08-13</strong><br><span style="font-size:0.84rem;color:var(--text-secondary);">Ringkasan Gabungan Seluruh Bab</span></td>' +
      '        <td colspan="2">' +
      '          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
      '            <span><strong>Modul 08-13: Panduan Lengkap Integrasi UAS (PDF)</strong></span>' +
      '            <div style="display:flex;flex-wrap:wrap;gap:6px;">' +
      '              <button type="button" class="btn btn-sm ' + (isIntActive ? 'btn-primary' : '') + '" data-lib-pdf="assets/docs/modul-integrasi-ringkasan.pdf" data-lib-title="Modul 08-13: Panduan Lengkap Integrasi UAS (PDF)">Pratinjau</button>' +
      '              <a class="btn btn-sm" href="' + escapeHtml(intHref) + '" target="_blank" rel="noopener">Tab Baru</a>' +
      '              <a class="btn btn-sm" href="' + escapeHtml(intHref) + '" download>Unduh</a>' +
      '            </div>' +
      '          </div>' +
      '        </td>' +
      '      </tr>' +
      rowsHtml +
      '    </tbody>' +
      '  </table>' +
      '</div>';

    mainEl.querySelectorAll('[data-lib-pdf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeLibraryPdf = {
          url: btn.getAttribute('data-lib-pdf'),
          title: btn.getAttribute('data-lib-title')
        };
        renderAll();
        var viewer = document.getElementById('library-pdf-viewer');
        if (viewer) viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function resetSearch() {
    state.searchQuery = '';
    if (state.view === 'search') state.view = 'home';
    var inp = document.getElementById('global-search');
    if (inp) inp.value = '';
    saveState();
    renderAll();
  }

  function openLightbox(file, title, caption, triggerEl) {
    var lb = document.getElementById('slide-lightbox');
    if (!lb) return;
    activeLightboxTrigger = triggerEl || null;
    var meta = IMG_META[file] || { w: 1100, h: 582 };
    document.getElementById('lightbox-title').textContent = title;
    var img = document.getElementById('lightbox-img');
    img.src = 'assets/slides/' + file;
    img.width = meta.w;
    img.height = meta.h;
    img.alt = title;
    document.getElementById('lightbox-caption').textContent = caption;
    lb.hidden = false;
    document.getElementById('lightbox-close').focus();
  }

  function closeLightbox() {
    var lb = document.getElementById('slide-lightbox');
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    if (activeLightboxTrigger && typeof activeLightboxTrigger.focus === 'function') {
      activeLightboxTrigger.focus();
    }
  }

  function openDrawer() {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('drawer-backdrop');
    var btn = document.getElementById('mobile-menu-btn');
    if (sb) sb.classList.add('is-open');
    if (bd) bd.classList.add('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('drawer-backdrop');
    var btn = document.getElementById('mobile-menu-btn');
    var wasOpen = sb && sb.classList.contains('is-open');
    if (sb) sb.classList.remove('is-open');
    if (bd) bd.classList.remove('is-open');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      if (wasOpen) btn.focus();
    }
  }

  // ======================== FLASHCARD REVIEW ========================
  var flashcardShuffledOrder = null;

  function getAllFlashcards() {
    var quizCards = (typeof QUIZZES !== 'undefined' ? QUIZZES : []).map(function (q) {
      var optsHtml = '<ul class="fc-quiz-opts">' + Object.keys(q.options).map(function (k) {
        return '<li><strong>' + escapeHtml(k) + '.</strong> ' + escapeHtml(q.options[k]) + '</li>';
      }).join('') + '</ul>';
      return {
        id: 'fc-quiz-' + q.num,
        category: 'quiz',
        tag: 'Soal Kuis #' + q.num + (q.topic ? ' • ' + q.topic : ''),
        front: '<div class="fc-quiz-q">' + escapeHtml(q.question) + '</div>' + optsHtml,
        back: '<div class="fc-quiz-ans">Jawaban Benar: <strong>' + escapeHtml(q.answer) + '. ' + escapeHtml(q.options[q.answer] || '') + '</strong></div>' +
          '<div class="fc-quiz-exp">' + (q.explanation || '') + '</div>'
      };
    });
    return (typeof FLASHCARDS !== 'undefined' ? FLASHCARDS : []).concat(quizCards);
  }

  function renderFlashcards(mainEl) {
    if (!state.flashcardMastered) state.flashcardMastered = {};
    var allCards = getAllFlashcards();
    var totalMastered = allCards.filter(function (c) { return !!state.flashcardMastered[c.id]; }).length;

    var catFilter = state.flashcardFilter || 'all';
    var statusFilter = state.flashcardStatus || 'all';

    var filtered = allCards.filter(function (c) {
      var catOk = catFilter === 'all' || c.category === catFilter;
      var isMastered = !!state.flashcardMastered[c.id];
      var statusOk = statusFilter === 'all' ||
        (statusFilter === 'mastered' && isMastered) ||
        (statusFilter === 'unmastered' && !isMastered);
      return catOk && statusOk;
    });

    if (flashcardShuffledOrder && flashcardShuffledOrder.length > 0) {
      var orderMap = {};
      flashcardShuffledOrder.forEach(function (id, idx) { orderMap[id] = idx; });
      filtered.sort(function (a, b) {
        var ia = orderMap[a.id] !== undefined ? orderMap[a.id] : 9999;
        var ib = orderMap[b.id] !== undefined ? orderMap[b.id] : 9999;
        return ia - ib;
      });
    }

    var curIdx = state.flashcardIndex || 0;
    if (curIdx >= filtered.length) curIdx = 0;
    if (curIdx < 0) curIdx = 0;
    state.flashcardIndex = curIdx;

    var card = filtered[curIdx] || null;
    var pct = allCards.length > 0 ? Math.round((totalMastered / allCards.length) * 100) : 0;

    var categories = [
      { id: 'all', label: 'Semua (' + allCards.length + ')' },
      { id: 'm08', label: 'Modul 08' },
      { id: 'm09', label: 'Modul 09' },
      { id: 'm10', label: 'Modul 10' },
      { id: 'm11', label: 'Modul 11' },
      { id: 'm12', label: 'Modul 12' },
      { id: 'm13', label: 'Modul 13' },
      { id: 'diff', label: 'Anti-Tertukar' },
      { id: 'quiz', label: 'Soal Kuis (20)' }
    ];

    var catButtonsHtml = categories.map(function (cat) {
      return '<button type="button" class="btn btn-sm ' + (catFilter === cat.id ? 'btn-primary' : '') + '" data-fc-cat="' + cat.id + '">' + escapeHtml(cat.label) + '</button>';
    }).join('');

    var cardHtml = '';
    if (!card) {
      cardHtml =
        '<div class="fc-empty-state">' +
        '  <h3>Semua kartu di filter ini sudah selesai!</h3>' +
        '  <p>Tidak ada kartu yang cocok dengan filter status saat ini. Ubah filter atau reset progres untuk mengulang.</p>' +
        '  <button type="button" class="btn btn-primary" id="fc-show-all-btn">Tampilkan Semua Kartu</button>' +
        '</div>';
    } else {
      var isCardMastered = !!state.flashcardMastered[card.id];
      cardHtml =
        '<div class="fc-stage">' +
        '  <div class="fc-card-meta-row">' +
        '    <span class="fc-counter">Kartu ' + (curIdx + 1) + ' dari ' + filtered.length + '</span>' +
        '    <span class="fc-status-badge ' + (isCardMastered ? 'is-mastered' : '') + '">' + (isCardMastered ? 'Sudah Paham' : 'Perlu Review') + '</span>' +
        '  </div>' +
        '  <div class="fc-card" id="fc-card" tabindex="0" role="button" aria-label="Klik untuk membalik kartu flashcard">' +
        '    <div class="fc-card-inner">' +
        '      <div class="fc-face fc-front">' +
        '        <div class="fc-face-header">' +
        '          <span class="fc-tag">' + escapeHtml(card.tag) + '</span>' +
        '          <span class="fc-hint">Klik / Spasi untuk lihat jawaban</span>' +
        '        </div>' +
        '        <div class="fc-body">' + card.front + '</div>' +
        '      </div>' +
        '      <div class="fc-face fc-back">' +
        '        <div class="fc-face-header">' +
        '          <span class="fc-tag">' + escapeHtml(card.tag) + ' • Jawaban</span>' +
        '          <span class="fc-hint">Klik / Spasi untuk kembali</span>' +
        '        </div>' +
        '        <div class="fc-body">' + card.back + '</div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div class="fc-controls-row">' +
        '    <button type="button" class="btn btn-sm" id="fc-prev-btn"' + (curIdx === 0 ? ' disabled' : '') + '>&larr; Sebelumnya</button>' +
        '    <div class="fc-assess-group">' +
        '      <button type="button" class="btn btn-sm fc-btn-unmaster" id="fc-unmaster-btn">Belum Paham (Ulangi)</button>' +
        '      <button type="button" class="btn btn-sm btn-primary fc-btn-master" id="fc-master-btn">Sudah Paham &check;</button>' +
        '    </div>' +
        '    <button type="button" class="btn btn-sm" id="fc-next-btn"' + (curIdx >= filtered.length - 1 ? ' disabled' : '') + '>Berikutnya &rarr;</button>' +
        '  </div>' +
        '  <p class="fc-kbd-hint">HP: Tap kartu untuk balik &bull; Geser (swipe) kiri/kanan untuk pindah kartu<br>Desktop: <kbd>Spasi</kbd> Balik Kartu &bull; <kbd>&larr;</kbd> / <kbd>&rarr;</kbd> Navigasi</p>' +
        '</div>';
    }

    mainEl.innerHTML =
      '<section class="fc-page">' +
      '  <div class="fc-header-box">' +
      '    <div>' +
      '      <span class="eyebrow">Mode Review Aktif &bull; Semua Bab, Algoritma, &amp; Kuis</span>' +
      '      <h1 class="page-title" style="margin-top:0.25rem;">Flashcard Review UAS Jarkom</h1>' +
      '      <p class="lead-text">Uji pemahaman konsep, bedakan istilah yang sering tertukar, kuasai algoritma routing, dan latih 20 soal kuis beserta jawabannya.</p>' +
      '    </div>' +
      '    <div class="fc-progress-box">' +
      '      <div class="fc-progress-label"><span>Penguasaan Total</span><strong>' + totalMastered + ' / ' + allCards.length + ' (' + pct + '%)</strong></div>' +
      '      <div class="fc-progress-track"><div class="fc-progress-fill" style="width:' + pct + '%;"></div></div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="fc-toolbar">' +
      '    <div class="fc-filter-group">' + catButtonsHtml + '</div>' +
      '    <div class="fc-action-group">' +
      '      <select id="fc-status-select" class="input-field fc-select" aria-label="Filter status penguasaan">' +
      '        <option value="all"' + (statusFilter === 'all' ? ' selected' : '') + '>Semua Status</option>' +
      '        <option value="unmastered"' + (statusFilter === 'unmastered' ? ' selected' : '') + '>Belum Paham</option>' +
      '        <option value="mastered"' + (statusFilter === 'mastered' ? ' selected' : '') + '>Sudah Paham</option>' +
      '      </select>' +
      '      <button type="button" class="btn btn-sm btn-secondary" id="fc-shuffle-btn">Acak Kartu</button>' +
      '      <button type="button" class="btn btn-sm" id="fc-reset-btn">Reset</button>' +
      '    </div>' +
      '  </div>' +
      cardHtml +
      '</section>';

    mainEl.querySelectorAll('[data-fc-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.flashcardFilter = btn.getAttribute('data-fc-cat');
        state.flashcardIndex = 0;
        saveState();
        renderAll();
      });
    });

    var statusSelect = document.getElementById('fc-status-select');
    if (statusSelect) {
      statusSelect.addEventListener('change', function () {
        state.flashcardStatus = statusSelect.value;
        state.flashcardIndex = 0;
        saveState();
        renderAll();
      });
    }

    var shuffleBtn = document.getElementById('fc-shuffle-btn');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', function () {
        var ids = allCards.map(function (c) { return c.id; });
        for (var i = ids.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = ids[i]; ids[i] = ids[j]; ids[j] = tmp;
        }
        flashcardShuffledOrder = ids;
        state.flashcardIndex = 0;
        saveState();
        renderAll();
      });
    }

    var resetBtn = document.getElementById('fc-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.flashcardMastered = {};
        state.flashcardIndex = 0;
        flashcardShuffledOrder = null;
        saveState();
        renderAll();
      });
    }

    var showAllBtn = document.getElementById('fc-show-all-btn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', function () {
        state.flashcardStatus = 'all';
        state.flashcardFilter = 'all';
        state.flashcardIndex = 0;
        saveState();
        renderAll();
      });
    }

    var fcCard = document.getElementById('fc-card');
    if (fcCard) {
      var justSwiped = false;
      var toggleFlip = function () {
        if (justSwiped) return;
        fcCard.classList.toggle('is-flipped');
      };
      fcCard.addEventListener('click', toggleFlip);
      fcCard.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          toggleFlip();
        }
      });

      var touchStartX = 0;
      var touchStartY = 0;
      var touchDx = 0;
      var isHorizontalSwipe = false;

      fcCard.addEventListener('touchstart', function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchDx = 0;
        isHorizontalSwipe = false;
        fcCard.style.transition = 'none';
      }, { passive: true });

      fcCard.addEventListener('touchmove', function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        var dx = e.touches[0].clientX - touchStartX;
        var dy = e.touches[0].clientY - touchStartY;
        if (!isHorizontalSwipe && Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy)) {
          isHorizontalSwipe = true;
        }
        if (isHorizontalSwipe) {
          touchDx = dx;
          fcCard.style.transform = 'translateX(' + (dx * 0.45) + 'px) rotate(' + (dx * 0.02) + 'deg)';
        }
      }, { passive: true });

      fcCard.addEventListener('touchend', function () {
        fcCard.style.transition = '';
        fcCard.style.transform = '';
        if (isHorizontalSwipe && Math.abs(touchDx) > 55) {
          justSwiped = true;
          setTimeout(function () { justSwiped = false; }, 120);
          if (touchDx < 0 && state.flashcardIndex < filtered.length - 1) {
            state.flashcardIndex++;
            saveState();
            renderAll();
          } else if (touchDx > 0 && state.flashcardIndex > 0) {
            state.flashcardIndex--;
            saveState();
            renderAll();
          }
        }
      }, { passive: true });
    }

    var prevBtn = document.getElementById('fc-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (state.flashcardIndex > 0) {
          state.flashcardIndex--;
          saveState();
          renderAll();
        }
      });
    }

    var nextBtn = document.getElementById('fc-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (state.flashcardIndex < filtered.length - 1) {
          state.flashcardIndex++;
          saveState();
          renderAll();
        }
      });
    }

    var masterBtn = document.getElementById('fc-master-btn');
    if (masterBtn && card) {
      masterBtn.addEventListener('click', function () {
        state.flashcardMastered[card.id] = true;
        if (state.flashcardIndex < filtered.length - 1) state.flashcardIndex++;
        saveState();
        renderAll();
      });
    }

    var unmasterBtn = document.getElementById('fc-unmaster-btn');
    if (unmasterBtn && card) {
      unmasterBtn.addEventListener('click', function () {
        delete state.flashcardMastered[card.id];
        if (state.flashcardIndex < filtered.length - 1) state.flashcardIndex++;
        saveState();
        renderAll();
      });
    }
  }

  function renderAll() {
    applyTheme();
    renderSidebar();
    var mainEl = document.getElementById('main-content');
    if (!mainEl) return;

    if (state.view === 'search') {
      renderSearchResults(mainEl);
    } else if (state.view === 'quiz') {
      renderQuizLab(mainEl);
    } else if (state.view === 'flashcard') {
      renderFlashcards(mainEl);
    } else if (state.view === 'practice') {
      renderPractice(mainEl);
    } else if (state.view === 'docs') {
      renderDocsLibrary(mainEl);
    } else if (state.view === 'home') {
      renderHome(mainEl);
    } else {
      var mod = MODULES.find(function (m) { return m.id === state.view; });
      if (mod) renderModule(mainEl, mod);
      else renderHome(mainEl);
    }

    mainEl.querySelectorAll('[data-zoom-file]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(
          btn.getAttribute('data-zoom-file'),
          btn.getAttribute('data-zoom-title'),
          btn.getAttribute('data-zoom-caption'),
          btn
        );
      });
    });

    renderMath(mainEl);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        saveState();
        applyTheme();
      });
    });

    var searchForm = document.getElementById('search-form');
    var searchInput = document.getElementById('global-search');
    if (searchInput && state.searchQuery) searchInput.value = state.searchQuery;
    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var val = searchInput.value.trim();
        if (!val) {
          resetSearch();
          return;
        }
        state.searchQuery = val;
        state.view = 'search';
        saveState();
        closeDrawer();
        renderAll();
      });
    }

    var resetProgressBtn = document.getElementById('reset-progress-btn');
    if (resetProgressBtn) {
      resetProgressBtn.addEventListener('click', function () {
        state.completed = {};
        state.activeSub = '';
        state.revealedDrills = {};
        state.revealedCases = {};
        state.quizAnswers = {};
        state.quizRevealed = {};
        state.quizOrder = [];
        state.quizFocusNum = 1;
        saveState();
        renderAll();
      });
    }

    var menuBtn = document.getElementById('mobile-menu-btn');
    var bd = document.getElementById('drawer-backdrop');
    var closeDrawerBtn = document.getElementById('close-drawer-btn');
    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (bd) bd.addEventListener('click', closeDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);

    var lb = document.getElementById('slide-lightbox');
    var lbClose = document.getElementById('lightbox-close');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lb) {
      lb.addEventListener('click', function (e) {
        if (e.target === lb) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeLightbox();
        closeDrawer();
        return;
      }
      var tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return;
      var lbEl = document.getElementById('slide-lightbox');
      if (lbEl && !lbEl.hidden) return;
      if (state.view === 'quiz' && state.quizMode !== 'review' && state.quizLayout === 'focus') {
        var filtered = getFilteredQuizzes();
        if (!filtered.length) return;
        var idx = filtered.findIndex(function (q) { return q.num === state.quizFocusNum; });
        if (idx === -1) idx = 0;
        if (e.key === 'ArrowRight' && idx < filtered.length - 1) {
          e.preventDefault();
          state.quizFocusNum = filtered[idx + 1].num;
          saveState();
          renderAll();
        } else if (e.key === 'ArrowLeft' && idx > 0) {
          e.preventDefault();
          state.quizFocusNum = filtered[idx - 1].num;
          saveState();
          renderAll();
        } else {
          var keyMap = { 'a': 'A', 'b': 'B', 'c': 'C', 'd': 'D', '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
          var picked = keyMap[String(e.key).toLowerCase()];
          var curQ = filtered[idx];
          if (picked && curQ && !(state.quizAnswers && state.quizAnswers[curQ.num])) {
            if (isQuizAnswerCorrect(curQ, picked)) {
              launchConfetti(null);
            }
            state.quizAnswers[curQ.num] = picked;
            saveState();
            renderAll();
          }
        }
      }
    });

    renderAll();
  });

  window.addEventListener('load', function () {
    renderMath(document.getElementById('main-content'));
  });
})();
