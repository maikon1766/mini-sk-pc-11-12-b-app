/* Mini SK — 87d-ferr-projeto.js · 🆕 FERRAMENTAS QUE USAM O PROJETO ABERTO (30/11)
   Entram no mesmo 🧰 de sempre, numa faixa no topo "🆕 Com o projeto aberto":
   🗺 Mapeador · 🔬 Dissecador · ✂️ Dividir e Juntar · 🚀 Meu Projeto.
   Abrem em tela cheia; o botão azul lá em cima usa o projeto (ou o arquivo) aberto — sem exportar zip.
   Também: SK.ferramentas.mandarParaIA(nome, texto) — o 🗄 Banco usa para mandar o esquema para a 🤖 IA. */
(function (SK) {
  'use strict';
  const esc = SK.esc;
  const NOVAS = [
    { id: 'mapa', icone: '🗺', nome: 'Mapeador de Projeto', arq: 'mapeador.html', acao: '📂 Mapear o projeto aberto', desc: 'Quem usa quem: entrada, hubs, API, soltos, imports quebrados. Entende @/ e @shared/ da Replit. 📑 Relatório com rotas e tabelas.' },
    { id: 'dis', icone: '🔬', nome: 'Dissecador de Código', arq: 'dissecador.html', acao: '📄 Dissecar o arquivo aberto', desc: 'Arquivo grande vira índice + blocos. 🤖 Explicar usa a sua IA.' },
    { id: 'dj', icone: '✂️', nome: 'Dividir e Juntar', arq: 'dividir-juntar.html', acao: '🧩 Juntar o projeto aberto num HTML', desc: 'Projeto → 1 HTML, HTML → projeto, arquivo grande → partes, partes → 1 arquivo. Sem Python.' },
    { id: 'mp', icone: '🚀', nome: 'Meu Projeto (levar para PC/Termux)', arq: 'meu-projeto.html', acao: '📥 Trazer o projeto aberto', desc: 'Gera setup.bat (Windows) e setup.sh (Termux) que criam TODOS os arquivos e já abrem o app.' },
  ];
  let camada = null;

  function mandarParaIA(nome, texto) {
    fechar(); document.getElementById('banco-wrap')?.remove();
    SK.app.openSide('ai');
    setTimeout(() => {
      const i = document.querySelector('#ai-in');
      if (!i) { SK.copy(texto); SK.toast('📋 Copiei: cole na 🤖 IA.'); return; }
      i.value = '📎 ' + nome + ':\n\n' + texto + '\n\n' + (i.value || 'Explique isto em português simples e diga o que falta ou está errado.');
      i.dispatchEvent(new Event('input', { bubbles: true })); i.focus();
      SK.toast('📎 "' + nome + '" foi para a 🤖 IA. Confira e toque Enviar.', 'ok');
    }, 350);
  }

  function abrir(id) {
    const f = NOVAS.find((x) => x.id === id); if (!f) return;
    fechar();
    camada = document.createElement('div'); camada.className = 'modal-wrap'; camada.style.padding = '0'; camada.id = 'ferr-proj-wrap';
    camada.innerHTML = '<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg)">' +
      '<div class="panel-head" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:6px 10px"><button class="btn" data-x="no">← Voltar</button><b style="flex:1">' + f.icone + ' ' + esc(f.nome) + '</b>' +
      '<button class="btn primary" data-acao>' + esc(f.acao) + '</button><button class="btn" data-nova title="Abrir numa aba própria">↗</button></div>' +
      '<iframe src="ferramentas/' + f.arq + '" title="' + esc(f.nome) + '" style="flex:1;border:0;width:100%;background:#0f172a" allow="clipboard-read; clipboard-write; fullscreen"></iframe></div>';
    document.body.appendChild(camada);
    const w = camada.querySelector('iframe').contentWindow;
    camada.querySelector('[data-x]').onclick = fechar;
    camada.querySelector('[data-nova]').onclick = () => window.open('ferramentas/' + f.arq, '_blank');
    camada.querySelector('[data-acao]').onclick = () => usarAberto(f, camada.querySelector('iframe').contentWindow).catch((e) => SK.toast('⚠ ' + e.message, 'error'));
    void w;
  }
  function fechar() { if (camada) { camada.remove(); camada = null; } }

  async function projetoComoArquivo() {
    if (!SK.fs.project || !SK.fs.list().length) throw new Error('Abra um projeto primeiro (🗂 Projetos).');
    const blob = await SK.fs.exportZip();
    return new File([blob], (SK.fs.project.name || 'projeto') + '.zip', { type: 'application/zip' });
  }
  const espera = (w, k) => new Promise((ok, erro) => { let n = 0; const t = setInterval(() => { if (w[k]) { clearInterval(t); ok(w[k]); } else if (++n > 60) { clearInterval(t); erro(new Error('a ferramenta ainda não abriu — tente de novo')); } }, 100); });
  async function usarAberto(f, w) {
    if (f.id === 'mapa') return (await espera(w, '__mapeador')).abrir([await projetoComoArquivo()]);
    if (f.id === 'dj') return (await espera(w, '__dj')).juntar([await projetoComoArquivo()]);
    if (f.id === 'mp') return (await espera(w, '__mp')).importar([await projetoComoArquivo()]);
    if (f.id === 'dis') {
      const p = SK.editor && SK.editor.current, t = p && SK.fs.read(p);
      if (typeof t !== 'string') throw new Error('Abra um arquivo de texto no editor primeiro.');
      (await espera(w, '__dissecador')).carregar(p, t, new Blob([t]).size);
    }
  }

  // a faixa "🆕 Com o projeto aberto" entra sozinha no topo do 🧰 de sempre
  function faixa() {
    const d = document.createElement('div'); d.className = 'ferr-proj';
    d.style.cssText = 'margin:8px 0 4px;padding:8px;border:1px solid var(--acc);border-radius:12px';
    d.innerHTML = '<b>🆕 Com o projeto aberto</b> <span class="muted small">(o botão azul de cada uma usa o que está aberto no editor)</span>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin-top:6px">' +
      NOVAS.map((f) => '<button class="btn" data-nova-f="' + f.id + '" style="text-align:left;white-space:normal;height:auto;padding:8px"><b>' + f.icone + ' ' + esc(f.nome) + '</b><br><span class="muted small">' + esc(f.desc) + '</span></button>').join('') + '</div>';
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-nova-f]'); if (!b) return; e.stopPropagation(); b.closest('.modal-wrap')?.remove(); abrir(b.dataset.novaF); });
    return d;
  }
  new MutationObserver((ms) => {
    for (const m of ms) for (const n of m.addedNodes) {
      if (!(n instanceof HTMLElement) || !n.classList.contains('modal-wrap')) continue;
      const modal = n.querySelector('.modal'); if (!modal || modal.querySelector('.ferr-proj')) continue;
      const cab = modal.firstElementChild;
      if (cab && /🧰 Ferramentas/.test(cab.textContent)) cab.after(faixa());
    }
  }).observe(document.body, { childList: true });

  window.addEventListener('voltar-celular', (e) => { if (camada) { fechar(); e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  SK.ferramentas = Object.assign(SK.ferramentas || {}, { mandarParaIA, abrirNova: abrir, NOVAS });
})(window.SK);
