/* Mini SK — 87f-cofre-gh.js · 🔐 COFRE em JS (o mesmo do Faxina SK): chaves trancadas com a sua senha num repositório PRIVADO do seu GitHub. Abre em qualquer lugar. Dentro dele: 🔗 Ligar o projeto ao banco (Neon). */

(function (SK) {
  'use strict';
  const $ = (i) => document.getElementById(i);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LS = 'cofre-sk-gh';
  const ler = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { return {}; } };
  const gravar = (d) => { try { localStorage.setItem(LS, JSON.stringify(d)); } catch (e) {} };
  const status = (t, k) => { const el = $('status-cofre'); if (el) el.innerHTML = '<span class="' + (k || '') + '">' + esc(t) + '</span>'; };
  const REPO = 'sk-cofre', ARQ = 'cofre.json';
  const NOMES = ['Claude (Anthropic)', 'Gemini', 'Groq', 'OpenRouter', 'OpenAI', 'DeepSeek', 'Mistral', 'Perplexity', 'Monica', 'Token do GitHub', 'Token do Expo', 'Neon (endereço)'];
  let token = '', login = '', chave = null, sha = null, dados = { chaves: [] };

  async function gh(metodo, caminho, corpo) {
    let r;
    try { r = await fetch('https://api.github.com' + caminho, { method: metodo, headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' }, body: corpo ? JSON.stringify(corpo) : undefined }); }
    catch (e) { throw new Error('Sem internet (ou o navegador bloqueou).'); }
    if (r.status === 404) return null;
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) throw new Error('O token não vale mais (venceu ou foi apagado). Crie outro e entre de novo.');
    if (!r.ok) throw new Error('GitHub: ' + (j.message || r.status));
    return j;
  }
  async function derivar(senha) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: new TextEncoder().encode('sk-cofre-gh:' + login.toLowerCase()), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const deB64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
  async function trancar(obj) { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chave, new TextEncoder().encode(JSON.stringify(obj)))); const u = new Uint8Array(12 + ct.length); u.set(iv); u.set(ct, 12); return b64(u); }
  async function abrirTranca(t) { const u = deB64(t); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, chave, u.slice(12)))); }

  async function carregar() {
    const f = await gh('GET', '/repos/' + login + '/' + REPO + '/contents/' + ARQ);
    if (!f) { sha = null; dados = { chaves: [] }; return; }
    sha = f.sha;
    const env = JSON.parse(new TextDecoder().decode(deB64(f.content.replace(/\n/g, ''))));
    try { dados = await abrirTranca(env.trancado); } catch (e) { throw new Error('Senha errada (não abriu o cofre).'); }
  }
  async function salvar() {
    const env = { app: 'Cofre SK', versao: 1, trancado: await trancar(dados), atualizado: new Date().toISOString() };
    const conteudo = b64(new TextEncoder().encode(JSON.stringify(env, null, 1)));
    const r = await gh('PUT', '/repos/' + login + '/' + REPO + '/contents/' + ARQ, { message: 'Cofre SK: atualizado', content: conteudo, sha: sha || undefined });
    sha = r.content.sha;
  }

  function telaEntrar() {
    const d = ler();
    $('tela-cofre').innerHTML = '<div class="cx"><b>Entrar</b>' +
      '<label for="e-token">Token do GitHub</label><input id="e-token" type="password" autocomplete="off" placeholder="ghp_… (fica só neste aparelho)" value="' + esc(d.token || '') + '">' +
      '<p class="mut">Não tem? <a href="https://github.com/settings/tokens/new?scopes=repo&description=Cofre%20SK" target="_blank" rel="noopener">Criar token (só a caixa "repo")</a>. Nunca cole o token em chat.</p>' +
      '<label for="e-senha">Senha do cofre</label><input id="e-senha" type="password" autocomplete="current-password" placeholder="pelo menos 8 letras/números" value="' + esc(d.senha || '') + '">' +
      '<label style="display:flex;gap:8px;align-items:center"><input id="e-lembrar" type="checkbox" style="width:22px;height:22px" checked> Lembrar neste aparelho</label>' +
      '<p class="mut">A senha tranca as chaves. Se esquecer, as chaves trancadas não abrem — aí é só colocar de novo.</p>' +
      '<div class="linha"><button class="f" id="e-ir">🔑 Entrar</button></div></div>';
    $('e-ir').onclick = entrar;
    $('e-senha').onkeydown = (e) => { if (e.key === 'Enter') entrar(); };
    if (d.token && d.senha) entrar();
  }
  async function entrar() {
    token = $('e-token').value.trim(); const senha = $('e-senha').value;
    if (!/^(ghp_|github_pat_|gho_)/.test(token)) return status('⚠ Cole o token do GitHub (começa com ghp_ ou github_pat_).', 'ruim');
    if (senha.length < 8) return status('⚠ A senha precisa de pelo menos 8 letras/números.', 'ruim');
    status('⏳ Entrando…');
    try {
      const u = await gh('GET', '/user'); if (!u) throw new Error('Token não reconhecido.'); login = u.login;
      if (!(await gh('GET', '/repos/' + login + '/' + REPO))) { status('⏳ Criando o cofre privado no seu GitHub…'); await gh('POST', '/user/repos', { name: REPO, private: true, auto_init: true, description: 'Cofre SK — chaves trancadas com senha' }); await new Promise((r) => setTimeout(r, 1500)); }
      chave = await derivar(senha);
      await carregar();
      gravar($('e-lembrar').checked ? { token, senha } : {});
      status('✅ Cofre aberto (' + login + ').', 'ok'); telaCofre();
    } catch (e) { status('⚠ ' + e.message, 'ruim'); }
  }
  function telaCofre() {
    const l = dados.chaves || [];
    $('tela-cofre').innerHTML = '<div class="cx"><b>🔑 Minhas chaves</b> <span class="mut">(' + l.length + ')</span>' +
      (l.length ? l.map((k, i) => '<div class="item"><span><b>' + esc(k.nome) + '</b><br><small class="mut">••••' + esc(String(k.valor).slice(-4)) + '</small></span><button data-cp="' + i + '">📋</button><button data-ap="' + i + '">🗑</button></div>').join('') : '<p class="mut">Vazio. Guarde a primeira abaixo.</p>') + '</div>' +
      '<div class="cx"><b>＋ Guardar uma chave</b><label for="k-nome">Nome</label><input id="k-nome" list="k-sug" placeholder="ex.: Gemini"><datalist id="k-sug">' + NOMES.map((n) => '<option value="' + esc(n) + '">').join('') + '</datalist>' +
      '<label for="k-valor">A chave</label><input id="k-valor" type="password" autocomplete="off" placeholder="cole aqui">' +
      '<div class="linha"><button class="f" id="k-guardar">💾 Guardar no cofre</button><button id="k-sair">Sair</button></div></div>' +
      '<div class="cx"><b>🗄 Banco de dados</b><p class="mut">Criar as tabelas e ligar o projeto aberto ao seu Neon.</p><div class="linha"><button class="f" id="k-banco">🔗 Ligar o projeto ao banco</button></div></div>';
    $('tela-cofre').onclick = async (e) => {
      const cp = e.target.closest('[data-cp]'), ap = e.target.closest('[data-ap]');
      if (cp) { const k = l[+cp.dataset.cp]; try { await navigator.clipboard.writeText(k.valor); status('📋 ' + k.nome + ' copiada. Cole no app.', 'ok'); } catch (er) { prompt('Copie:', k.valor); } }
      if (ap) { const k = l[+ap.dataset.ap]; if (!confirm('Apagar "' + k.nome + '" do cofre?')) return; dados.chaves.splice(+ap.dataset.ap, 1); try { status('⏳ Salvando…'); await salvar(); status('🗑 Apagada.', 'ok'); telaCofre(); } catch (er) { status('⚠ ' + er.message, 'ruim'); } }
    };
    $('k-guardar').onclick = async () => {
      const n = $('k-nome').value.trim(), v = $('k-valor').value.trim(); if (!n || !v) return status('⚠ Escreva o nome e cole a chave.', 'ruim');
      const i = dados.chaves.findIndex((k) => k.nome.toLowerCase() === n.toLowerCase());
      if (i >= 0) dados.chaves[i] = { nome: n, valor: v, quando: Date.now() }; else dados.chaves.push({ nome: n, valor: v, quando: Date.now() });
      try { status('⏳ Trancando e salvando no GitHub…'); await salvar(); status('✅ ' + n + ' guardada. Em outro aparelho: mesmo token e mesma senha.', 'ok'); telaCofre(); } catch (er) { status('⚠ ' + er.message, 'ruim'); }
    };
    $('k-banco').onclick = () => { if (SK.ligar && SK.ligar.abrir) SK.ligar.abrir(); else SK.toast('O 🔗 Ligar não carregou.', 'error'); };
    $('k-sair').onclick = () => { chave = null; dados = { chaves: [] }; gravar({}); status('Saiu. Token e senha apagados deste aparelho.'); telaEntrar(); };
  }
  SK.cofreGH = { build: (sec) => { sec.innerHTML = '<p class="mut">Suas chaves <b>trancadas com a sua senha</b> num repositório <b>privado</b> do seu GitHub (igual o Caça-Bug). Abre em qualquer lugar.</p><div id="tela-cofre"></div><p id="status-cofre" class="mut"></p>'; if (chave) telaCofre(); else telaEntrar(); } };
})(window.SK);

(function(){var s=document.createElement("style");s.textContent="#tela-cofre .cx{border:1px solid var(--border,#30363d);border-radius:10px;padding:10px;margin:10px 0}#tela-cofre label{display:block;margin:8px 0 4px;font-size:.9rem}#tela-cofre input{width:100%;padding:10px;border-radius:8px;border:1px solid var(--border,#30363d);background:var(--bg,#0d1117);color:inherit;font:inherit}#tela-cofre button{padding:10px 14px;border-radius:8px;border:1px solid var(--border,#30363d);background:var(--bg2,#21262d);color:inherit;font:inherit;min-height:44px}#tela-cofre button.f{background:#2f81f7;color:#fff;border-color:#2f81f7}#tela-cofre .linha{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}#tela-cofre .item{display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--border,#30363d)}#tela-cofre .item span{flex:1;min-width:0;overflow-wrap:anywhere}#tela-cofre .mut{opacity:.75;font-size:.9rem}#tela-cofre input[type=checkbox]{width:22px;height:22px}";document.head.appendChild(s);})();
