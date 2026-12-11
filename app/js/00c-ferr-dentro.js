/* =========================================================================
   Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LUGAR (05/12)
   Quando o Mini SK abre FORA de um site (direto do arquivo, ou dentro desses
   programas que "viram app"), o Android/Chrome proíbe uma página HTML de falar
   com outra — as ferramentas (🗄 Banco, 🎯 Tocar e mudar, 🧰…) ficavam brancas
   ou sem enxergar o projeto. Aí usamos as ferramentas EMBUTIDAS (js/lib/ferr-embutidas.js),
   igual às "montadas em JS" do Caça-Bug. Num site (https) nada muda.
   ========================================================================= */
(function () {
  'use strict';
  var FORA = !/^https?:$/.test(location.protocol);
  window.SK_FORA_DO_SITE = FORA;
  // 06/12-C: SEMPRE embutidas (também no site/PWA) — para o Maikon, página HTML separada não funciona.
  document.write('<script src="js/lib/ferr-embutidas.js"><\/script>');
  // 06/12-D: igual ao Caça-Bug — a ferramenta "conversa" com o Mini SK: o ⬇ baixar dela passa pelo Mini SK
  // (funciona no celular, no PWA e no APK) e a tela dela fica leve (sem zoom, sem chiclete, rola normal).
  var KIT = '<script>(function(){var H;try{H=parent.SK}catch(e){}if(!H||!H.download)return;' +
    'function baixar(n,d){var b=(d&&typeof d.size==="number"&&typeof d.slice==="function")?d:new Blob([d]);if(H.compartilhar)H.compartilhar(n||"arquivo",b,b.type||"application/octet-stream");else H.download(n||"arquivo",b);}' +
    'var G={},C=URL.createObjectURL;URL.createObjectURL=function(o){var u=C.apply(URL,arguments);try{if(o&&typeof o.size==="number")G[u]=o;}catch(e){}return u;};' +
    'function tenta(a){var h=a.href||"";if(!a.hasAttribute("download"))return false;var n=a.getAttribute("download")||h.split("/").pop()||"arquivo";' +
    'if(G[h]){baixar(n,G[h]);return true;}if(h.indexOf("data:")===0){fetch(h).then(function(r){return r.blob();}).then(function(b){baixar(n,b);});return true;}return false;}' +
    'var K=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(tenta(this))return;return K.apply(this,arguments);};' +
    'document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[download]");if(a&&tenta(a)){e.preventDefault();e.stopPropagation();}},true);' +
    '})();<\/script>';
  function trocar(fr) {
    var src = fr.getAttribute('src') || '';
    var cam = src.replace(/^\.\//, '').split(/[?#]/)[0];
    if (!/^ferramentas\//.test(cam) || !window.SK_FERR || window.SK_FERR[cam] == null || fr.dataset.dentro) return;
    fr.dataset.dentro = '1';
    var pasta = cam.split('/').slice(0, -1).join('/') + '/';
    var t = window.SK_FERR[cam];
    var base = '<base href="' + pasta + '">' + KIT;
    t = /<head[^>]*>/i.test(t) ? t.replace(/<head[^>]*>/i, function (h) { return h + base; }) : base + t;
    fr.removeAttribute('src');
    fr.srcdoc = t;
  }
  function olhar(no) {
    if (!no || no.nodeType !== 1) return;
    if (no.tagName === 'IFRAME') trocar(no);
    if (no.querySelectorAll) no.querySelectorAll('iframe[src]').forEach(trocar);
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(olhar); if (m.type === 'attributes' && m.target.tagName === 'IFRAME') { m.target.dataset.dentro = ''; trocar(m.target); } }); })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
})();
