/* 🎯 Tocar e mudar (laboratório visual) dentro do Mini SK (05/12)
   Abre o HTML do projeto, você toca em cima de qualquer coisa e muda ali mesmo.
   A ferramenta é ferramentas/laboratorio-visual.html (também funciona sozinha). */
(function (SK) {
  'use strict';
  function abrir() {
    if (!SK.fs.project) return SK.toast('Abra um projeto primeiro.', 'error');
    if (document.getElementById('lv-wrap')) return;
    const w = document.createElement('div');
    w.id = 'lv-wrap'; w.className = 'modal-wrap'; w.style.padding = '0';
    w.innerHTML = '<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg);overscroll-behavior:none">' +
      '<div class="panel-head" style="display:flex;align-items:center;gap:8px;padding:6px 10px"><b style="flex:1">🎯 Tocar e mudar</b><button class="icon-btn" data-x="1" aria-label="Fechar" title="Fechar">✕</button></div>' +
      '<iframe src="ferramentas/laboratorio-visual.html" title="Tocar e mudar" style="flex:1;border:0;width:100%" allow="clipboard-read; clipboard-write"></iframe></div>';
    w.addEventListener('click', (e) => { if (e.target.closest('[data-x]')) { w.remove(); try { SK.tree.render(); } catch (er) {} } });
    document.body.appendChild(w);
  }
  SK.tocarMudar = { abrir };
  document.addEventListener('DOMContentLoaded', () => { const b = document.getElementById('btn-labv'); if (b) b.onclick = abrir; });
})(window.SK);
