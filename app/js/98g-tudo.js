/* =========================================================================
   Mini SK — 98g-tudo.js · 🧰 TUDO NUM LUGAR (06/12)
   Um painel só, com um botão para cada coisa. Toca e já faz:
   SEM terminal (JS, funciona em qualquer lugar: PWA, arquivo, APK):
     🔓 Destravar e sem cache · 🧩 Montar (ferramentas HTML → .js) · 🔗 Juntar num HTML
     ✂️ Dividir HTML grande · 📱 Simular · 🎯 Tocar e mudar · 🏗️ Consertar (Preparar)
     🔬 Caça-Bug · 💾 Backup (zip) · 🐙 GitHub
   COM o terminal (Termux no celular / terminal do PC):
     🌐 Servir · 🚀 Forçar abrir · 🗂 Faxina do celular
   ========================================================================= */
(function (SK) {
  'use strict';
  const E = SK.esc;
  const fs = () => SK.fs;
  const precisa = () => { if (!fs().project) throw new Error('Abra um projeto primeiro (toque no nome lá em cima).'); };
  const ehHtml = (p) => /\.html?$/i.test(p);
  const texto = (p) => { const f = fs().get(p); return f && typeof f.text === 'string' ? f.text : null; };
  const atualizar = () => { SK.emit && SK.emit('fs-change', { type: 'import' }); try { SK.tree.render(); } catch (e) {} };

  // ── 🔓 destravar ──
  const LEVE = '<style id="tela-firme">html{height:100%;overflow:hidden;overscroll-behavior:auto!important}body{position:fixed;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}</style><script id="tela-firme-guarda">(function(){var K="tela-firme:desligada";function desligar(){var s=document.getElementById("tela-firme");if(s)s.remove();var n=document.createElement("style");n.textContent="html,body{overscroll-behavior:auto!important}";(document.head||document.documentElement).appendChild(n);}try{if(localStorage.getItem(K)==="1"){desligar();return;}}catch(e){}var y0=0,el=null,p0=0,falhas=0;function rol(n){for(;n&&n.nodeType===1;n=n.parentElement){var c=getComputedStyle(n);if(/(auto|scroll)/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+2)return n;}return null;}addEventListener("touchstart",function(e){if(e.touches.length!==1){el=null;return;}y0=e.touches[0].clientY;el=rol(e.target);p0=el?el.scrollTop:0;},{passive:true,capture:true});addEventListener("touchend",function(e){if(!el)return;var dy=e.changedTouches[0].clientY-y0;if(Math.abs(dy)<60)return;var a=el,pp=p0,max=a.scrollHeight-a.clientHeight,podia=dy<0?pp<max-2:pp>2;if(!podia)return;setTimeout(function(){if(Math.abs(a.scrollTop-pp)<1){falhas++;if(falhas>=2){try{localStorage.setItem(K,"1")}catch(x){}desligar();}}else falhas=0;},300);},{passive:true,capture:true});})();<\/script>';
  const VP = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';
  const SEM_CACHE = '<script id="sem-cache">if("serviceWorker"in navigator)navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister()})}).catch(function(){});if(window.caches)caches.keys().then(function(k){k.forEach(function(n){caches.delete(n)})}).catch(function(){});<\/script>';
  const NUNCA = '(function(){return new Promise(function(){})})(';
  const SW = 'navigator.serviceWorker' + '.register(';
  const noHead = (s, x) => { const m = s.match(/<head[^>]*>/i); return m ? s.slice(0, m.index + m[0].length) + '\n' + x + s.slice(m.index + m[0].length) : s; };
  function destravarHtml(s) {
    s = s.replace(/<style id=[\"']tela-firme[\"']>[\s\S]*?<\/style>(\s*<script id=[\"']tela-firme-guarda[\"']>[\s\S]*?<\/script>)?/gi, LEVE).replace(/[ \t]*<script[^>]*celular-firme\.js[^>]*><\/script>\s*/gi, '');
    if (!/id="tela-firme"/.test(s)) s = noHead(s, LEVE);
    const m = s.match(/<meta[^>]*name=["']viewport["'][^>]*>/i);
    if (m) { const fit = /viewport-fit=cover/.test(m[0]) ? ', viewport-fit=cover' : ''; s = s.replace(m[0], m[0].replace(/content=["'][^"']*["']/i, 'content="' + VP + fit + '"')); }
    else s = noHead(s, '<meta name="viewport" content="' + VP + '">');
    s = s.split(SW).join(NUNCA);
    if (!/id="sem-cache"/.test(s)) s = noHead(s, SEM_CACHE);
    return s;
  }
  async function destravar() {
    precisa(); let n = 0;
    for (const p of fs().list()) {
      if (/node_modules|\.git\//.test(p)) continue;
      const t = texto(p); if (t == null) continue;
      let novo = t;
      if (ehHtml(p)) novo = destravarHtml(t);
      else if (/\.m?js$/i.test(p) && !/celular-firme\.js$/.test(p)) novo = t.split(SW).join(NUNCA);
      if (novo !== t) { fs().write(p, novo, { silent: true }); n++; }
    }
    atualizar();
    return '🔓 ' + n + ' arquivo(s) destravado(s): rola normal, sem zoom, sem chiclete, e não enche o cache. (📸 Voltar desfaz.)';
  }

  // ── 🔗 juntar (JS, sem terminal) ──
  function caminho(base, rel) {
    rel = rel.split('?')[0].split('#')[0];
    if (/^(https?:)?\/\//.test(rel) || /^data:/.test(rel)) return null;
    const partes = (rel.startsWith('/') ? [] : base.split('/').slice(0, -1)).concat(rel.replace(/^\//, '').split('/'));
    const out = []; for (const x of partes) { if (x === '..') out.pop(); else if (x && x !== '.') out.push(x); }
    return out.join('/');
  }
  function htmlAlvo() {
    const cur = SK.editor && SK.editor.current; const p = cur && (cur.path || cur);
    if (typeof p === 'string' && ehHtml(p)) return p;
    if (fs().exists('index.html')) return 'index.html';
    const h = fs().list().find(ehHtml); if (!h) throw new Error('Não achei nenhum HTML no projeto.'); return h;
  }
  async function juntar() {
    precisa(); const alvo = htmlAlvo(); let s = texto(alvo), n = 0; const falta = [];
    s = s.replace(/<link\b[^>]*rel=["']?stylesheet[^>]*>/gi, (tag) => { const h = (tag.match(/href=["']([^"']+)/i) || [])[1]; const p = h && caminho(alvo, h); const t = p && texto(p); if (t == null) { if (p) falta.push(h); return tag; } n++; return '<style>/* ' + p + ' */\n' + t + '\n</style>'; });
    s = s.replace(/(<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>)\s*<\/script>/gi, (tudo, abre, src) => { const p = caminho(alvo, src); const t = p && texto(p); if (t == null) { if (p) falta.push(src); return tudo; } n++; return abre.replace(/\s*\bsrc=["'][^"']+["']/, '') + '\n/* ' + p + ' */\n' + t.replace(/<\/script/gi, '<\\/script') + '\n</script>'; });
    const saida = alvo.replace(/\.html?$/i, '') + '-UNICO.html';
    fs().write(saida, s, { silent: true }); atualizar();
    try { SK.editor.open(saida, { noFocus: true }); } catch (e) {}
    return '🔗 ' + n + ' peça(s) colocadas dentro de ' + saida + (falta.length ? ' · ⚠ não achei: ' + falta.slice(0, 5).join(', ') : '') + '.';
  }

  // ── ✂️ dividir (JS) ──
  async function dividir() {
    precisa(); const alvo = htmlAlvo(); const s = texto(alvo); const base = alvo.replace(/\.html?$/i, '') + '-dividido/'; const c = { css: 0, js: 0 };
    const novo = s.replace(/<(style|script)\b([^>]*)>([\s\S]*?)<\/\1>/gi, (tudo, tag, attrs, corpo) => {
      if (corpo.length < 1500) return tudo;
      if (tag.toLowerCase() === 'style') { c.css++; const n = 'css/estilo-' + c.css + '.css'; fs().write(base + n, corpo.trim() + '\n', { silent: true }); return '<link rel="stylesheet" href="' + n + '">'; }
      if (/\bsrc\s*=/.test(attrs) || /type\s*=\s*["']?(application\/json|text\/template|importmap)/i.test(attrs)) return tudo;
      c.js++; const n = 'js/parte-' + c.js + '.js'; fs().write(base + n, corpo.trim().replace(/<\\\/script/g, '</script') + '\n', { silent: true }); return '<script' + attrs + ' src="' + n + '"></script>';
    });
    if (!c.css && !c.js) return '✂️ ' + alvo + ' não tem blocos grandes para separar.';
    fs().write(base + 'index.html', novo, { silent: true }); atualizar();
    return '✂️ ' + alvo + ' → ' + base + ' (' + c.css + ' CSS e ' + c.js + ' JS separados). O original não mudou. Agora dá para mandar para a IA só a parte que precisa.';
  }

  // ── 💾 backup ──
  async function backup() {
    precisa(); await fs().saveNow();
    await SK.compartilhar(fs().project.name.replace(/[\\/:*?"<>|]/g, '_') + '.zip', await fs().exportZip(), 'application/zip');
    return '💾 Backup do projeto pronto (zip).';
  }

  const clicar = (id) => { const b = document.getElementById(id); if (!b) throw new Error('Este botão não existe nesta versão.'); b.click(); return ''; };
  const ACOES = {
    destravar, juntar, dividir, backup,
    montar: async () => { precisa(); const r = await SK.montar.fazer('auto'); atualizar(); return r.texto; },
    simular: async () => { precisa(); if (SK.simular) { SK.simular.abrir(); return ''; } throw new Error('O 📱 Simular não está nesta versão.'); },
    tocar: async () => { precisa(); return clicar('btn-labv'); },
    consertar: async () => { SK.app.openSide('prep'); return ''; },
    cacabug: async () => { SK.app.openSide('bug'); return ''; },
    github: async () => { SK.app.openSide('gh'); return ''; },
    banco: async () => { SK.banco.abrir(); return ''; },
    cofre: async () => { SK.ferramentas.abrirUma('cofre-config', '🔐 Cofre'); return ''; },
    ferramentas: async () => { SK.ferramentas.abrir(); return ''; },
    modularizar: async () => { SK.app.openSide('mz'); return ''; },
    rodar: async () => { SK.app.openSide('node'); return ''; },
    termux: async () => { SK.app.openSide('termux'); return ''; },
    servir: async () => { if (!SK.kits) throw new Error('Kits do terminal não carregaram.'); return SK.kits.servir(); },
    forcar: async () => { if (!SK.kits) throw new Error('Kits do terminal não carregaram.'); return SK.kits.forcar(); },
    faxina: async () => { if (!SK.kits) throw new Error('Kits do terminal não carregaram.'); return SK.kits.organizar(); },
  };
  const PC = !!window.miniskPC;
  const BOT = [
    ['Abrir', [
      ['rodar', '⚡ Rodar o projeto', 'Node de verdade: npm install, 🚀 Rodar tudo, ver funcionando'],
      ['modularizar', '🧩 Modularizar', 'Dividir sem quebrar, conferir e juntar de volta'],
      ['banco', '🗄 Banco de dados', 'Ver tabelas, criar, acrescentar campo · 🔗 Ligar o projeto ao banco'],
      ['cofre', '🔐 Cofre', 'As suas chaves e configurações'],
      ['ferramentas', '🧰 Todas as ferramentas', 'Divisor, juntador, leitor, restaurador de backup, conversor…'],
      ['termux', PC ? '💻 Terminal do computador' : '📱 Termux', 'O terminal de verdade'],
    ]],
    ['Sem terminal — funciona em qualquer lugar', [
      ['destravar', '🔓 Destravar e sem cache', 'Tira a trava que prende o rolar e o cache que enche o celular'],
      ['montar', '🧩 Montar (HTML → JS)', 'As ferramentas HTML soltas viram .js que abrem em qualquer lugar (fim da tela branca)'],
      ['juntar', '🔗 Juntar num HTML', 'index + css + js viram 1 arquivo só (…-UNICO.html)'],
      ['dividir', '✂️ Dividir HTML grande', 'HTML grande vira index + css/ + js/ — para mandar à IA só a parte que precisa'],
      ['simular', '📱 Simular no celular', 'Ver o app como no celular, com zoom e chiclete conferidos'],
      ['tocar', '🎯 Tocar e mudar', 'Toque em cima do que quer mudar (cor, tamanho, texto)'],
      ['consertar', '🏗️ Consertar / Preparar', 'Analisa, tira a Replit e cria o que falta'],
      ['cacabug', '🔬 Caça-Bug', 'Procurar erros no projeto'],
      ['backup', '💾 Backup (zip)', 'Guardar o projeto inteiro num zip'],
      ['github', '🐙 Mandar / trazer do GitHub', 'Repositório: enviar e trazer de volta'],
    ]],
    ['Com o terminal (' + (PC ? 'do computador' : 'Termux') + ')', [
      ['servir', '🌐 Abrir como site', 'Abre o app montado do jeito do Replit (sem tela branca)'],
      ['forcar', '🚀 Forçar abrir (com servidor)', 'Projeto com package.json: instala, liga e mostra'],
    ].concat(PC ? [] : [['faxina', '🗂 Faxina do celular', 'Mostra o que ocupa espaço e acha repetidos. Não apaga nada sozinho']])],
  ];
  function build(el) {
    el.innerHTML = '<p class="muted small" style="margin:0 0 8px">Projeto: <b id="tudo-proj">' + E(fs().project ? fs().project.name : '— nenhum —') + '</b>. Toque e já faz. Tudo que muda arquivo dá para desfazer em 📸 Voltar.</p>' +
      BOT.map(([tit, l]) => '<h3 style="font-size:.95rem;margin:10px 0 6px">' + E(tit) + '</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px">' +
        l.map(([k, rot, dica]) => '<button class="btn" data-tudo="' + k + '" title="' + E(dica) + '" style="min-height:52px;text-align:left;white-space:normal">' + rot + '<br><small class="muted">' + E(dica) + '</small></button>').join('') + '</div>').join('') +
      '<h3 style="font-size:.95rem;margin:10px 0 6px">⭐ Suas ferramentas <small class="muted">(📦 lá dentro manda o projeto)</small></h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px">' +
        ((window.SK_SUAS_LISTA || []).map((t) => '<button class="btn" data-sua="' + t.id + '" style="min-height:52px;text-align:left;white-space:normal">' + t.icone + ' ' + E(t.nome) + '<br><small class="muted">' + E(t.dica) + '</small></button>').join('')) + '</div>' +
      '<div id="tudo-res" class="small" style="margin-top:10px;white-space:pre-wrap"></div>';
    el.addEventListener('click', async (e) => {
      const sua = e.target.closest('[data-sua]'); if (sua && SK.suas) return SK.suas.abrir(sua.dataset.sua);
      const b = e.target.closest('[data-tudo]'); if (!b) return;
      const res = el.querySelector('#tudo-res'); b.disabled = true; res.textContent = '⏳ ' + b.textContent.split('\n')[0] + '…';
      try { if (['destravar', 'juntar', 'dividir', 'montar'].includes(b.dataset.tudo) && SK.checkpoints && SK.checkpoints.auto) { try { await SK.checkpoints.auto('antes de ' + b.dataset.tudo); } catch (er) {} }
        const m = await ACOES[b.dataset.tudo](); res.textContent = m || '✅ Aberto.'; if (m) SK.toast(m, 'ok'); }
      catch (er) { res.textContent = '⚠ ' + er.message; SK.toast('⚠ ' + er.message, 'error'); }
      finally { b.disabled = false; }
    });
  }
  const nomeProj = () => { const x = document.getElementById('tudo-proj'); if (x) x.textContent = fs().project ? fs().project.name : '— nenhum —'; };
  SK.on && SK.on('project-open', nomeProj); setInterval(nomeProj, 3000);
  SK.tudo = { build, destravar, juntar, dividir, destravarHtml };
})(window.SK);
