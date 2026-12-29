/* Para que lado olhar ao chegar numa foto. Usado pelo tour e pelo editor.
   1. seta com posição própria (4o e 5o números): quem vem daquela foto abre nela;
   2. indo (vem do lado do píer) ou pelas miniaturas: posição marcada da foto (y, p);
   3. voltando de uma foto mais adiante: de costas para ela, como quem caminha de volta. */
window.tourChegada = function (T, id, from) {
  var S = T.scenes, s = S[id], n = {}, q = [T.start], a;
  var padrao = { yaw: s.y, pitch: s.p || 0, tipo: "marcada" };
  var back = from && s.links.filter(function (l) { return l[0] === from; })[0];
  if (!back) return padrao;
  if (back.length > 3) return { yaw: back[3], pitch: back[4], tipo: "propria" };
  if (s.links.length < 2) return padrao;
  n[T.start] = 0;
  while (q.length) { a = q.shift(); S[a].links.forEach(function (l) { if (!(l[0] in n)) { n[l[0]] = n[a] + 1; q.push(l[0]); } }); }
  var adiante = from in n && id in n && n[from] > n[id];
  if (s.v && !adiante) return padrao;
  return { yaw: ((back[1] + 360) % 360 + 360) % 360 - 180, pitch: s.v ? 0 : s.p || 0, tipo: "costas" };
};
