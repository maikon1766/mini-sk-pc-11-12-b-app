/* =========================================================================
   Mini SK — 98i-oficina.js · ⚖️ OFICINA (11/12-B)
   Tudo num lugar, DENTRO do Mini SK (sem janelinha):
   ⚖️ Processo  — PDF → peças em ordem, limpeza com filtros que têm nome,
                  frases para tirar, ficar só com…, trecho decisivo, busca.
                  ➕ Pôr no projeto · 🤖 Mandar para a IA do Mini SK.
   🐍 Receitas  — roda no TERMINAL de verdade (Termux / PC) ou aqui no navegador.
                  Entrada: o projeto aberto ou um arquivo. Resultado volta para o projeto.
   🧰 Tudo      — Faxina, Mapeador, Dissecador, Destravador, Tocar e mudar, TSX,
                  GitHub, IA, Terminal, Raio-X, Juntador Plus, Monta Projeto…
   🤖 IA olha   — manda TODOS os arquivos do projeto para a IA ver o que funciona.
   ========================================================================= */
(function (SK) {
  'use strict';
  const E = SK.esc;
  const PY = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  let wrap = null, aba = 'processo', paginas = [], res = null, nomeProc = '', worker = null;
  const FILTROS = [['rodape', '🧾 Rodapé do sistema (Num. … Pág., nº do documento, evento)'], ['assinatura', '✍️ Assinatura eletrônica e autenticidade'], ['links', '🔗 Linhas que são só link'], ['paginas', '🔢 Números de página soltos'], ['repetidos', '📑 Cabeçalho repetido em muitas páginas'], ['juntar', '🧵 Juntar linhas quebradas no meio da frase']];

  function abrir(qual) {
    if (qual) aba = qual;
    if (wrap) { wrap.remove(); wrap = null; }
    wrap = document.createElement('div'); wrap.className = 'modal-wrap'; wrap.style.padding = '0';
    wrap.innerHTML = '<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg)">' +
      '<div class="panel-head" style="display:flex;align-items:center;gap:6px;padding:6px 10px;flex-wrap:wrap"><b style="flex:1;min-width:120px">⚖️ Oficina</b><button class="icon-btn" data-x="1" aria-label="Fechar">✕</button></div>' +
      '<div style="display:flex;gap:6px;padding:6px 10px;border-bottom:1px solid var(--line,#333);flex-wrap:wrap">' +
      [['processo', '⚖️ Processo'], ['receitas', '🐍 Receitas'], ['tudo', '🧰 Tudo'], ['ia', '🤖 IA olha o projeto']].map(([k, n]) => '<button class="btn' + (k === aba ? ' primary' : '') + '" data-aba="' + k + '">' + n + '</button>').join('') + '</div>' +
      '<div id="of-corpo" style="flex:1;min-height:0;overflow:auto;padding:10px 12px 40px"></div></div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-x],[data-aba]'); if (!b) return;
      if (b.dataset.x) { wrap.remove(); wrap = null; return; }
      abrir(b.dataset.aba);
    });
    ({ processo: telaProcesso, receitas: telaReceitas, tudo: telaTudo, ia: telaIA })[aba](wrap.querySelector('#of-corpo'));
  }
  const fechar = () => { if (wrap) { wrap.remove(); wrap = null; } };
  const card = (h) => '<div class="card" style="border:1px solid var(--line,#333);border-radius:10px;padding:10px;margin:8px 0">' + h + '</div>';
  const precisaProjeto = () => { if (!SK.fs.project) { SK.toast('Abra (ou crie) um projeto primeiro — 🗂 Projetos.', 'warn'); return false; } return true; };

  // ───────────── ⚖️ PROCESSO ─────────────
  function telaProcesso(el) {
    const f = SK.pref.get('of:filtros', {});
    el.innerHTML = card('<b>⚖️ Organizar processo</b><p class="small muted">PDF (um ou vários), Word, .txt — ou cole o texto. Fica só no aparelho.</p>' +
      '<input type="file" id="of-ent" multiple accept=".pdf,.docx,.txt,.md,.html" hidden><button class="btn primary" id="of-esc" style="width:100%">📂 Escolher o processo</button>' +
      '<details style="margin-top:6px"><summary class="small muted">✍️ ou colar o texto</summary><textarea id="of-txt" style="width:100%;min-height:100px"></textarea><button class="btn" id="of-usar">Usar o texto colado</button></details><p class="small" id="of-st"></p>') +
      card('<b>🧹 Limpeza (desligue o que não quiser)</b>' + FILTROS.map(([k, n]) => '<label style="display:flex;gap:8px;padding:3px 0;font-size:14px"><input type="checkbox" data-f="' + k + '"' + (f[k] === false ? '' : ' checked') + '>' + n + '</label>').join('') +
        '<b style="display:block;margin-top:8px">✂️ Minhas frases para tirar</b><p class="small muted">Uma por linha — tira só a frase, nunca a linha inteira.</p><textarea id="of-frases" style="width:100%;min-height:60px">' + E((f.frases || []).join('\n')) + '</textarea><button class="btn" id="of-rodar" style="width:100%">⚙️ Organizar de novo</button>') +
      '<div id="of-res"></div>';
    const st = (h) => { const s = el.querySelector('#of-st'); if (s) s.innerHTML = h; };
    el.querySelector('#of-esc').onclick = () => el.querySelector('#of-ent').click();
    el.querySelector('#of-ent').onchange = async (e) => {
      const fs = [...e.target.files]; if (!fs.length) return; e.target.value = ''; nomeProc = fs[0].name.replace(/\.\w+$/, ''); st('⏳ Lendo…');
      try { paginas = await OF.lerArquivos(fs, st); st('✅ ' + paginas.length + ' página(s).'); organizar(el); } catch (x) { st('❌ ' + E(x.message)); }
    };
    el.querySelector('#of-usar').onclick = () => { const t = el.querySelector('#of-txt').value; if (!t.trim()) return; nomeProc = 'texto-colado'; paginas = [{ arq: 'texto', n: 1, texto: t }]; organizar(el); };
    el.querySelector('#of-rodar').onclick = () => organizar(el);
    el.addEventListener('change', (e) => { if (e.target.dataset.f && paginas.length) organizar(el); });
    if (res) pintarRes(el);
  }
  function organizar(el) {
    if (!paginas.length) return;
    const f = {}; el.querySelectorAll('[data-f]').forEach((c) => (f[c.dataset.f] = c.checked));
    f.frases = el.querySelector('#of-frases').value.split('\n').map((x) => x.trim()).filter(Boolean); SK.pref.set('of:filtros', f);
    res = OF.processo.organizar(paginas, f); pintarRes(el);
  }
  function pintarRes(el) {
    const r = res, fd = OF.processo.fd, tipos = [...new Set(r.pecas.map((p) => p.tipo))], so = SK.pref.get('of:so', null);
    const R = el.querySelector('#of-res');
    R.innerHTML = card('<b>📂 ' + E(r.cnj ? 'Processo ' + r.cnj : nomeProc) + '</b><p class="small muted">' + r.pecas.length + ' peça(s) · ' + r.paginas + ' página(s) · tirei ' + r.saiu.length + ' linha(s) de sistema</p>' +
      (r.semTexto.length ? '<p class="small" style="color:#d97706">⚠️ ' + r.semTexto.length + ' página(s) escaneadas (sem texto).</p>' : '') +
      '<b>🎯 Ficar só com…</b><div id="of-tipos" style="display:flex;flex-wrap:wrap;gap:4px 12px;margin:4px 0">' + tipos.map((t) => '<label style="font-size:14px"><input type="checkbox" data-t="' + E(t) + '"' + (!so || so.includes(t) ? ' checked' : '') + '> ' + E(t) + '</label>').join('') + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn primary" data-o="ia">🤖 Mandar para a IA</button><button class="btn" data-o="proj">➕ Pôr no projeto</button><button class="btn" data-o="md">⬇ PARA-IA.md</button><button class="btn" data-o="txt">⬇ Texto limpo</button><button class="btn" data-o="html">⬇ Página com busca</button><button class="btn" data-o="cp">📋 Copiar</button></div>' +
      '<details><summary class="small muted">🗑 O que saiu (' + r.saiu.length + ')</summary><pre style="white-space:pre-wrap;font-size:12px;max-height:40vh;overflow:auto">' + E(r.saiu.join('\n')) + '</pre></details>') +
      card('<input type="search" id="of-busca" placeholder="🔍 Procurar no processo" style="width:100%">') +
      '<div id="of-pecas">' + r.pecas.map((p, i) => '<details data-tipo="' + E(p.tipo) + '" style="border:1px solid var(--line,#333);border-radius:10px;margin:6px 0;padding:8px"><summary><b>' + fd(p.data) + '</b> · ' + E(p.tipo) + ' <span class="small muted">' + E(p.onde) + '</span></summary>' +
        (p.trecho ? '<div style="border-left:3px solid #22c55e;padding:6px 8px;margin:6px 0;white-space:pre-wrap;font-size:14px"><b>Trecho decisivo (copiado):</b>\n' + E(p.trecho) + '</div>' : '') + '<pre style="white-space:pre-wrap;font-size:13px;max-height:50vh;overflow:auto">' + E(p.texto) + '</pre></details>').join('') + '</div>';
    const escolhidos = () => { const t = [...R.querySelectorAll('[data-t]')].filter((c) => c.checked).map((c) => c.dataset.t); return t.length === tipos.length ? null : t; };
    const aplicar = () => { const t = escolhidos(); SK.pref.set('of:so', t); R.querySelectorAll('#of-pecas details').forEach((d) => (d.hidden = !!t && !t.includes(d.dataset.tipo))); };
    R.querySelector('#of-tipos').onchange = aplicar; aplicar();
    R.onclick = (e) => {
      const b = e.target.closest('[data-o]'); if (!b) return; const t = escolhidos(), nm = nomeProc || 'processo';
      const md = () => OF.processo.paraIA(r, nm, t);
      if (b.dataset.o === 'ia') { fechar(); SK.ferramentas.mandarParaIA('Processo ' + (r.cnj || nm) + ' (índice e trechos copiados)', md() + '\n\nResuma este processo em português simples, citando a página entre colchetes em cada ponto. Use SÓ o que está acima — não invente nada.'); }
      if (b.dataset.o === 'proj') { if (!precisaProjeto()) return; SK.fs.write('processo/' + nm + '-PARA-IA.md', md()); SK.fs.write('processo/' + nm + '-TEXTO-LIMPO.txt', OF.processo.textoLimpo(r, t)); SK.fs.write('processo/' + nm + '-ORGANIZADO.html', OF.processo.paginaHtml(r, nm, t)); SK.toast('➕ 3 arquivos na pasta processo/ do projeto.', 'ok'); }
      if (b.dataset.o === 'md') SK.download(nm + '-PARA-IA.md', md());
      if (b.dataset.o === 'txt') SK.download(nm + '-TEXTO-LIMPO.txt', OF.processo.textoLimpo(r, t));
      if (b.dataset.o === 'html') SK.download(nm + '-ORGANIZADO.html', OF.processo.paginaHtml(r, nm, t), 'text/html');
      if (b.dataset.o === 'cp') SK.copy(md());
    };
    let tb = 0; R.querySelector('#of-busca').oninput = (e) => { clearTimeout(tb); tb = setTimeout(() => { const v = e.target.value.toLowerCase(); R.querySelectorAll('#of-pecas details').forEach((d) => { const ok = !v || d.textContent.toLowerCase().includes(v); d.style.display = ok ? '' : 'none'; if (v && ok) d.open = true; }); }, 250); };
  }

  // ───────────── 🐍 RECEITAS ─────────────
  const terminalLigado = () => !!(SK.termux && (SK.termux.ligado || window.miniskPC));
  function telaReceitas(el) {
    const L = window.SK_RECEITAS_PRONTAS || [];
    el.innerHTML = card('<b>🐍 Receitas (sem IA)</b><p class="small muted">' + (terminalLigado() ? '✅ Terminal ligado: ▶ roda no terminal de verdade (' + (window.miniskPC ? 'PC' : 'Termux') + '). O resultado vai para a pasta <b>saida/</b> do projeto.' : '⌨️ Terminal desligado: as 📱💻 rodam aqui no navegador. Para usar o terminal: ligue o Termux (ou use o Mini SK do PC).') + '</p>' +
      '<label class="small"><input type="radio" name="of-ent" value="projeto" checked> Usar o <b>projeto aberto</b> como entrada</label><br><label class="small"><input type="radio" name="of-ent" value="arquivo"> Escolher um <b>arquivo</b> (PDF, .zip…)</label>') +
      L.map((r, i) => card('<b>' + E(r.nome) + '</b> <span class="small muted">' + (r.onde === 'ambos' ? '📱💻' : '💻 só terminal') + '</span><p class="small muted">' + E(r.desc) + '</p><div style="display:flex;flex-wrap:wrap;gap:6px">' +
        (terminalLigado() ? '<button class="btn primary" data-t="' + i + '">⌨️ Rodar no terminal</button>' : '') + (r.onde === 'ambos' ? '<button class="btn' + (terminalLigado() ? '' : ' primary') + '" data-n="' + i + '">▶ Rodar aqui</button>' : '') +
        '<button class="btn" data-d="' + i + '">⬇ .py</button></div>')).join('') +
      '<div id="of-saida-cx" hidden>' + card('<div style="display:flex;gap:6px;align-items:center"><b id="of-rtit" style="flex:1"></b><button class="btn" id="of-parar">⛔ Parar</button></div><pre id="of-saida" style="background:#0b0f14;color:#cfe3cf;padding:8px;border-radius:8px;font-size:12px;white-space:pre-wrap;max-height:45vh;overflow:auto"></pre><div id="of-rres" style="display:flex;flex-wrap:wrap;gap:6px"></div>') + '</div>';
    el.onclick = async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const entrada = (el.querySelector('input[name=of-ent]:checked') || {}).value;
      if (b.dataset.d) { const r = L[+b.dataset.d]; SK.download(r.id.slice(3) + '.py', r.code); }
      if (b.dataset.t) noTerminal(L[+b.dataset.t], entrada).catch((x) => SK.toast('⌨️ ' + x.message, 'warn'));
      if (b.dataset.n) { const r = L[+b.dataset.n]; if (entrada === 'projeto') { if (!precisaProjeto()) return; aqui(el, r, [{ name: (SK.fs.project.name || 'projeto') + '.zip', u8: await zipDoProjeto() }]); } else escolherArquivos(r.aceita, (arqs) => aqui(el, r, arqs)); }
      if (b.id === 'of-parar') { if (worker) { worker.terminate(); worker = null; out(el, '\n⛔ Parado.\n'); } }
    };
  }
  async function zipDoProjeto() {
    const ent = []; for (const p of SK.fs.list()) { const r = SK.fs.get(p); if (!r) continue; ent.push({ name: p, data: r.b64 != null ? SK.fs.fromBase64(r.b64) : new TextEncoder().encode(r.text || '') }); }
    const z = await SK.zip.write(ent); return z instanceof Uint8Array ? z : new Uint8Array(await (z.arrayBuffer ? z.arrayBuffer() : z));
  }
  function escolherArquivos(aceita, cb) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; if (aceita) inp.accept = aceita;
    inp.onchange = async () => { const a = []; for (const f of inp.files) a.push({ name: f.name, u8: new Uint8Array(await f.arrayBuffer()) }); if (a.length) cb(a); };
    inp.click();
  }
  async function noTerminal(r, entrada) {
    if (!precisaProjeto()) return;
    const k = r.id.slice(3);
    SK.fs.write('receitas/_rodar.py', window.SK_RECEITA_RODAR, { silent: true }); SK.fs.write('receitas/' + k + '.py', r.code, { silent: true });
    let args = '';
    if (entrada === 'arquivo') {
      const arqs = await new Promise((ok) => escolherArquivos(r.aceita, ok));
      arqs.forEach((a) => SK.fs.writeRecord('entrada/' + a.name, SK.fs.recordFromBytes('entrada/' + a.name, a.u8)));
      args = 'arquivo ' + arqs.map((a) => JSON.stringify('entrada/' + a.name)).join(' ');
    } else args = 'projeto';
    SK.toast('⏳ Mandando o projeto para o terminal…');
    await SK.termux.mandarProjeto();
    const cmd = 'python receitas/_rodar.py ' + k + ' ' + args;
    SK.termux.mandar(window.miniskPC ? cmd + ' || py receitas/_rodar.py ' + k + ' ' + args : cmd);
    fechar();
    SK.toast('⌨️ Rodando no terminal. Quando aparecer "Pronto", abra ⚖️ Oficina → 🐍 e toque ⬆ Trazer — ou use o ⬇ do Termux.', 'ok');
    setTimeout(() => { const b = document.createElement('button'); b.className = 'btn primary'; b.textContent = '⬆ Trazer o resultado (saida/)'; b.style.cssText = 'position:fixed;right:12px;bottom:76px;z-index:60'; b.onclick = async () => { try { await SK.termux.trazer(); SK.toast('⬆ Resultado trazido para o projeto (pasta saida/).', 'ok'); b.remove(); } catch (x) { SK.toast(x.message, 'warn'); } }; document.body.appendChild(b); setTimeout(() => b.remove(), 600000); }, 1500);
  }
  function out(el, t) { const p = el.querySelector('#of-saida'); if (!p) return; p.textContent += t; p.scrollTop = p.scrollHeight; }
  function aqui(el, r, arqs) {
    if (worker) { worker.terminate(); worker = null; }
    el.querySelector('#of-saida-cx').hidden = false; el.querySelector('#of-rtit').textContent = r.nome; el.querySelector('#of-saida').textContent = ''; el.querySelector('#of-rres').innerHTML = '';
    el.querySelector('#of-saida-cx').scrollIntoView({ behavior: 'smooth' });
    out(el, '📂 ' + arqs.map((a) => a.name).join(', ') + '\n⏳ Preparando o Python (a 1ª vez baixa uns 10 MB)…\n');
    const src = 'importScripts("' + PY + 'pyodide.js");onmessage=async(e)=>{const {code,arqs}=e.data;try{const py=await loadPyodide({indexURL:"' + PY + '"});py.setStdout({batched:(s)=>postMessage({o:s+"\\n"})});py.setStderr({batched:(s)=>postMessage({o:s+"\\n"})});' +
      'const D="/home/pyodide/Downloads";py.FS.mkdirTree(D);const nomes=[];for(const a of arqs){py.FS.writeFile(D+"/"+a.name,a.u8);nomes.push(D+"/"+a.name);}py.globals.set("_sk_esc",JSON.stringify(nomes));' +
      'await py.runPythonAsync("import os\\nos.environ[\\"HOME\\"]=\\"/home/pyodide\\"\\nos.chdir(\\"/home/pyodide\\")\\nos.environ[\\"SK_ESCOLHIDOS\\"]=_sk_esc");' +
      'if(/pypdf/.test(code)){postMessage({o:"⏳ Instalando o leitor de PDF (só da 1ª vez)…\\n"});await py.loadPackage("micropip");await py.runPythonAsync("import micropip\\nawait micropip.install(\\"pypdf\\")");}' +
      'let erro=null;try{await py.runPythonAsync(code);}catch(x){const m=String(x&&x.message||x);if(!/SystemExit/.test(m))erro=m;}' +
      'const saida=[];const andar=(d)=>{for(const n of py.FS.readdir(d)){if(n==="."||n==="..")continue;const c=d+"/"+n;if(py.FS.isDir(py.FS.stat(c).mode))andar(c);else if(!nomes.includes(c))saida.push({name:c.slice(D.length+1),u8:py.FS.readFile(c)});}};try{andar(D);}catch(x){}' +
      'postMessage({fim:1,erro,saida});}catch(x){postMessage({o:"\\n❌ "+String(x&&x.message||x)+"\\n",fim:1});}};';
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    try { worker = new Worker(url); } catch (x) { out(el, '❌ Este navegador não deixou rodar Python aqui.\n'); return; }
    worker.onmessage = (e) => {
      const d = e.data; if (d.o) out(el, d.o);
      if (!d.fim) return;
      if (d.erro) out(el, '\n❌ ' + d.erro.split('\n').slice(-3).join('\n') + '\n');
      out(el, d.erro ? '\n(parou com erro — mande a caixa para a 🤖 IA)\n' : '\n✅ Terminou.\n'); worker = null;
      const R = el.querySelector('#of-rres'), S = d.saida || [];
      if (S.length) {
        const bp = document.createElement('button'); bp.className = 'btn primary'; bp.textContent = '➕ Pôr no projeto (saida/)';
        bp.onclick = () => { if (!precisaProjeto()) return; S.forEach((a) => SK.fs.writeRecord('saida/' + a.name, SK.fs.recordFromBytes('saida/' + a.name, a.u8))); SK.toast('➕ ' + S.length + ' arquivo(s) na pasta saida/.', 'ok'); };
        R.appendChild(bp);
      }
      S.slice(0, 30).forEach((a) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = '⬇ ' + a.name.split('/').pop(); b.onclick = () => SK.download(a.name.split('/').pop(), new Blob([a.u8])); R.appendChild(b); });
      const bi = document.createElement('button'); bi.className = 'btn'; bi.textContent = '🤖 Mandar a saída para a IA'; bi.onclick = () => { fechar(); SK.ferramentas.mandarParaIA('Saída da receita ' + r.nome, el.querySelector('#of-saida').textContent.slice(-8000)); }; R.appendChild(bi);
    };
    worker.onerror = (e) => out(el, '\n❌ ' + (e.message || 'Não consegui carregar o Python (sem internet?)') + '\n');
    worker.postMessage({ code: r.code, arqs });
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  // ───────────── 🧰 TUDO NUM LUGAR ─────────────
  const lado = (k) => () => { fechar(); SK.app.openSide(k); };
  const nuvem = (id, nome) => () => { fechar(); SK.ferramentas.abrirUma(id, nome); };
  const TUDO = [
    ['Código e projeto', [
      ['🧹', 'Faxina (lixo, segredos, histórico)', lado('fx')], ['🗺', 'Mapeador de Projeto', () => { fechar(); SK.ferramentas.abrirNova('mapa'); }], ['🔬', 'Dissecador de Código', () => { fechar(); SK.ferramentas.abrirNova('dis'); }],
      ['🔓', 'Destravador de HTML', nuvem('destravar-html', '🔓 Destravar HTML')], ['🎯', 'Tocar e mudar (cor, lugar, texto)', () => { fechar(); SK.tocarMudar.abrir(); }], ['🫧', 'Sem Chiclete', nuvem('sem-chiclete', '🫧 Sem Chiclete')],
      ['🧭', 'Mapa de Rotas (tela × servidor × manual)', lado('ro')], ['🧬', 'Raio-X do projeto', lado('rx')], ['🔬', 'Caça-Bug', lado('bug')], ['🧩', 'Modularizar', lado('mz')]]],
    ['Converter e juntar', [
      ['⚛️', 'TSX → HTML (telas da Replit + rotas do manual)', nuvem('tsx-para-html', '⚛️ TSX → HTML')], ['▶️', 'Prévia (abre .html/.tsx do projeto)', () => { fechar(); SK.preview.refresh && SK.preview.refresh(); SK.toast('👁 Abra o arquivo .html ou .tsx na árvore — a prévia mostra.'); }],
      ['🔧', 'Juntador Plus', nuvem('juntador-plus', '🔧 Juntador Plus')], ['🧩', 'Monta Projeto (resposta da IA → arquivos)', nuvem('monta-projeto', '🧩 Monta Projeto')], ['🗂', 'Raio-X da Pasta (zip gigante)', nuvem('raio-x-pasta', '🗂 Raio-X da Pasta')]]],
    ['Ligações', [
      ['🤖', 'IA do Mini SK', lado('ai')], ['🐙', 'GitHub', lado('gh')], ['⌨️', 'Terminal', () => { fechar(); SK.app.openSide(SK.termux ? 'termux' : 'term'); }], ['⚡', 'Node de verdade (WebContainer)', lado('node')], ['🚀', 'Publicar', lado('pub')], ['📦', 'APK', lado('apk')]]]];
  function telaTudo(el) {
    el.innerHTML = TUDO.map(([g, l]) => card('<b>' + E(g) + '</b><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px;margin-top:6px">' + l.map((x, i) => '<button class="btn" data-g="' + E(g) + '" data-i="' + i + '" style="text-align:left;white-space:normal;height:auto;padding:10px">' + x[0] + ' ' + E(x[1]) + '</button>').join('') + '</div>')).join('');
    el.onclick = (e) => { const b = e.target.closest('[data-g]'); if (!b) return; const g = TUDO.find((x) => x[0] === b.dataset.g); try { g[1][+b.dataset.i][2](); } catch (x) { SK.toast('Não abriu: ' + x.message, 'warn'); } };
  }

  // ───────────── 🤖 A IA OLHA O PROJETO INTEIRO ─────────────
  function montarPacote(limite) {
    const ls = SK.fs.list().filter((p) => !/(^|\/)(node_modules|\.git|dist|build|\.cache)\//.test(p));
    let txt = 'ÁRVORE DO PROJETO (' + ls.length + ' arquivos):\n' + ls.join('\n') + '\n\n', cortados = 0;
    for (const p of ls) {
      const r = SK.fs.get(p); if (!r || r.text == null || /\.(lock|map|min\.js)$|package-lock/.test(p)) continue;
      const bloco = '=== ' + p + ' ===\n' + (r.text.length > 6000 ? r.text.slice(0, 6000) + '\n…(cortado: ' + r.text.length + ' caracteres no total)' : r.text) + '\n\n';
      if (txt.length + bloco.length > limite) { cortados++; continue; }
      txt += bloco;
    }
    return { txt, cortados, n: ls.length };
  }
  function telaIA(el) {
    if (!SK.fs.project) { el.innerHTML = card('Abra um projeto primeiro (🗂 Projetos).'); return; }
    const lim = SK.pref.get('of:lim', 60000);
    el.innerHTML = card('<b>🤖 A IA olha TODOS os arquivos do projeto</b><p class="small muted">Junta a árvore e o conteúdo de cada arquivo (pula node_modules, dist, .git) e manda para a 🤖 IA do Mini SK com o pedido abaixo. Você confere e toca Enviar.</p>' +
      '<label class="small">Tamanho máximo a mandar: <select id="of-lim">' + [[30000, 'pequeno (~30 mil letras, gasta pouco)'], [60000, 'médio (~60 mil)'], [120000, 'grande (~120 mil, gasta mais)']].map(([v, n]) => '<option value="' + v + '"' + (v === lim ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label>' +
      '<textarea id="of-ped" style="width:100%;min-height:110px;margin-top:6px">Olhe todos os arquivos deste projeto e me diga, em português simples:\n1) O que FUNCIONA (o que já está pronto).\n2) O que está QUEBRADO — arquivo e linha, e por quê.\n3) O que FALTA para funcionar (arquivo chamado que não existe, rota sem servidor, chave…).\n4) O passo mais simples para eu testar agora.\nNão invente nada que não esteja nos arquivos.</textarea>' +
      '<p class="small muted" id="of-tam"></p><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn primary" id="of-mandar">🤖 Mandar para a IA</button><button class="btn" id="of-cp">📋 Copiar tudo</button><button class="btn" id="of-baixar">⬇ Baixar (.txt)</button></div>');
    const conta = () => { const p = montarPacote(+el.querySelector('#of-lim').value); el.querySelector('#of-tam').textContent = p.n + ' arquivo(s) · ' + p.txt.length.toLocaleString() + ' letras' + (p.cortados ? ' · ' + p.cortados + ' arquivo(s) ficaram de fora (passou do tamanho)' : ''); return p; };
    conta();
    el.querySelector('#of-lim').onchange = (e) => { SK.pref.set('of:lim', +e.target.value); conta(); };
    el.querySelector('#of-mandar').onclick = () => { const p = conta(); fechar(); SK.ferramentas.mandarParaIA('Projeto ' + (SK.fs.project.name || '') + ' inteiro', p.txt + '\n\n' + el.querySelector('#of-ped').value); };
    el.querySelector('#of-cp').onclick = () => SK.copy(conta().txt + '\n\n' + el.querySelector('#of-ped').value);
    el.querySelector('#of-baixar').onclick = () => SK.download((SK.fs.project.name || 'projeto') + '-para-ia.txt', conta().txt + '\n\n' + el.querySelector('#of-ped').value);
  }

  SK.oficina = { abrir, fechar };
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.getElementById('btn-ferr') || document.getElementById('btn-banco'); if (!b || document.getElementById('btn-oficina')) return;
    const n = document.createElement('button'); n.className = 'icon-btn'; n.id = 'btn-oficina'; n.textContent = '⚖️'; n.title = 'Oficina: processo, receitas, tudo num lugar, IA olha o projeto'; n.setAttribute('aria-label', 'Oficina'); n.onclick = () => abrir(); b.before(n);
  });
  window.addEventListener('voltar-celular', (e) => { if (wrap) { fechar(); e.preventDefault(); e.stopImmediatePropagation(); } }, true);
})(window.SK);
