/* =========================================================================
   Mini SK — 86i-node-rodar.js · ⚡ Node: RODAR COM UM TOQUE + PROCURAR BIBLIOTECA (05/12)
   Fica no topo do painel ⚡ Node (peça separada: se der problema, o Node continua igual).
   🚀 Rodar tudo: liga o lacre (se faltar — a página recarrega e CONTINUA sozinha),
      liga o Node, instala o que precisa e roda o comando certo do projeto
      (npm run dev / start / … ; sem package.json → um servidor simples do HTML).
   ⚡ Botões dos comandos de sempre: instalar, rodar, construir, parar.
   🔎 Procurar biblioteca (npm): escreve o nome → lista → ➕ Instalar (no Node)
      ou 📝 Pôr no package.json (vale também no PC e no GitHub).
   ========================================================================= */
(function (SK) {
  'use strict';
  const E = SK.esc;
  const CONTINUAR = 'minisk:node-rodar-depois';

  function pacote() { try { return JSON.parse(SK.fs.read('package.json') || ''); } catch (e) { return null; } }
  /** Qual comando roda este projeto */
  function comando() {
    const p = pacote();
    if (!p) {
      if (SK.fs.exists('index.html')) return { cmd: 'npx --yes http-server -p 8080 -c-1 .', porque: 'projeto HTML (sem package.json): ligo um servidor simples' };
      const js = ['server.js', 'index.js', 'app.js', 'main.js'].find((f) => SK.fs.exists(f));
      if (js) return { cmd: 'node ' + js, porque: 'roda o ' + js };
      return null;
    }
    const s = p.scripts || {};
    const nome = ['dev', 'start', 'serve', 'preview'].find((k) => s[k]);
    const instalar = Object.keys(Object.assign({}, p.dependencies, p.devDependencies)).length ? 'npm install && ' : '';
    if (nome) return { cmd: instalar + (nome === 'start' ? 'npm start' : 'npm run ' + nome), porque: 'instala o que falta e roda "' + nome + '" do package.json' };
    const main = p.main && SK.fs.exists(p.main) ? p.main : ['server.js', 'index.js', 'app.js'].find((f) => SK.fs.exists(f));
    if (main) return { cmd: instalar + 'node ' + main, porque: 'instala e roda o ' + main };
    return null;
  }

  async function rodarTudo(msg) {
    if (!SK.fs.project) throw new Error('Abra um projeto primeiro.');
    const c = comando(); if (!c) throw new Error('Não achei como rodar este projeto (sem package.json, sem index.html e sem server.js).');
    if (!window.crossOriginIsolated) {
      const site = /^https?:$/.test(location.protocol);
      if (!site) throw new Error('Para o Node rodar, abra o Mini SK pelo endereço do site (https://…) ou pelo app instalado — não como arquivo solto.');
      try { sessionStorage.setItem(CONTINUAR, '1'); } catch (e) {}
      msg('🔒 Ligando o lacre: a página vai recarregar uma vez e continuar SOZINHA…');
      await SK.node.ligarLacre(true);
      return;
    }
    msg('⏳ Ligando o Node e rodando: ' + c.porque + '…');
    await SK.node.mandar(c.cmd);
    msg('▶ Mandei: ' + c.cmd + ' — quando o servidor subir, aparece 🌐 com 👁 Ver aqui.');
  }

  // ── procurar biblioteca no npm ──
  async function procurar(texto) {
    const r = await fetch('https://registry.npmjs.org/-/v1/search?size=15&text=' + encodeURIComponent(texto));
    if (!r.ok) throw new Error('O npm respondeu ' + r.status);
    const j = await r.json();
    return (j.objects || []).map((o) => ({ nome: o.package.name, versao: o.package.version, desc: o.package.description || '', baixas: (o.downloads && o.downloads.weekly) || 0 }));
  }
  function porNoPackage(nome, versao) {
    let p = pacote();
    if (!p) p = { name: (SK.fs.project.name || 'projeto').toLowerCase().replace(/[^a-z0-9-]+/g, '-'), version: '1.0.0', private: true, scripts: {} };
    p.dependencies = Object.assign({}, p.dependencies, { [nome]: '^' + versao });
    SK.fs.write('package.json', JSON.stringify(p, null, 2) + '\n');
  }

  function atualizar(div) {
    div = div || document.getElementById('nr-sec'); if (!div) return;
    const el = div.querySelector('#nr-msg'); if (!el || el.dataset.fixo) return;
    const c = SK.fs.project ? comando() : null;
    el.innerHTML = c ? 'Vai rodar: <code>' + E(c.cmd) + '</code> — ' + E(c.porque) : SK.fs.project ? 'Não achei como rodar este projeto (sem package.json, index.html ou server.js).' : 'Abra um projeto.';
  }
  SK.on('project-open', () => atualizar());
  SK.on('fs-change', (ev) => { if (!ev || !ev.path || /(^|\/)(package\.json|index\.html|server\.js|index\.js)$/.test(ev.path)) atualizar(); });
  function secao(box) {
    const div = document.createElement('div');
    div.id = 'nr-sec';
    div.style.cssText = 'border:2px solid var(--accent,#3b82f6);border-radius:12px;padding:10px;margin:0 0 10px';
    div.innerHTML =
      '<button class="btn primary" id="nr-tudo" style="width:100%;min-height:52px;font-size:17px">🚀 Rodar tudo (um toque)</button>' +
      '<div class="small muted" id="nr-msg" style="margin:6px 0"></div>' +
      '<div class="row wrap">' +
        '<button class="btn small" data-nr="npm install">📦 Instalar tudo</button>' +
        '<button class="btn small" data-nr="npm run dev">▶ npm run dev</button>' +
        '<button class="btn small" data-nr="npm start">▶ npm start</button>' +
        '<button class="btn small" data-nr="npm run build">🏗 Construir (build)</button>' +
        '<button class="btn small" data-nr="ls">📁 Ver arquivos</button>' +
        '<button class="btn small" data-nr="__parar" title="Para o que está rodando (Ctrl+C)">⏹ Parar</button>' +
        '<button class="btn small" data-nr="clear">🧹 Limpar a tela</button>' +
      '</div>' +
      '<details style="margin-top:8px"><summary><b>🔎 Procurar biblioteca para instalar</b></summary>' +
        '<div class="row" style="margin-top:6px"><input class="inp grow" id="nr-q" placeholder="ex.: axios, pdf, data, gráfico (chart)" autocomplete="off"><button class="btn" id="nr-buscar">🔎</button></div>' +
        '<div class="small muted">As descrições vêm do npm (em inglês). ➕ Instalar = no Node agora · 📝 package.json = fica anotado no projeto (vale no PC e no GitHub).</div>' +
        '<div id="nr-res"></div>' +
      '</details>';
    box.insertBefore(div, box.firstChild);
    const $ = (s) => div.querySelector(s);
    const msg = (t) => { $('#nr-msg').textContent = t; };
    const rodar = async (fn) => { try { await fn(); } catch (e) { msg('⚠ ' + e.message); } };
    atualizar(div);
    $('#nr-tudo').onclick = () => rodar(() => rodarTudo(msg));
    div.querySelectorAll('[data-nr]').forEach((b) => { b.onclick = () => rodar(async () => {
      if (b.dataset.nr === '__parar') { if (!SK.node.ligado) return msg('Nada rodando.'); await SK.node.mandar('\x03'); return msg('⏹ Mandei parar (Ctrl+C).'); }
      if (!window.crossOriginIsolated) throw new Error('Primeiro toque em 🚀 Rodar tudo (ele liga o lacre e o Node).');
      await SK.node.mandar(b.dataset.nr); msg('▶ ' + b.dataset.nr);
    }); });
    const buscar = () => rodar(async () => {
      const q = $('#nr-q').value.trim(); if (!q) return;
      $('#nr-res').innerHTML = '<div class="small muted">⏳ Procurando…</div>';
      const l = await procurar(q);
      $('#nr-res').innerHTML = l.length ? l.map((x, i) => '<div style="border-bottom:1px solid var(--line2,rgba(127,127,127,.3));padding:6px 0"><b>' + E(x.nome) + '</b> <small class="muted">' + E(x.versao) + (x.baixas ? ' · ' + x.baixas.toLocaleString('pt-BR') + ' baixadas/semana' : '') + '</small><div class="small muted">' + E(x.desc.slice(0, 160)) + '</div><div class="row wrap" style="margin-top:4px"><button class="btn small primary" data-ins="' + i + '">➕ Instalar</button><button class="btn small" data-pkg="' + i + '">📝 Pôr no package.json</button><a class="btn small" target="_blank" rel="noopener" href="https://www.npmjs.com/package/' + encodeURIComponent(x.nome) + '">Ver ↗</a></div></div>').join('') : '<div class="small muted">Não achei nada com esse nome.</div>';
      $('#nr-res').querySelectorAll('[data-ins]').forEach((bb) => { bb.onclick = () => rodar(async () => { const x = l[+bb.dataset.ins]; if (!window.crossOriginIsolated) { porNoPackage(x.nome, x.versao); return msg('📝 ' + x.nome + ' anotado no package.json. Toque em 🚀 Rodar tudo para instalar de verdade.'); } await SK.node.mandar('npm install ' + x.nome); msg('➕ Instalando ' + x.nome + '… (depois, ⬇ Trazer do Node para guardar no projeto)'); }); });
      $('#nr-res').querySelectorAll('[data-pkg]').forEach((bb) => { bb.onclick = () => { const x = l[+bb.dataset.pkg]; porNoPackage(x.nome, x.versao); msg('📝 ' + x.nome + ' ^' + x.versao + ' anotado no package.json.'); }; });
    });
    $('#nr-buscar').onclick = buscar;
    $('#nr-q').onkeydown = (e) => { if (e.key === 'Enter') buscar(); };
  }

  function instalar() {
    if (!SK.node || SK.node.__nr) return;
    const orig = SK.node.build;
    SK.node.build = function (container) { const r = orig.apply(this, arguments); try { const v = container.querySelector('#nr-sec'); if (v) v.remove(); secao(container); } catch (e) { console.error(e); } return r; };
    SK.node.__nr = true;
    SK.nodeRodar = { comando, rodarTudo, procurar };
  }
  instalar();
  // voltou do recarregar do lacre: continua sozinho
  window.addEventListener('load', () => {
    let seguir = false; try { seguir = sessionStorage.getItem(CONTINUAR) === '1'; sessionStorage.removeItem(CONTINUAR); } catch (e) {}
    if (!seguir || !window.crossOriginIsolated) return;
    setTimeout(() => { try { SK.app.openSide('node'); const b = document.getElementById('nr-tudo'); if (b) b.click(); } catch (e) {} }, 1500);
  });
})(window.SK);
