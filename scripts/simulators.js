// 4 Simulator Visual Interaktif: LPM Biner, Dijkstra + DV Poisoned Reverse, BGP Evaluator, & Cross-Subnet ARP/Switch
(function () {
  'use strict';

  function ipToBinaryStr(ipStr) {
    var parts = ipStr.trim().split('.');
    if (parts.length !== 4) return null;
    var bits = '';
    for (var i = 0; i < 4; i++) {
      if (!/^\d+$/.test(parts[i])) return null;
      var num = Number(parts[i]);
      if (num < 0 || num > 255) return null;
      bits += num.toString(2).padStart(8, '0');
    }
    return bits;
  }

  function formatOctets(bits32) {
    return [bits32.slice(0, 8), bits32.slice(8, 16), bits32.slice(16, 24), bits32.slice(24, 32)].join(' ');
  }

  // =========================================================================
  // SIMULATOR 2: Inspektor Biner Longest Prefix Matching (Modul 08.3)
  // =========================================================================
  function initLpmSim(mount) {
    if (!mount) return;
    var state = {
      ip: '200.23.26.145',
      mutatedQ20: false,
      error: ''
    };

    function getTable() {
      return [
        { name: 'Interface 0', prefixBits: '11001000000101110001000000000000', len: 20, label: '200.23.16.0/20' },
        { name: 'Interface 1', prefixBits: '11001000000101110001100000000000', len: 21, label: '200.23.24.0/21' },
        state.mutatedQ20
          ? { name: 'Interface 2 (Mutasi Soal 20)', prefixBits: '11001000000101110001100000000000', len: 22, label: '200.23.24.0/22' }
          : { name: 'Interface 2', prefixBits: '11001000000101110001101000000000', len: 23, label: '200.23.26.0/23' },
        { name: 'Interface 3 (Default)', prefixBits: '00000000000000000000000000000000', len: 0, label: '0.0.0.0/0' }
      ];
    }

    function render() {
      var ipBits = ipToBinaryStr(state.ip);
      var rows = getTable();
      var winnerIdx = -1;
      var bestLen = -1;

      if (ipBits) {
        for (var i = 0; i < rows.length; i++) {
          var r = rows[i];
          var match = ipBits.slice(0, r.len) === r.prefixBits.slice(0, r.len);
          r.matched = match;
          if (match && r.len > bestLen) {
            bestLen = r.len;
            winnerIdx = i;
          }
        }
      }

      var rowsHtml = '';
      if (ipBits) {
        rows.forEach(function (r, idx) {
          var isWinner = idx === winnerIdx;
          var bitHtml = '<div class="bit-row">';
          var firstMismatchFound = false;
          for (var b = 0; b < 32; b++) {
            if (b > 0 && b % 8 === 0) bitHtml += '<span class="bit-wild">&nbsp;</span>';
            var ch = r.prefixBits[b];
            if (b < r.len) {
              if (!firstMismatchFound && ch === ipBits[b]) {
                bitHtml += '<span class="bit-match">' + ch + '</span>';
              } else {
                firstMismatchFound = true;
                bitHtml += '<span class="bit-mismatch">' + ch + '</span>';
              }
            } else {
              bitHtml += '<span class="bit-wild">*</span>';
            }
          }
          bitHtml += '</div>';
          rowsHtml += '<tr class="' + (isWinner ? 'highlight-row' : '') + '">' +
            '<td><strong>' + r.name + '</strong><br><span class="mono">/' + r.len + ' (' + r.label + ')</span></td>' +
            '<td>' + bitHtml + '</td>' +
            '<td>' + (r.matched ? (isWinner ? 'COCOK &amp; TERPILIH (LPM terpanjang)' : 'Cocok (' + r.len + ' bit)') : 'Tidak cocok') + '</td>' +
            '</tr>';
        });
      }

      mount.innerHTML =
        '<div class="sim-panel" role="region" aria-label="Simulator Inspektor Biner LPM">' +
        '  <div class="sim-header">' +
        '    <h3 class="sim-title">Simulator 2: Inspektor Biner Longest Prefix Matching (Kuis 9, 15, 20)</h3>' +
        '    <button type="button" class="btn btn-sm ' + (state.mutatedQ20 ? 'btn-primary' : '') + '" id="lpm-toggle-q20">' +
        (state.mutatedQ20 ? 'Tabel: Mutasi Soal 20 (/22) [Aktif]' : 'Tabel: Kuis Asli (/23)') +
        '    </button>' +
        '  </div>' +
        '  <div class="sim-controls">' +
        '    <button type="button" class="btn btn-sm" data-preset="200.23.26.145">Preset Soal 9 (200.23.26.145)</button>' +
        '    <button type="button" class="btn btn-sm" data-preset="200.23.24.200">Preset Soal 15 (200.23.24.200)</button>' +
        '    <button type="button" class="btn btn-sm" data-preset="200.23.27.5">Preset Soal 20 (200.23.27.5)</button>' +
        '  </div>' +
        '  <form id="lpm-form" class="drill-input-row" novalidate>' +
        '    <div class="drill-field-group">' +
        '      <label for="lpm-ip-input">Alamat IPv4 Tujuan (dotted-decimal)</label>' +
        '      <input id="lpm-ip-input" class="input-field mono-input" type="text" value="' + state.ip + '" placeholder="Contoh: 200.23.26.145">' +
        '    </div>' +
        '    <button type="submit" class="btn btn-primary">Analisis Bit LPM</button>' +
        '  </form>' +
        (state.error ? '<div class="error-msg" role="alert">' + state.error + '</div>' : '') +
        (ipBits
          ? '<div class="sim-box" style="margin-top:12px;">' +
            '  <h4>Representasi Biner IP Tujuan (' + state.ip + ')</h4>' +
            '  <div class="mono">' + formatOctets(ipBits) + '</div>' +
            '  <p style="margin:6px 0 0;font-size:0.9rem;color:var(--text-secondary);">Keputusan Router: <strong>' + rows[winnerIdx].name + '</strong> (cocok pada <strong>' + rows[winnerIdx].len + ' bit</strong> prefiks terpanjang).</p>' +
            '</div>' +
            '<div class="table-wrap"><table><thead><tr><th>Interface &amp; Prefiks</th><th>Perbandingan Bit-demi-Bit (* = bebas)</th><th>Status</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>'
          : '') +
        '</div>';

      mount.querySelectorAll('[data-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.ip = btn.getAttribute('data-preset');
          if (state.ip === '200.23.27.5') state.mutatedQ20 = true;
          state.error = '';
          render();
        });
      });

      var toggleBtn = mount.querySelector('#lpm-toggle-q20');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          state.mutatedQ20 = !state.mutatedQ20;
          render();
        });
      }

      var form = mount.querySelector('#lpm-form');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var val = mount.querySelector('#lpm-ip-input').value.trim();
          if (!ipToBinaryStr(val)) {
            state.error = 'Format IPv4 tidak valid. Masukkan 4 angka (0 sampai 255) dipisahkan titik, misalnya 200.23.26.145.';
            state.ip = val;
            render();
            return;
          }
          state.ip = val;
          state.error = '';
          render();
        });
      }
    }

    render();
  }

  // =========================================================================
  // SIMULATOR 3A: Pembangun Tabel Dijkstra (Modul 10.2)
  // =========================================================================
  function initDijkstraSim(mount) {
    if (!mount) return;
    var nodes = ['u', 'v', 'w', 'x', 'y', 'z'];
    var pos = {
      u: { x: 80, y: 120 },
      v: { x: 250, y: 45 },
      w: { x: 470, y: 45 },
      x: { x: 250, y: 195 },
      y: { x: 470, y: 195 },
      z: { x: 640, y: 120 }
    };

    var graphs = {
      quiz: {
        label: 'Graf Modifikasi Kuis (Soal 4, 14, 19)',
        edges: [
          ['u', 'v', 3], ['u', 'x', 1], ['u', 'w', 6],
          ['v', 'x', 2], ['v', 'w', 2], ['x', 'w', 4],
          ['x', 'y', 1], ['w', 'y', 1], ['w', 'z', 5], ['y', 'z', 2]
        ]
      },
      ppt: {
        label: 'Graf Standar Slide PPT (Kurose-Ross)',
        edges: [
          ['u', 'v', 2], ['u', 'x', 1], ['u', 'w', 5],
          ['v', 'x', 2], ['v', 'w', 3], ['x', 'w', 3],
          ['x', 'y', 1], ['w', 'y', 1], ['w', 'z', 5], ['y', 'z', 2]
        ]
      }
    };

    var state = {
      mode: 'quiz',
      source: 'u',
      step: 5
    };

    function runDijkstra(modeKey, src) {
      var adj = {};
      nodes.forEach(function (n) { adj[n] = {}; });
      graphs[modeKey].edges.forEach(function (e) {
        adj[e[0]][e[1]] = e[2];
        adj[e[1]][e[0]] = e[2];
      });

      var D = {};
      var p = {};
      var Nprime = [src];
      var history = [];

      nodes.forEach(function (n) {
        if (n === src) {
          D[n] = 0;
          p[n] = '-';
        } else if (adj[src][n] !== undefined) {
          D[n] = adj[src][n];
          p[n] = src;
        } else {
          D[n] = Infinity;
          p[n] = '-';
        }
      });

      function snapshot(stepNum, picked, note) {
        var row = { step: stepNum, Nprime: Nprime.slice(), picked: picked, note: note, D: {}, p: {} };
        nodes.forEach(function (n) {
          row.D[n] = D[n];
          row.p[n] = p[n];
        });
        history.push(row);
      }

      snapshot(0, src, 'Inisialisasi dari simpul asal ' + src + '.');

      for (var s = 1; s < nodes.length; s++) {
        var candidates = nodes.filter(function (n) { return Nprime.indexOf(n) === -1; });
        candidates.sort(function (a, b) {
          if (D[a] !== D[b]) return D[a] - D[b];
          return a.localeCompare(b);
        });
        var minNode = candidates[0];
        var tied = candidates.filter(function (c) { return D[c] === D[minNode]; });
        var tieNote = tied.length > 1
          ? 'Nilai seri (' + D[minNode] + ') antara [' + tied.join(', ') + ']; aturan abjad memilih ' + minNode + '.'
          : 'Memilih ' + minNode + ' dengan D(' + minNode + ') terkecil = ' + D[minNode] + '.';

        Nprime.push(minNode);
        Object.keys(adj[minNode]).forEach(function (nb) {
          if (Nprime.indexOf(nb) === -1) {
            var alt = D[minNode] + adj[minNode][nb];
            if (alt < D[nb]) {
              D[nb] = alt;
              p[nb] = minNode;
            }
          }
        });
        snapshot(s, minNode, tieNote);
      }

      return { history: history, adj: adj };
    }

    function getFirstHop(finalRow, src, target) {
      if (target === src) return '-';
      var curr = target;
      var guard = 0;
      while (finalRow.p[curr] && finalRow.p[curr] !== src && finalRow.p[curr] !== '-' && guard < 10) {
        curr = finalRow.p[curr];
        guard++;
      }
      return finalRow.p[curr] === src ? '(' + src + ', ' + curr + ')' : '-';
    }

    function render() {
      var res = runDijkstra(state.mode, state.source);
      var current = res.history[state.step];
      var otherNodes = nodes.filter(function (n) { return n !== state.source; });

      var edgesSvg = graphs[state.mode].edges.map(function (e) {
        var a = pos[e[0]];
        var b = pos[e[1]];
        var inTree = (current.p[e[0]] === e[1] && current.Nprime.indexOf(e[0]) !== -1) ||
                     (current.p[e[1]] === e[0] && current.Nprime.indexOf(e[1]) !== -1);
        var mx = (a.x + b.x) / 2;
        var my = (a.y + b.y) / 2 - (e[0] === 'u' && e[1] === 'w' ? 8 : 0);
        return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' +
          (inTree ? 'var(--accent)' : 'var(--border-strong)') + '" stroke-width="' + (inTree ? '4' : '2') + '"/>' +
          '<rect x="' + (mx - 10) + '" y="' + (my - 10) + '" width="20" height="18" rx="4" fill="var(--bg-page)"/>' +
          '<text x="' + mx + '" y="' + (my + 4) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' +
          (inTree ? 'var(--accent)' : 'var(--text-primary)') + '">' + e[2] + '</text>';
      }).join('');

      var nodesSvg = nodes.map(function (n) {
        var pt = pos[n];
        var inSet = current.Nprime.indexOf(n) !== -1;
        var isSrc = n === state.source;
        var fill = isSrc ? 'var(--teal)' : (inSet ? 'var(--semantic-green)' : 'var(--bg-surface)');
        var textCol = (isSrc || inSet) ? '#FFFFFF' : 'var(--text-primary)';
        return '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="22" fill="' + fill + '" stroke="var(--navy)" stroke-width="2.5"/>' +
          '<text x="' + pt.x + '" y="' + (pt.y + 5) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + textCol + '">' + n + '</text>';
      }).join('');

      var tableRows = res.history.slice(0, state.step + 1).map(function (row) {
        var cells = otherNodes.map(function (n) {
          var dVal = row.D[n] === Infinity ? '&infin;' : row.D[n] + ', ' + row.p[n];
          return '<td class="mono">' + dVal + '</td>';
        }).join('');
        return '<tr class="' + (row.step === state.step ? 'highlight-row' : '') + '">' +
          '<td>' + row.step + '</td><td class="mono">' + row.Nprime.join(', ') + '</td>' + cells + '</tr>';
      }).join('');

      var fwdRows = otherNodes.map(function (n) {
        return '<tr><td class="mono">' + n + '</td><td class="mono">' + getFirstHop(current, state.source, n) +
          '</td><td class="mono">' + (current.D[n] === Infinity ? '&infin;' : current.D[n]) + '</td></tr>';
      }).join('');

      mount.innerHTML =
        '<div class="sim-panel" role="region" aria-label="Simulator Algoritma Dijkstra">' +
        '  <div class="sim-header">' +
        '    <h3 class="sim-title">Simulator 3A: Pembangun Tabel Dijkstra (' + graphs[state.mode].label + ')</h3>' +
        '  </div>' +
        '  <div class="sim-controls">' +
        '    <button type="button" class="btn btn-sm ' + (state.mode === 'quiz' ? 'btn-primary' : '') + '" id="dijk-mode-quiz">Graf Kuis (Soal 4, 14, 19)</button>' +
        '    <button type="button" class="btn btn-sm ' + (state.mode === 'ppt' ? 'btn-primary' : '') + '" id="dijk-mode-ppt">Graf Slide PPT</button>' +
        '    <label for="dijk-src" style="font-size:0.88rem;font-weight:600;margin-left:6px;">Asal:</label>' +
        '    <select id="dijk-src" class="input-field" style="width:auto;min-width:74px;">' +
        nodes.map(function (n) { return '<option value="' + n + '"' + (n === state.source ? ' selected' : '') + '>' + n + '</option>'; }).join('') +
        '    </select>' +
        '    <button type="button" class="btn btn-sm" id="dijk-prev"' + (state.step === 0 ? ' disabled' : '') + '>Step Sebelumnya</button>' +
        '    <button type="button" class="btn btn-sm btn-secondary" id="dijk-next"' + (state.step === 5 ? ' disabled' : '') + '>Step Berikutnya</button>' +
        '  </div>' +
        '  <div class="sim-svg-wrap"><svg viewBox="0 0 720 240" aria-label="Graf jaringan Dijkstra">' + edgesSvg + nodesSvg + '</svg></div>' +
        '  <p style="margin:0 0 12px;font-size:0.94rem;"><strong>Step ' + state.step + ':</strong> ' + current.note + '</p>' +
        '  <div class="table-wrap"><table><thead><tr><th>Step</th><th>N\' (Permanen)</th>' +
        otherNodes.map(function (n) { return '<th>D(' + n + '), p(' + n + ')</th>'; }).join('') +
        '</tr></thead><tbody>' + tableRows + '</tbody></table></div>' +
        '  <div class="sim-box"><h4>Tabel Forwarding dari Simpul ' + state.source + ' (pada Step ' + state.step + ')</h4>' +
        '    <div class="table-wrap" style="margin:8px 0 0;"><table><thead><tr><th>Tujuan</th><th>Outgoing Link</th><th>Biaya Total</th></tr></thead><tbody>' + fwdRows + '</tbody></table></div>' +
        '  </div>' +
        '</div>';

      mount.querySelector('#dijk-mode-quiz').addEventListener('click', function () { state.mode = 'quiz'; render(); });
      mount.querySelector('#dijk-mode-ppt').addEventListener('click', function () { state.mode = 'ppt'; render(); });
      mount.querySelector('#dijk-src').addEventListener('change', function (e) { state.source = e.target.value; state.step = 5; render(); });
      mount.querySelector('#dijk-prev').addEventListener('click', function () { if (state.step > 0) { state.step--; render(); } });
      mount.querySelector('#dijk-next').addEventListener('click', function () { if (state.step < 5) { state.step++; render(); } });
    }

    render();
  }

  // =========================================================================
  // SIMULATOR BELLMAN-FORD: Difusi Jarak per Iterasi (Modul 10.3)
  // =========================================================================
  function initBellmanFordSim(mount) {
    if (!mount) return;
    var nodes = ['u', 'v', 'w', 'x', 'y', 'z'];
    var pos = {
      u: { x: 80, y: 120 },
      v: { x: 250, y: 50 },
      w: { x: 470, y: 50 },
      x: { x: 250, y: 195 },
      y: { x: 470, y: 195 },
      z: { x: 640, y: 120 }
    };

    var graphs = {
      quiz: {
        label: 'Graf Modifikasi Kuis (Soal 4, 14, 19)',
        edges: [
          ['u', 'v', 3], ['u', 'x', 1], ['u', 'w', 6],
          ['v', 'x', 2], ['v', 'w', 2], ['x', 'w', 4],
          ['x', 'y', 1], ['w', 'y', 1], ['w', 'z', 5], ['y', 'z', 2]
        ]
      },
      ppt: {
        label: 'Graf Standar Slide PPT (Kurose-Ross)',
        edges: [
          ['u', 'v', 2], ['u', 'x', 1], ['u', 'w', 5],
          ['v', 'x', 2], ['v', 'w', 3], ['x', 'w', 3],
          ['x', 'y', 1], ['w', 'y', 1], ['w', 'z', 5], ['y', 'z', 2]
        ]
      }
    };

    var state = {
      mode: 'quiz',
      source: 'u',
      step: 0
    };

    function runBellmanFord(modeKey, src) {
      var edges = graphs[modeKey].edges;
      var D = {};
      var p = {};
      var history = [];

      nodes.forEach(function (n) {
        D[n] = n === src ? 0 : Infinity;
        p[n] = '-';
      });

      function snapshot(iter, updated, note) {
        var row = { iter: iter, updated: updated.slice(), note: note, D: {}, p: {} };
        nodes.forEach(function (n) {
          row.D[n] = D[n];
          row.p[n] = p[n];
        });
        history.push(row);
      }

      snapshot(0, [src], 'Inisialisasi: jarak ke simpul asal ' + src + ' = 0, simpul lainnya masih &infin;.');

      for (var iter = 1; iter <= nodes.length; iter++) {
        var prevD = {};
        var prevP = {};
        nodes.forEach(function (n) { prevD[n] = D[n]; prevP[n] = p[n]; });

        var updated = [];
        var changes = [];

        nodes.forEach(function (target) {
          if (target === src) return;
          var bestD = prevD[target];
          var bestP = prevP[target];

          edges.forEach(function (e) {
            var nb = e[0] === target ? e[1] : (e[1] === target ? e[0] : null);
            if (!nb || prevD[nb] === Infinity) return;
            var cand = prevD[nb] + e[2];
            if (cand < bestD) {
              bestD = cand;
              bestP = nb;
            }
          });

          if (bestD < prevD[target]) {
            D[target] = bestD;
            p[target] = bestP;
            updated.push(target);
            changes.push('D(' + target + ')=' + bestD + ' via ' + bestP);
          }
        });

        if (updated.length === 0) {
          snapshot(iter, [], 'Konvergen (self-stopping): tidak ada lagi jarak yang berkurang saat semua sisi dicek ulang.');
          break;
        } else {
          snapshot(iter, updated, 'Maks. ' + iter + ' hop dari ' + src + ' — diperbarui: ' + changes.join(', ') + '.');
        }
      }

      return history;
    }

    function render() {
      var history = runBellmanFord(state.mode, state.source);
      if (state.step >= history.length) state.step = history.length - 1;
      var current = history[state.step];
      var otherNodes = nodes.filter(function (n) { return n !== state.source; });

      var edgesSvg = graphs[state.mode].edges.map(function (e) {
        var a = pos[e[0]];
        var b = pos[e[1]];
        var inTree = (current.p[e[0]] === e[1] && current.D[e[0]] !== Infinity) ||
                     (current.p[e[1]] === e[0] && current.D[e[1]] !== Infinity);
        var mx = (a.x + b.x) / 2;
        var my = (a.y + b.y) / 2 - (e[0] === 'u' && e[1] === 'w' ? 8 : 0);
        return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' +
          (inTree ? 'var(--accent)' : 'var(--border-strong)') + '" stroke-width="' + (inTree ? '4' : '2') + '"/>' +
          '<rect x="' + (mx - 10) + '" y="' + (my - 10) + '" width="20" height="18" rx="4" fill="var(--bg-page)"/>' +
          '<text x="' + mx + '" y="' + (my + 4) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' +
          (inTree ? 'var(--accent)' : 'var(--text-primary)') + '">' + e[2] + '</text>';
      }).join('');

      var nodesSvg = nodes.map(function (n) {
        var pt = pos[n];
        var isUpd = current.updated.indexOf(n) !== -1;
        var isSrc = n === state.source;
        var hasVal = current.D[n] !== Infinity;
        var fill = isSrc ? 'var(--teal)' : (isUpd ? 'var(--semantic-green)' : (hasVal ? 'var(--bg-surface)' : 'var(--bg-page)'));
        var textCol = (isSrc || isUpd) ? '#FFFFFF' : 'var(--text-primary)';
        var dLabel = current.D[n] === Infinity ? '&infin;' : current.D[n];
        return '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="21" fill="' + fill + '" stroke="var(--navy)" stroke-width="2.5"/>' +
          '<text x="' + pt.x + '" y="' + (pt.y + 5) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + textCol + '">' + n + '</text>' +
          '<rect x="' + (pt.x - 22) + '" y="' + (pt.y - 43) + '" width="44" height="18" rx="4" fill="var(--bg-surface)" stroke="' +
          (isUpd ? 'var(--semantic-green)' : 'var(--border-strong)') + '" stroke-width="1.2"/>' +
          '<text x="' + pt.x + '" y="' + (pt.y - 30) + '" text-anchor="middle" font-size="12" font-family="monospace" font-weight="700" fill="' +
          (isUpd ? 'var(--semantic-green)' : 'var(--text-primary)') + '">D=' + dLabel + '</text>';
      }).join('');

      var tableRows = history.slice(0, state.step + 1).map(function (row) {
        var cells = otherNodes.map(function (n) {
          var dVal = row.D[n] === Infinity ? '&infin;' : row.D[n] + ', ' + row.p[n];
          var updCls = row.updated.indexOf(n) !== -1 ? ' style="font-weight:700;color:var(--semantic-green);"' : '';
          return '<td class="mono"' + updCls + '>' + dVal + '</td>';
        }).join('');
        return '<tr class="' + (row.iter === state.step ? 'highlight-row' : '') + '">' +
          '<td>' + row.iter + '</td>' + cells + '</tr>';
      }).join('');

      mount.innerHTML =
        '<div class="sim-panel" role="region" aria-label="Simulator Algoritma Bellman-Ford">' +
        '  <div class="sim-header">' +
        '    <h3 class="sim-title">Simulator Bellman-Ford: Difusi Jarak per Iterasi (' + graphs[state.mode].label + ')</h3>' +
        '  </div>' +
        '  <div class="sim-controls">' +
        '    <button type="button" class="btn btn-sm ' + (state.mode === 'quiz' ? 'btn-primary' : '') + '" id="bf-mode-quiz">Graf Kuis (Soal 4, 14, 19)</button>' +
        '    <button type="button" class="btn btn-sm ' + (state.mode === 'ppt' ? 'btn-primary' : '') + '" id="bf-mode-ppt">Graf Slide PPT</button>' +
        '    <label for="bf-src" style="font-size:0.88rem;font-weight:600;margin-left:6px;">Asal:</label>' +
        '    <select id="bf-src" class="input-field" style="width:auto;min-width:74px;">' +
        nodes.map(function (n) { return '<option value="' + n + '"' + (n === state.source ? ' selected' : '') + '>' + n + '</option>'; }).join('') +
        '    </select>' +
        '    <button type="button" class="btn btn-sm" id="bf-prev"' + (state.step === 0 ? ' disabled' : '') + '>Iterasi Sebelumnya</button>' +
        '    <button type="button" class="btn btn-sm btn-secondary" id="bf-next"' + (state.step >= history.length - 1 ? ' disabled' : '') + '>Iterasi Berikutnya</button>' +
        '    <button type="button" class="btn btn-sm" id="bf-reset">Reset</button>' +
        '  </div>' +
        '  <div class="sim-svg-wrap"><svg viewBox="0 0 720 250" aria-label="Graf jaringan Bellman-Ford">' + edgesSvg + nodesSvg + '</svg></div>' +
        '  <p style="margin:0 0 12px;font-size:0.94rem;"><strong>Iterasi ' + state.step + ':</strong> ' + current.note + '</p>' +
        '  <div class="table-wrap"><table><thead><tr><th>Iterasi</th>' +
        otherNodes.map(function (n) { return '<th>D(' + n + '), via</th>'; }).join('') +
        '</tr></thead><tbody>' + tableRows + '</tbody></table></div>' +
        '</div>';

      mount.querySelector('#bf-mode-quiz').addEventListener('click', function () { state.mode = 'quiz'; state.step = 0; render(); });
      mount.querySelector('#bf-mode-ppt').addEventListener('click', function () { state.mode = 'ppt'; state.step = 0; render(); });
      mount.querySelector('#bf-src').addEventListener('change', function (e) { state.source = e.target.value; state.step = 0; render(); });
      mount.querySelector('#bf-prev').addEventListener('click', function () { if (state.step > 0) { state.step--; render(); } });
      mount.querySelector('#bf-next').addEventListener('click', function () { if (state.step < history.length - 1) { state.step++; render(); } });
      mount.querySelector('#bf-reset').addEventListener('click', function () { state.step = 0; render(); });
    }

    render();
  }

  // =========================================================================
  // SIMULATOR 3B: Count-to-Infinity & Poisoned Reverse (Modul 10.4)
  // =========================================================================
  function initDvSim(mount) {
    if (!mount) return;
    var state = { poisoned: false, step: 0 };

    var stepsOff = [
      { t: 'Kondisi Awal (c(x,y)=4)', dy: '4 (via x)', dz: '5 (via y)', msg: 'Keadaan seimbang: c(x,y)=4, c(y,z)=1, c(z,x)=50. z mengiklankan Dz(x)=5 ke y.' },
      { t: 't=0: Link x-y putus/mahal jadi 60', dy: '6 (via z)', dz: '5 (via y)', msg: 'y melihat c(x,y)=60, lalu tergiur catatan lama z bahwa Dz(x)=5. y menghitung Dy(x) = 1 + 5 = 6 dan mengirim ke z.' },
      { t: 't=1: z memperbarui rutenya lewat y', dy: '6 (via z)', dz: '7 (via y)', msg: 'z melihat iklan y=6, menghitung Dz(x) = 1 + 6 = 7 lalu membalas ke y.' },
      { t: 't=2: y kembali menaikkan biaya', dy: '8 (via z)', dz: '7 (via y)', msg: 'y melihat z=7, menghitung Dy(x) = 1 + 7 = 8. Paket berputar bolak-balik (routing loop) antara y dan z!' },
      { t: 't=3..44: Terus memantul (Count-to-Infinity)', dy: '50 (via z)', dz: '50 (langsung ke x)', msg: 'Loop baru berhenti setelah 44+ kali bolak-balik ketika biaya lewat y melampaui tautan langsung c(z,x)=50.' }
    ];

    var stepsOn = [
      { t: 'Kondisi Awal (Poisoned Reverse ON)', dy: '4 (via x)', dz: '5 (via y), iklan ke y = inf', msg: 'Karena z pergi ke x lewat y, z mengiklankan kebohongan positif Dz(x) = tak terhingga kepada y.' },
      { t: 't=0: Link x-y naik dari 4 menjadi 60', dy: '60 (via x)', dz: '5 (iklan ke y = inf)', msg: 'y tidak tertipu! Karena z mengiklankan inf kepada y, y tidak lewat z dan menerima Dy(x) = 60, lalu mengabari z.' },
      { t: 't=1: z langsung beralih ke tautan langsung x', dy: '60 (via x)', dz: '50 (langsung ke x)', msg: 'z melihat jalur lewat y naik jadi 60, maka z segera memilih tautan langsung c(z,x) = 50 lalu mengabari y.' },
      { t: 't=2: Konvergen tanpa loop!', dy: '51 (via z)', dz: '50 (langsung ke x)', msg: 'y menerima iklan valid Dz(x)=50 dan memperbarui Dy(x) = 1 + 50 = 51. Jaringan langsung stabil!' }
    ];

    function render() {
      var list = state.poisoned ? stepsOn : stepsOff;
      if (state.step >= list.length) state.step = list.length - 1;
      var cur = list[state.step];

      mount.innerHTML =
        '<div class="sim-panel" role="region" aria-label="Simulator Poisoned Reverse">' +
        '  <div class="sim-header">' +
        '    <h3 class="sim-title">Simulator 3B: Count-to-Infinity vs Poisoned Reverse (c(x,y): 4 -&gt; 60)</h3>' +
        '    <button type="button" class="btn btn-sm ' + (state.poisoned ? 'btn-primary' : '') + '" id="dv-toggle">' +
        (state.poisoned ? 'Poisoned Reverse: ON' : 'Poisoned Reverse: OFF') +
        '    </button>' +
        '  </div>' +
        '  <div class="sim-controls">' +
        '    <button type="button" class="btn btn-sm" id="dv-prev"' + (state.step === 0 ? ' disabled' : '') + '>Langkah Sebelumnya</button>' +
        '    <button type="button" class="btn btn-sm btn-secondary" id="dv-next"' + (state.step >= list.length - 1 ? ' disabled' : '') + '>Langkah Berikutnya</button>' +
        '    <span class="mono" style="font-size:0.86rem;">Tahap ' + (state.step + 1) + ' / ' + list.length + ': ' + cur.t + '</span>' +
        '  </div>' +
        '  <div class="sim-grid-2">' +
        '    <div class="sim-box"><h4>Estimasi di Router y: Dy(x)</h4><div class="mono">' + cur.dy + '</div></div>' +
        '    <div class="sim-box"><h4>Estimasi di Router z: Dz(x)</h4><div class="mono">' + cur.dz + '</div></div>' +
        '  </div>' +
        '  <p style="margin:12px 0 0;">' + cur.msg + '</p>' +
        '</div>';

      mount.querySelector('#dv-toggle').addEventListener('click', function () {
        state.poisoned = !state.poisoned;
        state.step = 0;
        render();
      });
      mount.querySelector('#dv-prev').addEventListener('click', function () { if (state.step > 0) { state.step--; render(); } });
      mount.querySelector('#dv-next').addEventListener('click', function () { if (state.step < list.length - 1) { state.step++; render(); } });
    }

    render();
  }

  // =========================================================================
  // SIMULATOR 4: Evaluator Keputusan Rute & Kebijakan Ekspor BGP (Modul 11.4)
  // =========================================================================
  function initBgpSim(mount) {
    if (!mount) return;
    var state = {
      lp2a: 100,
      lp2c: 100,
      as2a: 3,
      as2c: 1,
      ospf2a: 180,
      ospf2c: 250,
      relAs1: 'peer',
      relAs3: 'peer'
    };

    function render() {
      var winner = '';
      var rule = '';
      if (state.lp2a !== state.lp2c) {
        winner = state.lp2a > state.lp2c ? 'Gateway 2a' : 'Gateway 2c';
        rule = 'Aturan 1 (LOCAL-PREF tertinggi): ' + Math.max(state.lp2a, state.lp2c) + ' mengalahkan ' + Math.min(state.lp2a, state.lp2c) + '.';
      } else if (state.as2a !== state.as2c) {
        winner = state.as2a < state.as2c ? 'Gateway 2a' : 'Gateway 2c';
        rule = 'Aturan 2 (AS-PATH terpendek): panjang ' + Math.min(state.as2a, state.as2c) + ' hop AS mengalahkan ' + Math.max(state.as2a, state.as2c) + ' hop AS.';
      } else if (state.ospf2a !== state.ospf2c) {
        winner = state.ospf2a < state.ospf2c ? 'Gateway 2a' : 'Gateway 2c';
        rule = 'Aturan 3 (Hot Potato Routing / Biaya OSPF terendah): biaya ' + Math.min(state.ospf2a, state.ospf2c) + ' mengalahkan ' + Math.max(state.ospf2a, state.ospf2c) + ' karena LOCAL-PREF dan AS-PATH seri!';
      } else {
        winner = 'Gateway 2a';
        rule = 'Aturan 4 (Tie-Breaker BGP ID / IP terendah) karena semua atribut di atas seri.';
      }

      var exportAllowed = (state.relAs1 === 'customer' || state.relAs3 === 'customer');
      var policyText = exportAllowed
        ? 'DIIZINKAN mengekspor [AS2, AS3, X] ke AS1 karena setidaknya salah satu (AS1 atau AS3) adalah customer berbayar milik AS2.'
        : 'DIBLOKIR oleh Export Policy! Karena AS1 dan AS3 keduanya berstatus peer, AS2 menolak menjadi jaringan transit gratis bagi trafik antar-peer.';

      mount.innerHTML =
        '<div class="sim-panel" role="region" aria-label="Simulator Keputusan Rute BGP">' +
        '  <div class="sim-header"><h3 class="sim-title">Simulator 4: Evaluator Seleksi Rute &amp; Export Policy BGP (Kuis 5, 6, 10, 11)</h3></div>' +
        '  <div class="sim-controls">' +
        '    <button type="button" class="btn btn-sm" id="bgp-preset-q5">Preset Soal Kuis 5 (AS-PATH Menang)</button>' +
        '    <button type="button" class="btn btn-sm" id="bgp-preset-q10">Preset Soal Kuis 10 (Hot Potato Menang)</button>' +
        '  </div>' +
        '  <div class="sim-grid-2">' +
        '    <div class="sim-box"><h4>Rute via Gateway 2a</h4>' +
        '      <label style="display:block;font-size:0.85rem;margin-top:6px;">LOCAL-PREF 2a: <input id="bgp-lp2a" type="number" class="input-field" value="' + state.lp2a + '"></label>' +
        '      <label style="display:block;font-size:0.85rem;margin-top:6px;">Panjang AS-PATH 2a: <input id="bgp-as2a" type="number" min="1" max="10" class="input-field" value="' + state.as2a + '"></label>' +
        '      <label style="display:block;font-size:0.85rem;margin-top:6px;">Biaya OSPF 2d -&gt; 2a: <input id="bgp-o2a" type="number" min="1" class="input-field" value="' + state.ospf2a + '"></label>' +
        '    </div>' +
        '    <div class="sim-box"><h4>Rute via Gateway 2c</h4>' +
        '      <label style="display:block;font-size:0.85rem;margin-top:6px;">LOCAL-PREF 2c: <input id="bgp-lp2c" type="number" class="input-field" value="' + state.lp2c + '"></label>' +
        '      <label style="display:block;font-size:0.85rem;margin-top:6px;">Panjang AS-PATH 2c: <input id="bgp-as2c" type="number" min="1" max="10" class="input-field" value="' + state.as2c + '"></label>' +
        '      <label style="display:block;font-size:0.85rem;margin-top:6px;">Biaya OSPF 2d -&gt; 2c: <input id="bgp-o2c" type="number" min="1" class="input-field" value="' + state.ospf2c + '"></label>' +
        '    </div>' +
        '  </div>' +
        '  <div class="sim-controls" style="margin-top:12px;">' +
        '    <label style="font-size:0.86rem;font-weight:600;">Relasi AS1: <select id="bgp-rel1" class="input-field" style="width:auto;"><option value="peer"' + (state.relAs1 === 'peer' ? ' selected' : '') + '>Peer</option><option value="customer"' + (state.relAs1 === 'customer' ? ' selected' : '') + '>Customer</option></select></label>' +
        '    <label style="font-size:0.86rem;font-weight:600;">Relasi AS3: <select id="bgp-rel3" class="input-field" style="width:auto;"><option value="peer"' + (state.relAs3 === 'peer' ? ' selected' : '') + '>Peer</option><option value="customer"' + (state.relAs3 === 'customer' ? ' selected' : '') + '>Customer</option></select></label>' +
        '  </div>' +
        '  <div class="feedback-ok" style="margin-top:8px;">Pilihan Router 2d: <strong>' + winner + '</strong>. ' + rule + '</div>' +
        '  <div class="' + (exportAllowed ? 'feedback-ok' : 'warning-box') + '" style="margin-top:10px;"><strong>Export Policy AS2 ke AS1:</strong> ' + policyText + '</div>' +
        '</div>';

      mount.querySelector('#bgp-preset-q5').addEventListener('click', function () {
        state.lp2a = 100; state.lp2c = 100; state.as2a = 3; state.as2c = 1; state.ospf2a = 180; state.ospf2c = 250; render();
      });
      mount.querySelector('#bgp-preset-q10').addEventListener('click', function () {
        state.lp2a = 100; state.lp2c = 100; state.as2a = 2; state.as2c = 2; state.ospf2a = 180; state.ospf2c = 250; render();
      });

      function bindNum(id, prop) {
        mount.querySelector(id).addEventListener('change', function (e) {
          var v = parseInt(e.target.value, 10);
          if (!isNaN(v)) { state[prop] = v; render(); }
        });
      }
      bindNum('#bgp-lp2a', 'lp2a'); bindNum('#bgp-lp2c', 'lp2c');
      bindNum('#bgp-as2a', 'as2a'); bindNum('#bgp-as2c', 'as2c');
      bindNum('#bgp-o2a', 'ospf2a'); bindNum('#bgp-o2c', 'ospf2c');
      mount.querySelector('#bgp-rel1').addEventListener('change', function (e) { state.relAs1 = e.target.value; render(); });
      mount.querySelector('#bgp-rel3').addEventListener('change', function (e) { state.relAs3 = e.target.value; render(); });
    }

    render();
  }

  // =========================================================================
  // SIMULATOR 1: Pelacak Paket Cold-Start Lintas Subnet (Modul 13.3)
  // =========================================================================
  function initCrossSubnetSim(mount) {
    if (!mount) return;
    var state = { step: 0, includeReply: false };

    var coldSteps = [
      {
        title: '0. Kondisi Cold Start (Semua Tabel Kosong)',
        seg: '',
        l2: 'Belum ada frame dikirim.',
        l3: 'Host A (192.168.1.10) ingin mengirim datagram ke Host B (192.168.2.20).',
        arpA: 'Kosong', arpR: 'Kosong', arpB: 'Kosong',
        sw1: 'Kosong', sw2: 'Kosong',
        desc: 'Host A mengecek subnet mask /24 dan menyadari Host B berada di subnet berbeda (192.168.2.0/24). Jadi A harus mencari MAC default gateway eth0 (192.168.1.1).'
      },
      {
        title: '1. ARP Request #1: Host A -> Switch S1',
        seg: 'A-S1',
        l2: 'Src MAC: AA-AA | Dst MAC: FF-FF-FF-FF-FF-FF (Broadcast)',
        l3: 'Payload ARP Request: Tanya siapa pemilik IP 192.168.1.1?',
        arpA: 'Kosong', arpR: 'Kosong', arpB: 'Kosong',
        sw1: 'BARU BELAJAR: AA-AA -> Port 1', sw2: 'Kosong',
        desc: 'Frame broadcast masuk di Port 1 S1. S1 langsung melakukan learning mencatat AA-AA di Port 1 (meski frame berjenis broadcast).'
      },
      {
        title: '2. Flooding Switch S1 -> Router R (eth0)',
        seg: 'S1-R',
        l2: 'Src MAC: AA-AA | Dst MAC: FF-FF-FF-FF-FF-FF',
        l3: 'Payload ARP Request: Target IP 192.168.1.1',
        arpA: 'Kosong', arpR: '192.168.1.10 -> AA-AA', arpB: 'Kosong',
        sw1: 'AA-AA -> Port 1', sw2: 'Kosong',
        desc: 'S1 melakukan flooding ke Port 2. Router R eth0 menerima permintaan karena IP cocok, sekaligus mencatat IP/MAC Host A. Broadcast ARP berhenti di R.'
      },
      {
        title: '3. ARP Reply #1 (Unicast): eth0 -> S1 -> Host A',
        seg: 'R-S1-A',
        l2: 'Src MAC: 11-11 | Dst MAC: AA-AA (Unicast)',
        l3: 'Payload ARP Reply: 192.168.1.1 milik 11-11',
        arpA: '192.168.1.1 -> 11-11', arpR: '192.168.1.10 -> AA-AA', arpB: 'Kosong',
        sw1: 'AA-AA -> Port 1 | BARU BELAJAR: 11-11 -> Port 2', sw2: 'Kosong',
        desc: 'Frame unicast masuk di Port 2 S1. S1 belajar 11-11 di Port 2, lalu melakukan filtering (selective forwarding) hanya ke Port 1 karena AA-AA sudah dikenal.'
      },
      {
        title: '4. Datagram IP Pertama: Host A -> S1 -> Router R',
        seg: 'A-S1-R',
        l2: 'Src MAC: AA-AA | Dst MAC: 11-11',
        l3: 'Src IP: 192.168.1.10 | Dst IP: 192.168.2.20 | TTL: 64',
        arpA: '192.168.1.1 -> 11-11', arpR: '192.168.1.10 -> AA-AA', arpB: 'Kosong',
        sw1: 'AA-AA -> Port 1 | 11-11 -> Port 2', sw2: 'Kosong',
        desc: 'Host A membungkus datagram IP tujuan Host B dengan MAC tujuan gateway eth0. S1 meneruskannya presisi ke Port 2.'
      },
      {
        title: '5. Pemrosesan Router R & ARP Request #2 (eth1 -> S2 -> B)',
        seg: 'R-S2-B',
        l2: 'Src MAC: 22-22 | Dst MAC: FF-FF-FF-FF-FF-FF (Broadcast)',
        l3: 'Di R: TTL menjadi 63, Checksum dihitung ulang. ARP tanya pemilik 192.168.2.20?',
        arpA: '192.168.1.1 -> 11-11', arpR: '192.168.1.10 -> AA-AA', arpB: '192.168.2.1 -> 22-22',
        sw1: 'AA-AA -> Port 1 | 11-11 -> Port 2', sw2: 'BARU BELAJAR: 22-22 -> Port 2',
        desc: 'Router R memetakan tujuan 192.168.2.20 ke port keluar eth1. Karena ARP cache Subnet 2 kosong, eth1 membroadcast ARP Request lewat S2 (S2 belajar 22-22 di Port 2 dan flood ke Port 1).'
      },
      {
        title: '6. ARP Reply #2 (Unicast): Host B -> S2 -> eth1',
        seg: 'B-S2-R',
        l2: 'Src MAC: BB-BB | Dst MAC: 22-22 (Unicast)',
        l3: 'Payload ARP Reply: 192.168.2.20 milik BB-BB',
        arpA: '192.168.1.1 -> 11-11', arpR: '192.168.1.10 -> AA-AA | 192.168.2.20 -> BB-BB', arpB: '192.168.2.1 -> 22-22',
        sw1: 'AA-AA -> Port 1 | 11-11 -> Port 2', sw2: '22-22 -> Port 2 | BARU BELAJAR: BB-BB -> Port 1',
        desc: 'Host B membalas secara unicast. S2 mencatat BB-BB di Port 1 dan meneruskan selektif ke Port 2. Total tepat 4 pesan ARP selesai!'
      },
      {
        title: '7. Datagram IP Tiba di Host B (Kondisi Akhir Soal 7 & 13)',
        seg: 'R-S2-B',
        l2: 'Src MAC: 22-22 | Dst MAC: BB-BB (MAC baru di Subnet 2!)',
        l3: 'Src IP: 192.168.1.10 | Dst IP: 192.168.2.20 | TTL: 63 (IP tetap!)',
        arpA: '192.168.1.1 -> 11-11', arpR: '192.168.1.10 -> AA-AA | 192.168.2.20 -> BB-BB', arpB: '192.168.2.1 -> 22-22',
        sw1: 'AA-AA -> Port 1 | 11-11 -> Port 2', sw2: '22-22 -> Port 2 | BB-BB -> Port 1',
        desc: 'Router R mengirim datagram IP yang sama dengan frame L2 baru. Perhatikan isi akhir S1 dan S2 sesuai Kunci Soal 13!'
      }
    ];

    var replySteps = [
      {
        title: '8. Prediksi Uraian: Paket Balasan Host B -> S2 -> Router R',
        seg: 'B-S2-R',
        l2: 'Src MAC: BB-BB | Dst MAC: 22-22',
        l3: 'Src IP: 192.168.2.20 | Dst IP: 192.168.1.10 | TTL: 64',
        arpA: '192.168.1.1 -> 11-11', arpR: '192.168.1.10 -> AA-AA | 192.168.2.20 -> BB-BB', arpB: '192.168.2.1 -> 22-22 (Sudah ada dari Step 5!)',
        sw1: 'AA-AA -> Port 1 | 11-11 -> Port 2', sw2: '22-22 -> Port 2 | BB-BB -> Port 1',
        desc: 'Jebakan soal uraian: tidak ada ARP baru karena Host B sudah meng-cache MAC 22-22 saat menerima ARP Request R di Step 5, dan S2 langsung melakukan filtering ke Port 2!'
      },
      {
        title: '9. Paket Balasan Diteruskan Router R -> S1 -> Host A',
        seg: 'R-S1-A',
        l2: 'Src MAC: 11-11 | Dst MAC: AA-AA',
        l3: 'Src IP: 192.168.2.20 | Dst IP: 192.168.1.10 | TTL: 63',
        arpA: '192.168.1.1 -> 11-11', arpR: '192.168.1.10 -> AA-AA | 192.168.2.20 -> BB-BB', arpB: '192.168.2.1 -> 22-22',
        sw1: 'AA-AA -> Port 1 | 11-11 -> Port 2', sw2: '22-22 -> Port 2 | BB-BB -> Port 1',
        desc: 'Router R sudah memiliki MAC Host A di ARP cache Subnet 1, mengurangi TTL jadi 63, dan S1 langsung mem-filter frame balasan ke Port 1. Nol pesan ARP tambahan!'
      }
    ];

    function render() {
      var steps = state.includeReply ? coldSteps.concat(replySteps) : coldSteps;
      if (state.step >= steps.length) state.step = steps.length - 1;
      var cur = steps[state.step];

      function segCol(id) {
        if (!cur.seg) return 'var(--border-strong)';
        if (cur.seg.indexOf(id) !== -1) return 'var(--accent)';
        return 'var(--border-strong)';
      }

      var svg =
        '<svg viewBox="0 0 780 140" aria-label="Topologi dua subnet Host A ke Host B">' +
        '  <line x1="95" y1="65" x2="210" y2="65" stroke="' + segCol('A-S1') + (cur.seg === 'R-S1-A' ? '' : '') + '" stroke-width="' + (cur.seg.indexOf('A') !== -1 && cur.seg.indexOf('S1') !== -1 ? '4' : '2') + '"/>' +
        '  <line x1="290" y1="65" x2="365" y2="65" stroke="' + ((cur.seg.indexOf('S1') !== -1 && cur.seg.indexOf('R') !== -1) ? 'var(--accent)' : 'var(--border-strong)') + '" stroke-width="' + ((cur.seg.indexOf('S1') !== -1 && cur.seg.indexOf('R') !== -1) ? '4' : '2') + '"/>' +
        '  <line x1="455" y1="65" x2="530" y2="65" stroke="' + ((cur.seg.indexOf('R') !== -1 && cur.seg.indexOf('S2') !== -1) ? 'var(--accent)' : 'var(--border-strong)') + '" stroke-width="' + ((cur.seg.indexOf('R') !== -1 && cur.seg.indexOf('S2') !== -1) ? '4' : '2') + '"/>' +
        '  <line x1="610" y1="65" x2="685" y2="65" stroke="' + ((cur.seg.indexOf('S2') !== -1 && cur.seg.indexOf('B') !== -1) ? 'var(--accent)' : 'var(--border-strong)') + '" stroke-width="' + ((cur.seg.indexOf('S2') !== -1 && cur.seg.indexOf('B') !== -1) ? '4' : '2') + '"/>' +
        '  <rect x="15" y="32" width="80" height="66" rx="6" fill="var(--bg-callout)" stroke="var(--teal)" stroke-width="2"/>' +
        '  <text x="55" y="57" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">Host A</text>' +
        '  <text x="55" y="75" text-anchor="middle" font-size="10" fill="var(--text-secondary)">.1.10 | AA</text>' +
        '  <rect x="210" y="36" width="80" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--navy)" stroke-width="2"/>' +
        '  <text x="250" y="59" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">Switch S1</text>' +
        '  <text x="250" y="77" text-anchor="middle" font-size="10" fill="var(--text-secondary)">P1 &lt;-&gt; P2</text>' +
        '  <rect x="365" y="28" width="90" height="74" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' +
        '  <text x="410" y="52" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">Router R</text>' +
        '  <text x="410" y="70" text-anchor="middle" font-size="10" fill="var(--text-secondary)">eth0:11 | eth1:22</text>' +
        '  <text x="410" y="85" text-anchor="middle" font-size="10" fill="var(--text-secondary)">.1.1 | .2.1</text>' +
        '  <rect x="530" y="36" width="80" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--navy)" stroke-width="2"/>' +
        '  <text x="570" y="59" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">Switch S2</text>' +
        '  <text x="570" y="77" text-anchor="middle" font-size="10" fill="var(--text-secondary)">P2 &lt;-&gt; P1</text>' +
        '  <rect x="685" y="32" width="80" height="66" rx="6" fill="var(--semantic-green-bg)" stroke="var(--semantic-green)" stroke-width="2"/>' +
        '  <text x="725" y="57" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text-primary)">Host B</text>' +
        '  <text x="725" y="75" text-anchor="middle" font-size="10" fill="var(--text-secondary)">.2.20 | BB</text>' +
        '</svg>';

      mount.innerHTML =
        '<div class="sim-panel" role="region" aria-label="Simulator Paket Cold-Start Lintas Subnet">' +
        '  <div class="sim-header">' +
        '    <h3 class="sim-title">Simulator 1: Pelacak Cold-Start Lintas Subnet (Kuis 2, 3, 7, 8, 12, 13)</h3>' +
        '    <button type="button" class="btn btn-sm ' + (state.includeReply ? 'btn-primary' : '') + '" id="cs-reply-toggle">' +
        (state.includeReply ? 'Mode: Termasuk Balasan Host B' : 'Mode: Cold Start Satu Arah') +
        '    </button>' +
        '  </div>' +
        '  <div class="sim-controls">' +
        '    <button type="button" class="btn btn-sm" id="cs-prev"' + (state.step === 0 ? ' disabled' : '') + '>Langkah Sebelumnya</button>' +
        '    <button type="button" class="btn btn-sm btn-secondary" id="cs-next"' + (state.step >= steps.length - 1 ? ' disabled' : '') + '>Langkah Berikutnya</button>' +
        '    <button type="button" class="btn btn-sm" id="cs-reset">Reset Cold Start</button>' +
        '  </div>' +
        '  <div class="sim-svg-wrap">' + svg + '</div>' +
        '  <p style="margin:0 0 12px;"><strong>' + cur.title + ':</strong> ' + cur.desc + '</p>' +
        '  <div class="sim-grid-2">' +
        '    <div class="sim-box"><h4>Header Frame Layer 2 (MAC) &amp; Network (IP)</h4>' +
        '      <div class="mono" style="font-size:0.84rem;"><strong>L2:</strong> ' + cur.l2 + '</div>' +
        '      <div class="mono" style="font-size:0.84rem;margin-top:6px;"><strong>L3:</strong> ' + cur.l3 + '</div>' +
        '    </div>' +
        '    <div class="sim-box"><h4>Switch Table (S1 &amp; S2) + ARP Cache</h4>' +
        '      <div class="mono" style="font-size:0.82rem;"><strong>S1:</strong> ' + cur.sw1 + '</div>' +
        '      <div class="mono" style="font-size:0.82rem;margin-top:4px;"><strong>S2:</strong> ' + cur.sw2 + '</div>' +
        '      <div class="mono" style="font-size:0.82rem;margin-top:4px;"><strong>ARP A:</strong> ' + cur.arpA + ' | <strong>B:</strong> ' + cur.arpB + '</div>' +
        '      <div class="mono" style="font-size:0.82rem;margin-top:4px;"><strong>ARP R:</strong> ' + cur.arpR + '</div>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      mount.querySelector('#cs-reply-toggle').addEventListener('click', function () {
        state.includeReply = !state.includeReply;
        render();
      });
      mount.querySelector('#cs-prev').addEventListener('click', function () { if (state.step > 0) { state.step--; render(); } });
      mount.querySelector('#cs-next').addEventListener('click', function () { if (state.step < steps.length - 1) { state.step++; render(); } });
      mount.querySelector('#cs-reset').addEventListener('click', function () { state.step = 0; render(); });
    }

    render();
  }

  window.JARKOM_SIMULATORS = {
    mountAllInElement: function (container) {
      initLpmSim(container.querySelector('#sim-lpm-mount'));
      initDijkstraSim(container.querySelector('#sim-dijkstra-mount'));
      initBellmanFordSim(container.querySelector('#sim-bf-mount'));
      initDvSim(container.querySelector('#sim-dv-mount'));
      initBgpSim(container.querySelector('#sim-bgp-mount'));
      initCrossSubnetSim(container.querySelector('#sim-cross-mount'));
    }
  };
})();
