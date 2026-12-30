// 分开检测面板：流媒体走流媒体组，AI 走 AI 组（Egern/Reka generic 格式）
const MEDIA = '流媒体', AI = 'AI';
export default async function(ctx) {
  async function req(url, policy) {
    const t = Date.now();
    try {
      const r = await ctx.http.get(url, {timeout: 8000, policy, headers: {'User-Agent': 'Mozilla/5.0'}});
      return {ok: r.status < 500, status: r.status, ms: Date.now() - t, resp: r};
    } catch (_) { return {ok: false, status: 0, ms: Date.now() - t}; }
  }
  async function ipInfo(policy) {
    const r = await req('http://ip-api.com/json/?lang=zh-CN', policy);
    try { const j = await r.resp.json(); return j.country + ' ' + j.city + ' ' + j.query; } catch (_) { return '未知'; }
  }
  const [mIP, aIP, nf, dis, yt, gpt, cl, gem] = await Promise.all([
    ipInfo(MEDIA), ipInfo(AI),
    req('https://www.netflix.com/title/81280792', MEDIA),
    req('https://www.disneyplus.com/', MEDIA),
    req('https://www.youtube.com/premium', MEDIA),
    req('https://chatgpt.com/cdn-cgi/trace', AI),
    req('https://claude.ai/', AI),
    req('https://gemini.google.com/', AI),
  ]);
  const f = r => r.ok ? '✓ ' + r.ms + 'ms' : '✗ ' + (r.status || '超时');
  const line = text => ({type: 'text', text, font: {size: 'body'}, textColor: '#FFFFFF'});
  return {
    type: 'widget',
    children: [
      {type: 'text', text: '分开检测', font: {size: 'headline', weight: 'semibold'}, textColor: '#FFFFFF'},
      line('🎬 流媒体 ' + mIP),
      line('Netflix ' + f(nf) + '  Disney+ ' + f(dis) + '  YouTube ' + f(yt)),
      line('🤖 AI ' + aIP),
      line('ChatGPT ' + f(gpt) + '  Claude ' + f(cl) + '  Gemini ' + f(gem)),
    ],
    backgroundColor: '#1A1A2E',
    padding: 16,
    gap: 8,
  };
}
