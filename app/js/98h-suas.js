/* =========================================================================
   Mini SK — 98h-suas.js (09/12) · ⭐ SUAS FERRAMENTAS + 📦 O PROJETO VAI PARA ELAS
   As ferramentas que o Maikon mandou (Comparador Jurídico, Corretor de Tela, Organizador de Códigos,
   Laboratório HTML, Faxina SK) entram no 🧰 Ferramentas e no 🧰 Tudo, em JS (carregam só quando abre).
   Em QUALQUER ferramenta aberta (as de antes e estas), o botão 📦 Mandar o projeto coloca o
   projeto aberto no Mini SK DENTRO da ferramenta (no lugar de "escolher arquivo"):
   ZIP do projeto quando ela aceita zip, ou o HTML aberto no editor quando ela só aceita HTML.
   ========================================================================= */
(function (SK) {
  'use strict';
  const esc = SK.esc;
  const LISTA = () => window.SK_SUAS_LISTA || [];
  function carregar(id) {
    if (window.SK_SUAS && window.SK_SUAS[id]) return Promise.resolve(window.SK_SUAS[id]);
    return new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'js/lib/suas/' + id + '.js'; s.onload = () => (window.SK_SUAS && window.SK_SUAS[id] ? ok(window.SK_SUAS[id]) : erro(new Error('não carregou'))); s.onerror = () => erro(new Error('a ferramenta não veio junto')); document.head.appendChild(s); });
  }
  // o ⬇ baixar de dentro da ferramenta passa pelo Mini SK (funciona no celular, PWA e APK)
  const KIT = '<script>(function(){var H;try{H=parent.SK}catch(e){}if(!H||!H.download)return;' +
    'function baixar(n,d){var b=(d&&typeof d.size==="number"&&typeof d.slice==="function")?d:new Blob([d]);if(H.compartilhar)H.compartilhar(n||"arquivo",b,b.type||"application/octet-stream");else H.download(n||"arquivo",b);}' +
    'var G={},C=URL.createObjectURL;URL.createObjectURL=function(o){var u=C.apply(URL,arguments);try{if(o&&typeof o.size==="number")G[u]=o;}catch(e){}return u;};' +
    'function tenta(a){var h=a.href||"";if(!a.hasAttribute("download"))return false;var n=a.getAttribute("download")||h.split("/").pop()||"arquivo";' +
    'if(G[h]){baixar(n,G[h]);return true;}if(h.indexOf("data:")===0){fetch(h).then(function(r){return r.blob();}).then(function(b){baixar(n,b);});return true;}return false;}' +
    'var K=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(tenta(this))return;return K.apply(this,arguments);};' +
    'document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[download]");if(a&&tenta(a)){e.preventDefault();e.stopPropagation();}},true);' +
    '})();<\/script>';

  /* 📦 manda o projeto para dentro de uma ferramenta (iframe) */
  async function mandarProjeto(iframe) {
    if (!SK.fs.project) throw new Error('Abra um projeto no Mini SK primeiro.');
    let doc; try { doc = iframe.contentDocument; } catch (e) { throw new Error('Essa ferramenta não deixa (abre fora do Mini SK).'); }
    let ins = [...doc.querySelectorAll('input[type=file]')];
    if (!ins.length) { // ex.: Faxina — o lugar de abrir fica na aba 🧩 Projeto
      const aba = [...doc.querySelectorAll('[data-aba],nav button,.tab,.aba')].find((x) => /projeto|abrir|arquivo/i.test(x.textContent || ''));
      if (aba) { aba.click(); await new Promise((r) => setTimeout(r, 300)); ins = [...doc.querySelectorAll('input[type=file]')]; }
    }
    if (!ins.length) throw new Error('Essa ferramenta não tem onde receber arquivo.');
    const nota = (i) => { const a = (i.accept || '').toLowerCase(); return (!a || /zip/.test(a) ? 3 : 0) + (i.multiple ? 1 : 0) + (/html/.test(a) ? 1 : 0); };
    const alvo = ins.sort((a, b) => nota(b) - nota(a))[0];
    const aceita = (alvo.accept || '').toLowerCase();
    const W = iframe.contentWindow;
    let arquivos;
    if (!aceita || /zip/.test(aceita)) {
      await SK.fs.saveNow();
      const blob = await SK.fs.exportZip();
      arquivos = [new W.File([blob], SK.fs.project.name.replace(/[\\/:*?"<>|]/g, '_') + '.zip', { type: 'application/zip' })];
    } else {
      const cur = SK.editor && SK.editor.current; const p = typeof cur === 'string' ? cur : cur && cur.path;
      const html = (p && /\.html?$/i.test(p)) ? p : (SK.fs.exists('index.html') ? 'index.html' : SK.fs.list().find((x) => /\.html?$/i.test(x)));
      const outros = /\.(js|css|json|txt|md)/.test(aceita) ? SK.fs.list().filter((x) => new RegExp('\\.(' + aceita.replace(/[^a-z,]/g, '').split(',').filter(Boolean).join('|') + ')$', 'i').test(x)) : [];
      const lista = (alvo.multiple ? [...new Set([html].concat(outros))] : [html]).filter(Boolean);
      if (!lista.length) throw new Error('Não achei arquivo que essa ferramenta aceite.');
      arquivos = lista.map((x) => new W.File([SK.fs.read(x) || ''], x.split('/').pop(), { type: /\.html?$/i.test(x) ? 'text/html' : 'text/plain' }));
    }
    const dt = new W.DataTransfer(); arquivos.forEach((f) => dt.items.add(f));
    alvo.files = dt.files;
    alvo.dispatchEvent(new W.Event('change', { bubbles: true }));
    alvo.dispatchEvent(new W.Event('input', { bubbles: true }));
    return arquivos.length === 1 ? arquivos[0].name : arquivos.length + ' arquivos';
  }

  // camada por cima, igual as outras ferramentas, com 📦 no topo
  async function abrir(id) {
    const t = LISTA().find((x) => x.id === id); if (!t) return;
    let h; try { SK.toast('⏳ Abrindo ' + t.nome + '…'); h = await carregar(id); } catch (e) { return SK.toast('⚠ ' + e.message, 'error'); }
    const w = document.createElement('div'); w.className = 'modal-wrap sk-suas';
    w.style.cssText = 'position:fixed;inset:0;z-index:9000;background:var(--bg);display:flex;flex-direction:column';
    w.innerHTML = '<div class="row" style="padding:6px 8px;gap:6px;border-bottom:1px solid var(--border);align-items:center;flex-wrap:nowrap;overflow-x:auto">' +
      '<b style="flex:1;white-space:nowrap">' + esc(t.icone + ' ' + t.nome) + '</b><button class="btn primary" data-suas="proj" title="Coloca o projeto aberto dentro desta ferramenta">📦 Mandar o projeto</button><button class="btn" data-suas="x">✕</button></div>' +
      '<iframe style="flex:1;width:100%;border:0;background:#fff" allow="clipboard-read; clipboard-write"></iframe>';
    const i = h.search(/<head[^>]*>/i);
    w.querySelector('iframe').srcdoc = i < 0 ? KIT + h : h.slice(0, h.indexOf('>', i) + 1) + KIT + h.slice(h.indexOf('>', i) + 1);
    w.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-suas]'); if (!b) return;
      if (b.dataset.suas === 'x') return w.remove();
      try { const n = await mandarProjeto(w.querySelector('iframe')); SK.toast('📦 ' + n + ' dentro de ' + t.nome + '.', 'ok'); } catch (er) { SK.toast('⚠ ' + er.message, 'error'); }
    });
    document.body.appendChild(w);
  }

  // 📦 também nas ferramentas de antes (as do 🧰): o botão aparece no topo delas
  new MutationObserver((ms) => {
    for (const m of ms) for (const n of m.addedNodes) {
      if (!(n instanceof HTMLElement) || n.classList.contains('sk-suas')) continue;
      const ifr = n.querySelector && n.querySelector(':scope iframe'); if (!ifr || n.querySelector('[data-suas-proj]')) continue;
      const cab = ifr.previousElementSibling || (ifr.parentElement && ifr.parentElement.firstElementChild);
      if (!cab || cab === ifr) continue;
      const b = document.createElement('button'); b.className = 'btn primary'; b.dataset.suasProj = '1'; b.textContent = '📦 Mandar o projeto'; b.title = 'Coloca o projeto aberto dentro desta ferramenta';
      b.onclick = async (e) => { e.stopPropagation(); try { const r = await mandarProjeto(ifr); SK.toast('📦 ' + r + ' dentro da ferramenta.', 'ok'); } catch (er) { SK.toast('⚠ ' + er.message, 'error'); } };
      const fechar = [...cab.querySelectorAll('button')].pop(); if (fechar) fechar.before(b); else cab.appendChild(b);
    }
  }).observe(document.body, { childList: true, subtree: true });

  // ⭐ entra no topo do 🧰 Ferramentas
  new MutationObserver((ms) => {
    for (const m of ms) for (const n of m.addedNodes) {
      if (!(n instanceof HTMLElement) || !n.classList.contains('modal-wrap')) continue;
      const modal = n.querySelector('.modal'); if (!modal || modal.querySelector('.ferr-suas')) continue;
      const cab = modal.firstElementChild; if (!cab || !/🧰 Ferramentas/.test(cab.textContent)) continue;
      const d = document.createElement('div'); d.className = 'ferr-suas';
      d.style.cssText = 'margin:8px 0 4px;padding:8px;border:2px solid #16a34a;border-radius:12px';
      d.innerHTML = '<b>⭐ Suas ferramentas</b> <span class="muted small">(📦 lá dentro manda o projeto aberto)</span><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:6px;margin-top:6px">' +
        LISTA().map((t) => '<button class="btn" data-sua="' + t.id + '" style="text-align:left;white-space:normal;height:auto;padding:8px"><b>' + t.icone + ' ' + esc(t.nome) + '</b><br><span class="muted small">' + esc(t.dica) + '</span></button>').join('') + '</div>';
      d.addEventListener('click', (e) => { const b = e.target.closest('[data-sua]'); if (!b) return; e.stopPropagation(); n.remove(); abrir(b.dataset.sua); });
      cab.after(d);
    }
  }).observe(document.body, { childList: true });

  SK.suas = { abrir, mandarProjeto, lista: LISTA };
})(window.SK);
