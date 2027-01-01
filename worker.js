// 观止 · 跨域中转（Cloudflare Worker，免费额度足够）
// 作用：把影视源接口的请求搬到服务端去取，再加回 CORS 头，网页就能读到数据。
// 视频播放不经过这里（<video> 直连），所以几乎不消耗流量。
//
// 用法：Cloudflare 控制台 → Workers & Pages → 创建 → Worker，粘贴本文件代码 → 部署，
// 拿到形如 https://xxx.workers.dev 的地址，填到「观止 → 设置 → 中转地址」。

export default {
  async fetch(req) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Max-Age': '86400'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });

    const u = new URL(req.url);
    const target = u.searchParams.get('u');
    if (!target) return new Response('guanzhi proxy ok', { headers: cors });

    let url;
    try { url = decodeURIComponent(target); } catch (e) { url = target; }
    if (!/^https?:\/\//i.test(url)) return new Response('bad target', { status: 400, headers: cors });

    let origin = '';
    try { origin = new URL(url).origin + '/'; } catch (e) {}

    const r = await fetch(url, {
      headers: {
        'User-Agent': 'okhttp/3.12.0',
        'Accept': '*/*',
        'Referer': origin
      },
      redirect: 'follow'
    });

    const body = await r.arrayBuffer();
    return new Response(body, {
      status: 200,
      headers: {
        ...cors,
        'Content-Type': r.headers.get('content-type') || 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      }
    });
  }
};
