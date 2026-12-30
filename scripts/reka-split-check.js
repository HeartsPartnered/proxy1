// 分开检测面板 v2：流媒体走流媒体组，AI 走 AI 组，照网络诊断雷达 widget DSL 样式
const MEDIA = '流媒体', AI = 'AI';
const C = {
  bg: {dark: '#23232B', light: '#F2F2F7'},
  card: {dark: '#2E2E38', light: '#FFFFFF'},
  tile: {dark: '#3A3A46', light: '#F2F2F7'},
  text: {dark: '#F2F2F7', light: '#1C1C1E'},
  sub: {dark: '#9A9AA8', light: '#6E6E73'},
  blue: {dark: '#5E9BFF', light: '#2F6FEB'},
  purple: {dark: '#B18CFF', light: '#7B54D6'},
  green: {dark: '#3DDC84', light: '#1FA85A'},
  red: {dark: '#FF5A5A', light: '#E5383B'},
  orange: {dark: '#FFB340', light: '#E08A00'},
};
const txt = (text, size, color, weight, align) => ({type: 'text', text, font: weight ? {size, weight} : {size}, textColor: color, maxLines: 1, minScale: 0.6, ...(align ? {textAlign: align} : {})});
const icon = (name, size, color, opacity) => ({type: 'image', src: 'sf-symbol:' + name, width: size, height: size, color, ...(opacity != null ? {opacity} : {})});
const row = (children, extra) => ({type: 'stack', direction: 'row', alignItems: 'center', gap: 4, children, ...(extra || {})});
const col = (children, extra) => ({type: 'stack', direction: 'column', alignItems: 'start', gap: 1, children, ...(extra || {})});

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
    try { const j = await r.resp.json(); return {loc: j.country + ' ' + j.city, ip: j.query}; }
    catch (_) { return {loc: '未知', ip: '—'}; }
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
  const now = new Date();
  const hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

  function tile(name, sym, symColor, r) {
    return col([
      icon(sym, 20, symColor, r.ok ? 1 : 0.32),
      txt(name, 9, C.text, 'semibold', 'center'),
      txt(r.ok ? '✓ ' + r.ms + 'ms' : '✕ ' + (r.status || '超时'), 8, r.ok ? C.green : C.red, null, 'center'),
    ], {alignItems: 'center', backgroundColor: C.tile, borderRadius: 10, flex: 1, height: 54, padding: [5, 2, 3, 2]});
  }
  function groupCard(title, sym, items) {
    const okCount = items.filter(i => i.r.ok).length;
    return col([
      row([icon(sym, 11, C.blue), txt(title, 12, C.text, 'bold'), {type: 'spacer'},
           txt(okCount + '/' + items.length, 11, C.blue, 'semibold')], {height: 14}),
      row(items.map(i => tile(i.name, i.sym, i.color, i.r)), {height: 54}),
    ], {backgroundColor: C.card, borderRadius: 14, flex: 1, gap: 5, padding: [7, 6, 7, 6]});
  }
  function exitCol(label, sym, symColor, info) {
    return col([
      row([icon(sym, 9, symColor), txt(label, 9, C.sub)], {gap: 2}),
      txt(info.loc, 12, C.text, 'bold'),
      txt(info.ip, 9, C.sub),
    ], {flex: 1});
  }

  return {
    type: 'widget',
    backgroundColor: C.bg,
    padding: 10,
    gap: 6,
    children: [
      row([
        icon('waveform.path.ecg', 15, C.blue),
        txt('分开检测', 15, C.text, 'bold'),
        txt(hhmm, 10, C.purple),
        {type: 'spacer'}, {type: 'spacer'},
        row([txt('分开策略', 11, '#FFFFFF', 'semibold')],
            {backgroundColor: '#2E6BFF', borderRadius: 12, padding: [3, 8, 3, 8]}),
      ], {gap: 6}),
      col([
        row([
          exitCol('流媒体出口', 'play.rectangle.fill', C.blue, mIP),
          exitCol('AI 出口', 'sparkles', C.purple, aIP),
        ]),
      ], {backgroundColor: C.card, borderRadius: 14, padding: [7, 10, 7, 10]}),
      row([
        groupCard('流媒体', 'play.rectangle.fill', [
          {name: 'Netflix', sym: 'play.tv.fill', color: {dark: '#FF5A5A', light: '#E5383B'}, r: nf},
          {name: 'Disney+', sym: 'wand.and.stars', color: C.blue, r: dis},
          {name: 'YouTube', sym: 'play.fill', color: {dark: '#FF5A5A', light: '#E5383B'}, r: yt},
        ]),
        groupCard('AI 服务', 'sparkles', [
          {name: 'ChatGPT', sym: 'bubble.left.and.bubble.right.fill', color: C.green, r: gpt},
          {name: 'Claude', sym: 'sparkle', color: C.orange, r: cl},
          {name: 'Gemini', sym: 'sparkles', color: C.purple, r: gem},
        ]),
      ], {alignItems: 'start', gap: 6}),
    ],
  };
}
