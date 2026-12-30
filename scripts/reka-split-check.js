// 分开检测面板：流媒体走流媒体组，AI 走 AI 组
const MEDIA = '流媒体', AI = 'AI';
function req(url, policy) {
  return new Promise(r => {
    const t = Date.now();
    $httpClient.get({url, timeout: 8, headers: {'X-Stash-Selected-Proxy': encodeURIComponent(policy), 'User-Agent': 'Mozilla/5.0'}}, (e, resp, data) => {
      r({ok: !e && resp && resp.status < 500, status: resp ? resp.status : 0, ms: Date.now() - t, data: data || ''});
    });
  });
}
async function ipInfo(policy) {
  const r = await req('https://ipapi.co/json/', policy);
  try { const j = JSON.parse(r.data); return j.country_name + ' ' + j.city + ' ' + j.ip; } catch (_) { return '未知'; }
}
(async () => {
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
  $done({
    title: '分开检测',
    content: '🎬 流媒体 ' + mIP + '\nNetflix ' + f(nf) + '  Disney+ ' + f(dis) + '  YouTube ' + f(yt) +
             '\n🤖 AI ' + aIP + '\nChatGPT ' + f(gpt) + '  Claude ' + f(cl) + '  Gemini ' + f(gem),
    icon: 'waveform.path.ecg',
  });
})();
