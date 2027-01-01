/* Visualizador do tour 360 (usa o Pannellum, licença MIT). Dados em tour-data.js */
(function () {
  var T = window.TOUR, S = T.scenes, $ = function (id) { return document.getElementById(id); };
  var IMG = "assets/tour360/img/";
  var store = { get: function () { try { return localStorage.getItem("vdl_lang"); } catch (e) {} }, set: function (v) { try { localStorage.setItem("vdl_lang", v); } catch (e) {} } };
  var q = (location.search.match(/[?&]lang=(en|es|pt)\b/) || [])[1];
  var lang = q || store.get(); if (!T.text[lang]) lang = "en";
  // no Brasil (fuso do aparelho) abre em português; mesma regra do assets/app.js
  try {
    if (!localStorage.getItem("vdl_br") && /^(America\/(Sao_Paulo|Manaus|Bahia|Fortaleza|Recife|Belem|Maceio|Araguaina|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Porto_Acre|Santarem|Eirunepe|Noronha)|Brazil\/.+)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)) {
      localStorage.setItem("vdl_br", "1");
      if (lang === "en" && !q) lang = "pt";
    }
  } catch (e) {}
  var cur = null, viewer = null, group = null;
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var groupOf = function (id) { return T.groups.filter(function (g) { return g.scenes.indexOf(id) >= 0; })[0]; };
  var fromHash = function () { var h = decodeURIComponent(location.hash.slice(1)); return S.hasOwnProperty(h) ? h : null; };
  var narrow = function () { return innerWidth < 700; };

  // foto menor para aparelho antigo ou economia de dados
  var gl = null;
  try { var cv = document.createElement("canvas"); gl = cv.getContext("webgl") || cv.getContext("experimental-webgl"); } catch (e) {}
  var small = gl && (gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096 || (navigator.connection && navigator.connection.saveData));

  // foto em resolução cheia para tela grande com placa de vídeo que aguenta
  var big = gl && !small && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 8192 && innerWidth * (window.devicePixelRatio || 1) >= 1300 && matchMedia("(pointer: fine)").matches;

  function hotspot(div, a) {
    var b = document.createElement("span"); b.className = "hs-dot"; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7"/></svg>';
    var l = document.createElement("span"); l.className = "hs-label"; l.setAttribute("data-scene", a.to);
    div.appendChild(b); div.appendChild(l);
    div.setAttribute("role", "button"); div.tabIndex = 0; div.setAttribute("data-go", a.to);
    div.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); go(a.to, a.from); } });
    label(div);
  }
  function label(div) {
    var n = S[div.getAttribute("data-go")].n[lang];
    div.querySelector(".hs-label").textContent = n; div.setAttribute("aria-label", T.text[lang].go + ": " + n);
  }

  // O lado para onde olhar ao chegar está em rota.js
  function go(id, from) {
    if (id === cur || !viewer) return;
    var c = window.tourChegada(T, id, from);
    $("err").hidden = true; $("load").hidden = false;
    viewer.loadScene(id, c.pitch, c.yaw, narrow() ? 75 : 100);
  }

  function config() {
    var out = {};
    Object.keys(S).forEach(function (id) {
      var s = S[id];
      out[id] = { type: "equirectangular", panorama: IMG + pad(s.f) + (small ? "-p" : big ? "-g" : "") + ".webp", yaw: s.y, pitch: s.p || 0,
        hotSpots: s.links.map(function (l) {
          return { yaw: l[1], pitch: l[2], cssClass: "hs", createTooltipFunc: hotspot, createTooltipArgs: { to: l[0], from: id }, clickHandlerFunc: function () { go(l[0], id); } };
        }) };
    });
    return out;
  }

  function thumbs(g) {
    group = g;
    document.querySelectorAll("#tabs button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.g === g.id)); });
    var box = $("thumbs"); box.textContent = "";
    g.scenes.forEach(function (id) {
      var b = document.createElement("button"), i = document.createElement("img"), t = document.createElement("span");
      b.type = "button"; b.dataset.id = id; i.src = IMG + pad(S[id].f) + "-t.webp"; i.alt = ""; i.loading = "lazy"; i.width = 144; i.height = 90;
      t.textContent = S[id].n[lang]; b.appendChild(i); b.appendChild(t); b.onclick = function () { go(id); }; box.appendChild(b);
    });
    box.scrollLeft = 0; mark();
  }
  function mark() {
    document.querySelectorAll("#thumbs button").forEach(function (b) {
      var on = b.dataset.id === cur; if (on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      if (on) { var box = $("thumbs"); box.scrollLeft = b.offsetLeft - (box.clientWidth - b.offsetWidth) / 2; }
    });
  }
  function entered(id) {
    cur = id; $("load").hidden = true; $("err").hidden = true;
    $("place").textContent = S[id].n[lang]; $("bath").hidden = !S[id].b;

    var g = groupOf(id); if (g !== group) thumbs(g); else mark();
    if (window.umami && umami.track) umami.track("tour360", { ambiente: id });
  }
  function setLang(l) {
    lang = l; store.set(l); document.documentElement.lang = l === "pt" ? "pt-BR" : l;
    var t = T.text[l]; document.title = t.title;
    document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t[e.dataset.t]; });
    document.querySelectorAll("[data-ta]").forEach(function (e) { e.setAttribute("aria-label", t[e.dataset.ta]); e.title = t[e.dataset.ta]; });
    $("book").href = t.bookUrl;
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    document.querySelectorAll("#tabs button").forEach(function (b, i) { b.textContent = T.groups[i].name[l]; });
    if (cur) $("place").textContent = S[cur].n[l];
    if (group) thumbs(group);
    menuLabel();
    document.querySelectorAll(".hs[data-go]").forEach(label);
  }

  T.groups.forEach(function (g) { var b = document.createElement("button"); b.type = "button"; b.dataset.g = g.id; b.onclick = function () { thumbs(g); }; $("tabs").appendChild(b); });
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  if (narrow()) document.body.classList.add("closed");
  function menuLabel() {
    var c = document.body.classList.contains("closed");
    $("togtxt").textContent = T.text[lang][c ? "show" : "hide"]; $("toggle").setAttribute("aria-expanded", String(!c));
  }
  $("toggle").onclick = function () { document.body.classList.toggle("closed"); menuLabel(); mark(); };
  $("bath").onclick = function () {
    var t = T.text[lang], box = $("bathpics"); box.textContent = "";
    $("bathname").textContent = t.bathOf + " · " + S[cur].n[lang];
    for (var i = 1; i <= S[cur].b; i++) { var m = document.createElement("img"); m.src = "assets/tour360/banheiros/" + cur + "-" + i + ".webp"; m.alt = t.bathOf + ", " + S[cur].n[lang]; box.appendChild(m); }
    $("bathbox").showModal();
  };
  $("bathclose").onclick = function () { $("bathbox").close(); };
  $("bathbox").onclick = function (e) { if (e.target === this) this.close(); };
  setLang(lang);

  var first = T.start; // sempre comeca no pier
  thumbs(groupOf(first));
  if (!gl) { $("load").hidden = true; $("errmsg").dataset.t = "nogl"; $("errmsg").textContent = T.text[lang].nogl; $("retry").hidden = true; $("err").hidden = false; return; }

  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  viewer = pannellum.viewer("pano", {
    "default": { firstScene: first, sceneFadeDuration: calm ? 0 : 700, autoLoad: true, showControls: false, hfov: narrow() ? 75 : 100, minHfov: 45, maxHfov: 115, minPitch: -75, maxPitch: 80, keyboardZoom: true },
    scenes: config()
  });
  window.tourViewer = viewer;
  viewer.on("load", function () { entered(viewer.getScene()); });
  viewer.on("error", function () { $("load").hidden = true; $("err").hidden = false; });
  var hide = function () { $("hint").classList.add("gone"); };
  viewer.on("mousedown", hide); viewer.on("touchstart", hide);
  $("retry").onclick = function () { location.reload(); };
  $("zin").onclick = function () { viewer.setHfov(viewer.getHfov() - 15); };
  $("zout").onclick = function () { viewer.setHfov(viewer.getHfov() + 15); };
  if (document.fullscreenEnabled) $("full").onclick = function () { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); };
  else $("full").hidden = true;
  addEventListener("hashchange", function () { var h = fromHash(); if (h) go(h); });
})();
