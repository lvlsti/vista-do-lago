/**
 * Worker do site da Vista do Lago. Os arquivos do site saem dos assets (wrangler.jsonc); este Worker só recebe
 * o que não é arquivo: a medição de visitas em /v/ e, no resto, devolve a resposta normal dos assets.
 *
 * Medição de visitas com o Umami da LVL (painel em visitas.lvl-solucoesti.com, sem cookies).
 * O navegador só fala com este domínio (/v/), e o Worker repassa ao painel. Como quem chega no painel é o Worker,
 * o IP e o local do visitante vão em X-Visitante-*; o nginx do painel só aceita esses cabeçalhos quando a
 * Cloudflare marca o pedido como vindo do Worker desta zona (CF-Worker). Mesmo modelo do site da LVL
 * (lvlsti/lvl-site, src/index.js). VISITAS_ORIGEM (variável do Worker) troca o painel só em teste local.
 */
const VISITAS = 'https://visitas.lvl-solucoesti.com';

async function visitas(request, env, caminho) {
  const origem = env.VISITAS_ORIGEM || VISITAS;

  if (caminho === '/v/script.js') {
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    const r = await fetch(origem + '/script.js', { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (!r.ok) return new Response('', { status: 502 });
    // a medição de cliques vai no mesmo arquivo; se ela faltar, a contagem de visitas segue igual
    const c = await env.ASSETS.fetch(new URL('/assets/visitas-cliques.js', request.url));
    const js = (await r.text()) + (c.ok ? '\n;' + (await c.text()) : '');
    return new Response(request.method === 'HEAD' ? null : js, {
      headers: { 'content-type': 'application/javascript; charset=utf-8', 'cache-control': 'public, max-age=3600' },
    });
  }

  if (caminho === '/v/api/send') {
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    const corpo = await request.text();
    if (corpo.length > 16384) return new Response(null, { status: 413 });
    const cf = request.cf || {};
    const h = new Headers({ 'content-type': 'application/json' });
    for (const nome of ['user-agent', 'accept-language', 'x-umami-cache']) {
      const v = request.headers.get(nome);
      if (v) h.set(nome, v);
    }
    const ip = request.headers.get('cf-connecting-ip');
    if (ip) h.set('x-visitante-ip', ip);
    // o Umami aplica decodeURIComponent no local; acento vai codificado
    if (cf.country) h.set('x-visitante-pais', encodeURIComponent(cf.country));
    if (cf.regionCode) h.set('x-visitante-regiao', encodeURIComponent(cf.regionCode));
    if (cf.city) h.set('x-visitante-cidade', encodeURIComponent(cf.city));
    const r = await fetch(origem + '/api/send', { method: 'POST', headers: h, body: corpo });
    return new Response(r.body, {
      status: r.status,
      headers: { 'content-type': r.headers.get('content-type') || 'application/json', 'cache-control': 'no-store' },
    });
  }

  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/v/')) {
      const r = await visitas(request, env, url.pathname);
      if (r) return r;
    }
    return env.ASSETS.fetch(request);
  },
};
