/* =========================================================================
   Mini SK — 98f-simular.js · 📱 SIMULAR COMO VAI FICAR (05/12)
   Sem mandar para o GitHub e sem baixar no celular a cada mudança:
   1) mostra o app numa TELA DE CELULAR (pequeno / grande / tablet);
   2) "🔎 Vai dar problema?" — olha o projeto e diz, para cada jeito de usar:
        🌐 Site / PWA (GitHub Pages)   📦 APK do Mini SK   📲 Programa que vira app / abrir do arquivo
      o que vai ficar BRANCO, ESTICAR, dar ZOOM, NÃO ACHAR arquivo, ser BLOQUEADO…
      em português, com o arquivo e o porquê; e 🔧 conserta o que dá com um toque.
   É uma simulação: o teste final ainda é no celular — mas bem menos vezes.
   ========================================================================= */
(function (SK) {
  'use strict';
  const E = SK.esc;
  const MODOS = { site: '🌐 Site / PWA', apk: '📦 APK do Mini SK', arq: '📲 Programa que vira app / arquivo' };
  const TELAS = { p: [360, 740, 'Celular pequeno'], g: [412, 915, 'Celular grande'], t: [800, 1280, 'Tablet'] };
  const VP = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';
  const FIRME = '<style id="tela-firme">html{height:100%;overflow:hidden;overscroll-behavior:auto!important}body{position:fixed;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}</style><script id="tela-firme-guarda">(function(){var K="tela-firme:desligada";function desligar(){var s=document.getElementById("tela-firme");if(s)s.remove();var n=document.createElement("style");n.textContent="html,body{overscroll-behavior:auto!important}";(document.head||document.documentElement).appendChild(n);}try{if(localStorage.getItem(K)==="1"){desligar();return;}}catch(e){}var y0=0,el=null,p0=0,falhas=0;function rol(n){for(;n&&n.nodeType===1;n=n.parentElement){var c=getComputedStyle(n);if(/(auto|scroll)/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+2)return n;}return null;}addEventListener("touchstart",function(e){if(e.touches.length!==1){el=null;return;}y0=e.touches[0].clientY;el=rol(e.target);p0=el?el.scrollTop:0;},{passive:true,capture:true});addEventListener("touchend",function(e){if(!el)return;var dy=e.changedTouches[0].clientY-y0;if(Math.abs(dy)<60)return;var a=el,pp=p0,max=a.scrollHeight-a.clientHeight,podia=dy<0?pp<max-2:pp>2;if(!podia)return;setTimeout(function(){if(Math.abs(a.scrollTop-pp)<1){falhas++;if(falhas>=2){try{localStorage.setItem(K,"1")}catch(x){}desligar();}}else falhas=0;},300);},{passive:true,capture:true});})();<\/script>';
  let modo = 'arq', tela = 'p', pagina = '';

  const lista = () => SK.fs.list().filter((p) => !/^(\.sk|node_modules|\.git|dist|android)\//.test(p));
  const ler = (p) => { try { return SK.fs.read(p); } catch (e) { return null; } };
  function resolver(base, ref) {
    const pasta = base.includes('/') ? base.split('/').slice(0, -1).join('/') + '/' : '';
    const pt = []; for (const x of ((ref.startsWith('/') ? '' : pasta) + ref.split(/[?#]/)[0]).split('/')) { if (x === '..') pt.pop(); else if (x && x !== '.') pt.push(x); }
    try { return decodeURIComponent(pt.join('/')); } catch (e) { return pt.join('/'); }
  }
  const externo = (r) => /^(https?:|data:|blob:|mailto:|tel:|javascript:|#|\/\/)/i.test(r) || /^\$\{|^\{/.test(r);

  // ── 🔎 o que vai dar problema ──
  function examinar() {
    const L = lista(), htmls = L.filter((p) => /\.html?$/i.test(p)), jss = L.filter((p) => /\.(m?js|jsx|tsx|ts)$/i.test(p));
    const ach = []; // {nivel: 'ruim'|'meio', modos:[...], titulo, onde, porque, conserto}
    const add = (nivel, modos, titulo, onde, porque, conserto) => ach.push({ nivel, modos, titulo, onde, porque, conserto });
    const pk = ler('package.json') || '';
    const vite = /"(vite|react-scripts|next|@vitejs)/.test(pk);
    if (!htmls.length) add('ruim', ['site', 'apk', 'arq'], 'Não tem nenhum HTML', '—', 'Sem um index.html não tem o que abrir.');
    if (htmls.length && !L.includes('index.html')) add('ruim', ['site', 'apk', 'arq'], 'Falta o index.html na primeira pasta', htmls[0], 'O GitHub Pages, o APK e os programas abrem o "index.html" da primeira pasta. Os seus estão em: ' + htmls.slice(0, 4).join(', '));
    if (vite && !L.some((p) => /^dist\/index\.html$/.test(p))) add('ruim', ['site', 'apk', 'arq'], 'Projeto React/Vite: precisa construir antes', 'package.json', 'Esse tipo de projeto não abre direto: precisa rodar "npm run build" (⚡ Node → 🏗 Construir) e usar a pasta dist.');
    const semFirme = [], modulo = [], paginaSep = [], barra = [], faltam = [], http = [], cdn = new Set();
    for (const p of htmls) {
      const s = ler(p) || '';
      const cab = (/<head[^>]*>([\s\S]*?)<\/head>/i.exec(s) || [, s])[1];
      if (!/user-scalable=no|maximum-scale=1/i.test(cab) || !/overscroll-behavior\s*:\s*none/i.test(s)) semFirme.push(p);
      if (/<script[^>]*type=["']module["'][^>]*\ssrc=/i.test(s) || /<script[^>]*\ssrc=[^>]*type=["']module["']/i.test(s)) modulo.push(p);
      for (const m of s.matchAll(/<iframe[^>]*\ssrc=["']([^"']+)["']/gi)) if (!externo(m[1]) && /\.html?$/i.test(m[1].split(/[?#]/)[0])) paginaSep.push(p + ' → ' + m[1]);
      for (const m of s.matchAll(/\s(?:src|href)=["']([^"'#?]+)/gi)) {
        const r = m[1];
        if (/^http:\/\//i.test(r) && !/localhost|127\.0\.0\.1/.test(r)) http.push(p + ': ' + r);
        else if (/^https:\/\//i.test(r) && /(cdn|unpkg|jsdelivr|googleapis|cloudflare|esm\.sh)/i.test(r)) cdn.add(r.split('/')[2]);
        if (externo(r)) continue;
        if (r.startsWith('/') && !r.startsWith('//')) barra.push(p + ': ' + r);
        const alvo = resolver(p, r); if (alvo && !SK.fs.exists(alvo) && !/\.(tsx|ts|jsx)$/.test(alvo)) faltam.push(p + ' chama "' + r + '"');
      }
    }
    const fetchRel = [], sw = [], abrirPag = [], micro = [], alerta = [];
    for (const p of jss.concat(htmls)) {
      const s = ler(p) || ''; if (s.length > 3e6) continue;
      for (const m of s.matchAll(/\bfetch\(\s*["'`]([^"'`]+)["'`]/g)) if (!externo(m[1])) fetchRel.push(p + ': fetch("' + m[1] + '")');
      for (const m of s.matchAll(/\bimport\(\s*["']([.\/][^"']+)["']/g)) fetchRel.push(p + ': import("' + m[1] + '")');
      if (/serviceWorker\.register/.test(s)) sw.push(p);
      for (const m of s.matchAll(/window\.open\(\s*["']([^"']+\.html?)["']/g)) if (!externo(m[1])) abrirPag.push(p + ': ' + m[1]);
      for (const m of s.matchAll(/\.src\s*=\s*["']([^"']+\.html?)["']/g)) if (!externo(m[1])) paginaSep.push(p + ' → ' + m[1]);
      if (/getUserMedia|SpeechRecognition|webkitSpeechRecognition/.test(s)) micro.push(p);
      if (/(^|[^.\w])(alert|confirm|prompt)\s*\(/.test(s)) alerta.push(p);
    }
    const CHAVE = /(ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,}|sk-ant-[A-Za-z0-9_-]{20,}|sk-proj-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{35}|gsk_[A-Za-z0-9]{40,}|AKIA[0-9A-Z]{16}|postgres(ql)?:\/\/[^\s:'"@]+:[^\s@'"]{6,}@)/;
    const chaves = L.filter((p) => { const s = ler(p); return s && s.length < 3e6 && CHAVE.test(s); });
    const grandes = L.filter((p) => (SK.fs.bytesOf(p) || []).length > 95 * 1024 * 1024);

    if (semFirme.length) add('meio', ['site', 'apk', 'arq'], 'Vai esticar (chiclete) e dar zoom', semFirme.join(', '), 'Falta a "tela firme" (sem zoom, sem chiclete) nessas páginas.', 'firme');
    if (modulo.length) add('ruim', ['arq'], 'TELA BRANCA: script do tipo "module"', modulo.join(', '), 'Aberto do arquivo ou dentro desses programas, o Android não carrega <script type="module">. No site e no APK do Mini SK funciona.');
    if (paginaSep.length) add('ruim', ['arq'], 'TELA BRANCA: página HTML aberta dentro de outra', [...new Set(paginaSep)].slice(0, 8).join('\n'), 'Fora de um site, o Android proíbe uma página de falar com a outra. Solução: 🧩 Montar (vira JS, igual ao Caça-Bug) ou usar pelo site.');
    if (fetchRel.length) add('ruim', ['arq'], 'Não consegue ler arquivo do projeto', [...new Set(fetchRel)].slice(0, 8).join('\n'), 'Fora de um site, "fetch" de arquivo do próprio projeto é bloqueado. Dados assim precisam ir dentro de um .js.');
    if (barra.length) add('ruim', ['site', 'arq'], 'Caminho começando com "/" — não acha o arquivo', barra.slice(0, 8).join('\n'), 'No GitHub Pages o app fica numa subpasta (usuario.github.io/projeto/) e no arquivo não existe "raiz": "/css/x.css" não acha. Tem que ser "css/x.css".', 'barra');
    if (faltam.length) add('ruim', ['site', 'apk', 'arq'], 'Arquivo que falta no projeto', [...new Set(faltam)].slice(0, 10).join('\n'), 'A página chama um arquivo que não está no projeto.');
    if (http.length) add('ruim', ['site', 'apk'], 'Endereço "http://" (sem s) é bloqueado', http.slice(0, 6).join('\n'), 'Página segura (https) não carrega coisa de "http://". Troque por "https://".');
    if (sw.length) add('meio', ['arq'], 'Sem funcionar sem internet / sem instalar', sw.join(', '), 'O "service worker" (que guarda o app e deixa instalar) só funciona num site https. Fora dele, o app abre mas não fica guardado.');
    if (abrirPag.length) add('meio', ['arq', 'apk'], 'Abrir outra página em nova janela', abrirPag.slice(0, 6).join('\n'), 'No APK e nos programas, "abrir em nova janela" às vezes não faz nada.');
    if (micro.length) add('meio', ['arq'], 'Microfone / voz pode ser bloqueado', micro.join(', '), 'Fora de um site https, o Android pode recusar o microfone. No site e no APK do Mini SK funciona (pede permissão).');
    if (alerta.length) add('meio', ['apk', 'arq'], 'Janelinha alert/confirm', alerta.slice(0, 6).join(', '), 'Em alguns APKs/programas a janelinha do alert/confirm não aparece (o botão parece não fazer nada).');
    if (cdn.size) add('meio', ['site', 'apk', 'arq'], 'Precisa de internet', [...cdn].join(', '), 'Essas peças vêm da internet: sem internet, a parte que usa elas não funciona.');
    if (chaves.length) add('ruim', ['site'], 'Chave/senha escrita no código', chaves.join(', '), 'O GitHub BLOQUEIA o envio inteiro (proteção de envio) — e quem abrir o site vê a chave. Guarde no ⚙️ cofre.');
    if (grandes.length) add('ruim', ['site'], 'Arquivo grande demais para o GitHub', grandes.join(', '), 'Acima de 100 MB o GitHub recusa.');
    return { ach, htmls };
  }

  // ── consertos de um toque ──
  function consertar(tipo) {
    SK.checkpoints && SK.checkpoints.auto && SK.checkpoints.auto('Antes do 🔧 do 📱 Simular');
    let n = 0;
    for (const p of lista().filter((x) => /\.html?$/i.test(x))) {
      let s = ler(p) || '', antes = s;
      if (tipo === 'firme' && !/id=["']tela-firme["']/.test(s)) {
        const h = /<head[^>]*>/i.exec(s);
        if (h) {
          const ini = h.index + h[0].length, fim = s.toLowerCase().indexOf('</head>');
          let cab = s.slice(ini, fim > ini ? fim : ini);
          const m = /<meta[^>]*name=["']viewport["'][^>]*>/i.exec(cab);
          cab = m ? cab.slice(0, m.index) + m[0].replace(/content=["'][^"']*["']/i, 'content="' + VP + '"') + '\n' + FIRME + cab.slice(m.index + m[0].length) : '\n<meta name="viewport" content="' + VP + '">\n' + FIRME + cab;
          s = s.slice(0, ini) + cab + s.slice(fim > ini ? fim : ini);
        }
        else s = '<meta name="viewport" content="' + VP + '">\n' + FIRME + '\n' + s;
      }
      if (tipo === 'barra') s = s.replace(/(\s(?:src|href)=["'])\/(?!\/)([^"'#?]+)([^"']*["'])/gi, (t, a, cam, b) => (SK.fs.exists(cam) ? (n++, a + cam + b) : t));
      if (s !== antes) { SK.fs.write(p, s); if (tipo === 'firme') n++; }
    }
    return n;
  }

  // ── a página na tela de celular (arquivos do projeto embutidos) ──
  function montarPagina(p) {
    const d = new DOMParser().parseFromString(ler(p) || '', 'text/html');
    const dataURL = (q) => { const r = SK.fs.get && SK.fs.get(q); if (!r) return null; if (r.b64 != null) { const ext = (q.split('.').pop() || '').toLowerCase(); const mime = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon' }[ext] || 'application/octet-stream'; return 'data:' + mime + ';base64,' + r.b64; } return null; };
    d.querySelectorAll('link[rel~="stylesheet"][href]').forEach((l) => { const h = l.getAttribute('href'); if (externo(h)) return; const t = ler(resolver(p, h)); if (t != null) { const s = d.createElement('style'); s.textContent = t; l.replaceWith(s); } });
    d.querySelectorAll('script[src]').forEach((sc) => { const h = sc.getAttribute('src'); if (externo(h)) return; const t = ler(resolver(p, h)); if (t != null && !/\.(tsx|ts|jsx)$/.test(h)) { const n = d.createElement('script'); for (const a of sc.attributes) if (a.name !== 'src') n.setAttribute(a.name, a.value); n.textContent = t; sc.replaceWith(n); } });
    d.querySelectorAll('img[src]').forEach((im) => { const h = im.getAttribute('src'); if (externo(h)) return; const u = dataURL(resolver(p, h)); if (u) im.setAttribute('src', u); });
    return '<!doctype html>\n' + d.documentElement.outerHTML;
  }

  function abrir() {
    if (!SK.fs.project) return SK.toast('Abra um projeto primeiro.', 'error');
    if (document.getElementById('sim-wrap')) return;
    const w = document.createElement('div'); w.id = 'sim-wrap'; w.className = 'modal-wrap'; w.style.padding = '0';
    w.innerHTML = '<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg);overscroll-behavior:none">' +
      '<div class="panel-head" style="display:flex;align-items:center;gap:8px;padding:6px 10px"><b style="flex:1">📱 Simular como vai ficar</b><button class="icon-btn" data-x="1" aria-label="Fechar">✕</button></div>' +
      '<div style="flex:1;overflow:auto;padding:8px 10px 40px;overscroll-behavior:contain" id="sim-corpo"></div></div>';
    w.addEventListener('click', clique); w.addEventListener('change', mudou);
    document.body.appendChild(w); pintar();
  }
  function pintar() {
    const c = document.getElementById('sim-corpo'); if (!c) return;
    const { ach, htmls } = examinar();
    if (!pagina || !htmls.includes(pagina)) pagina = htmls.includes('index.html') ? 'index.html' : (htmls[0] || '');
    const desse = ach.filter((a) => a.modos.includes(modo)), ruins = desse.filter((a) => a.nivel === 'ruim').length;
    const placar = Object.keys(MODOS).map((k) => { const r = ach.filter((a) => a.modos.includes(k) && a.nivel === 'ruim').length, m = ach.filter((a) => a.modos.includes(k) && a.nivel === 'meio').length; return '<button class="btn small' + (k === modo ? ' primary' : '') + '" data-modo="' + k + '">' + MODOS[k] + ' ' + (r ? '❌' + r : m ? '⚠' + m : '✅') + '</button>'; }).join('');
    const [lw, lh, nome] = TELAS[tela];
    const larg = Math.min(lw, (c.clientWidth || 360) - 24), esc = larg / lw;
    c.innerHTML = '<div class="row wrap" style="gap:6px">' + placar + '</div>' +
      '<div class="card" style="margin-top:8px;padding:8px 10px;border-radius:10px;border:2px solid ' + (ruins ? 'var(--danger,#e66)' : desse.length ? '#f59e0b' : 'var(--ok,#4c9)') + '"><b>🔎 ' + MODOS[modo] + ': ' + (ruins ? ruins + ' problema(s) que QUEBRAM' : desse.length ? 'funciona, com ' + desse.length + ' aviso(s)' : 'tudo certo ✅') + '</b>' +
      (desse.length ? desse.map((a) => '<div style="border-top:1px solid var(--line2,rgba(127,127,127,.3));padding:6px 0;margin-top:6px"><b>' + (a.nivel === 'ruim' ? '❌ ' : '⚠️ ') + E(a.titulo) + '</b><div class="small muted" style="white-space:pre-wrap">' + E(a.onde) + '</div><div class="small">' + E(a.porque) + '</div>' + (a.conserto ? '<button class="btn small primary" data-cons="' + a.conserto + '" style="margin-top:4px">🔧 Consertar sozinho</button>' : '') + '</div>').join('') : '<div class="small">Nada que eu conheça vai quebrar neste jeito.</div>') + '</div>' +
      '<div class="row wrap" style="gap:6px;margin-top:10px"><select class="inp" id="sim-pag" style="max-width:55%">' + htmls.map((p) => '<option' + (p === pagina ? ' selected' : '') + '>' + E(p) + '</option>').join('') + '</select>' +
      Object.keys(TELAS).map((k) => '<button class="btn small' + (k === tela ? ' primary' : '') + '" data-tela="' + k + '">' + TELAS[k][2] + '</button>').join('') + '<button class="btn small" id="sim-rec">🔄</button></div>' +
      '<div style="margin:10px auto 0;width:' + Math.round(lw * esc + 16) + 'px;padding:8px;border-radius:26px;background:#111;box-shadow:0 6px 24px rgba(0,0,0,.35)">' +
        '<div style="width:' + Math.round(lw * esc) + 'px;height:' + Math.round(lh * esc) + 'px;overflow:hidden;border-radius:18px;background:#fff;position:relative">' +
          '<iframe id="sim-tela" title="Simulação" style="border:0;width:' + lw + 'px;height:' + lh + 'px;transform:scale(' + esc + ');transform-origin:0 0;background:#fff" ' + (modo === 'arq' ? 'sandbox="allow-scripts allow-forms allow-modals"' : 'sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups"') + '></iframe>' +
        '</div></div>' +
      '<p class="small muted" style="text-align:center">' + E(nome) + ' · ' + lw + '×' + lh + ' — é uma simulação: o teste final ainda é no celular, mas bem menos vezes.</p>';
    const f = document.getElementById('sim-tela'); if (f && pagina) f.srcdoc = montarPagina(pagina);
  }
  function clique(e) {
    const w = document.getElementById('sim-wrap');
    if (e.target.closest('[data-x]')) { w.remove(); return; }
    const m = e.target.closest('[data-modo]'); if (m) { modo = m.dataset.modo; pintar(); return; }
    const t = e.target.closest('[data-tela]'); if (t) { tela = t.dataset.tela; pintar(); return; }
    if (e.target.closest('#sim-rec')) { pintar(); return; }
    const c = e.target.closest('[data-cons]'); if (c) { const n = consertar(c.dataset.cons); SK.toast('🔧 Consertei ' + n + ' coisa(s). Tem 📸 para voltar.', 'ok'); pintar(); }
  }
  function mudou(e) { if (e.target.id === 'sim-pag') { pagina = e.target.value; pintar(); } }

  SK.simular = { abrir, examinar, consertar };
  document.addEventListener('DOMContentLoaded', () => {
    const ref = document.getElementById('btn-labv') || document.getElementById('btn-banco'); if (!ref || document.getElementById('btn-sim')) return;
    const b = document.createElement('button'); b.className = 'icon-btn'; b.id = 'btn-sim'; b.title = 'Simular como vai ficar: tela de celular + o que vai dar problema no site, no APK e nos programas que viram app'; b.setAttribute('aria-label', 'Simular');
    b.innerHTML = '📱<span class="lbl">Simular</span>'; b.onclick = abrir; ref.parentElement.insertBefore(b, ref);
  });
})(window.SK);
