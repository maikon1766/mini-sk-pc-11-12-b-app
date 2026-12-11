/* =========================================================================
   Mini SK — 98d-montar-painel.js · 🧩 MONTAR COM UM TOQUE (05/12)
   O 🧩 Montar (o montar.py do Caça-Bug, feito em JS) só rodava quando a IA
   escrevia "MONTAR:" — e isso gasta crédito. Agora tem botão, SEM IA:
   1) ponha os HTML soltos na pasta fontes/ (ou deixe soltos no projeto);
   2) 🧩 Montar agora → cria ferramentas/<nome>.js + ordem.txt + hub.html;
   3) 👁 Testar no hub (o Preview é a "caixinha" segura).
   E um 📋 "Explicação para a IA": texto curto que você cola em qualquer chat
   (AI Studio, Gemini…) para ela entender o montar sem gastar com o projeto todo.
   Fica no topo do painel 🧩 Modularizar.
   ========================================================================= */
(function (SK) {
  'use strict';
  const E = SK.esc;
  const EXPLICA = '# Como funciona o 🧩 Montar (Mini SK / Caça-Bug)\n\n' +
    'Cada ferramenta é UM arquivo HTML que funciona sozinho. O Montar NÃO mexe nela: guarda o HTML inteiro dentro de um .js.\n\n' +
    '- Entrada: os .html na pasta `fontes/` (ou soltos no projeto).\n' +
    '- Saída: `ferramentas/<id>.js` (uma por ferramenta), `ferramentas/ordem.txt` (a ordem) e `ferramentas/hub.html` (página com os cartões; cada ferramenta abre numa caixinha separada, sem misturar código).\n' +
    '- Cada `ferramentas/<id>.js` faz: `(window.CB_FERRAMENTAS = window.CB_FERRAMENTAS || []).push({ id, nome, icone, desc, alimenta, html })`.\n' +
    '- Para pôr num app: no index.html, `<script src="ferramentas/<id>.js"></script>` para cada uma, e o app lê `window.CB_FERRAMENTAS` e abre `ficha.html` num `<iframe srcdoc>`.\n' +
    '- Opcional (receita.json, lista): `[{ "fonte": "fontes/x.html", "id": "x", "nome": "X", "icone": "🧰", "desc": "…", "abrir": "…", "relatorio": "…" }]`. `abrir` = código JS que recebe um arquivo `(f, slot)`; `relatorio` = código JS que devolve o resultado em texto (a "tomada" `window.__hub`).\n\n' +
    '## O que eu (a IA) devo fazer\n- Para criar ou consertar uma ferramenta: mandar o HTML COMPLETO dela, num arquivo só, que funcione sozinho (sem servidor).\n- Nunca editar `ferramentas/<id>.js` à mão: muda o HTML original e monta de novo.\n- Português do Brasil, simples. Arquivo inteiro, nunca "troque este pedaço".\n';

  function secao() {
    const P = SK.fs.project;
    const lista = P && SK.montar ? SK.montar.receitaAuto() : [];
    return '<div id="mt-sec" style="border:1px solid var(--bd,rgba(127,127,127,.35));border-radius:12px;padding:10px;margin:0 0 10px">' +
      '<h3 style="font-size:1rem;margin:0 0 4px">🧩 Montar as ferramentas soltas — <span style="color:#16a34a">sem IA, sem gastar crédito</span></h3>' +
      '<p class="muted small" style="margin:2px 0">Cada HTML vira uma ferramenta guardada num .js (o HTML não muda) e ganha a página <code>ferramentas/hub.html</code> para abrir todas. Ponha os HTML na pasta <code>fontes/</code>.</p>' +
      (P ? (lista.length ? '<div class="small" style="margin:4px 0">Achei <b>' + lista.length + '</b>: ' + lista.slice(0, 40).map((x) => E(x.nome)).join(' · ') + (lista.length > 40 ? ' …' : '') + '</div>'
        : '<div class="small" style="margin:4px 0">⚠ Não achei HTML soltos neste projeto. Importe os HTML (☰ → importar) para a pasta <code>fontes/</code>.</div>') : '<div class="small">Abra um projeto primeiro.</div>') +
      '<div class="row wrap" style="margin-top:6px"><button class="btn primary" id="mt-ir"' + (lista.length ? '' : ' disabled') + '>🧩 Montar agora</button><button class="btn" id="mt-hub">👁 Testar no hub</button><button class="btn" id="mt-explica" title="Texto curto para colar no AI Studio/Gemini: a IA entende o montar sem você mandar o projeto todo">📋 Explicação para a IA</button><button class="btn" id="mt-manda" title="Manda a explicação como arquivo (WhatsApp, e-mail, Drive…)">📤 Mandar (WhatsApp)</button></div>' +
      '<div id="mt-res" class="small" style="margin-top:6px;white-space:pre-wrap"></div></div>';
  }
  function ligar(box) {
    const $ = (s) => box.querySelector(s);
    if (!$('#mt-sec')) box.insertAdjacentHTML('afterbegin', secao()); else $('#mt-sec').outerHTML = secao();
    $('#mt-ir') && ($('#mt-ir').onclick = async () => {
      const res = $('#mt-res'); res.textContent = '⏳ Montando…';
      try {
        const r = await SK.montar.fazer('auto');
        if (!SK.fs.exists('ferramentas/COMO-FUNCIONA.md')) SK.fs.write('ferramentas/COMO-FUNCIONA.md', EXPLICA, { silent: true });
        SK.emit('fs-change', { type: 'import' }); try { SK.tree.render(); } catch (e) {}
        res.textContent = r.texto + '\n\n(Deixei também ferramentas/COMO-FUNCIONA.md — a explicação para qualquer IA.)';
      } catch (e) { res.textContent = '⚠ ' + e.message; }
    });
    $('#mt-hub').onclick = () => {
      if (!SK.fs.exists('ferramentas/hub.html')) { $('#mt-res').textContent = '⚠ Monte primeiro (🧩 Montar agora).'; return; }
      try { SK.editor.open('ferramentas/hub.html', { noFocus: true }); } catch (e) {}
      try { SK.preview.show('ferramentas/hub.html'); } catch (e) {}
      $('#mt-res').textContent = '👁 O hub abriu no Preview. Toque num cartão para testar a ferramenta.';
    };
    $('#mt-manda').onclick = async () => {
      const arq = new File([EXPLICA], 'COMO-FUNCIONA-montar.md', { type: 'text/markdown' });
      try {
        if (navigator.canShare && navigator.canShare({ files: [arq] })) await navigator.share({ files: [arq], title: 'Como funciona o Montar' });
        else if (navigator.share) await navigator.share({ title: 'Como funciona o Montar', text: EXPLICA });
        else { SK.download('COMO-FUNCIONA-montar.md', EXPLICA, 'text/markdown'); $('#mt-res').textContent = '⬇ Baixei o arquivo COMO-FUNCIONA-montar.md — mande ele pelo WhatsApp.'; return; }
        $('#mt-res').textContent = '📤 Pronto. No outro chat, mande este arquivo antes de pedir.';
      } catch (e) { if (e && e.name === 'AbortError') return; SK.download('COMO-FUNCIONA-montar.md', EXPLICA, 'text/markdown'); $('#mt-res').textContent = '⬇ Baixei o arquivo COMO-FUNCIONA-montar.md — mande ele pelo WhatsApp.'; }
    };
    $('#mt-explica').onclick = async () => {
      try { await navigator.clipboard.writeText(EXPLICA); $('#mt-res').textContent = '📋 Explicação copiada. Cole no começo da conversa do AI Studio (ou outro chat): ela entende o montar sem você mandar o projeto inteiro.'; }
      catch (e) { SK.download('COMO-FUNCIONA-montar.md', EXPLICA, 'text/markdown'); $('#mt-res').textContent = '⬇ Não deu para copiar: baixei o arquivo COMO-FUNCIONA-montar.md.'; }
    };
  }
  function instalar() {
    if (!SK.modularizar || SK.modularizar.__mt) return;
    const orig = SK.modularizar.build;
    SK.modularizar.build = function (container) { const r = orig.apply(this, arguments); try { ligar(container); } catch (e) {} return r; };
    const aoAbrir = SK.modularizar.aoAbrir;
    SK.modularizar.aoAbrir = function () { const r = aoAbrir ? aoAbrir.apply(this, arguments) : undefined; try { const b = document.getElementById('mt-sec'); if (b) ligar(b.parentElement); } catch (e) {} return r; };
    SK.modularizar.__mt = true;
  }
  instalar();
  SK.on && SK.on('project-open', () => { const b = document.getElementById('mt-sec'); if (b) ligar(b.parentElement); });
  SK.montarPainel = { EXPLICA, ligar };
})(window.SK);
