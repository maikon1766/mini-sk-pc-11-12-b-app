/* =========================================================================
   Mini SK — 80-ai.js
   IA para ajudar a escrever código.
   - Chaves: cole qualquer chave, o provedor é reconhecido sozinho
     (Groq gsk_, Gemini AIza, OpenAI sk-, Claude sk-ant-, OpenRouter sk-or-, xAI xai-).
   - "Buscar modelos": pega a lista ATUAL do provedor (nomes mudam com o tempo).
   - Memória por projeto: a conversa fica em .sk/memoria.json (rotativa: as 200 últimas),
     as decisões em .sk/diario.md e as regras do projeto em .sk/perfil.md (05/12-B).
     Viajam junto com o projeto para o GitHub e voltam com ele.
   - Controle de tokens: mostra quanto contexto vai junto e corta o mais antigo
     quando passa do limite que você escolheu.
   - Código que a IA devolve com "filepath:" vira botão "Aplicar no arquivo".
   ========================================================================= */
(function (SK) {
  'use strict';
  const fs = () => SK.fs;
  const MEM = '.sk/memoria.json', DIARY = '.sk/diario.md', PERFIL = '.sk/perfil.md';

  // ── Provedores ──────────────────────────────────────────────────────────────
  const PRESETS = [
    { id: 'groq', label: 'Groq (grátis)', prefix: 'gsk_', kind: 'openai', base: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile', site: 'https://console.groq.com/keys' },
    { id: 'gemini', label: 'Google Gemini (tem grátis)', prefix: ['AIza', 'AQ.'], kind: 'gemini', base: 'https://generativelanguage.googleapis.com/v1beta', model: 'gemini-2.5-flash', site: 'https://aistudio.google.com/apikey' },
    { id: 'openrouter', label: 'OpenRouter', prefix: 'sk-or-', kind: 'openai', base: 'https://openrouter.ai/api/v1', model: 'openai/gpt-4o-mini', site: 'https://openrouter.ai/keys' },
    { id: 'anthropic', label: 'Anthropic (Claude)', prefix: 'sk-ant-', kind: 'anthropic', base: 'https://api.anthropic.com/v1', model: 'claude-sonnet-5-5', site: 'https://console.anthropic.com/settings/keys' },
    { id: 'xai', label: 'xAI (Grok)', prefix: 'xai-', kind: 'openai', base: 'https://api.x.ai/v1', model: 'grok-3-mini', site: 'https://console.x.ai' },
    { id: 'perplexity', label: 'Perplexity', prefix: 'pplx-', kind: 'openai', base: 'https://api.perplexity.ai', model: 'sonar', site: 'https://www.perplexity.ai/settings/api' },
    { id: 'openai', label: 'OpenAI (GPT)', prefix: 'sk-', kind: 'openai', base: 'https://api.openai.com/v1', model: 'gpt-4o-mini', site: 'https://platform.openai.com/api-keys' },
    { id: 'monica', label: 'Monica (saldo de API, separado da assinatura)', prefix: '', kind: 'openai', base: 'https://openapi.monica.im/v1', model: 'gpt-4o', site: 'https://platform.monica.im' },
    { id: 'ollama', label: 'Ollama (no seu PC, grátis — sem chave)', prefix: '', kind: 'openai', base: 'http://127.0.0.1:11434/v1', model: 'llama3.2', site: 'https://ollama.com/download', semChave: true },
    { id: 'custom', label: 'Outro (compatível com OpenAI)', prefix: '', kind: 'openai', base: '', model: '', site: '' },
  ];
  const detect = (key) => { const k = String(key || '').trim(); return PRESETS.find((p) => [].concat(p.prefix || []).some((x) => x && k.startsWith(x))) || null; };

  let keys = SK.pref.get('aiKeys', []);         // [{id, preset, key, model, base}]
  let activeKey = SK.pref.get('aiActive', null);
  let ctxLimit = SK.pref.get('aiCtx', 24000);   // tokens de contexto enviados
  let freeMode = SK.pref.get('aiFree', false);  // chat livre (sem projeto)
  let speak = SK.pref.get('aiSpeak', false);
  let webOn = SK.pref.get('aiWeb', true);       // 🌐 pode pesquisar na internet e abrir links
  let anexos = [];                               // 📷 imagens anexadas à próxima mensagem [{nome, tipo, b64}]
  let rodadasCmd = 0;                            // 🤖 comandos seguidos que a IA rodou sozinha (no máximo 8 por pedido)
  let rodadasWeb = 0;                            // pesquisas automáticas seguidas (no máximo 3 por pedido)
  let history = [];                              // [{role, content}]
  let busy = null;                               // AbortController
  let box, logEl, inputEl, meterEl;

  const saveKeys = () => { SK.pref.set('aiKeys', keys); SK.pref.set('aiActive', activeKey); };
  const current = () => keys.find((k) => k.id === activeKey) || keys[0] || null;
  let revezar = SK.pref.get('aiRevezar', true);
  let lastUsage = null; // tokens que o provedor informou no último pedido
  /** Provedor e modelo da chave escolhida (para o 💰 gasto). */
  function curInfo() {
    const k = current(); if (!k) return { preset: '', model: '' };
    const preset = PRESETS.find((p) => p.id === k.preset) || detect(k.key) || PRESETS[PRESETS.length - 1];
    return { preset: preset.id, model: k.model || preset.model || '' };
  }
  const tok = (s) => Math.ceil((s || '').length / 4);

  // ── Ajuste automático quando o modelo recusa um parâmetro ───────────────────
  function adjust(body, errText) {
    const t = (errText || '').toLowerCase();
    const p = JSON.parse(JSON.stringify(body));
    let changed = false;
    if (t.includes('max_completion_tokens') && 'max_tokens' in p) { p.max_completion_tokens = p.max_tokens; delete p.max_tokens; changed = true; }
    else if (/max_tokens|max_completion_tokens|output tokens|too large|exceeds|maximum/.test(t)) {
      const n = (t.match(/(?:at most|maximum(?: value)?(?: is| of| allowed)?:?|<=|less than or equal to|>)\s*(\d{3,6})/) || [])[1];
      for (const k of ['max_tokens', 'max_completion_tokens']) if (k in p) { if (n) p[k] = Number(n); else if (k === 'max_tokens' && p.system !== undefined) p[k] = 8192; else delete p[k]; changed = true; }
    }
    if (t.includes('temperature') && 'temperature' in p) { delete p.temperature; changed = true; }
    return changed ? p : null;
  }
  async function aiFetch(url, init) {
    let cur = init;
    for (let i = 0; i < 3; i++) {
      const r = await fetch(url, cur);
      if (r.ok || (r.status !== 400 && r.status !== 422)) return r;
      const txt = await r.clone().text().catch(() => '');
      let body; try { body = JSON.parse(cur.body); } catch { return r; }
      const fixed = adjust(body, txt);
      if (!fixed) return r;
      cur = Object.assign({}, cur, { body: JSON.stringify(fixed) });
    }
    return fetch(url, cur);
  }
  async function errorText(r) {
    const t = await r.text().catch(() => '');
    let m = t.slice(0, 400);
    try { const j = JSON.parse(t); m = (j.error && (j.error.message || j.error)) || j.message || m; } catch {}
    const hint = r.status === 401 || r.status === 403 ? ' — confira a chave.' : r.status === 404 ? ' — modelo não existe: toque em "Buscar modelos".' : r.status === 429 ? ' — limite de uso do provedor; espere um pouco.' : '';
    return 'Erro ' + r.status + ': ' + m + hint;
  }

  // Gemini: a chave pode ser AIza… (antiga) ou AQ.… (nova). O Google aceita a chave de 3 jeitos;
  // tentamos um por um e guardamos o que funcionou nesta chave.
  async function gFetch(k, url, init) {
    init = init || {};
    const modes = ['header', 'query', 'bearer'];
    if (k.gAuth && modes.includes(k.gAuth)) { modes.splice(modes.indexOf(k.gAuth), 1); modes.unshift(k.gAuth); }
    let lastErr;
    for (const m of modes) {
      const h = Object.assign({}, init.headers || {}); let u = url;
      if (m === 'header') h['x-goog-api-key'] = k.key.trim();
      else if (m === 'query') u += (u.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(k.key.trim());
      else h.Authorization = 'Bearer ' + k.key.trim();
      let r;
      try { r = await fetch(u, Object.assign({}, init, { headers: h })); } catch (e) { if (e.name === 'AbortError') throw e; lastErr = e; continue; }
      if (r.ok) { if (k.gAuth !== m) { k.gAuth = m; saveKeys(); } return r; }
      const txt = await r.clone().text().catch(() => '');
      lastErr = new Error(await errorText(r));
      if (!(r.status === 401 || r.status === 403 || /api[ _-]?key|auth|credential|permission|unauthenticated/i.test(txt))) throw lastErr;
    }
    throw new Error((lastErr && lastErr.message ? lastErr.message : 'falha') + ' — confira a chave do Gemini (AIza… ou AQ.…).');
  }
  function geminiBody(messages, system) {
    const merged = [];
    messages.forEach((m) => {
      const role = m.role === 'assistant' ? 'model' : 'user'; const last = merged[merged.length - 1];
      const imgs = (m.imagens || []).map((i) => ({ inline_data: { mime_type: i.tipo, data: i.b64 } }));
      if (last && last.role === role) { last.parts[0].text += '\n\n' + m.content; last.parts.push(...imgs); } else merged.push({ role, parts: [{ text: m.content }].concat(imgs) });
    });
    if (merged.length && merged[0].role !== 'user') merged.unshift({ role: 'user', parts: [{ text: '(continuação)' }] });
    return { contents: merged, systemInstruction: { parts: [{ text: system || '' }] }, generationConfig: { temperature: 0.4, maxOutputTokens: 16384 } };
  }

  async function listModels(k) {
    const preset = PRESETS.find((p) => p.id === k.preset) || detect(k.key) || PRESETS[PRESETS.length - 1];
    let names = [];
    if (preset.kind === 'anthropic') {
      const r = await fetch('https://api.anthropic.com/v1/models?limit=100', { headers: { 'x-api-key': k.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' } });
      if (!r.ok) throw new Error(await errorText(r));
      names = ((await r.json()).data || []).map((m) => m.id);
    } else if (preset.kind === 'gemini') {
      const r = await gFetch(k, 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000');
      names = ((await r.json()).models || []).filter((m) => (m.supportedGenerationMethods || []).includes('generateContent')).map((m) => m.name.replace(/^models\//, ''));
    } else {
      const base = (k.base || preset.base).replace(/\/+$/, '');
      let r = await fetch(base + '/models', { headers: { Authorization: 'Bearer ' + (k.key || 'sem-chave') } });
      // 🟣 23/11: chave "sk-…" que a OpenAI recusou pode ser da MONICA → testa lá e troca sozinho
      if ((r.status === 401 || r.status === 403) && preset.id === 'openai' && /^sk-/.test(k.key || '')) {
        const mo = PRESETS.find((p) => p.id === 'monica'); const r2 = await fetch(mo.base + '/models', { headers: { Authorization: 'Bearer ' + k.key } }).catch(() => null);
        const r3 = r2 && r2.ok ? r2 : await fetch(mo.base + '/chat/completions', { method: 'POST', headers: { Authorization: 'Bearer ' + k.key, 'content-type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4o', max_tokens: 5, messages: [{ role: 'user', content: 'oi' }] }) }).catch(() => null);
        if (r3 && r3.ok) { k.preset = 'monica'; k.base = ''; if (!k.model || /^gpt-4o-mini$/.test(k.model)) k.model = 'gpt-4o'; SK.toast && SK.toast('🟣 Essa chave é da Monica — troquei sozinho.'); if (r2 && r2.ok) r = r2; else return ['gpt-4o']; }
      }
      if (!r.ok && preset.id === 'monica') { // a Monica pode não ter a lista: confere com uma pergunta pequenininha
        const r3 = await fetch(base + '/chat/completions', { method: 'POST', headers: { Authorization: 'Bearer ' + k.key, 'content-type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4o', max_tokens: 5, messages: [{ role: 'user', content: 'oi' }] }) });
        if (!r3.ok) throw new Error(await errorText(r3)); return ['gpt-4o'];
      }
      if (!r.ok) throw new Error(await errorText(r));
      const d = await r.json();
      names = (d.data || d.models || []).map((m) => m.id || m.name).filter(Boolean);
      if (preset.id === 'openai') names = names.filter((n) => /^(gpt-|o\d|chatgpt)/.test(n) && !/(audio|realtime|transcribe|tts|image|embedding|moderation|search)/.test(n));
    }
    // OpenRouter: os modelos grátis (":free") vêm primeiro
    return [...new Set(names)].sort((a, b) => (/:free$/.test(b) - /:free$/.test(a)) || a.localeCompare(b));
  }

  // 📷 Mensagens com imagem: cada provedor quer de um jeito
  const paraAnthropic = (ms) => ms.map((m) => (m.imagens && m.imagens.length ? { role: m.role, content: m.imagens.map((i) => ({ type: 'image', source: { type: 'base64', media_type: i.tipo, data: i.b64 } })).concat([{ type: 'text', text: m.content }]) } : { role: m.role, content: m.content }));
  const paraOpenAI = (ms) => ms.map((m) => (m.imagens && m.imagens.length ? { role: m.role, content: [{ type: 'text', text: m.content }].concat(m.imagens.map((i) => ({ type: 'image_url', image_url: { url: 'data:' + i.tipo + ';base64,' + i.b64 } }))) } : { role: m.role, content: m.content }));
  const temImagem = (ms) => ms.some((m) => m.imagens && m.imagens.length);
  /** Envia a conversa. onText recebe o texto completo até agora (streaming). */
  async function chat(messages, system, onText, signal, kForcada) {
    const k = kForcada || current();
    if (!k || (!k.key && !(PRESETS.find((p) => p.id === k.preset) || {}).semChave)) throw new Error('Nenhuma chave de IA. Toque em ⚙️ Chaves e cole uma (Groq e Gemini têm opção grátis).');
    const preset = PRESETS.find((p) => p.id === k.preset) || detect(k.key) || PRESETS[PRESETS.length - 1];
    const model = k.model || preset.model;
    lastUsage = null;
    const U = { in: 0, out: 0, seen: false };
    const finish = (t) => { if (U.seen) lastUsage = { in: U.in, out: U.out }; return t; };
    if (preset.kind === 'anthropic') {
      const r = await aiFetch('https://api.anthropic.com/v1/messages', {
        method: 'POST', signal,
        headers: { 'Content-Type': 'application/json', 'x-api-key': k.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        // 💰 cache: a parte fixa (guia, resumo do projeto) fica guardada no Claude por alguns minutos e as próximas perguntas pagam bem menos por ela
        body: JSON.stringify({ model, max_tokens: 16000, system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }], messages: paraAnthropic(messages), stream: true }),
      });
      if (!r.ok) throw new Error(dicaImagem(messages, await errorText(r)));
      return finish(await readSSE(r, (j) => (j.type === 'content_block_delta' && j.delta && j.delta.text) || '', onText, (j) => {
        const u = (j.message && j.message.usage) || j.usage;
        if (u) { U.seen = true; if (u.input_tokens != null) U.in = u.input_tokens + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0); if (u.output_tokens != null) U.out = u.output_tokens; }
      }));
    }
    if (preset.kind === 'gemini') {
      const r = await gFetch(k, 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':streamGenerateContent?alt=sse', {
        method: 'POST', signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(geminiBody(messages, system)),
      });
      return finish(await readSSE(r, (j) => ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).filter((x) => x.text && !x.thought).map((x) => x.text).join(''), onText, (j) => {
        const u = j.usageMetadata; if (u && u.promptTokenCount != null) { U.seen = true; U.in = u.promptTokenCount; U.out = (u.candidatesTokenCount || 0) + (u.thoughtsTokenCount || 0); }
      }));
    }
    const base = (k.base || preset.base).replace(/\/+$/, '');
    if (!base) throw new Error('Informe a URL base da API nesta chave.');
    const r = await aiFetch(base + '/chat/completions', {
      method: 'POST', signal,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (k.key || 'sem-chave') },
      body: JSON.stringify(Object.assign({ model, messages: [{ role: 'system', content: system }].concat(paraOpenAI(messages)), stream: true, max_tokens: preset.id === 'ollama' && !window.miniskPC ? 1500 : 16384, temperature: 0.4 },
        ['openai', 'openrouter', 'groq', 'xai'].includes(preset.id) ? { stream_options: { include_usage: true } } : {})),
    });
    if (!r.ok) throw new Error(dicaImagem(messages, await errorText(r)));
    return finish(await readSSE(r, (j) => (j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content) || '', onText, (j) => {
      const u = j.usage || (j.x_groq && j.x_groq.usage);
      if (u && u.prompt_tokens != null) { U.seen = true; U.in = u.prompt_tokens; U.out = u.completion_tokens || 0; }
    }));
  }
  function dicaImagem(ms, erro) {
    if (!temImagem(ms) || !/image|imagem|vision|multimodal|image_url|inline_data|unsupported|not support/i.test(erro)) return erro;
    return erro + ' — 📷 Talvez este modelo não enxergue imagens. Os que enxergam: Gemini (qualquer), Claude, GPT-4o/4o-mini, Groq "llama-4-scout", OpenRouter com modelo de visão.';
  }
  async function readSSE(r, pick, onText, onJson) {
    const reader = r.body.getReader(), dec = new TextDecoder();
    let buf = '', full = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split('\n'); buf = lines.pop();
      for (const line of lines) {
        const l = line.trim();
        if (!l.startsWith('data:')) continue;
        const data = l.slice(5).trim();
        if (data === '[DONE]') continue;
        try { const j = JSON.parse(data); if (onJson) { try { onJson(j); } catch {} } const piece = pick(j); if (piece) { full += piece; onText(full); } } catch {}
      }
    }
    return full;
  }

  // ── Contexto e memória ──────────────────────────────────────────────────────
  // Ficha do ambiente: vai em TODA pergunta, para a IA saber onde está sem o usuário explicar.
  // 💻 o estado do terminal, dito SEM rodeio (uma IA chegou a chamar o terminal de "simulação" — nunca mais)
  function terminalReal() {
    const lig = !!(SK.termux && SK.termux.ligado);
    const onde = window.miniskPC ? 'o terminal DO PRÓPRIO COMPUTADOR (cmd/PowerShell do Windows, aberto pelo programa Mini SK para PC)' : 'o app Termux do celular (Linux de verdade, instalado no aparelho)';
    return '- 💻 TERMINAL: ' + onde + '. Ele é REAL: roda no aparelho do usuário, mexe em arquivos de verdade e mostra resultados de verdade. NUNCA chame de "simulação", "simulado" ou "de mentira" — isso é falso e confunde o usuário. ' +
      (lig ? 'Agora ele está LIGADO.' : 'Agora ele está DESLIGADO (desligado não é simulação: só não está conectado). Para ligar: ' + (window.miniskPC ? '💻 Terminal → 🚀 Ligar tudo.' : '📱 Termux → ▶ Ligar tudo (o Termux precisa estar aberto).') + ' Enquanto estiver desligado, diga isso com essas palavras e mande o comando num bloco ```bash para ele rodar depois.') + '\n';
  }
  // 🆕 o que mudou nas últimas versões — vem do próprio Mini SK, então o guia se atualiza sozinho a cada versão
  function novidades() {
    const t = String(SK.versaoTexto || '').split(' · ').slice(0, 6).join(' · ').slice(0, 1400);
    return t ? '- 🆕 VERSÃO INSTALADA E NOVIDADES (use quando perguntarem "o que tem de novo", "você sabe do X?"): ' + t + (window.miniskPC ? ' — esta é a versão para COMPUTADOR (.exe).' : ' — esta é a versão do navegador/celular (PWA ou APK).') + '\n' : '';
  }
  function fichaAmbiente() {
    return 'ONDE VOCÊ ESTÁ (não precisa repetir isso para o usuário):\n' +
      '- Você está dentro do MINI SK, um editor de código que roda inteiro no NAVEGADOR (celular ou PC), feito em HTML + JS puro, sem servidor.\n' +
      '- O usuário é advogado, usa quase só o celular, tem dificuldade nas mãos (prefere voz) e não é programador. Explique simples e um passo de cada vez.\n' +
      '- Os projetos ficam salvos SÓ neste aparelho (IndexedDB do navegador). Não há banco de dados, nem login, nem nuvem. Backup = 💾 Backup de tudo (JSON) ou enviar ao GitHub.\n' +
      '- O que o Mini SK TEM (diga qual botão usar quando ajudar): ☰ Arquivos (criar, renomear, mover, importar arquivos/pasta/.zip); editor com cores; ' +
      'Preview ao vivo embaixo (junta HTML, CSS, JS, imagens, módulos e fetch de .json do projeto; mostra o console com erros); 🔎 Busca e troca em todos os arquivos; ' +
      '📸 Checkpoints (pontos de volta, automáticos antes de mudanças grandes); ⌨️ Terminal leve do navegador (ls, cd, cat, grep, find, mkdir, rm, mv, cp, zip, run/node para JS simples, npm via CDN) — pequeno, só para a árvore do projeto; ' +
      '💻 TERMINAL DE VERDADE (ver o bloco TERMINAL abaixo: no PC é o cmd/PowerShell do próprio computador; no celular é o app Termux); 🤖 Agente (você roda comandos sozinha com RODAR:); 📋 Situação (o cartão ✅ Feito / ❌ Não feito / ➡️ Próximo passo); ' +
      '🧩 Montar (junta ferramentas HTML num app só — MONTAR:); 🖥️ Faxina PC (olhar o computador, limpar para a Quarentena, copiar para o HD externo, backup .zip, programas de carona — FAXINA: diagnóstico; no celular, pelo Termux); 🗣 voz Francisco (no PC já vem dentro; no celular, a voz do aparelho ou o voz-francisco.py no Termux); ' +
      '🐙 GitHub (importar repositório, enviar só o que mudou, criar repositório, GitHub Pages, ver Actions e o erro de cada passo); ▶️ Playground (HTML, React, Python no navegador); ' +
      '🧬 Raio-X (analisa package.json, dependências, marcas da Replit, gera plano e "pacote para a IA"); ✂️ Fatiador (divide arquivo grande em módulos e confere); 🧩 Desembaralhar conversa de IA em arquivos; ' +
      '📱 PWA (ícones, manifest, service worker, Hub de links); 📦 APK (cria projeto Android com TODAS as autorizações + receita do GitHub Actions e acompanha o build); ☁️ EAS (APK de app Expo); 🧪 Testador de API (para servidor rodando no PC); ' +
      '🧹 Faxina (acha lixo, segredos/chaves e histórico do git; importa só o que presta); 🧭 Mapa de Rotas (compara as rotas que a tela chama com as do servidor e o manual; conserta nomes errados; cria o plano B); ' +
      '🔗 Ponte com o Cirurgião (manda o projeto para análise e recebe os arquivos corrigidos); 🔗 Meus Links; 🗣️ voz e modo conversa; 💰 controle de gasto; 🔁 revezar chaves grátis.\n' +
      '- Sem o terminal de verdade LIGADO, o navegador sozinho não roda Node/Express/servidor, npm install de verdade nem build grande (Vite/Next). Com o terminal LIGADO, roda tudo isso (use RODAR:).\n' +
      terminalReal() + novidades() +
      '- 🌐 INTERNET (quando a chave 🌐 Internet está ligada): você PODE pesquisar e abrir páginas. Para pesquisar, escreva numa linha sozinha: PESQUISAR: termos da pesquisa  — e para abrir um link: ABRIR: https://endereco  (no máximo 2 por resposta). ' +
      'O Mini SK pesquisa no DuckDuckGo, traz os resultados e o texto das páginas, e você continua a resposta com eles. Use para: versão nova de biblioteca, mensagem de erro que você não conhece, documentação, notícias, leis e jurisprudência atuais. Não invente link: só cite os que vieram.\n' +
      '- 📷 IMAGENS: o usuário pode anexar foto/print (botão 📷). Se vier imagem, olhe com atenção (prints de erro, telas do app, fotos de documento) e diga o que viu.\n' +
      '- Você NÃO tem acesso direto aos arquivos fora do contexto. Se precisar ver um arquivo do projeto que não veio, escreva numa linha sozinha: LER: caminho/do/arquivo  (um por linha). Aparece um botão e o usuário manda com um toque. Não invente o conteúdo de arquivo que você não viu.\n' +
      '- Você PODE criar, alterar e mover arquivos da árvore: mande o arquivo inteiro num bloco filepath (vira o botão "Aplicar"; antes de aplicar o Mini SK guarda um 📸 checkpoint para desfazer).\n' +
      (SK.termux && SK.termux.ligado ? '- 💻 TERMINAL LIGADO (' + (window.miniskPC ? 'computador ' + (window.miniskPC.so === 'win32' ? 'Windows — use comandos do cmd: dir, type, cd' : '') : 'Termux do celular — Linux/bash') + '): você PODE RODAR COMANDOS. Escreva numa linha sozinha: RODAR: o comando  (UM por resposta). O Mini SK roda, espera terminar e te devolve a saída; aí você continua (corrige, roda outro, até resolver). ' +
        'Antes de rodar, diga em 1 frase o que o comando faz. Prefira comandos que só olham (ls, cat, node -v, npm run build). NUNCA rode comando que apaga ou estraga (rm -rf, del, format, git push --force, git reset --hard, drop, sudo): se precisar, explique e deixe o usuário decidir. ' +
        'Quando terminar, diga claramente o que foi feito e o resultado.' + (agenteOn() ? ' O 🤖 Agente está LIGADO: comandos seguros rodam sozinhos.' : ' O 🤖 Agente está desligado: o usuário toca no botão para rodar.') + '\n' : '') + REGRA_MONTAR + regraFaxina() + REGRA_SITUACAO;
  }
  // 📋 SITUAÇÃO: a IA sempre diz o que fez, o que NÃO fez e o próximo passo — nada de "vou fazer" e sumir
  const REGRA_MONTAR = '- 🧩 MONTAR (já vem DENTRO do Mini SK, não precisa de Python nem de "pôr do lado"): junta ferramentas que são UM HTML cada num app só, sem mexer nos originais. ' +
    'Ponha os HTML na pasta fontes/ do projeto (mande cada um num bloco filepath, ou o usuário importa) e, se quiser escolher nome, ícone e a tomada, crie um receita.json: [{"fonte":"x.html","id":"x","nome":"X","icone":"🧰","desc":"…","abrir":"funcaoDeImportar([f])","relatorio":"funcaoQueDevolveTexto()"}] ' +
    '(abrir = a função que a ferramenta JÁ tem para importar arquivo — procure o input type=file; relatorio = a que devolve o texto do resultado; pode deixar sem). ' +
    'Depois escreva numa linha sozinha: MONTAR: receita.json  (ou MONTAR: auto  para pegar todos os .html de fontes/). O Mini SK tira 📸, cria ferramentas/<id>.js, ferramentas/ordem.txt e ferramentas/hub.html e te devolve o resultado. ' +
    'SANDBOX = o 👁 Preview do Mini SK: cada ferramenta abre numa caixinha fechada; para testar, peça ao usuário para abrir ferramentas/hub.html no Preview. Explique tudo em português simples: o usuário não programa.\n';
  const regraFaxina = () => (SK.faxinaPC && SK.faxinaPC.pc ? '- 🖥️ FAXINA DO COMPUTADOR (o Mini SK para PC tem o painel 🖥️ Faxina PC): para olhar o computador do usuário (disco, lixo, node_modules, repetidos, Downloads, programas de carona), escreva numa linha sozinha: FAXINA: diagnóstico  — o Mini SK só OLHA e te devolve o relatório. ' +
    'Você NÃO apaga nada sozinho: para limpar, explique em palavras simples o que é seguro e diga para o usuário marcar no painel 🖥️ Faxina PC → 🧹 Limpar (vai para a Quarentena; o "esvaziar de vez" é ele que aperta). Para levar arquivos para o HD externo: painel → 💽 Copiar p/ HD (copia e confere). ' +
    'Nunca sugira desligar o antivírus nem mexer em pastas do sistema (Windows, Program Files). Se ele pedir administrador: painel → 🛡️ Reabrir como administrador.\n' : '');
  const REGRA_SITUACAO = '- 📋 SITUAÇÃO (OBRIGATÓRIO): o usuário não é programador e fica perdido se você promete e não faz. NUNCA escreva "vou fazer", "agora vou", "deixa eu" sem FAZER na mesma resposta ' +
    '(com RODAR:, com o bloco filepath do arquivo, ou com a resposta pronta). Se não dá para fazer, diga claramente que não consegue e por quê. ' +
    'Quando a resposta envolver uma tarefa (mexer em arquivo, rodar comando, consertar algo), TERMINE com este bloco, em linhas sozinhas:\nSITUAÇÃO:\n✅ Feito: …\n❌ Não feito: … (ou "nada")\n➡️ Próximo passo: … (diga se é VOCÊ que vai fazer ou se o usuário precisa fazer algo, e o quê, em palavras simples)\n';
  function lerSituacao(t) {
    const m = /(?:^|\n)\s*(?:#+\s*)?\**SITUA[ÇC][ÃA]O:?\**:?\s*\n([\s\S]{0,1500})$/i.exec(String(t || ''));
    if (!m) return null;
    const pega = (re) => { const x = re.exec(m[1]); return x ? x[1].trim() : ''; };
    return { feito: pega(/✅\s*\**Feito:?\**:?\s*(.+)/i), nao: pega(/❌\s*\**N[ãa]o feito:?\**:?\s*(.+)/i), prox: pega(/➡️?\s*\**Pr[óo]ximo passo:?\**:?\s*(.+)/i) };
  }
  // prometeu e não fez? (falou "vou…" mas não mandou comando nem arquivo)
  const PROMESSA = /\b(vou|irei|agora vou|deixa eu|deixe-me|vamos)\s+(fazer|criar|rodar|executar|corrigir|consertar|ajustar|alterar|mudar|gerar|instalar|aplicar|montar|testar|verificar|escrever|atualizar|implementar|adicionar)\b|\b(aguarde|um momento|j[áa] volto|em seguida (eu )?(fa[çc]o|crio|rodo))\b/i;
  const fezAlgo = (t) => /```[^\n]*filepath:|^[\s>*_-]*(RODAR|MONTAR|FAXINA):/im.test(String(t || '')) || /```[\s\S]{200,}```/.test(String(t || ''));
  function cartaoSituacao(msgEl, full) {
    const s = lerSituacao(full);
    const semFeito = !fezAlgo(full) && PROMESSA.test(String(full).replace(/```[\s\S]*?```/g, '').slice(-1500));
    if (s && (s.feito || s.nao || s.prox)) {
      const c = document.createElement('div'); c.className = 'situacao';
      c.innerHTML = '<b>📋 Situação</b>' + (s.feito ? '<div>✅ <b>Feito:</b> ' + SK.esc(s.feito) + '</div>' : '') + (s.nao && !/^(nada|nenhum|—|-)\.?$/i.test(s.nao) ? '<div>❌ <b>Não feito:</b> ' + SK.esc(s.nao) + '</div>' : '') + (s.prox ? '<div>➡️ <b>Próximo passo:</b> ' + SK.esc(s.prox) + '</div>' : '');
      msgEl.appendChild(c);
    }
    if (semFeito) {
      const c = document.createElement('div'); c.className = 'situacao ruim';
      c.innerHTML = '<b>⚠ A IA disse que ia fazer, mas nesta resposta ela NÃO fez nada</b> (não mandou comando nem arquivo).';
      const b = document.createElement('button'); b.className = 'btn small'; b.textContent = '👉 Cobrar: faça agora';
      b.onclick = () => { c.remove(); cobrar(); };
      c.appendChild(document.createElement('br')); c.appendChild(b); msgEl.appendChild(c);
      return true;
    }
    return false;
  }
  let rodadasCobrar = 0;
  function cobrar() {
    inputEl.value = 'Você disse que ia fazer, mas não fez nada na resposta anterior. FAÇA AGORA: mande o comando (RODAR:) ou o arquivo inteiro (bloco filepath), ou diga claramente que NÃO consegue e por quê. Termine com o bloco SITUAÇÃO (✅ Feito / ❌ Não feito / ➡️ Próximo passo).';
    send({ auto: true });
  }

  function resumoProjeto() {
    const lista = fs().list().filter((f) => !f.startsWith('.sk/'));
    const out = ['RESUMO AUTOMÁTICO DO PROJETO:', '- ' + lista.length + ' arquivos.'];
    const pk = lista.filter((f) => /(^|\/)package\.json$/.test(f) && !/node_modules/.test(f)).slice(0, 6);
    pk.forEach((f) => {
      try {
        const j = JSON.parse(fs().read(f) || '{}'), deps = Object.keys(Object.assign({}, j.dependencies, j.devDependencies));
        out.push('- ' + f + ': nome "' + (j.name || '') + '"; comandos: ' + (Object.keys(j.scripts || {}).join(', ') || 'nenhum') + '; ' + deps.length + ' pacotes' + (deps.length ? ' (' + deps.slice(0, 30).join(', ') + (deps.length > 30 ? '…' : '') + ')' : '') + '.');
      } catch { out.push('- ' + f + ': (package.json com erro de escrita)'); }
    });
    const tem = (re) => lista.some((f) => re.test(f));
    const sinais = [];
    if (tem(/(^|\/)index\.html$/)) sinais.push('tem index.html');
    if (tem(/\.tsx?$/)) sinais.push('usa TypeScript');
    if (tem(/\.(jsx|tsx)$/)) sinais.push('usa React');
    if (tem(/(^|\/)vite\.config\./)) sinais.push('Vite');
    if (tem(/(^|\/)app\.json$/) && tem(/(^|\/)eas\.json$/)) sinais.push('Expo/EAS (app de celular)');
    if (tem(/capacitor\.config/)) sinais.push('Capacitor');
    if (tem(/(^|\/)\.replit$|replit\.nix|pnpm-workspace\.yaml/)) sinais.push('veio da Replit (monorepo)');
    if (tem(/(^|\/)server\/|(^|\/)api-server\//)) sinais.push('tem parte de servidor (não roda aqui; só no PC)');
    if (sinais.length) out.push('- Sinais: ' + sinais.join('; ') + '.');
    return out.join('\n');
  }
  // 🦙 Ollama no CELULAR: o modelo roda dentro do Termux e divide a memória com tudo. Pergunta grande = o Android
  // fecha o Termux (e junto a ponte). Então vai uma instrução CURTA, sem a lista de arquivos, e resposta menor.
  const ollamaNoCelular = () => { const k = current(); return !!(k && k.preset === 'ollama' && !window.miniskPC); };
  const MODELO_PESADO = /(nemo|mixtral|:?(7|8|9|11|12|13|14|20|22|27|30|32|34|70)b)/i;
  function systemPromptLeve() {
    let t = 'Você é a assistente de programação do Mini SK (editor de código no navegador do celular). Responda em português do Brasil, simples e curto: o usuário é advogado, não programador. ' +
      'Para criar/alterar arquivo, mande o arquivo inteiro num bloco ```lang filepath:caminho```. Para ver um arquivo, escreva numa linha: LER: caminho.\n' +
      'Versão: ' + String(SK.versaoTexto || '').split(' — ')[0] + '. O Mini SK tem: 📱 Termux (terminal de VERDADE do celular — nunca diga "simulação"; ' + ((SK.termux && SK.termux.ligado) ? 'está LIGADO' : 'está desligado: liga em 📱 Termux → ▶ Ligar tudo') + '), 📸 pontos de volta, ✂️ Fatiador, 🧬 Raio-X, 🧩 Montar, 🖥️ Faxina (no celular, pelo Termux), 🐙 GitHub, 📦 APK, 🗣 voz. ' +
      'No fim de uma tarefa diga: ✅ Feito / ❌ Não feito / ➡️ Próximo passo.';
    if (!freeMode && fs().project) t += '\nPROJETO: ' + fs().project.name + ' (' + fs().list().filter((f) => !f.startsWith('.sk/')).length + ' arquivos)';
    return t;
  }
  // 🧭 17/11: o guia dos outros apps (~14 mil letras) ia em TODA mensagem e saía caro.
  // Agora: só vai inteiro quando a pergunta é sobre os apps (ou se você ligar 🧭 Guia sempre). Nas outras, 1 linha.
  const SOBRE_APPS = /(app|aplicativ|ferrament|vers[aã]o|laborat|mini ?sk|jur[ií]dic|colecionador|colador|ca[çc]a.?bug|meu chat|code studio|guia|como (eu )?(uso|fa[çc]o|abro|ligo)|bot[aã]o|faxina|ollama|francisco|instal)/i;
  function guiaPara(pergunta) {
    if (!window.GuiaMaikon) return '';
    if (SK.pref.get('aiGuia', false) || SOBRE_APPS.test(pergunta || '')) return '\n' + GuiaMaikon.texto + '\n';
    return '\nGUIA: o usuário tem outros apps próprios (Meu Chat, SK Jurídico, Laboratório, Laboratório 2, Caça-Bug, Colecionador, Colador). Se ele perguntar de algum, o guia completo vem junto na próxima pergunta.\n';
  }
  function systemPrompt(pergunta) {
    if (ollamaNoCelular()) return systemPromptLeve();
    const base = 'Você é a assistente de programação do Mini SK. Responda SEMPRE em português do Brasil, de forma simples (o usuário não é programador).\n\n' +
      'REGRAS DE CONVERSA (obrigatórias):\n' +
      '- Nunca diga "vou fazer", "já volto", "aguarde" ou "estou trabalhando nisso": você não continua trabalhando depois de responder. Faça AGORA, nesta resposta, ou diga claramente que não dá e por quê.\n' +
      '- Ao terminar, SEMPRE dê retorno: diga em uma ou duas frases o que você fez (e em quais arquivos) e o que falta.\n' +
      '- Se faltar informação, pergunte UMA coisa objetiva no fim.\n' +
      '- Quando ele pedir um plano, faça o plano primeiro e espere a ordem dele para construir.\n' +
      '- Puxe assunto no fim quando fizer sentido: sugira o próximo passo em uma frase.\n' +
      '- Comandos de terminal (npm install, npm run build…) vão num bloco ```bash: ele tem o botão ▶ Terminal, que roda no terminal ligado (PC, Termux ou Node). Para criar/alterar arquivos, use blocos com filepath: (viram "Aplicar").\n\n' + fichaAmbiente() +
      guiaPara(pergunta);
    if (freeMode || !fs().project) return base + '\nEste é o chat livre (nenhum projeto aberto).';
    const P = fs().project;
    return base + '\n\nREGRAS PARA CÓDIGO:\n' +
      '1. Para criar ou alterar um arquivo, mande o ARQUIVO INTEIRO num bloco assim:\n```html filepath:caminho/arquivo.html\n...código completo...\n```\n' +
      '2. Nunca escreva explicações dentro do bloco de código. Explicação fica fora do bloco.\n' +
      '3. Prefira arquivos pequenos e separados (um assunto por arquivo, até uns 300 linhas). Se um arquivo ficar grande, divida em módulos.\n' +
      '4. Não use Replit, nem serviços pagos escondidos. O projeto precisa abrir pelo index.html.\n' +
      '5. Depois de uma tarefa importante, ACRESCENTE no fim de ' + DIARY + ' (num bloco filepath, o arquivo inteiro) uma entrada curta com a data: o que foi feito, como, decisões, o que falta. Esse diário é a sua memória.\n' +
      '6. Se existir ' + PERFIL + ', siga as regras dele. Só mude o perfil quando o usuário pedir.\n\n' +
      resumoProjeto() + '\n\nPROJETO: ' + P.name + '\nARQUIVOS:\n' + fs().list().filter((f) => !f.startsWith('.sk/')).slice(0, 400).join('\n');
  }
  // 💻 o que apareceu no terminal (PC, Termux ou ⚡ Node): a IA também enxerga, para explicar o erro
  let termBuf = '', termDe = '', termTotal = 0, captura = null;
  const decTerm = new TextDecoder();
  SK.on('terminal-saida', (ev) => {
    if (!ev) return;
    let t = typeof ev.texto === 'string' ? ev.texto : decTerm.decode(ev.texto instanceof Uint8Array ? ev.texto : new Uint8Array(ev.texto || []), { stream: true });
    t = t.replace(/\x1b\[[0-9;?]*[ -\/]*[@-~]/g, '').replace(/\x1b\][^\x07]*\x07/g, '').replace(/\r(?!\n)/g, '\n');
    termDe = ev.de || termDe; termBuf = (termBuf + t).slice(-20000);
    termTotal += t.length; if (captura !== null) captura = (captura + t).slice(-40000);
  });
  let pularTerm = false;
  /** 🤖 botão do terminal: manda as últimas linhas para a IA explicar o erro */
  function perguntarTerminal() {
    const saida = saidaTerminal(80).slice(-6000);
    SK.app.openSide('ai');
    setTimeout(() => {
      if (!inputEl) return;
      if (!saida.trim()) { SK.toast('O terminal ainda não mostrou nada.', 'error'); return; }
      inputEl.value = 'Olhe o que apareceu no terminal (' + (termDe || 'terminal') + '). O que deu errado e o que eu faço? Responda em passos simples, um de cada vez, com o comando exato para eu copiar ou tocar.\n\n```\n' + saida + '\n```';
      pularTerm = true; try { send(); } finally { setTimeout(() => { pularTerm = false; }, 500); }
    }, 300);
  }
  function saidaTerminal(n) { return termBuf.split('\n').filter((l) => l.trim()).slice(-(n || 80)).join('\n'); }
  function contextBlock() {
    if (freeMode || !fs().project) return '';
    const parts = [];
    const perfil = fs().read(PERFIL);
    if (perfil && perfil.trim() && SK.$('#ai-c-diary', box).checked) parts.push('PERFIL DO PROJETO (' + PERFIL + ' — o que o projeto é e as regras dele; siga sempre):\n' + perfil.slice(0, 3000));
    const diary = fs().read(DIARY);
    if (diary && SK.$('#ai-c-diary', box).checked) parts.push('DIÁRIO DO PROJETO (' + DIARY + ', as anotações mais recentes):\n' + diary.slice(-6000));
    const cur = SK.editor.current;
    if (cur && SK.$('#ai-c-file', box).checked) {
      const t = fs().read(cur);
      const lim = ollamaNoCelular() ? 6000 : 60000;
      if (t != null) parts.push('ARQUIVO ABERTO: ' + cur + '\n```\n' + t.slice(0, lim) + (t.length > lim ? '\n…(cortado: arquivo grande)' : '') + '\n```');
    }
    const sel = SK.editor.selection();
    if (sel && SK.$('#ai-c-sel', box).checked) parts.push('TRECHO SELECIONADO:\n```\n' + sel.slice(0, 20000) + '\n```');
    if (!pularTerm && SK.$('#ai-c-term', box) && SK.$('#ai-c-term', box).checked && termBuf.trim()) parts.push('SAÍDA DO TERMINAL (' + (termDe || 'terminal') + ', últimas linhas — o que o usuário está vendo):\n```\n' + saidaTerminal(80).slice(-6000) + '\n```');
    if (SK.$('#ai-c-log', box).checked && SK.preview) { const log = SK.preview.logText; if (log) parts.push('CONSOLE DO PREVIEW (erros e logs):\n' + log.slice(-4000)); }
    return parts.join('\n\n');
  }
  /** Monta as mensagens respeitando o limite de tokens (corta as mais antigas). */
  function buildMessages(userText, imagens) {
    const sys = systemPrompt(userText);
    const ctx = contextBlock();
    const last = { role: 'user', content: (ctx ? ctx + '\n\n---\nPEDIDO:\n' : '') + userText };
    if (imagens && imagens.length) last.imagens = imagens;
    const teto = ollamaNoCelular() ? Math.min(ctxLimit, 3000) : ctxLimit;
    let budget = teto - tok(sys) - tok(last.content) - (imagens ? imagens.length * 1600 : 0);
    const kept = [];
    for (let i = history.length - 1; i >= 0; i--) {
      const m = history[i]; const c = tok(m.content);
      if (budget - c < 0) break;
      budget -= c; kept.unshift({ role: m.role, content: m.content });
    }
    return { sys, messages: kept.concat([last]), dropped: history.length - kept.length, total: teto - budget };
  }
  function updateMeter() {
    if (!meterEl) return;
    const { total, dropped } = buildMessages(inputEl ? inputEl.value : '');
    const pct = Math.min(100, Math.round(total / ctxLimit * 100));
    const ci = curInfo();
    meterEl.innerHTML = '<span class="bar"><i style="width:' + pct + '%"></i></span> ≈ ' + SK.fmt(total) + ' / ' + SK.fmt(ctxLimit) + ' tokens' + (SK.gasto ? SK.esc(SK.gasto.previa(ci.preset, ci.model, total)) : '') + (dropped ? ' · ' + dropped + ' mensagens antigas ficam de fora' : '');
  }

  function loadMemory() {
    history = [];
    if (freeMode || !fs().project) { history = SK.pref.get('aiFreeHistory', []); return; }
    try { const t = fs().read(MEM); if (t) history = JSON.parse(t); } catch { history = []; }
  }
  function saveMemory() {
    const keep = history.slice(-200);
    if (freeMode || !fs().project) { SK.pref.set('aiFreeHistory', keep.slice(-60)); return; }
    fs().write(MEM, JSON.stringify(keep, null, 1), { silent: true });
  }

  // ── A IA pediu arquivo(s) com "LER: caminho": manda com um toque ─────────────
  function acharArquivo(c) {
    const lista = fs().list(), limpo = c.replace(/^\.?\/+/, '');
    return lista.find((f) => f === limpo) || lista.find((f) => f.endsWith('/' + limpo)) || lista.find((f) => f.toLowerCase() === limpo.toLowerCase()) || null;
  }
  function mandarArquivos(caminhos) {
    if (!fs().project) { SK.toast('Abra o projeto primeiro', 'error'); return; }
    const partes = [], faltam = [];
    caminhos.forEach((c) => { const f = acharArquivo(c); const t = f && fs().read(f); if (t == null) faltam.push(c); else partes.push('ARQUIVO PEDIDO: ' + f + '\n```\n' + t.slice(0, 80000) + (t.length > 80000 ? '\n…(cortado: arquivo muito grande)' : '') + '\n```'); });
    if (!partes.length) { SK.toast('Não achei ' + faltam.join(', ') + ' no projeto', 'error'); return; }
    inputEl.value = partes.join('\n\n') + (faltam.length ? '\n\n(Não existem no projeto: ' + faltam.join(', ') + ')' : '') + '\n\nAí estão os arquivos que você pediu. Continue a tarefa.';
    send();
  }

  // ── Memória em arquivo: baixar e trazer de volta (nunca repetir explicação) ──
  function exportarMemoria() {
    const P = fs().project;
    const dados = { app: 'minisk-memoria', versao: 1, projeto: P && !freeMode ? P.name : '(chat livre)', criado: new Date().toISOString(), historico: history, diario: P && !freeMode ? (fs().read(DIARY) || '') : '' };
    SK.download('memoria-' + (dados.projeto || 'chat').replace(/[^\w.-]+/g, '-') + '-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(dados, null, 1), 'application/json');
    SK.toast('💾 Memória baixada (' + history.length + ' mensagens' + (dados.diario ? ' + diário' : '') + ')', 'ok');
  }
  async function importarMemoria(arq) {
    let d; try { d = JSON.parse(await arq.text()); } catch { SK.toast('Arquivo de memória inválido', 'error'); return; }
    const hist = Array.isArray(d) ? d : d.historico;
    if (!Array.isArray(hist) || !hist.every((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')) { SK.toast('Esse arquivo não é uma memória do Mini SK', 'error'); return; }
    const juntar = history.length && await SK.confirm('Já existe conversa aqui (' + history.length + ' mensagens). Juntar a memória trazida no fim? (Cancelar = substituir)', { okText: 'Juntar' });
    history = juntar ? history.concat(hist) : hist.slice();
    saveMemory();
    if (d.diario && fs().project && !freeMode) {
      const atual = fs().read(DIARY) || '';
      fs().write(DIARY, atual && atual !== d.diario ? atual + '\n\n---\n(diário trazido de ' + (d.projeto || 'outro lugar') + ')\n' + d.diario : d.diario);
    }
    renderLog(); SK.toast('📥 Memória trazida: ' + hist.length + ' mensagens', 'ok');
  }

  // ── Mostrar mensagens ───────────────────────────────────────────────────────
  function mdLite(text) {
    const blocks = [];
    let html = text.replace(/```([^\n`]*)\n([\s\S]*?)(?:```|$)/g, (m, info, code) => {
      const fp = (/filepath:\s*([^\s`]+)/.exec(info) || [])[1] || (/^\s*(?:\/\/|#|<!--)\s*(?:arquivo|file|filepath):\s*([^\s>]+)/i.exec(code) || [])[1] || '';
      const lang = (info.trim().split(/\s+/)[0] || '').replace(/^filepath:.*/, '');
      blocks.push({ fp, lang, code: code.replace(/\n$/, '') });
      return '\u0000B' + (blocks.length - 1) + '\u0000';
    });
    html = SK.esc(html)
      .replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
      .replace(/^#{1,4} (.*)$/gm, '<b class="h">$1</b>').replace(/^\s*[-*] (.*)$/gm, '• $1')
      .replace(/\n/g, '<br>');
    html = html.replace(/(^|<br>)\s*(?:<b>)?LER:(?:<\/b>)?\s*(?:<code>)?([^\s<]+?)(?:<\/code>)?(?=<br>|$)/g, (m, ini, cam) =>
      ini + '<button class="btn tiny primary" data-ler="' + cam.replace(/"/g, '') + '">📎 Mandar ' + cam + ' para a IA</button>');
    html = html.replace(/(^|<br>)\s*(?:<b>)?LEVAR PARA O CLAUDE(?:<\/b>)?\s*\.?\s*(?=<br>|$)/gi, (m, ini) =>
      ini + '<button class="btn tiny primary" data-claude="1">📋 Levar para o Claude</button>');
    html = html.replace(/(^|<br>)\s*(?:<b>)?RODAR:(?:<\/b>)?\s*(?:<code>)?(.+?)(?:<\/code>)?\s*(?=<br>|$)/g, (m, ini, c) =>
      ini + '<button class="btn tiny primary" data-rodar="' + c.replace(/"/g, '&quot;') + '" title="Roda no terminal ligado e manda a saída para a IA">▶ Rodar: ' + c + '</button>');
    html = html.replace(/(^|<br>)\s*(?:<b>)?FAXINA:(?:<\/b>)?\s*(?:<code>)?(.*?)(?:<\/code>)?\s*(?=<br>|$)/g, (m, ini) =>
      ini + '<button class="btn tiny primary" data-faxina="1" title="Olha o computador (só olha) e manda o relatório para a IA">🖥️ Fazer o diagnóstico do computador</button>');
    html = html.replace(/(^|<br>)\s*(?:<b>)?MONTAR:(?:<\/b>)?\s*(?:<code>)?(.*?)(?:<\/code>)?\s*(?=<br>|$)/g, (m, ini, c) =>
      ini + '<button class="btn tiny primary" data-montar="' + String(c || 'auto').replace(/"/g, '&quot;') + '" title="Junta as ferramentas HTML (fontes/) em ferramentas/ + hub.html, com 📸 antes">🧩 Montar: ' + (c || 'auto') + '</button>');
    html = html.replace(/(^|<br>)\s*(?:<b>)?PESQUISAR:(?:<\/b>)?\s*([^<]+?)\s*(?=<br>|$)/g, (m, ini, q) =>
      ini + '<button class="btn tiny primary" data-web-q="' + q.replace(/"/g, '&quot;') + '">🌐 Pesquisar: ' + q + '</button>');
    html = html.replace(/(^|<br>)\s*(?:<b>)?ABRIR:(?:<\/b>)?\s*(?:<code>)?(https?:\/\/[^\s<]+?)(?:<\/code>)?\s*(?=<br>|$)/g, (m, ini, u) =>
      ini + '<button class="btn tiny primary" data-web-u="' + u.replace(/"/g, '&quot;') + '">🌐 Abrir ' + u + '</button>');
    html = html.replace(/\u0000B(\d+)\u0000/g, (m, i) => {
      const b = blocks[+i];
      const t = fs().typeOf(b.fp || ('x.' + (b.lang || 'txt')));
      return '<div class="cb" data-b="' + i + '"><div class="cb-head"><span>' + SK.esc(b.fp || b.lang || 'código') + '</span><span class="row tight">' +
        '<button class="btn tiny" data-cb="copy">Copiar</button>' +
        (b.fp ? '<button class="btn tiny primary" data-cb="apply">Aplicar em ' + SK.esc(fs().baseName(b.fp)) + '</button>' : '<button class="btn tiny" data-cb="save">Salvar como…</button>') +
        (!b.fp && (/^(bash|sh|shell|zsh|console|terminal|cmd|bat|powershell|ps1)$/i.test(b.lang || '') || (!b.lang && /^\s*(npm|npx|pnpm|yarn|node|git|cd|ls|dir|mkdir|python3?|pip|pkg)\b/.test(b.code))) ? '<button class="btn tiny primary" data-cb="run" title="Manda para o terminal que estiver ligado">▶ Terminal</button>' : '') +
        '</span></div><pre class="cb-code"><code>' + SK.highlight(b.code, t.lang) + '</code></pre></div>';
    });
    return { html, blocks };
  }
  function renderLog() {
    logEl.innerHTML = '';
    if (!history.length) logEl.innerHTML = '<div class="ai-hello muted">' + (freeMode ? 'Chat livre: pergunte o que quiser.' : 'Peça para criar, explicar ou consertar código deste projeto.') +
      '<br><b>O que ela faz aqui:</b><br>• enxerga o arquivo aberto, o trecho selecionado, a lista de arquivos e o diário' + (freeMode ? ' (com um projeto aberto)' : '') +
      '<br>• pede outros arquivos (botão 📎 Mandar) e cria/altera arquivos na árvore (botão Aplicar — com 📸 ponto de volta)' +
      '<br>• 🌐 pesquisa na internet (DuckDuckGo, grátis) e abre links que você colar' +
      '<br>• 📷 vê prints e fotos (Gemini, Claude e GPT enxergam)' +
      '<br>• ▶ manda comandos para o terminal ligado · 🗣️ conversa por voz' +
      '<br>• 🧭 conhece TODAS as suas ferramentas (Mini SK, Meu Chat, Caça-Bug, jurídico…): pergunte "qual ferramenta uso para…?" ou "como uso o Faxina?"' +
      '<br>• 📋 <b>Levar para o Claude</b>: quando ela não resolver, copia um resumo pronto (sem as chaves) para colar no app do Claude</div>';
    history.forEach((m) => addMsg(m.role, m.content));
    logEl.scrollTop = logEl.scrollHeight;
    updateMeter();
  }
  function addMsg(role, content) {
    const el = document.createElement('div');
    el.className = 'msg ' + role;
    if (role === 'assistant') {
      const r = mdLite(content);
      el.innerHTML = r.html;
      el._blocks = r.blocks;
      if (r.blocks.filter((b) => b.fp).length > 1) {
        const all = document.createElement('button');
        all.className = 'btn small primary'; all.textContent = 'Aplicar todos os ' + r.blocks.filter((b) => b.fp).length + ' arquivos';
        all.onclick = () => applyBlocks(r.blocks.filter((b) => b.fp));
        el.appendChild(all);
      }
    } else if (/^🌐 /.test(content)) {
      const linhas = content.split('\n').filter((l) => /^🌐 /.test(l)).map((l) => l.slice(0, 160));
      el.classList.add('web'); el.textContent = linhas.join('\n') + '\n(o resultado foi entregue para a IA)';
    } else el.textContent = content.length > 1500 ? content.slice(0, 1500) + ' …' : content;
    logEl.appendChild(el);
    return el;
  }
  // ▶ Terminal: manda os comandos para o terminal que estiver ligado (💻 PC / 📱 Termux / ⚡ Node)
  function rodarNoTerminal(codigo) {
    const linhas = String(codigo).split('\n').map((l) => l.replace(/^\s*\$\s?/, '')).filter((l) => l.trim() && !/^\s*(#|\/\/|REM\b)/i.test(l));
    if (!linhas.length) return;
    const cmd = linhas.join(' && ');
    if (SK.termux && SK.termux.ligado) { SK.termux.mandar(cmd); SK.toast('▶ Mandado para o ' + (window.miniskPC ? '💻 Terminal PC' : '📱 Termux') + '. Depois: ⬇ Trazer, para ver os arquivos na árvore.'); return; }
    if (SK.node && SK.node.ligado) { SK.node.mandar(cmd); SK.toast('▶ Mandado para o ⚡ Node.'); return; }
    if (window.miniskPC && SK.termux) { SK.app.openSide('termux'); setTimeout(() => SK.termux.mandar(cmd), 1500); return; }
    SK.copy(cmd); SK.toast('Nenhum terminal ligado: copiei o comando. Abra o ⚡ Node ou o 📱 Termux e cole.', 'error');
  }
  async function applyBlocks(blocks) {
    await SK.checkpoints.auto('Antes da IA alterar ' + blocks.map((b) => b.fp).join(', '));
    blocks.forEach((b) => fs().write(b.fp, b.code + '\n'));
    SK.tree.expandTo(blocks[0].fp);
    SK.editor.open(blocks[0].fp);
    SK.toast(blocks.length === 1 ? 'Aplicado em ' + blocks[0].fp : blocks.length + ' arquivos aplicados');
  }

  // ── Enviar ──────────────────────────────────────────────────────────────────
  async function send(opts) {
    opts = opts || {};
    let text = inputEl.value.trim();
    if ((!text && !anexos.length) || busy) return;
    if (!opts.auto) { rodadasWeb = 0; rodadasCmd = 0; rodadasCobrar = 0; }
    if (!text) text = 'Veja a imagem e me diga o que você vê.';
    const imgs = anexos.slice();
    // 🌐 link colado na mensagem: o Mini SK abre a página e manda o texto junto
    let mostrar = text, links = [];
    if (webOn && SK.web && !opts.auto) links = [...new Set(text.match(/https?:\/\/[^\s<>"'`)\]]+/g) || [])].filter((u) => !/^https?:\/\/(localhost|127\.|10\.|192\.168\.|api\.)/i.test(u)).slice(0, 2);
    if (links.length) {
      inputEl.disabled = true; SK.toast('🌐 Abrindo ' + (links.length > 1 ? links.length + ' links' : 'o link') + '…');
      const bs = await Promise.all(links.map((u) => SK.web.blocoLink(u).catch((e) => ({ texto: '🌐 LINK: ' + u + ' — erro: ' + e.message }))));
      inputEl.disabled = false;
      text += '\n\n' + bs.map((b) => b.texto).join('\n\n');
      mostrar += '\n🌐 (abri ' + links.length + ' link' + (links.length > 1 ? 's' : '') + ' e mandei o texto para a IA)';
    }
    if (imgs.length) mostrar += '\n📷 ' + imgs.map((i) => i.nome).join(', ');
    const { sys, messages, total: tin } = buildMessages(text, imgs);
    const ci = curInfo();
    if (SK.gasto && current() && !(await SK.gasto.antes(ci.preset, ci.model, tin))) return;
    history.push({ role: 'user', content: text + (imgs.length ? '\n[📷 imagem anexada: ' + imgs.map((i) => i.nome).join(', ') + ']' : '') });
    if (logEl.querySelector('.ai-hello')) logEl.innerHTML = '';
    addMsg('user', opts.auto ? text : mostrar);
    inputEl.value = ''; anexos = []; renderAnexos(); updateMeter();
    const out = addMsg('assistant', '…');
    out.classList.add('typing');
    if (ollamaNoCelular() && MODELO_PESADO.test(curInfo().model)) out.innerHTML = '<span class="muted">⚠ O modelo <b>' + SK.esc(curInfo().model) + '</b> é PESADO para celular: o Android costuma fechar o Termux no meio (e a ponte cai junto). Se cair, troque em ⚙️ Chaves por um leve: <b>llama3.2:1b</b>, <b>qwen2.5:1.5b</b> ou <b>gemma3:1b</b>. ⏳ Pensando…</span>';
    else if (current() && current().preset === 'ollama') out.innerHTML = '<span class="muted">⏳ O Ollama está pensando no seu computador… A 1ª resposta demora (ele carrega o modelo na memória: 1 a 3 minutos, ou mais em PC fraco). Não feche o Ollama.</span>';
    busy = new AbortController();
    setBusy(true);
    let full = '', proximo = null;
    try {
      // 🔁 Revezar: se a IA escolhida bater o limite (comum nas grátis), tenta a próxima chave sozinho
      const fila = [current()].concat(revezar ? keys.filter((x) => x && (x.key || x.preset === 'ollama') && x !== current()) : []).filter(Boolean);
      let ultimoErro = null; const errosPorChave = [];
      const juntar = (er) => (er && er.name !== 'AbortError' && errosPorChave.length > 1 ? new Error('Nenhuma IA respondeu. ' + errosPorChave.map((x, i) => (i + 1) + ') ' + x).join(' · ') + (errosPorChave.some((x) => /401|User not found|invalid|inválid/i.test(x)) ? ' — 🔑 A chave com 401 / "User not found" foi apagada ou trocada no site: tire ela em ⚙️ Chaves.' : '')) : er);
      const nomeDe = (k) => ((PRESETS.find((x) => x.id === k.preset) || {}).label || 'chave').replace(/ \(.*\)/, '');
      for (let t = 0; t < fila.length; t++) {
        try {
          full = await chat(messages, sys, (tx) => { full = tx; out.innerHTML = mdLite(tx).html; logEl.scrollTop = logEl.scrollHeight; }, busy.signal, fila[t]);
          if (t > 0) { const nomeK = (PRESETS.find((x) => x.id === fila[t].preset) || {}).label || 'outra chave'; const av = document.createElement('div'); av.className = 'muted small'; av.textContent = '🔁 A IA anterior bateu o limite — respondeu: ' + nomeK.replace(/ \(.*\)/, ''); out.before(av); }
          ultimoErro = null; break;
        } catch (er) {
          ultimoErro = er; errosPorChave.push(nomeDe(fila[t]) + ': ' + (er.message || er));
          if (er.name === 'AbortError' || full || t === fila.length - 1 || !/429|limit|quota|exhaust|rate|overload|503|502|500|Failed to fetch|NetworkError|tempo|unavailable/i.test(er.message || '')) throw juntar(er);
          const nomeK = (PRESETS.find((x) => x.id === fila[t + 1].preset) || {}).label || 'próxima chave';
          out.innerHTML = '<span class="muted">⚠ Limite ou falha nesta IA — tentando ' + SK.esc(nomeK.replace(/ \(.*\)/, '')) + '…</span>';
        }
      }
      if (ultimoErro) throw juntar(ultimoErro);
      if (!full) full = '(sem resposta)';
      history.push({ role: 'assistant', content: full });
      saveMemory();
      out.remove(); const msgEl = addMsg('assistant', full);
      costLine(msgEl, ci, tin, full, false);
      if (((full.match(/```/g) || []).length % 2) === 1) continueBtn(msgEl, 'A resposta parece ter parado no meio de um código.');
      const prometeuSemFazer = cartaoSituacao(msgEl, full);
      SK.emit('ai-resposta', full);
      const pw = pedidosWeb(full);
      const pc = pedidoRodar(full);
      if (pc && agenteOn() && SK.termux && SK.termux.ligado && comandoSeguro(pc) && rodadasCmd < 8) proximo = { cmd: pc };
      else if (pw.length && webOn && SK.web && rodadasWeb < 3) proximo = pw;
      else if (pedidoMontar(full) != null && agenteOn() && rodadasCmd < 8) proximo = { montar: pedidoMontar(full) };
      else if (/^[\s>*_-]*FAXINA:/im.test(String(full).replace(/```[\s\S]*?(```|$)/g, '')) && agenteOn() && rodadasCmd < 8) proximo = { faxina: true };
      else if (prometeuSemFazer && agenteOn() && rodadasCobrar < 2) proximo = { cobrar: true };
      else if (speak && SK.voz && !SK.voz.conversa) SK.voz.falar(full);
    } catch (e) {
      out.classList.remove('typing');
      if (e.name === 'AbortError') { if (full) { history.push({ role: 'assistant', content: full + '\n\n(interrompido)' }); saveMemory(); costLine(out, ci, tin, full, true); continueBtn(out, 'Interrompido.'); } out.insertAdjacentHTML('beforeend', '<div class="muted">(interrompido)</div>'); }
      else { SK.emit('ai-falhou'); history.pop(); out.className = 'msg error'; out.textContent = '⚠ ' + (e.message || e) + (/Failed to fetch|NetworkError/i.test(e.message) ? (current() && current().preset === 'ollama' ? (ollamaNoCelular() ? ' — o Ollama não respondeu. No celular isso quase sempre é o Android FECHANDO o Termux por falta de memória (o modelo é grande demais). Abra o Termux, toque em 🦙 Ligar o Ollama de novo e use um modelo leve: llama3.2:1b, qwen2.5:1.5b ou gemma3:1b (no Termux: ollama pull llama3.2:1b).' : ' — o Ollama não respondeu. Ele está aberto no computador? (No site pelo navegador ele costuma bloquear: use o Mini SK para PC.)') : ' — sem internet, ou o provedor não aceita chamadas direto do navegador.') : ''); }
    }
    busy = null; setBusy(false);
    logEl.scrollTop = logEl.scrollHeight;
    updateMeter();
    if (proximo && proximo.faxina) { rodadasCmd++; executarFaxina(); }
    else if (proximo && proximo.montar != null) { rodadasCmd++; executarMontar(proximo.montar); }
    else if (proximo && proximo.cobrar) { rodadasCobrar++; setTimeout(cobrar, 600); }
    else if (proximo && proximo.cmd) { rodadasCmd++; executarComando(proximo.cmd); }
    else if (proximo) { rodadasWeb++; executarWeb(proximo); }
  }

  // ── 🧩 MONTAR: a IA pede "MONTAR: receita.json" → o Mini SK monta e devolve o resultado para ela ──
  function pedidoMontar(t) {
    const sem = String(t || '').replace(/```[\s\S]*?(```|$)/g, '');
    const m = /^[\s>*_-]*MONTAR:\**\s*`?(.*?)`?\s*$/im.exec(sem);
    return m ? (m[1].trim() || 'auto') : null;
  }
  async function executarFaxina() {
    if (!SK.faxinaPC) return;
    const aviso = document.createElement('div'); aviso.className = 'msg user web'; aviso.textContent = '🖥️ Olhando o computador (só olha)… pode levar 1 ou 2 minutos';
    logEl.appendChild(aviso); logEl.scrollTop = logEl.scrollHeight;
    let rel; try { rel = await SK.faxinaPC.paraIA(); aviso.textContent = '✅ Olhei o computador. Devolvi o relatório para a IA.'; } catch (e) { rel = '❌ Não deu: ' + e.message; aviso.textContent = rel; }
    inputEl.value = '🖥️ RELATÓRIO DA FAXINA DO COMPUTADOR:\n' + rel + '\n\nExplique em português simples o que dá para limpar com segurança, o que NÃO mexer, e o passo a passo no painel 🖥️ Faxina PC. Termine com o bloco SITUAÇÃO.';
    pularTerm = true; try { send({ auto: true }); } finally { setTimeout(() => { pularTerm = false; }, 500); }
  }
  async function executarMontar(arg) {
    if (!SK.montar) return SK.toast('O 🧩 Montar não carregou', 'error');
    const aviso = document.createElement('div'); aviso.className = 'msg user web'; aviso.textContent = '🧩 Montando: ' + arg + ' …';
    logEl.appendChild(aviso); logEl.scrollTop = logEl.scrollHeight;
    let r; try { r = await SK.montar.fazer(arg); aviso.textContent = '✅ Montou: ' + r.feitos.length + ' ferramenta(s)' + (r.pulados.length ? ' · pulou ' + r.pulados.length : '') + '. Devolvi o resultado para a IA.'; }
    catch (e) { r = { texto: '❌ Não deu para montar: ' + e.message }; aviso.textContent = r.texto; }
    inputEl.value = '🧩 RESULTADO DO MONTAR (' + arg + '):\n' + r.texto + '\nContinue: diga ao usuário, em português simples, como testar (abrir ferramentas/hub.html no 👁 Preview) e o que fazer depois. Termine com o bloco SITUAÇÃO.';
    pularTerm = true; try { send({ auto: true }); } finally { setTimeout(() => { pularTerm = false; }, 500); }
  }

  // ── 🤖 AGENTE: a IA pede "RODAR: comando" → o Mini SK roda no terminal ligado, espera terminar e devolve a saída ──
  const agenteOn = () => !!SK.pref.get('aiAgente', false);
  function pedidoRodar(t) {
    const sem = String(t || '').replace(/```[\s\S]*?(```|$)/g, '');
    const m = /^[\s>*_-]*RODAR:\**\s*`?(.+?)`?\s*$/im.exec(sem);
    return m ? m[1].trim() : '';
  }
  // só roda sozinho o que não apaga nem estraga; o resto precisa do toque do usuário
  const PERIGO = /(^|[\s;&|(])(rm|rmdir|del|erase|rd|format|mkfs|dd|shutdown|reboot|sudo|su|chmod|chown|kill|pkill|killall|taskkill|reg|diskpart|bcdedit|cipher)\b|git\s+(push|reset|clean|checkout\s+--|rebase)|--force|-rf\b|\bdrop\b|truncate|npm\s+(publish|unpublish)|curl[^|]*\|\s*(ba)?sh|wget[^|]*\|\s*(ba)?sh|>\s*\/(?!dev\/null)|:\(\)\s*\{/i;
  const comandoSeguro = (c) => !!c && c.length < 600 && !PERIGO.test(c);
  let cmdRodando = false;
  async function executarComando(cmd) {
    if (cmdRodando) return;
    if (!(SK.termux && SK.termux.ligado)) { SK.toast('Ligue o terminal primeiro (💻/📱 → ▶ Ligar tudo). Copiei o comando.', 'error'); SK.copy(cmd); return; }
    if (!comandoSeguro(cmd) && !(await SK.confirm('A IA quer rodar um comando que pode APAGAR ou MUDAR coisas:\n\n' + cmd + '\n\nRodar mesmo assim?', { okText: 'Rodar', danger: true }))) return;
    cmdRodando = true;
    const aviso = document.createElement('div'); aviso.className = 'msg user web';
    aviso.textContent = '▶ Rodando: ' + cmd + ' … (espero terminar)';
    logEl.appendChild(aviso); logEl.scrollTop = logEl.scrollHeight;
    captura = ''; let ultimo = termTotal, quieto = 0, total = 0;
    SK.termux.mandar(cmd, true);
    // terminou quando o terminal fica 4 s sem escrever nada (até 10 minutos, para npm install)
    while (total < 600000) {
      await new Promise((r) => setTimeout(r, 1000)); total += 1000;
      if (termTotal !== ultimo) { ultimo = termTotal; quieto = 0; } else quieto += 1000;
      if (quieto >= 4000 && captura) break;
      if (quieto >= 15000) break;
      aviso.textContent = '▶ Rodando: ' + cmd + ' … ' + Math.round(total / 1000) + ' s';
    }
    aviso.textContent = (total >= 600000 ? '⏱ Ainda rodando depois de 10 min (parei de esperar): ' : '✅ Rodou: ') + cmd + ' — ' + Math.round(total / 1000) + ' s. Devolvi o resultado para a IA.'; cmdRodando = false;
    // o buffer guarda só os últimos 20 mil caracteres: se encheu, pega o fim
    const novo = String(captura || '').split('\n').filter((l) => l.trim()).join('\n'); captura = null;
    const saida = novo.length > 6000 ? '…(começo cortado)\n' + novo.slice(-6000) : novo;
    inputEl.value = '🖥 RESULTADO DO COMANDO: ' + cmd + (total >= 600000 ? ' (ainda rodando depois de 10 min — parei de esperar)' : '') + '\n```\n' + (saida || '(não apareceu nada)') + '\n```\nContinue a tarefa com isso: se deu erro, corrija; se precisa de outro comando, peça com RODAR:. Termine SEMPRE com o bloco SITUAÇÃO (✅ Feito / ❌ Não feito / ➡️ Próximo passo).';
    pularTerm = true; try { send({ auto: true }); } finally { setTimeout(() => { pularTerm = false; }, 500); }
  }

  // ── 🌐 A IA pediu "PESQUISAR: …" ou "ABRIR: https://…": o Mini SK busca e devolve para ela ──
  function pedidosWeb(t) {
    const sem = String(t || '').replace(/```[\s\S]*?(```|$)/g, '');
    const out = []; let m;
    const re = /^[\s>*_-]*(PESQUISAR|ABRIR):\**\s*(.+?)\s*$/gim;
    while ((m = re.exec(sem)) && out.length < 2) {
      const v = m[2].replace(/^[`*"']+|[`*"']+$/g, '').trim();
      if (!v) continue;
      if (/^abrir$/i.test(m[1])) { const u = (v.match(/https?:\/\/\S+/) || [])[0]; if (u) out.push({ tipo: 'u', v: u.replace(/[).,;]+$/, '') }); }
      else out.push({ tipo: 'q', v });
    }
    return out;
  }
  async function executarWeb(pedidos) {
    if (!SK.web || busy) return;
    const aviso = document.createElement('div'); aviso.className = 'msg user web';
    aviso.textContent = '🌐 ' + pedidos.map((p) => (p.tipo === 'q' ? 'Pesquisando: ' + p.v : 'Abrindo: ' + p.v)).join(' · ') + ' …';
    logEl.appendChild(aviso); logEl.scrollTop = logEl.scrollHeight;
    const blocos = await Promise.all(pedidos.map((p) => (p.tipo === 'q' ? SK.web.blocoPesquisa(p.v) : SK.web.blocoLink(p.v)).catch((e) => ({ texto: '🌐 ' + p.v + ' — erro: ' + e.message }))));
    aviso.remove();
    inputEl.value = blocos.map((b) => b.texto).join('\n\n') + '\n\nAí está o que veio da internet. Agora responda o meu pedido anterior com isso (não peça outra pesquisa se já der para responder).';
    send({ auto: true });
  }

  // ── 📷 Anexar imagem (foto, print) ou arquivo de texto ─────────────────────
  function lerComoDataURL(f) { return new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => erro(r.error); r.readAsDataURL(f); }); }
  async function reduzirImagem(f) {
    const url = await lerComoDataURL(f);
    try {
      const img = await new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = url; });
      const MAX = 1568, esc = Math.min(1, MAX / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      if (esc >= 1 && f.size < 1.5e6 && /^image\/(png|jpeg|webp|gif)$/.test(f.type)) return { tipo: f.type, b64: url.split(',')[1] };
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.naturalWidth * esc)); c.height = Math.max(1, Math.round(img.naturalHeight * esc));
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      return { tipo: 'image/jpeg', b64: c.toDataURL('image/jpeg', 0.85).split(',')[1] };
    } catch (e) { return { tipo: f.type || 'image/png', b64: url.split(',')[1] }; }
  }
  async function anexar(files) {
    for (const f of Array.from(files || [])) {
      if (/^image\//.test(f.type) || /\.(png|jpe?g|webp|gif|bmp|heic)$/i.test(f.name)) {
        if (anexos.length >= 4) { SK.toast('No máximo 4 imagens por mensagem', 'error'); break; }
        try { const r = await reduzirImagem(f); anexos.push({ nome: f.name || 'imagem', tipo: r.tipo, b64: r.b64 }); } catch (e) { SK.toast('Não consegui ler ' + f.name, 'error'); }
      } else if (f.size < 400000 && (/^text\/|json|javascript|xml/.test(f.type) || /\.(txt|md|js|ts|tsx|jsx|json|html|css|py|java|kt|xml|yml|yaml|csv|log|env\.example)$/i.test(f.name))) {
        const t = await f.text();
        inputEl.value += (inputEl.value ? '\n\n' : '') + 'ARQUIVO ANEXADO: ' + f.name + '\n```\n' + t + '\n```\n';
      } else SK.toast('📎 ' + f.name + ': aqui só vão imagens e arquivos de texto. (PDF/Word: copie o texto e cole.)', 'error');
    }
    renderAnexos(); updateMeter();
  }
  function renderAnexos() {
    const d = box && SK.$('#ai-anexos', box); if (!d) return;
    d.hidden = !anexos.length;
    d.innerHTML = anexos.map((a, i) => '<span class="ai-anexo"><img alt="" src="data:' + a.tipo + ';base64,' + a.b64 + '"><button class="btn tiny" data-tirar="' + i + '" title="Tirar">✕</button></span>').join('');
  }
  /** 💰 linha de gasto embaixo da resposta */
  function costLine(el, ci, tin, full, partial) {
    if (!SK.gasto || !el) return;
    const u = lastUsage;
    const t = SK.gasto.registra({ preset: ci.preset, model: ci.model, tin: u ? u.in : tin, tout: u ? u.out : tok(full), estimado: !u || partial });
    const d = document.createElement('div'); d.className = 'ai-cost muted small'; d.textContent = t; el.appendChild(d);
  }
  /** ▶ Continuar de onde parou (quando a resposta foi cortada) */
  function continueBtn(el, why) {
    const b = document.createElement('button'); b.className = 'btn small';
    b.textContent = '▶ Continuar de onde parou'; b.title = why;
    b.onclick = () => { b.remove(); inputEl.value = 'Continue exatamente de onde parou, sem repetir nada do que já escreveu. Se estava no meio de um arquivo, mande o arquivo inteiro de novo num bloco filepath.'; send(); };
    el.appendChild(b);
  }
  function setBusy(on) {
    SK.$('#ai-send', box).hidden = on; SK.$('#ai-stop', box).hidden = !on;
  }

  // ── Interface ───────────────────────────────────────────────────────────────
  function build(container) {
    box = container;
    box.innerHTML =
      '<div class="ai-top row wrap">' +
      '<select class="inp" id="ai-key" aria-label="Qual chave usar"></select>' +
      '<button class="btn small" id="ai-keys-btn">⚙️ Chaves</button>' +
      '<label class="chk"><input type="checkbox" id="ai-free"> Chat livre</label>' +
      '<label class="chk"><input type="checkbox" id="ai-speak"> 🔊 Falar</label>' +
      '<label class="chk" title="Se a IA bater o limite do dia (comum nas grátis), passa sozinho para a próxima chave da lista"><input type="checkbox" id="ai-revezar"> 🔁 Revezar grátis</label>' +
      '<label class="chk" title="A IA pode pesquisar no DuckDuckGo (grátis) e abrir os links que você colar"><input type="checkbox" id="ai-web"> 🌐 Internet</label>' +
      '<button class="btn small" id="ai-plano" title="Monta um pedido para a IA criar um plano de conserto do projeto aberto">📋 Plano de conserto</button>' +
      '<button class="btn small" id="ai-claude" title="Copia um resumo pronto (pedido, conversa, erros, projeto — sem as chaves) para colar no app do Claude">📋 Levar para o Claude</button>' +
      '</div>' +
      '<div class="ai-keys" id="ai-keys" hidden></div>' +
      '<div class="ai-log" id="ai-log" aria-live="polite"></div>' +
      '<div class="ai-ctx row wrap" id="ai-ctx">' +
      '<label class="chk"><input type="checkbox" id="ai-c-file" checked> Arquivo aberto</label>' +
      '<label class="chk"><input type="checkbox" id="ai-c-sel" checked> Trecho selecionado</label>' +
      '<label class="chk" title="O perfil (.sk/perfil.md) e o diário (.sk/diario.md) do projeto vão junto"><input type="checkbox" id="ai-c-diary" checked> Perfil e diário</label>' +
      '<button class="btn tiny" id="ai-perfil" title="Abrir o perfil do projeto: o que ele é e as regras que a IA deve seguir">👤 Perfil</button>' +
      '<label class="chk"><input type="checkbox" id="ai-c-log"> Erros do preview</label>' +
      '<label class="chk" title="As últimas linhas do terminal (PC, Termux ou Node) vão junto"><input type="checkbox" id="ai-c-term"' + (SK.pref.get('aiCtxTerm', true) ? ' checked' : '') + '> 💻 Terminal</label>' +
      '<label class="chk" title="Liga = o guia de TODOS os seus apps vai em toda mensagem (mais caro). Desligado = só vai quando você pergunta de um app (mais barato)."><input type="checkbox" id="ai-c-guia"' + (SK.pref.get('aiGuia', false) ? ' checked' : '') + '> 🧭 Guia sempre</label>' +
      '<label class="chk" title="A IA roda SOZINHA os comandos seguros que ela pedir (RODAR:), lê o resultado e continua — até 8 seguidos. Comando que apaga ou muda coisas sempre pergunta antes."><input type="checkbox" id="ai-c-agente"' + (SK.pref.get('aiAgente', false) ? ' checked' : '') + '> 🤖 Agente</label>' +
      '</div>' +
      '<div class="ai-meter muted" id="ai-meter"></div>' +
      '<button class="ai-gasto" id="ai-gasto" title="Ver gasto, limite do mês e preços"></button>' +
      '<div class="ai-voz-status muted small" id="ai-voz-status" hidden></div>' +
      '<details class="ai-voz-aj"><summary class="small muted">🎚️ Voz (Francisca · 1,15 · tom 0,95 · pausa 3 s)</summary><div id="ai-voz-aj"></div></details>' +
      '<div class="ai-input">' +
      '<div class="ai-anexos row wrap" id="ai-anexos" hidden></div>' +
      '<textarea class="inp" id="ai-in" rows="3" placeholder="Ex.: crie uma página de login em arquivos separados (html, css, js)"></textarea>' +
      '<div class="row wrap">' +
      '<button class="btn primary" id="ai-send">Enviar</button><button class="btn danger" id="ai-stop" hidden>Parar</button>' +
      '<button class="btn small" id="ai-mic" title="Ditar">🎤</button>' +
      '<button class="btn small" id="ai-foto" title="Anexar foto, print ou arquivo de texto para a IA ver">📷</button><input type="file" id="ai-foto-in" accept="image/*,.txt,.md,.js,.ts,.tsx,.jsx,.json,.html,.css,.py,.log,.csv,.xml,.yml,.yaml" multiple hidden>' +
      '<button class="btn small" id="ai-conversa" title="Modo conversa: fale, pare 3 segundos, ele responde em voz alta e volta a ouvir">🗣️ Conversa</button>' +
      '<label class="chk muted">Limite <select class="inp tiny" id="ai-limit">' + [8000, 16000, 24000, 32000, 64000, 128000, 200000].map((n) => '<option value="' + n + '"' + (n === ctxLimit ? ' selected' : '') + '>' + SK.fmt(n) + '</option>').join('') + '</select> tokens</label>' +
      '<button class="btn small" id="ai-clear" title="Apagar a conversa deste projeto">Limpar conversa</button>' +
      '<button class="btn small" id="ai-mem-out" title="Baixar a conversa e o diário num arquivo .json (para trazer de volta depois, em qualquer aparelho)">⬇ Memória</button>' +
      '<button class="btn small" id="ai-mem-in" title="Trazer uma memória (.json) baixada antes">⬆ Memória</button><input type="file" id="ai-mem-file" accept=".json,application/json" hidden>' +
      '<button class="btn small" id="ai-mem-pico" title="Escolher só um pedaço da conversa, dividir, trazer conversa do ChatGPT/Claude">✂️ Picotar</button>' +
      '</div></div>';
    logEl = SK.$('#ai-log', box); inputEl = SK.$('#ai-in', box); meterEl = SK.$('#ai-meter', box);
    const gEl = SK.$('#ai-gasto', box);
    const renderGasto = () => { if (SK.gasto) gEl.innerHTML = SK.gasto.resumoHTML(); else gEl.hidden = true; };
    gEl.onclick = () => SK.gasto && SK.gasto.painel();
    SK.on('gasto-mudou', () => { renderGasto(); updateMeter(); }); renderGasto();
    SK.$('#ai-free', box).checked = freeMode; SK.$('#ai-speak', box).checked = speak;
    SK.$('#ai-send', box).onclick = send;
    SK.$('#ai-stop', box).onclick = () => busy && busy.abort();
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } });
    inputEl.addEventListener('input', SK.debounce(updateMeter, 300));
    SK.$('#ai-ctx', box).addEventListener('change', updateMeter);
    SK.$('#ai-c-term', box).addEventListener('change', (e) => SK.pref.set('aiCtxTerm', e.target.checked));
    SK.$('#ai-c-guia', box).addEventListener('change', (e) => { SK.pref.set('aiGuia', e.target.checked); SK.toast(e.target.checked ? '🧭 Guia sempre ligado: a IA sabe de todos os seus apps em toda mensagem (gasta mais).' : '🧭 Guia econômico: só vai quando você pergunta de um app.'); });
    SK.$('#ai-perfil', box).onclick = () => {
      if (freeMode || !fs().project) return SK.toast('Abra um projeto primeiro.', 'error');
      if (!fs().exists(PERFIL)) fs().write(PERFIL, '# 👤 Perfil do projeto\n\n(Escreva aqui, do seu jeito. A IA lê isto em toda pergunta deste projeto e segue.)\n\n## O que é este projeto\n- \n\n## Para quem é\n- \n\n## Regras que a IA deve seguir\n- Português do Brasil, simples.\n- Arquivo inteiro, nunca "troque este pedaço".\n- \n');
      SK.editor.open(PERFIL);
    };
    SK.$('#ai-c-agente', box).addEventListener('change', (e) => { SK.pref.set('aiAgente', e.target.checked); if (e.target.checked) SK.toast('🤖 Agente ligado: com o terminal ligado, a IA roda sozinha os comandos seguros, lê o resultado e continua. Comando que apaga sempre pergunta.'); });
    SK.$('#ai-limit', box).onchange = (e) => { ctxLimit = +e.target.value; SK.pref.set('aiCtx', ctxLimit); updateMeter(); };
    SK.$('#ai-free', box).onchange = (e) => { freeMode = e.target.checked; SK.pref.set('aiFree', freeMode); SK.$('#ai-ctx', box).hidden = freeMode; loadMemory(); renderLog(); };
    SK.$('#ai-speak', box).onchange = (e) => { speak = e.target.checked; SK.pref.set('aiSpeak', speak); if (!speak && 'speechSynthesis' in window) speechSynthesis.cancel(); };
    SK.$('#ai-key', box).onchange = (e) => { activeKey = e.target.value; saveKeys(); };
    SK.$('#ai-revezar', box).checked = revezar;
    SK.$('#ai-revezar', box).onchange = (e) => { revezar = e.target.checked; SK.pref.set('aiRevezar', revezar); };
    SK.$('#ai-web', box).checked = webOn;
    SK.$('#ai-web', box).onchange = (e) => { webOn = e.target.checked; SK.pref.set('aiWeb', webOn); SK.toast(webOn ? '🌐 A IA pode pesquisar na internet e abrir links' : 'IA sem internet'); };
    SK.$('#ai-foto', box).onclick = () => SK.$('#ai-foto-in', box).click();
    SK.$('#ai-foto-in', box).onchange = (e) => { const fs2 = Array.from(e.target.files || []); e.target.value = ''; anexar(fs2); };
    SK.$('#ai-anexos', box).onclick = (e) => { const b = e.target.closest('[data-tirar]'); if (b) { anexos.splice(+b.dataset.tirar, 1); renderAnexos(); updateMeter(); } };
    inputEl.addEventListener('paste', (e) => { const fsx = Array.from((e.clipboardData && e.clipboardData.files) || []).filter((f) => /^image\//.test(f.type)); if (fsx.length) { e.preventDefault(); anexar(fsx); } });
    SK.$('#ai-plano', box).onclick = () => {
      inputEl.value = 'Quero consertar este projeto, um passo de cada vez. Olhe os arquivos que estão no contexto e me entregue um PLANO DE CONSERTO em português simples (sou advogado, não programador):\n' +
        '1. O que o projeto faz (em 3 linhas).\n2. Lista dos problemas que você encontrar, do mais grave para o menos grave, com o ARQUIVO e a LINHA de cada um.\n' +
        '3. Para cada problema: o que ele causa na tela e como consertar.\n4. A ordem certa de conserto, em passos pequenos que eu consiga testar um por um.\n' +
        '5. O que está faltando no projeto (arquivos, bibliotecas, configurações).\nNÃO mande código ainda — só o plano. Depois eu peço o conserto de cada passo.';
      inputEl.focus(); SK.toast('📋 Pedido de plano pronto — confira e toque em Enviar');
    };
    SK.$('#ai-claude', box).onclick = levarParaClaude;
    SK.$('#ai-keys-btn', box).onclick = () => { const k = SK.$('#ai-keys', box); k.hidden = !k.hidden; if (!k.hidden) renderKeys(); };
    SK.$('#ai-clear', box).onclick = async () => { if (await SK.confirm('Apagar a conversa guardada' + (freeMode ? ' do chat livre' : ' deste projeto') + '? O diário (.sk/diario.md) continua.', { danger: true, okText: 'Apagar' })) { history = []; saveMemory(); renderLog(); } };
    SK.$('#ai-mic', box).onclick = dictate;
    SK.$('#ai-mem-out', box).onclick = exportarMemoria;
    SK.$('#ai-mem-in', box).onclick = () => SK.$('#ai-mem-file', box).click();
    SK.$('#ai-mem-pico', box).onclick = () => SK.app.openSide('imp');
    SK.$('#ai-mem-file', box).onchange = (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) importarMemoria(f); };
    // 🗣️ Modo conversa
    const vozSt = SK.$('#ai-voz-status', box), vozBtn = SK.$('#ai-conversa', box), vozAj = SK.$('#ai-voz-aj', box);
    const montarAj = () => { if (SK.voz) { vozAj.innerHTML = SK.voz.ajustesHTML(); SK.voz.ligarAjustes(vozAj); } };
    montarAj(); SK.on('voz-lista', montarAj);
    vozBtn.onclick = () => {
      if (!SK.voz) return;
      if (SK.voz.conversa) { SK.voz.desligar(); return; }
      if (SK.voz.ligar((t) => { inputEl.value = t; send(); })) SK.toast('🗣️ Pode falar. Quando parar ' + SK.voz.cfg().pausa + ' segundos, eu mando.');
    };
    const ROT = { ouvindo: '🎙️ Ouvindo… (pare de falar para enviar)', pensando: '🤖 Pensando…', falando: '🔊 Falando… (toque em ⏹ Parar conversa para interromper)', parado: '', desligado: '' };
    SK.on('voz-estado', (e) => {
      const ativa = SK.voz && SK.voz.conversa;
      vozBtn.textContent = ativa ? '⏹ Parar conversa' : '🗣️ Conversa';
      vozBtn.classList.toggle('danger', !!ativa);
      vozSt.hidden = !ativa || !ROT[e]; vozSt.textContent = ROT[e] || '';
    });
    SK.on('voz-ouvindo', (t) => { if (SK.voz && SK.voz.conversa) { vozSt.hidden = false; vozSt.textContent = '🎙️ ' + (t || 'Ouvindo…'); } });
    logEl.addEventListener('click', onCodeBtn);
    SK.$('#ai-ctx', box).hidden = freeMode;
    renderKeySelect();
  }
  function onCodeBtn(e) {
    const lb = e.target.closest('[data-ler]');
    if (lb) { mandarArquivos([lb.dataset.ler]); return; }
    if (e.target.closest('[data-claude]')) { levarParaClaude(); return; }
    if (e.target.closest('[data-faxina]')) { rodadasCmd = 0; executarFaxina(); return; }
    const mb = e.target.closest('[data-montar]');
    if (mb) { rodadasCmd = 0; executarMontar(mb.dataset.montar); return; }
    const rb = e.target.closest('[data-rodar]');
    if (rb) { rodadasCmd = 0; executarComando(rb.dataset.rodar); return; }
    const wq = e.target.closest('[data-web-q],[data-web-u]');
    if (wq) { if (!SK.web) return; rodadasWeb = 0; executarWeb([wq.dataset.webQ ? { tipo: 'q', v: wq.dataset.webQ } : { tipo: 'u', v: wq.dataset.webU }]); return; }
    const b = e.target.closest('[data-cb]'); if (!b) return;
    const msg = b.closest('.msg'); const i = +b.closest('.cb').dataset.b; const blk = msg._blocks && msg._blocks[i];
    if (!blk) return;
    if (b.dataset.cb === 'copy') SK.copy(blk.code);
    if (b.dataset.cb === 'apply') applyBlocks([blk]);
    if (b.dataset.cb === 'run') rodarNoTerminal(blk.code);
    if (b.dataset.cb === 'save') SK.prompt('Salvar em qual arquivo?', 'novo.' + (blk.lang || 'txt'), { okText: 'Salvar' }).then((p) => { if (p) applyBlocks([{ fp: p, code: blk.code }]); });
  }
  // 📋 Levar para o Claude: resumo pronto (sem chaves) — copia e oferece baixar
  async function levarParaClaude() {
    if (!window.GuiaMaikon) { SK.toast('Falta js/lib/guia-maikon.js', 'error'); return; }
    const P = !freeMode && fs().project;
    const erros = SK.cacador && SK.cacador.lista && SK.cacador.lista.length ? SK.cacador.lista.slice(-15).map((x) => x.quando + ' · ' + x.de + ': ' + String(x.msg).split('\n')[0].slice(0, 300) + (x.vezes > 1 ? ' (' + x.vezes + 'x)' : '')).join('\n') : '';
    const t = GuiaMaikon.resumoParaClaude({
      app: 'Mini SK', versao: 'v' + (SK.versaoTexto || '').split(' ')[0],
      projeto: P ? P.name : '', arquivos: P ? fs().list().filter((f) => !f.startsWith('.sk/')).length : 0, aberto: P ? SK.editor.current : '',
      conversa: history.map((m) => ({ quem: m.role === 'user' ? 'eu' : 'ia', texto: m.content.replace(/^[\s\S]*?\n---\nPEDIDO:\n/, '') })),
      erros, extra: P && fs().read(DIARY) ? '## Diário do projeto (fim)\n' + fs().read(DIARY).slice(-1500) : '',
    });
    try { await SK.copy(t); } catch (e) {}
    const baixar = await SK.confirm('📋 Copiei o resumo para o Claude (' + Math.round(t.length / 1000) + ' mil letras, sem as suas chaves). Agora abra o app do Claude e COLE.\n\nQuer também baixar como arquivo .md (para anexar, se for grande)?', { okText: '⬇ Baixar também', cancelText: 'Só copiar' });
    if (baixar) SK.download('para-o-claude-' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.md', t, 'text/markdown');
  }
  function dictate() {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { SK.toast('Este navegador não tem ditado por voz', 'error'); return; }
    const r = new R(); r.lang = 'pt-BR'; r.interimResults = false;
    r.onresult = (ev) => { inputEl.value += (inputEl.value ? ' ' : '') + ev.results[0][0].transcript; updateMeter(); };
    r.onerror = (ev) => SK.toast('Ditado: ' + ev.error, 'error');
    r.start(); SK.toast('Fale agora…');
  }

  function renderKeySelect() {
    const s = SK.$('#ai-key', box);
    if (!keys.length) { s.innerHTML = '<option value="">Sem chave — toque em ⚙️ Chaves</option>'; return; }
    if (!keys.find((k) => k.id === activeKey)) activeKey = keys[0].id;
    s.innerHTML = keys.map((k) => { const p = PRESETS.find((x) => x.id === k.preset) || {}; return '<option value="' + k.id + '"' + (k.id === activeKey ? ' selected' : '') + '>' + SK.esc((p.label || 'Chave').replace(/ \(.*\)/, '') + ' · ' + (k.model || p.model || '?')) + '</option>'; }).join('');
  }
  function renderKeys() {
    const el = SK.$('#ai-keys', box);
    el.innerHTML = '<p class="muted small">As chaves ficam só neste aparelho (no navegador). Groq e Gemini têm opção grátis.</p>' +
      keys.map((k) => {
        const p = PRESETS.find((x) => x.id === k.preset) || PRESETS[PRESETS.length - 1];
        return '<div class="key-card" data-k="' + k.id + '">' +
          '<div class="row wrap"><select class="inp" data-f="preset">' + PRESETS.map((x) => '<option value="' + x.id + '"' + (x.id === k.preset ? ' selected' : '') + '>' + SK.esc(x.label) + '</option>').join('') + '</select>' +
          '<button class="btn tiny danger" data-f="del">Remover</button></div>' +
          '<input class="inp mono" type="password" data-f="key" placeholder="Cole a chave aqui" value="' + SK.esc(k.key) + '">' +
          (p.id === 'custom' ? '<input class="inp mono" data-f="base" placeholder="URL base, ex.: https://api.exemplo.com/v1" value="' + SK.esc(k.base || '') + '">' : '') +
          '<div class="row"><input class="inp mono grow" data-f="model" list="ml-' + k.id + '" placeholder="Modelo (' + SK.esc(p.model || 'nome do modelo') + ')" value="' + SK.esc(k.model || '') + '"><datalist id="ml-' + k.id + '">' + (k.models || []).map((m) => '<option value="' + SK.esc(m) + '">').join('') + '</datalist>' +
          '<button class="btn tiny" data-f="models">🔄 Buscar modelos</button>' + (p.id === 'ollama' ? '<button class="btn tiny primary" data-f="ollama-teste">🧪 Testar o Ollama</button>' + (window.miniskPC && window.miniskPC.desligarOllama ? '<button class="btn tiny" data-f="ollama-ligar">▶ Ligar</button><button class="btn tiny danger" data-f="ollama-desligar">⏹ Desligar</button>' : '') + '<button class="btn tiny" data-f="ollama-catalogo">📚 Escolher modelo (lista pronta)</button>' : '<button class="btn tiny" data-f="test">Testar</button>') + '</div>' +
          '<div class="muted small" data-f="msg">' + (p.site ? 'Pegar chave: ' + SK.esc(p.site) : '') + '</div></div>';
      }).join('') +
      '<button class="btn small primary" id="ai-add-key">＋ Adicionar chave</button>';
    SK.$('#ai-add-key', el).onclick = () => { const id = SK.uid(); keys.push({ id, preset: 'groq', key: '', model: '' }); activeKey = activeKey || id; saveKeys(); renderKeys(); renderKeySelect(); };
    el.oninput = el.onchange = (e) => {
      const card = e.target.closest('[data-k]'); if (!card) return;
      const k = keys.find((x) => x.id === card.dataset.k); const f = e.target.dataset.f;
      if (f === 'key') { k.key = e.target.value.trim(); const d = detect(k.key); if (d && d.id !== k.preset) { k.preset = d.id; k.model = ''; saveKeys(); renderKeys(); renderKeySelect(); return; } }
      if (f === 'preset' && e.type === 'change') { k.preset = e.target.value; k.model = ''; saveKeys(); renderKeys(); renderKeySelect(); return; }
      if (f === 'model') k.model = e.target.value.trim();
      if (f === 'base') k.base = e.target.value.trim();
      saveKeys(); if (f === 'model') renderKeySelect();
    };
    el.onclick = async (e) => {
      const b = e.target.closest('button[data-f]'); if (!b) return;
      const card = b.closest('[data-k]'); const k = keys.find((x) => x.id === card.dataset.k); const msg = SK.$('[data-f="msg"]', card);
      if (b.dataset.f === 'del') { keys = keys.filter((x) => x !== k); if (activeKey === k.id) activeKey = keys[0] ? keys[0].id : null; saveKeys(); renderKeys(); renderKeySelect(); return; }
      if (b.dataset.f === 'models') {
        msg.textContent = 'Buscando…';
        try { k.models = await listModels(k); saveKeys(); const prev = k.model; renderKeys(); const m2 = SK.$('[data-k="' + k.id + '"] [data-f="msg"]', el); m2.textContent = k.models.length + ' modelos disponíveis na sua chave. Toque no campo Modelo para escolher.' + (prev && !k.models.includes(prev) ? ' Atenção: "' + prev + '" não está na lista.' : ''); }
        catch (err) { msg.textContent = '⚠ ' + err.message; }
      }
      if (b.dataset.f === 'ollama-teste') { testarOllama(k, msg); return; }
      if (b.dataset.f === 'ollama-catalogo') { catalogoOllama(k, msg); return; }
      if (b.dataset.f === 'ollama-desligar') { msg.textContent = 'Desligando o Ollama…'; try { await window.miniskPC.desligarOllama(); } catch {} await new Promise((ok) => setTimeout(ok, 1500)); let on = false; try { on = (await fetch('http://127.0.0.1:11434/api/version', { signal: AbortSignal.timeout(2500) })).ok; } catch {} msg.innerHTML = on ? '⚠ Ainda ligado. Feche a lhama 🦙 perto do relógio (botão direito → Quit).' : '🔴 <b>Ollama desligado.</b> Para ligar de novo: ▶ Ligar (ou 🧪 Testar, que liga sozinho).'; return; }
      if (b.dataset.f === 'ollama-ligar') { msg.textContent = 'Ligando o Ollama…'; let r = ''; try { r = await window.miniskPC.ligarOllama(); } catch (er) { r = er.message; } msg.innerHTML = /liguei|já estava/.test(r) ? '🟢 <b>Ollama ligado</b> (' + SK.esc(r) + '). Agora: 🧪 Testar o Ollama.' : '❌ ' + SK.esc(r) + '. Instale em ollama.com/download.'; return; }
      if (b.dataset.f === 'test') {
        msg.textContent = 'Testando…';
        const keep = activeKey; activeKey = k.id;
        try { const t = await chat([{ role: 'user', content: 'Responda só: OK' }], 'Responda apenas OK.', () => {}); msg.textContent = '✅ Funcionando: "' + t.slice(0, 40) + '"'; }
        catch (err) { msg.textContent = '⚠ ' + err.message; }
        activeKey = keep;
      }
    };
  }

  // 📚 Modelos do Ollama já explicados em português: baixar, usar e apagar com um toque (sem pesquisar na internet)
  const CATALOGO_OLLAMA = [
    { n: 'phi4-mini', alias: ['phi4-mini:3.8b'], t: '2,5 GB', d: 'Da Microsoft. Fala português bem. O melhor para começar.', pt: '⭐⭐⭐' },
    { n: 'qwen2.5:3b', t: '1,9 GB', d: 'Muito bom em português e rápido. Ótimo para PC comum.', pt: '⭐⭐⭐' },
    { n: 'gemma3:4b', t: '3,3 GB', d: 'Do Google. Bom em português; precisa de PC com 8 GB de memória.', pt: '⭐⭐⭐' },
    { n: 'gemma3:1b', t: '0,8 GB', d: 'Bem leve. Para PC fraco (ou celular). Respostas mais simples.', pt: '⭐⭐' },
    { n: 'qwen2.5-coder:3b', t: '1,9 GB', d: 'Especial para CÓDIGO (programar). Explica em português razoável.', pt: '⭐⭐' },
    { n: 'llama3.2:3b', alias: ['llama3.2'], t: '2,0 GB', d: 'Da Meta. Tende a responder em INGLÊS — não recomendado para você.', pt: '⭐' },
  ];
  async function catalogoOllama(k, msg) {
    const B = 'http://127.0.0.1:11434';
    let tem = [];
    try { tem = ((await (await fetch(B + '/api/tags', { signal: AbortSignal.timeout(4000) })).json()).models || []).map((m) => m.name.replace(/:latest$/, '')); }
    catch { msg.innerHTML = '❌ O Ollama está desligado. Toque em 🧪 Testar o Ollama (ele liga) e depois volte aqui.'; return; }
    const pinta = () => {
      msg.innerHTML = '<div class="stack" style="gap:6px;margin-top:6px">' + CATALOGO_OLLAMA.map((m) => {
        const nomeReal = [m.n].concat(m.alias || []).find((x) => tem.includes(x));
        const baixado = !!nomeReal;
        return '<div style="border:1px solid var(--line);border-radius:8px;padding:8px"><b class="mono">' + m.n + '</b> · ' + m.t + ' · português ' + m.pt +
          ([m.n].concat(m.alias || []).includes(k.model) ? ' · <b>✅ em uso</b>' : '') + '<div class="small">' + m.d + '</div><div class="row wrap" style="margin-top:4px">' +
          (baixado ? '<button class="btn tiny primary" data-ol="usar" data-m="' + nomeReal + '">Usar este</button><button class="btn tiny danger" data-ol="apagar" data-m="' + nomeReal + '">🗑 Apagar</button>'
                   : '<button class="btn tiny" data-ol="baixar" data-m="' + m.n + '">⬇ Baixar (' + m.t + ')</button>') + '</div><div class="small muted" data-pr="' + m.n + '"></div></div>';
      }).join('') + '<div class="small muted">Já baixados: ' + (tem.length ? tem.map(SK.esc).join(', ') : 'nenhum') + '</div></div>';
    };
    pinta();
    msg.onclick = async (e) => {
      const b = e.target.closest('[data-ol]'); if (!b) return; e.stopPropagation();
      const m = b.dataset.m, pr = msg.querySelector('[data-pr="' + m + '"]');
      if (b.dataset.ol === 'usar') { k.model = m; k.models = tem; saveKeys(); activeKey = k.id; renderKeySelect(); pinta(); SK.toast('Agora a IA usa ' + m + '. Toque em 🧪 Testar o Ollama para conferir.'); return; }
      if (b.dataset.ol === 'apagar') { if (!(await SK.confirm('Apagar o modelo ' + m + ' do computador? (libera ' + (CATALOGO_OLLAMA.find((x) => x.n === m) || {}).t + ')'))) return; try { await fetch(B + '/api/delete', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m }) }); } catch {} tem = tem.filter((x) => x !== m); if (k.model === m) { k.model = ''; saveKeys(); } pinta(); SK.toast('Apagado: ' + m); return; }
      if (b.dataset.ol === 'baixar') {
        b.disabled = true; pr.textContent = 'Começando…';
        try {
          const r = await fetch(B + '/api/pull', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m, stream: true }) });
          const leitor = r.body.getReader(); const dec = new TextDecoder(); let resto = '';
          for (;;) {
            const { value, done } = await leitor.read(); if (done) break;
            resto += dec.decode(value, { stream: true }); const ls = resto.split('\n'); resto = ls.pop();
            for (const l of ls) { if (!l.trim()) continue; let j = {}; try { j = JSON.parse(l); } catch { continue; } if (j.error) throw new Error(j.error); pr.textContent = j.total ? 'Baixando… ' + Math.round((j.completed || 0) * 100 / j.total) + '% de ' + (j.total / 1e9).toFixed(1) + ' GB' : (j.status === 'success' ? 'Pronto!' : 'Preparando…'); }
          }
          tem.push(m); k.model = m; k.models = tem; saveKeys(); activeKey = k.id; renderKeySelect(); pinta(); SK.toast('✅ ' + m + ' baixado e escolhido. Toque em 🧪 Testar o Ollama.');
        } catch (er) { pr.textContent = '❌ ' + er.message + ' (sem internet? pouco espaço no disco?)'; b.disabled = false; }
      }
    };
  }
  // 🧪 Teste do Ollama passo a passo: ligado? tem modelo? responde? (e quanto tempo levou)
  async function testarOllama(k, msg) {
    const B = 'http://127.0.0.1:11434';
    const linhas = []; const mostra = (t) => { msg.innerHTML = linhas.concat(t ? [t] : []).map((x) => '<div>' + x + '</div>').join(''); };
    const ping = async () => { try { const r = await fetch(B + '/api/version', { signal: AbortSignal.timeout(4000) }); return r.ok ? (await r.json()).version || 'ok' : null; } catch { return null; } };
    mostra('1/3 · Procurando o Ollama no computador…');
    let v = await ping();
    if (!v && window.miniskPC && window.miniskPC.ligarOllama) {
      mostra('1/3 · O Ollama estava desligado — ligando ele para você…');
      try { await window.miniskPC.ligarOllama(); } catch {}
      for (let i = 0; i < 10 && !v; i++) { await new Promise((ok) => setTimeout(ok, 1500)); v = await ping(); }
    }
    if (!v) { linhas.push('❌ <b>O Ollama está desligado</b> (ou não está instalado). Abra <b>Ollama</b> no menu Iniciar do Windows (aparece a lhama 🦙 perto do relógio) e teste de novo.' + (window.miniskPC ? '' : '<br><b>No celular (Termux):</b> ligue o Ollama deixando o Mini SK conversar com ele: no 📱 Termux toque em <b>🦙 Ligar o Ollama para a IA</b> (ou digite <code>OLLAMA_ORIGINS="*" ollama serve &gt; /dev/null 2&gt;&amp;1 &amp;</code>) e teste de novo.')); return mostra(); }
    linhas.push('✅ 1/3 · Ollama ligado (versão ' + SK.esc(v) + ')');
    let nomes = [];
    try { const r = await fetch(B + '/api/tags'); nomes = ((await r.json()).models || []).map((m) => m.name); } catch {}
    if (!nomes.length) { linhas.push('❌ 2/3 · Nenhum modelo baixado. No terminal: <code>ollama pull phi4-mini</code> (o da Microsoft, fala português).'); return mostra(); }
    linhas.push('✅ 2/3 · ' + nomes.length + ' modelo(s): ' + nomes.map(SK.esc).join(', '));
    let modelo = k.model && nomes.includes(k.model) ? k.model : (nomes.find((n) => /phi4|phi3/.test(n)) || nomes.find((n) => /qwen/.test(n)) || nomes.find((n) => /gemma/.test(n)) || nomes[0]);
    if (k.model !== modelo) { k.model = modelo; k.models = nomes; saveKeys(); renderKeySelect(); linhas.push('ℹ Escolhi o modelo <b>' + SK.esc(modelo) + '</b> para você.'); }
    const t0 = Date.now(); const rel = setInterval(() => mostra('⏳ 3/3 · Perguntando ao ' + SK.esc(modelo) + '… ' + Math.round((Date.now() - t0) / 1000) + ' s (a 1ª vez demora: ele carrega na memória)'), 1000);
    try {
      const r = await fetch(B + '/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: modelo, prompt: 'Responda em português do Brasil, em uma frase curta: você está funcionando?', stream: false }) });
      const d = await r.json();
      clearInterval(rel);
      if (!r.ok || d.error) throw new Error(d.error || ('erro ' + r.status));
      linhas.push('✅ 3/3 · Respondeu em ' + Math.round((Date.now() - t0) / 1000) + ' s: <i>"' + SK.esc(String(d.response || '').trim().slice(0, 160)) + '"</i>');
      linhas.push('<b>Tudo certo.</b> Pode usar a IA com o Ollama.');
    } catch (e) { clearInterval(rel); linhas.push('❌ 3/3 · Não respondeu: ' + SK.esc(e.message)); }
    mostra();
  }

  SK.on('project-open', () => { if (box) { loadMemory(); renderLog(); } });
  // Chaves vieram da conta (☁️ cofre): recarrega a lista
  SK.on('cofre-aplicado', () => { keys = SK.pref.get('aiKeys', []); activeKey = SK.pref.get('aiActive', null); if (box) { renderKeys(); renderKeySelect(); updateMeter(); } });
  SK.on('file-open', () => updateMeter());
  SK.on('ai-analyze', (path) => {
    SK.app.openSide('ai');
    freeMode = false; SK.$('#ai-free', box).checked = false; SK.$('#ai-ctx', box).hidden = false;
    if (fs().exists(path)) { SK.editor.open(path, { noFocus: true }); inputEl.value = 'Analise o arquivo "' + path + '": explique o que ele faz em linguagem simples, aponte erros e o que melhorar.'; }
    else inputEl.value = 'Analise a pasta "' + path + '" (arquivos: ' + fs().list().filter((f) => f.startsWith(path + '/')).slice(0, 60).join(', ') + '). Explique a estrutura e aponte problemas.';
    updateMeter(); inputEl.focus();
  });

  SK.ai = { perguntarTerminal, saidaTerminal: (n) => saidaTerminal(n), build, chat, listModels, send, get history() { return history; }, render: renderLog, detect, PRESETS, recarregarMemoria: () => { loadMemory(); if (box) renderLog(); } };
})(window.SK);
