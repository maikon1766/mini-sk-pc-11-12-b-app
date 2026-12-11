/* Mini SK — 81c-saldo-voz.js (05/12)
   💳 CRÉDITO: cada resposta da IA já mostrava o custo; agora mostra também QUANTO RESTA
      do crédito que você pôs (botão 💳 lá em cima). Mesma conta do Caça-Bug e do AI Studio.
   🎙 CONVERSAR POR VOZ: botão grandão; ela responde falando e volta a escutar; para com "pode parar".
      No PC o microfone grava e vira texto (chave grátis do Groq ou do Gemini).
      Ela diz o crédito que sobra e abre a 🧹 faxina. */
(function (SK) {
  'use strict';
  const prov = (p) => ({ anthropic: 'anthropic', custom: 'custom' }[p] || p);
  const chaveAtiva = () => { const l = SK.pref.get('aiKeys', []) || [], a = SK.pref.get('aiActive', null); return l.find((k) => k.id === a) || l[0] || null; };
  // 💳 junto do custo que o Mini SK já mostra
  if (window.SK_SALDO && SK.gasto && !SK.gasto.__saldo) {
    const orig = SK.gasto.registra;
    SK.gasto.registra = function (o) {
      const linha = orig.apply(this, arguments);
      try { SK_SALDO.registrar(prov(o.preset), o.model, o.tin || 0, o.tout || 0, !!o.estimado); const r = SK_SALDO.restante(prov(o.preset)); chip(); if (r != null) return linha + ' · 💳 restam ' + SK_SALDO.fmt(r); } catch (e) {}
      return linha;
    };
    SK.gasto.__saldo = true;
  }
  function chip() { const b = document.getElementById('msk-saldo'); if (!b) return; const k = chaveAtiva(); const r = k && window.SK_SALDO ? SK_SALDO.restante(prov(k.preset)) : null; b.innerHTML = '💳<span class="lbl">' + (r != null ? SK_SALDO.fmt(r).replace('US$ ', '$') : 'Crédito') + '</span>'; }
  function pôr() {
    const nav = document.querySelector('.top-tools'); if (!nav) return setTimeout(pôr, 500);
    if (document.getElementById('msk-saldo')) return;
    const b = document.createElement('button'); b.className = 'icon-btn'; b.id = 'msk-saldo'; b.title = 'Crédito: quanto custou e quanto resta';
    b.onclick = () => { const k = chaveAtiva() || {}; const pr = (SK.ai.PRESETS || []).find((p) => p.id === k.preset) || {}; SK_SALDO.painel(prov(k.preset || 'custom'), k.model || pr.model || '').addEventListener('click', () => setTimeout(chip, 50)); };
    nav.insertBefore(b, nav.firstChild); chip();
  }
  if (document.readyState === 'complete') pôr(); else window.addEventListener('load', pôr);

  // 🎙 conversa por voz
  if (window.SK_VOZ) {
    const tok = (t) => Math.ceil(String(t || '').length / 4);
    SK_VOZ.instalar({
      nome: 'Mini SK', ondeVoz: '🤖 IA → voz',
      sistemaBase: () => '',
      async perguntar(hist, sistema, sinal) {
        const t = await SK.ai.chat(hist, sistema, null, sinal);
        let gasto = '';
        try { const k = chaveAtiva() || {}; const pr = (SK.ai.PRESETS || []).find((p) => p.id === k.preset) || {}; gasto = SK.gasto.registra({ preset: k.preset, model: k.model || pr.model, tin: tok(sistema) + hist.reduce((a, m) => a + tok(m.content), 0), tout: tok(t), estimado: true }); } catch (e) {}
        return { texto: t, gasto };
      },
      falar: (t, cb) => { Promise.resolve(SK.voz.falar(t)).then(() => cb && cb(), () => cb && cb()); },
      pararFala: () => { try { SK.voz.parar(); } catch (e) {} },
      chaves: () => { const l = SK.pref.get('aiKeys', []) || []; return { groq: (l.find((k) => k.preset === 'groq') || {}).key || '', gemini: (l.find((k) => k.preset === 'gemini') || {}).key || '' }; },
      botaoAntes: () => document.getElementById('msk-saldo'), classeBotao: 'icon-btn',
    });
  }
})(window.SK);
