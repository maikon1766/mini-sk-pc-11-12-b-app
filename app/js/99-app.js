/* =========================================================================
   Mini SK — 99-app.js
   Junta tudo: barra de cima, gavetas (Arquivos à esquerda; IA, Busca,
   Checkpoints, GitHub e Projetos à direita), atalhos de teclado,
   celular x computador e o primeiro projeto de exemplo.
   ========================================================================= */
(function (SK) {
  'use strict';
  const fs = () => SK.fs;
  const SIDES = {
    ai: { title: '🤖 IA', build: (el) => SK.ai.build(el) },
    search: { title: '🔍 Buscar', build: (el) => SK.search.build(el) },
    term: { title: '⌨️ Terminal', build: (el) => SK.terminal.build(el) },
    links: { title: '🔗 Meus Links', build: (el) => SK.links.build(el) },
    play: { title: '▶️ Playground', build: (el) => SK.playground.build(el) },
    cp: { title: '📸 Checkpoints', build: (el) => SK.checkpoints.build(el) },
    pub: { title: '🚀 Publicar', build: (el) => SK.publicar.build(el) },
    gh: { title: '🐙 GitHub', build: (el) => SK.github.build(el) },
    ft: { title: '✂️ Fatiador — dividir em blocos', build: (el) => SK.fatiador.build(el) },
    api: { title: '🧪 Testar a API do projeto', build: (el) => SK.api.build(el) },
    termux: { title: window.miniskPC ? '💻 Terminal do computador' : '📱 Termux (Linux do celular)', build: (el) => SK.termux.build(el) },
    prep: { title: '🏗️ Preparar o projeto', build: (el) => SK.preparar.build(el) },
    apk: { title: '📦 APK — app Android de verdade', build: (el) => SK.apk.build(el) },
    node: { title: '⚡ Node de verdade (WebContainer)', build: (el) => SK.node.build(el) },
    eas: { title: '☁️ EAS — APK de app Expo pela nuvem do Expo', build: (el) => SK.eas.build(el) },
    bug: { title: '🔬 Caça-Bug', build: (el) => SK.cacabug.build(el) },
    tudo: { title: '🧰 Tudo num lugar', build: (el) => SK.tudo.build(el) },
    cofre: { title: '🔐 Cofre', build: (el) => SK.cofreGH.build(el) },
    mz: { title: '🧩 Modularizar', build: (el) => SK.modularizar.build(el) },
    fx: { title: '🧹 Faxina — lixo, segredos e histórico', build: (el) => SK.faxina.build(el) },
    pcfx: { title: window.miniskPC ? '🖥️ Faxina do computador' : '🖥️ Faxina do celular', build: (el) => SK.faxinaPC.build(el) },
    ro: { title: '🧭 Mapa de Rotas — tela × servidor × manual', build: (el) => SK.rotas.build(el) },
    rx: { title: '🧬 Raio-X do projeto', build: (el) => SK.analise.build(el) },
    inv: { title: '📚 Inventário dos códigos', build: (el) => SK.inventario.build(el) },
    pwa: { title: '📱 PWA — ícones, instalar, Hub', build: (el) => SK.pwa.build(el) },
    cfg: { title: '⚙️ Configuração', build: (el) => SK.config.build(el) },
    imp: { title: '📥 Importar tudo / ✂️ Picotar', build: (el) => SK.importar.build(el) },
    proj: { title: '🗂 Projetos', build: (el) => buildProjects(el) },
  };
  let side = null;
  const mobile = () => window.matchMedia('(max-width: 820px)').matches;

  // ── Gavetas ─────────────────────────────────────────────────────────────────
  function setTree(open) {
    document.body.classList.toggle('tree-open', open);
    if (!mobile()) SK.pref.set('treeOpen', open);
    if (open && mobile()) closeSide();
    SK.$('#btn-tree').classList.toggle('on', open);
  }
  function openSide(name) {
    if (!SIDES[name]) return;
    side = name;
    document.body.classList.add('side-open');
    document.body.dataset.lado = name; // o 💻 terminal no PC abre largo
    SK.$$('#side .side-pane').forEach((p) => (p.hidden = p.dataset.side !== name));
    SK.$('#side-title').textContent = SIDES[name].title;
    SK.$$('[data-open]').forEach((b) => b.classList.toggle('on', b.dataset.open === name));
    if (mobile()) setTree(false);
    SK.pref.set('side', name);
    if (name === 'proj') renderProjects();
    if (name === 'cp') SK.checkpoints.render();
    if (name === 'ft') SK.fatiador.fill();
    if (name === 'bug' && SK.cacabug) SK.cacabug.aoAbrir();
    if (name === 'mz' && SK.modularizar) SK.modularizar.aoAbrir();
    if (name === 'ro' && SK.rotas) SK.rotas.aoAbrir();
    if (name === 'pwa') SK.$('#side [data-side="pwa"] .seg-b.on')?.click();
  }
  function closeSide() {
    side = null;
    document.body.classList.remove('side-open');
    SK.$$('[data-open]').forEach((b) => b.classList.remove('on'));
    SK.pref.set('side', null);
  }
  // ⬅ botão VOLTAR do celular (no APK): fecha a janelinha, o painel ou a árvore, em vez de sair do app
  window.addEventListener('voltar-celular', (e) => {
    const m = document.querySelector('.modal-wrap'); if (m) { const c = m.querySelector('[data-x="no"]'); if (c) { c.click(); e.preventDefault(); return; } }
    if (document.body.classList.contains('side-open')) { closeSide(); e.preventDefault(); return; }
    if (mobile() && document.body.classList.contains('tree-open')) { setTree(false); e.preventDefault(); }
  });
  function toggleSide(name) { side === name && document.body.classList.contains('side-open') ? closeSide() : openSide(name); }

  // ── Projetos ────────────────────────────────────────────────────────────────
  const STARTER = {
    'index.html': '<!doctype html>\n<html lang="pt-BR">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Meu projeto</title>\n  <link rel="stylesheet" href="css/estilo.css">\n</head>\n<body>\n  <main>\n    <h1>Olá! 👋</h1>\n    <p>Edite os arquivos na árvore e veja o resultado aqui embaixo, ao vivo.</p>\n    <button id="btn">Clique aqui</button>\n    <p id="saida"></p>\n  </main>\n  <script src="js/app.js"></script>\n</body>\n</html>\n',
    'css/estilo.css': 'body {\n  font-family: system-ui, sans-serif;\n  background: #f6f7fb;\n  color: #1d2433;\n  margin: 0;\n}\nmain {\n  max-width: 640px;\n  margin: 40px auto;\n  padding: 0 16px;\n}\nbutton {\n  padding: 10px 16px;\n  border: 0;\n  border-radius: 8px;\n  background: #3b6cf6;\n  color: #fff;\n  font-size: 16px;\n}\n',
    'js/app.js': "// Cada módulo cuida de uma coisa só.\nconst btn = document.getElementById('btn');\nconst saida = document.getElementById('saida');\nlet cliques = 0;\n\nbtn.addEventListener('click', () => {\n  cliques++;\n  saida.textContent = 'Você clicou ' + cliques + ' vez(es).';\n  console.log('clique', cliques);\n});\n",
    '.sk/diario.md': '# Diário do projeto\n\nO que é este projeto, o que já funciona e o que falta. A IA lê e atualiza este arquivo para não se perder.\n\n## Objetivo\n- \n\n## Já funciona\n- \n\n## Falta fazer\n- \n',
  };
  function starterFiles() {
    const files = {};
    for (const p in STARTER) files[p] = { text: STARTER[p], enc: 'UTF-8', size: new TextEncoder().encode(STARTER[p]).length };
    return files;
  }

  let projBox;
  // ── Backup de tudo (projetos + links + playground + chaves opcionais) ──────
  const PREFS_CHAVES = ['aiKeys', 'aiActive', 'ghToken', 'ghUser', 'apiBase', 'minhasChaves'];
  function kvTudo() {
    return new Promise((ok, erro) => {
      const r = indexedDB.open('mini-sk');
      r.onerror = () => erro(r.error);
      r.onsuccess = () => {
        const out = {}; const tx = r.result.transaction('kv'); const c = tx.objectStore('kv').openCursor();
        c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } };
        tx.oncomplete = () => ok(out); tx.onerror = () => erro(tx.error);
      };
    });
  }
  async function backupTudo(paraDrive) {
    await fs().saveNow();
    let projetos = await SK.db.all('projects');
    // ☁ Backup leve: o que já está IGUAL no GitHub não precisa ir (volta pela lista 🐙 em 🗂 Projetos)
    const noGH = SK.projGH ? projetos.filter((p) => SK.projGH.situacao(p).tipo === 'igual') : [];
    let ficaramNoGH = [];
    if (noGH.length) {
      const peso = noGH.reduce((n, p) => n + JSON.stringify(p.files || {}).length, 0);
      if (await SK.confirm('☁ ' + noGH.length + ' projeto(s) já estão IGUAIS no GitHub (' + SK.bytes(peso) + ').\n\nDeixar eles de fora do backup? O backup fica bem menor e eles continuam no GitHub (voltam pela lista 🐙 em 🗂 Projetos).', { okText: 'Deixar de fora (leve)', cancelText: 'Levar tudo' })) {
        ficaramNoGH = noGH.map((p) => { const l = (SK.pref.get('ghLink:' + p.name, null) || {}); return { nome: p.name, repo: l.owner && l.repo ? l.owner + '/' + l.repo : '' }; });
        const fora = new Set(noGH.map((p) => p.name));
        projetos = projetos.filter((p) => !fora.has(p.name));
      }
    }
    const kv = await kvTudo().catch(() => ({}));
    const comChaves = await SK.confirm('Levar também as chaves de IA, o token do GitHub e “Minhas chaves” no backup?\n\nSe sim, NÃO mande esse arquivo para ninguém.', { okText: 'Levar as chaves', cancelText: 'Sem as chaves' });
    const prefs = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i); if (!k || k.indexOf('minisk:') !== 0) continue;
      const nome = k.slice('minisk:'.length);
      if (!comChaves && PREFS_CHAVES.includes(nome)) continue;
      prefs[nome] = localStorage.getItem(k);
    }
    const dados = { app: 'mini-sk', versao: 1, data: new Date().toISOString(), comChaves: !!comChaves, projetos, noGitHub: ficaramNoGH, kv, prefs };
    const txt = JSON.stringify(dados);
    const nomeBk = 'mini-sk-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    if (paraDrive) { await SK.compartilhar(nomeBk, txt, 'application/json'); return; }
    SK.download(nomeBk, txt, 'application/json');
    SK.toast('💾 Backup: ' + projetos.length + ' projeto(s)' + (ficaramNoGH.length ? ' (+' + ficaramNoGH.length + ' que ficaram no GitHub)' : '') + ', ' + SK.bytes(txt.length), 'ok');
  }
  // ── Restaurar SEM APAGAR NADA: o que já existe aqui fica; o que é diferente vem como cópia ao lado ──
  const textoDosArquivos = (p) => { const f = p.files || {}; return JSON.stringify(Object.keys(f).sort().map((k) => [k, f[k].text != null ? f[k].text : f[k].b64])); };
  function juntarListas(atual, doBackup) {
    // listas com "id" (Playground, Links…): junta pelo id; o mesmo id com conteúdo diferente vira cópia
    const out = atual.slice(), porId = new Map(atual.filter((x) => x && x.id != null).map((x) => [x.id, x]));
    let novos = 0, copias = 0;
    for (const x of doBackup) {
      if (!x || typeof x !== 'object') continue;
      const igual = porId.get(x.id);
      if (!igual) { if (!out.some((y) => JSON.stringify(y) === JSON.stringify(x))) { out.push(x); novos++; } continue; }
      if (JSON.stringify(igual) === JSON.stringify(x)) continue;
      const assinatura = (y) => { const o = Object.assign({}, y); delete o.id; if (typeof o.title === 'string') o.title = o.title.replace(/ \(do backup\)$/, ''); if (typeof o.nome === 'string') o.nome = o.nome.replace(/ \(do backup\)$/, ''); return JSON.stringify(o); };
      if (out.some((y) => y && assinatura(y) === assinatura(x))) continue; // essa cópia já veio antes
      const c = Object.assign({}, x, { id: SK.uid() });
      if (typeof c.title === 'string') c.title += ' (do backup)'; else if (typeof c.nome === 'string') c.nome += ' (do backup)';
      out.push(c); copias++;
    }
    return { lista: out, novos, copias };
  }
  async function restaurarTudo(file) {
    let d; try { d = JSON.parse(await file.text()); } catch { throw new Error('o arquivo não é um backup (.json) do Mini SK'); }
    if (!d || d.app !== 'mini-sk' || !Array.isArray(d.projetos)) throw new Error('não é um backup do Mini SK');
    await fs().saveNow();
    const atuais = new Map((await SK.db.all('projects')).map((p) => [p.name, p]));
    const dataBk = new Date(d.data || Date.now()).toLocaleDateString('pt-BR').replace(/\//g, '-');
    const plano = { novos: [], iguais: [], copias: [] };
    const conteudos = new Set([...atuais.values()].map(textoDosArquivos)); // já existe igualzinho (com qualquer nome)? pula
    for (const p of d.projetos) {
      const cur = atuais.get(p.name);
      if (conteudos.has(textoDosArquivos(p))) plano.iguais.push(p); else if (!cur) plano.novos.push(p); else plano.copias.push(p);
    }
    const msg = 'Backup de ' + new Date(d.data).toLocaleString('pt-BR') + ' (' + d.projetos.length + ' projeto(s)).\n\n' +
      '➕ ' + plano.novos.length + ' projeto(s) novo(s): entram.\n' +
      '= ' + plano.iguais.length + ' igual(is) ao daqui: pulo.\n' +
      '⚠ ' + plano.copias.length + ' com o mesmo nome, mas DIFERENTE(S): ficam OS DOIS — o daqui não muda e o do backup entra como "NOME (backup ' + dataBk + ')".' +
      (plano.copias.length ? '\n' + plano.copias.slice(0, 8).map((p) => '   • ' + p.name).join('\n') : '') +
      '\n\nPlayground, Links e o resto: junto com o que já tem aqui. Configurações e chaves daqui ficam como estão.\n\nNADA daqui é apagado.';
    if (!(await SK.confirm(msg, { okText: 'Restaurar sem apagar' }))) return;
    for (const p of plano.novos) await SK.db.put('projects', p);
    for (const p of plano.copias) {
      const c = JSON.parse(JSON.stringify(p)); let nome = p.name + ' (backup ' + dataBk + ')', k = 2;
      while (atuais.has(nome)) nome = p.name + ' (backup ' + dataBk + ' ' + k++ + ')';
      c.name = nome; c.updated = Date.now(); atuais.set(nome, c); await SK.db.put('projects', c);
    }
    let kvNovos = 0, kvCopias = 0;
    for (const [k, v] of Object.entries(d.kv || {})) {
      const cur = await SK.db.get('kv', k).catch(() => undefined);
      if (cur === undefined || cur === null) { await SK.db.put('kv', v, k); kvNovos++; continue; }
      if (Array.isArray(cur) && Array.isArray(v)) { const r = juntarListas(cur, v); if (r.novos || r.copias) { await SK.db.put('kv', r.lista, k); kvNovos += r.novos; kvCopias += r.copias; } }
      // o resto (o que está aberto agora, contadores…) fica como está aqui
    }
    for (const [k, v] of Object.entries(d.prefs || {})) { try { if (localStorage.getItem('minisk:' + k) == null) localStorage.setItem('minisk:' + k, v); } catch {} }
    SK.toast('✅ Restaurado sem apagar: ' + plano.novos.length + ' novo(s), ' + plano.copias.length + ' cópia(s) ao lado, ' + plano.iguais.length + ' igual(is) pulado(s)' + (kvNovos + kvCopias ? ' · Playground/Links: +' + (kvNovos + kvCopias) : '') + '. Recarregando…', 'ok');
    setTimeout(() => location.reload(), 1600);
  }

  function buildProjects(el) {
    projBox = el;
    el.innerHTML =
      '<div class="stack">' +
      '<div class="row wrap"><button class="btn primary" id="pj-new">＋ Projeto novo</button><button class="btn" id="pj-blank">＋ Vazio</button><button class="btn" id="pj-zip">🗜 Abrir pacote como projeto (.zip, .tar, .tar.gz…)</button></div>' +
      '<input type="file" id="pj-zip-in" hidden>' +
      '<div id="pj-list" class="pj-list"></div>' +
      '<div id="pj-gh" class="gh-sec"></div>' +
      '<hr><h4>Editor</h4>' +
      '<div class="row wrap"><button class="btn small" id="pj-zoom-out">A−</button><button class="btn small" id="pj-zoom-in">A+</button><button class="btn small" id="pj-wrap">↩ Quebra de linha</button><button class="btn small" id="pj-goto">Ir para linha</button></div>' +
      '<hr><h4>🔗 Ponte com outros apps</h4><p class="muted small">Manda o projeto aberto para o Cirurgião (achar problemas, corrigir) e recebe de volta só o que ele corrigiu.</p>' +
      '<div class="row wrap"><button class="btn small primary" id="pj-cir">🩺 Mandar para o Cirurgião</button><button class="btn small" id="pj-cir-end">Endereço do Cirurgião</button></div>' +
      '<hr><h4>💾 Backup de tudo</h4><p class="muted small">Um arquivo só com <b>todos os projetos</b>, os Links, o Playground e (se quiser) as chaves. Serve para guardar uma cópia e para passar tudo do PWA para o APK, ou de um aparelho para outro.</p>' +
      '<div class="row wrap"><button class="btn small primary" id="pj-bk">⤓ Baixar backup de tudo</button><button class="btn small" id="pj-rs" title="Traz o backup sem apagar nada daqui: o que for diferente entra como cópia ao lado">⤒ Restaurar backup (sem apagar nada)</button></div>' +
      '<h4>📤 Mandar para o Drive</h4><p class="muted small">Abre o "Compartilhar" do celular: escolha <b>Drive</b> (ou WhatsApp, e-mail). Sem cadastro no Google.</p>' +
      '<div class="row wrap"><button class="btn small primary" id="pj-drive-proj">📤 Projeto aberto (.zip)</button><button class="btn small" id="pj-drive-bk">📤 Backup de tudo (.json)</button></div>' +
      '<input type="file" id="pj-rs-in" accept=".json,application/json" hidden>' +
      '<hr><h4>Espaço</h4><p class="muted small" id="pj-space">…</p>' +
      '<p class="muted small">Tudo fica guardado <b>neste navegador</b>, neste aparelho. Para levar para outro lugar: baixe o .zip (⤓ na árvore) ou envie ao GitHub. Limpar os dados do navegador apaga os projetos.</p>' +
      '<hr><h4>Atalhos</h4><p class="muted small">Ctrl+S salvar · Ctrl+B arquivos · Ctrl+Shift+F buscar · Ctrl+J IA · Ctrl+G ir para linha · Ctrl+Enter (na IA) enviar · Alt+P preview maior/menor</p>' +
      '</div>';
    const $ = (s) => SK.$(s, el);
    $('#pj-new').onclick = async () => { const n = await SK.prompt('Nome do projeto novo:', 'Projeto ' + new Date().toLocaleDateString('pt-BR').replace(/\//g, '-'), { okText: 'Criar' }); if (n) { await fs().create(n, starterFiles()); SK.editor.open('index.html'); renderProjects(); } };
    $('#pj-blank').onclick = async () => { const n = await SK.prompt('Nome do projeto vazio:', 'Projeto vazio', { okText: 'Criar' }); if (n) { await fs().create(n, {}); renderProjects(); setTree(true); } };
    $('#pj-cir').onclick = () => SK.ponte.mandarCirurgiao();
    $('#pj-cir-end').onclick = () => SK.ponte.endereco(true);
    $('#pj-bk').onclick = () => backupTudo().catch((er) => SK.toast('Erro no backup: ' + er.message, 'error'));
    $('#pj-drive-bk').onclick = () => backupTudo(true).catch((er) => SK.toast('Erro no backup: ' + er.message, 'error'));
    $('#pj-drive-proj').onclick = async () => {
      if (!fs().project) return SK.toast('Abra um projeto primeiro', 'error');
      try { await fs().saveNow(); await SK.compartilhar(fs().project.name.replace(/[\\/:*?"<>|]/g, '_') + '.zip', await fs().exportZip(), 'application/zip'); }
      catch (er) { SK.toast('Erro: ' + er.message, 'error'); }
    };
    $('#pj-rs').onclick = () => $('#pj-rs-in').click();
    $('#pj-rs-in').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) await restaurarTudo(f).catch((er) => SK.toast('Backup inválido: ' + er.message, 'error')); };
    $('#pj-zip').onclick = () => $('#pj-zip-in').click();
    $('#pj-zip-in').onchange = async (e) => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      SK.toast('🗜 Abrindo "' + f.name + '"… (pacote grande demora um pouco)');
      try {
        const u8 = new Uint8Array(await f.arrayBuffer());
        if (!SK.zip.tipoPorBytes(u8)) throw new Error('"' + f.name + '" não parece um pacote (.zip, .tar, .tar.gz, .gz). Se for uma pasta, use ⤒ → Pasta na árvore.');
        await SK.zip.readAny(u8, f.name);                                              // confere ANTES de criar o projeto (assim não fica projeto vazio)
        await fs().create(SK.zip.nomeSemExt(f.name), {});
        const r = await fs().importFiles([new File([u8], /\.(zip|tar|tgz|taz|gz)$/i.test(f.name) ? f.name : f.name + '.pacote.tar')], '');
        await fs().saveNow();
        SK.toast('✅ ' + r.count + ' arquivos importados · ' + Object.entries(r.encs).map(([k, v]) => k + ': ' + v).join(', '), 'ok');
        renderProjects(); setTree(true);
      } catch (er) { SK.toast('❌ ' + er.message, 'error'); }
    };
    $('#pj-list').onclick = async (e) => {
      const b = e.target.closest('[data-pj]'); if (!b) return;
      const name = b.closest('[data-name]').dataset.name;
      const act = b.dataset.pj;
      if (act === 'open') { await fs().open(name); renderProjects(); if (mobile()) closeSide(); }
      if (act === 'rename') { if (name !== fs().project.name) await fs().open(name); const n = await SK.prompt('Novo nome do projeto:', name, { okText: 'Renomear' }); if (n) await fs().renameProject(n); renderProjects(); }
      if (act === 'del') {
        if (!(await SK.confirm('Apagar o projeto "' + name + '" e todos os checkpoints dele? Isso não tem volta. (Baixe o .zip antes se tiver dúvida.)', { danger: true, okText: 'Apagar para sempre' }))) return;
        const wasOpen = fs().project && fs().project.name === name;
        await fs().deleteProject(name);
        if (wasOpen) { const rest = await fs().listProjects(); rest.length ? await fs().open(rest[0].name) : await fs().create('Meu projeto', starterFiles()); }
        renderProjects();
      }
    };
    $('#pj-zoom-out').onclick = () => SK.editor.zoom(-1);
    $('#pj-zoom-in').onclick = () => SK.editor.zoom(1);
    $('#pj-wrap').onclick = () => SK.editor.toggleWrap();
    $('#pj-goto').onclick = () => SK.editor.goToLine();
    if (SK.projGH) { SK.projGH.montar($('#pj-gh')); SK.projGH.ligarLista($('#pj-list')); }
    renderProjects();
  }
  async function renderProjects() {
    if (!projBox) return;
    const all = await fs().listProjects();
    const cur = fs().project && fs().project.name;
    SK.$('#pj-list', projBox).innerHTML = all.map((p) =>
      '<div class="pj' + (p.name === cur ? ' on' : '') + '" data-name="' + SK.esc(p.name) + '">' +
      '<div><b>' + SK.esc(p.name) + '</b>' + (p.name === cur ? ' <span class="pill">aberto</span>' : '') + (SK.projGH ? ' ' + SK.projGH.selo(p) : '') + '<div class="muted small">' + p.files + ' arquivos · ' + (p.updated ? new Date(p.updated).toLocaleString('pt-BR') : '') + '</div></div>' +
      '<div class="row tight">' + (p.name === cur ? '' : '<button class="btn tiny primary" data-pj="open">Abrir</button>') + (SK.projGH ? SK.projGH.botoes(p) : '') +
      '<button class="btn tiny" data-pj="rename">Renomear</button><button class="btn tiny danger" data-pj="del">Apagar</button></div></div>').join('') || '<p class="muted">Nenhum projeto.</p>';
    if (SK.projGH) SK.projGH.atualizar();
    const est = await SK.storageInfo();
    if (est && est.quota) SK.$('#pj-space', projBox).textContent = 'Usando ' + SK.bytes(est.usage || 0) + ' de ' + SK.bytes(est.quota) + ' disponíveis neste navegador.';
  }

  // ── Indicador de salvo ──────────────────────────────────────────────────────
  let saveState;
  function setSave(state) {
    const el = SK.$('#save-ind'); if (!el) return;
    saveState = state;
    el.textContent = state === 'dirty' ? '● salvando' : '✓ salvo';
    el.classList.toggle('dirty', state === 'dirty');
  }

  // ── Atalhos ─────────────────────────────────────────────────────────────────
  function keys(e) {
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (mod && k === 's') { e.preventDefault(); fs().saveNow().then(() => SK.toast('✓ Salvo neste navegador')); return; }
    if (mod && k === 'b') { e.preventDefault(); setTree(!document.body.classList.contains('tree-open')); return; }
    if (mod && e.shiftKey && k === 'f') { e.preventDefault(); openSide('search'); SK.search.focus(SK.editor.selection()); return; }
    if (mod && k === 'j') { e.preventDefault(); toggleSide('ai'); return; }
    if (e.altKey && k === 'p') { e.preventDefault(); SK.$('[data-p="max"]').click(); return; }
    if (k === 'escape' && !SK.$('.modal-wrap') && !SK.$('.popup')) { if (mobile() && document.body.classList.contains('side-open')) closeSide(); else if (mobile() && document.body.classList.contains('tree-open')) setTree(false); }
  }

  // ── Início ──────────────────────────────────────────────────────────────────
  // ◀ ▶ rolar a barra de botões de cima (e a roda do mouse rola de lado)
  function ligarRolagem() {
    const nav = SK.$('.top-tools'), esq = SK.$('#top-esq'), dir = SK.$('#top-dir');
    if (!nav || !esq || !dir) return;
    const passo = () => Math.max(120, nav.clientWidth * 0.8);
    const pintar = () => { esq.disabled = nav.scrollLeft <= 2; dir.disabled = nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2; const sobra = nav.scrollWidth > nav.clientWidth + 4; esq.hidden = dir.hidden = !sobra; };
    esq.onclick = () => nav.scrollBy({ left: -passo(), behavior: 'smooth' });
    dir.onclick = () => nav.scrollBy({ left: passo(), behavior: 'smooth' });
    nav.addEventListener('scroll', pintar, { passive: true });
    nav.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { nav.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    window.addEventListener('resize', SK.debounce(pintar, 150));
    setTimeout(pintar, 300); pintar();
  }
  async function init() {
    ligarRolagem();
    // Monta os painéis da direita
    const sideBody = SK.$('#side-body');
    for (const name in SIDES) {
      const pane = document.createElement('div');
      pane.className = 'side-pane'; pane.dataset.side = name; pane.hidden = true;
      sideBody.appendChild(pane);
      try { SIDES[name].build(pane); } catch (e) { pane.innerHTML = '<p class="msg error">Erro ao montar este painel: ' + SK.esc(e.message) + '</p>'; console.error(e); }
    }
    SK.editor.build(); SK.tree.build(); SK.preview.build();

    SK.$('#btn-tree').onclick = () => setTree(!document.body.classList.contains('tree-open'));
    SK.$('#side-close').onclick = closeSide;
    SK.$('#backdrop').onclick = () => { closeSide(); setTree(false); };
    SK.$$('[data-open]').forEach((b) => (b.onclick = () => toggleSide(b.dataset.open)));
    SK.$('#proj-name').onclick = () => openSide('proj');
    document.addEventListener('keydown', keys);

    SK.on('pj-mudou', () => renderProjects()); SK.on('gh-sinc', () => renderProjects());
    SK.on('project-open', (P) => { SK.$('#proj-name').textContent = P.name; document.title = P.name + ' · Mini SK'; renderProjects(); });
    SK.on('fs-change', () => setSave('dirty'));
    SK.on('saved', () => setSave('ok'));
    SK.on('tree-picked', () => { if (mobile()) setTree(false); });
    SK.on('picked-result', () => { if (mobile()) closeSide(); });
    window.addEventListener('beforeunload', () => { fs().saveNow(); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') fs().saveNow(); });
    window.addEventListener('pagehide', () => { fs().saveNow(); });
    window.addEventListener('app-pausa', () => { fs().saveNow(); });

    // Abre o último projeto (ou cria o de exemplo)
    // 💾 pede ao navegador/Android para NÃO apagar os projetos quando falta espaço; se recusar, pede de novo no 1º toque
    SK.persistStorage().then((ok) => { if (!ok) document.addEventListener('click', function pedir() { document.removeEventListener('click', pedir, true); SK.persistStorage(); }, true); });
    let list = [];
    try { list = await fs().listProjects(); } catch (e) { SK.toast('O navegador bloqueou o armazenamento (modo anônimo?). Os projetos não serão guardados.', 'error'); }
    const last = SK.pref.get('lastProject', null);
    if (last && list.some((p) => p.name === last)) await fs().open(last);
    else if (list.length) await fs().open(list[0].name);
    else { await fs().create('Meu primeiro projeto', starterFiles()); SK.editor.open('index.html', { noFocus: true }); }

    setTree(mobile() ? false : SK.pref.get('treeOpen', true));
    const s = SK.pref.get('side', null);
    if (s && !mobile()) openSide(s);
    setSave('ok');
    document.body.classList.add('ready');
  }

  SK.app = { openSide, closeSide, toggleSide, setTree, starterFiles };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  // Avisa quando abre uma versão nova (para saber que atualizou de verdade)
  try {
    const antes = SK.pref.get('versaoVista', '');
    if (antes !== SK.version) { setTimeout(() => SK.toast('✅ Mini SK atualizado — versão ' + SK.versaoTexto, 'ok'), 1200); SK.pref.set('versaoVista', SK.version); }
  } catch (e) {}

  // Versão nova publicada no Netlify: quando ela assume, recarrega uma vez sozinho
  // (antes ficava mostrando a antiga e parecia que "nada mudou").
  try {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      let recarregou = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (recarregou) return; recarregou = true;
        // trava contra "pisca-pisca": recarrega no máximo 1 vez a cada 5 minutos
        let ult = 0; try { ult = +sessionStorage.getItem('minisk:recarga') || 0; } catch {}
        if (Date.now() - ult < 300000) return;
        try { sessionStorage.setItem('minisk:recarga', String(Date.now())); } catch {}
        SK.toast && SK.toast('Versão nova do Mini SK — recarregando…'); setTimeout(() => location.reload(), 600);
      });
    }
  } catch {}
})(window.SK);
