/**
 * Medição de cliques no Umami (sem cookies). O worker.js junta este arquivo ao /v/script.js, então vale para
 * todas as páginas que já contam visitas, inclusive os posts novos do blog, sem mexer no HTML.
 *
 * Eventos: whatsapp_click, reserve_click, instagram_click, email_click e contact_form (envio do formulário).
 * Vai junto só o lugar do clique (place) e o idioma do site (site_lang); nada do que a pessoa digitou.
 */
(function () {
  'use strict';

  function enviar(nome, place) {
    try {
      if (window.umami) window.umami.track(nome, { place: place, site_lang: document.documentElement.lang || '' });
    } catch (e) { /* medição nunca pode atrapalhar o site */ }
  }

  function lugar(el) {
    if (el.closest('#vdl-chat')) return 'chat';
    if (el.closest('#mobileMenu')) return 'menu';
    if (el.closest('.site-header')) return 'header';
    if (el.closest('.footer')) return 'footer';
    if (el.closest('.booking-bar')) return 'booking-bar';
    return 'page';
  }

  function doLink(a) {
    var u;
    try { u = new URL(a.href, location.href); } catch (e) { return null; }
    if (u.protocol === 'mailto:') return 'email_click';
    var h = u.hostname.replace(/^www\./, '');
    if (h === 'wa.me' || h === 'api.whatsapp.com') return 'whatsapp_click';
    // /book é o atalho para o WhatsApp (_redirects)
    if (u.host === location.host && /^\/book\/?$/.test(u.pathname)) return 'whatsapp_click';
    if (h === 'hotels.cloudbeds.com') return 'reserve_click';
    if (h === 'instagram.com') return 'instagram_click';
    return null;
  }

  function aoClicar(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // do auxclick, só o botão do meio (abre em outra aba)
    // composedPath enxerga dentro do botão da Cloudbeds, que é um componente à parte
    var caminho = e.composedPath ? e.composedPath() : [e.target];
    for (var i = 0; i < caminho.length; i++) {
      var el = caminho[i];
      if (!el || el.nodeType !== 1) continue;
      var nome = null;
      if (el.id === 'vdl-wa-btn') nome = 'whatsapp_click';
      else if (el.localName === 'cb-book-now-button') nome = 'reserve_click';
      else if (el.localName === 'a' && el.hasAttribute('href')) nome = doLink(el);
      if (nome) { enviar(nome, lugar(el)); return; }
    }
  }

  // na captura: o chat e outros trechos do site param a propagação do clique
  document.addEventListener('click', aoClicar, true);
  document.addEventListener('auxclick', aoClicar, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.id) return;
    if (f.id === 'bookingForm') enviar('reserve_click', 'booking-bar');
    else if (f.id === 'contactForm') enviar('contact_form', 'page');
  }, true);
})();
