/* 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon.
   Escuro (o de sempre) · Claro · Alto contraste (letra bem branca no preto) · Papel (sépia, cansa menos a vista).
   Cada app diz quais são as cores dele (window.TEMA_APP) e onde fica o botão 🎨.
   Fica guardado neste aparelho. Não muda nada do projeto, só as cores da tela. */
(function () {
  'use strict';
  const A = window.TEMA_APP; if (!A) return;
  const NOMES = { escuro: '🌙 Escuro', grafite: '🌑 Grafite (cinza escuro)', verde: '🌲 Verde escuro', noturno: '🕯 Noturno (luz quente)', contraste: '⚫ Alto contraste', claro: '☀️ Claro', cinza: '🌥 Claro cinza (brilha menos)', papel: '📜 Papel (sépia)' };
  // 30/11: TAMANHO da tela inteira (letra e botões juntos) — guardado neste aparelho
  const TAMS = { 1: 'A  Normal', 1.15: 'A+  Grande', 1.3: 'A++  Maior' };
  const chaveTam = 'tema-tam:' + A.id;
  const lerTam = () => { try { const v = parseFloat(localStorage.getItem(chaveTam)); return TAMS[v] ? v : 1; } catch (e) { return 1; } };
  // celular: a própria tela "encolhe a largura" e amplia tudo (nada corta dos lados); computador: zoom normal
  const celular = () => Math.min(screen.width, screen.height) <= 820 && matchMedia('(pointer: coarse)').matches;
  function aplicarTam(v) {
    const meta = document.querySelector('meta[name=viewport]');
    if (celular() && meta) {
      document.documentElement.style.zoom = '';
      const larg = Math.round(screen.width / v);
      meta.setAttribute('content', v === 1 ? 'width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content' : 'width=' + larg + ', initial-scale=' + v + ', viewport-fit=cover, interactive-widget=resizes-content');
    } else document.documentElement.style.zoom = v === 1 ? '' : String(v);
    try { localStorage.setItem(chaveTam, String(v)); } catch (e) {}
  }
  const chave = 'tema:' + A.id;
  const ler = () => { try { return localStorage.getItem(chave) || A.padrao || 'escuro'; } catch (e) { return A.padrao || 'escuro'; } };
  let estilo = null;
  function aplicar(t) {
    const v = (A.cores && A.cores[t]) || null;
    if (!estilo) { estilo = document.createElement('style'); estilo.id = 'tema-estilo'; document.head.appendChild(estilo); }
    const claroSim = t === 'claro' || t === 'papel' || t === 'cinza';
    estilo.textContent = v ? ':root, :root[data-theme] { ' + Object.entries(v).map(([k, c]) => k + ':' + c + ' !important').join(';') + '; color-scheme: ' + (claroSim ? 'light' : 'dark') + ' !important }\n' + ((A.extra && A.extra[t]) || '') : '';
    document.documentElement.setAttribute('data-tema', t);
    try { localStorage.setItem(chave, t); } catch (e) {}
    const b = document.getElementById('bt-tema'); if (b) b.title = 'Cores: ' + NOMES[t] + ' (toque para trocar)';
  }
  function menu(botao) {
    const velho = document.getElementById('tema-menu'); if (velho) { velho.remove(); return; }
    const m = document.createElement('div'); m.id = 'tema-menu'; m.setAttribute('role', 'menu');
    const r = botao.getBoundingClientRect();
    m.style.cssText = 'position:fixed;z-index:99999;top:' + Math.round(r.bottom + 6) + 'px;right:' + Math.max(8, Math.round(innerWidth - r.right)) + 'px;background:#fff;color:#111;border:1px solid #bbb;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.35);padding:6px;display:flex;flex-direction:column;min-width:190px;font:15px system-ui,sans-serif';
    const atual = ler();
    Object.entries(NOMES).forEach(([k, n]) => { if (A.cores && !A.cores[k] && k !== (A.padrao || 'escuro')) return; const i = document.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); i.textContent = (k === atual ? '✓ ' : '   ') + n; i.style.cssText = 'text-align:left;background:' + (k === atual ? '#e8f0ff' : 'none') + ';border:0;border-radius:8px;padding:10px 12px;min-height:44px;font:inherit;color:#111;cursor:pointer'; i.onclick = () => { aplicar(k); m.remove(); }; m.appendChild(i); });
    if (A.tamanho !== false) { const h = document.createElement('div'); h.textContent = 'Tamanho da tela'; h.style.cssText = 'font-size:12px;color:#555;padding:8px 12px 2px;border-top:1px solid #ddd;margin-top:4px'; m.appendChild(h); const tA = lerTam(); Object.entries(TAMS).forEach(([v, n]) => { v = parseFloat(v); const i = document.createElement('button'); i.type = 'button'; i.setAttribute('role', 'menuitem'); i.textContent = (v === tA ? '✓ ' : '   ') + n; i.style.cssText = 'text-align:left;background:' + (v === tA ? '#e8f0ff' : 'none') + ';border:0;border-radius:8px;padding:10px 12px;min-height:44px;font:inherit;color:#111;cursor:pointer'; i.onclick = () => { aplicarTam(v); m.remove(); }; m.appendChild(i); }); }
    m.style.maxHeight = (innerHeight - Math.round(r.bottom) - 16) + 'px'; m.style.overflowY = 'auto';
    document.body.appendChild(m);
    setTimeout(() => document.addEventListener('click', function fora(e) { if (!m.contains(e.target) && e.target !== botao) { m.remove(); document.removeEventListener('click', fora); } }), 0);
  }
  function botao() {
    if (document.getElementById('bt-tema')) return;
    const onde = document.querySelector(A.barra); if (!onde) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'bt-tema'; b.className = A.classe || ''; b.textContent = '🎨'; b.setAttribute('aria-label', 'Trocar as cores');
    if (!A.classe) b.style.cssText = 'background:none;border:0;font-size:20px;min-width:40px;min-height:40px;cursor:pointer;color:inherit';
    b.onclick = (e) => { e.stopPropagation(); menu(b); };
    if (A.antesDe && onde.querySelector(A.antesDe)) onde.insertBefore(b, onde.querySelector(A.antesDe)); else onde.appendChild(b);
    aplicar(ler());
  }
  aplicar(ler()); if (A.tamanho !== false) aplicarTam(lerTam());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();
  window.TEMA = { aplicar, ler, aplicarTam, lerTam };
})();
