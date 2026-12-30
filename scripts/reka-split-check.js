// 分开检测面板 v3：逐元素复刻网络诊断雷达（Egern 版）五段布局，内容换成分开检测
// 流媒体走「流媒体」组，AI 走「AI」组
const MEDIA = '流媒体', AI = 'AI';
const ICONS = {"Netflix": "data:image/png;base64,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", "Disney+": "data:image/png;base64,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", "YouTube": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAACWFBMVEX+/v78ADEAAAD////+5u7lFTvmJkv6t8n72uT5x9bZBy/pk6XsRWbsNVj+///////4rcLsV3TueJHXEzfYJEjuaobyi6LjHEH////+///+/v7xq7rvh5vbGEP0Yn760N3aM1jvsLzbR2rfXHnfYXnyPmTnkp4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUWrYpAAAAyHRSTlP+/wAE/////////////02z//////////9+h8D///////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJtsXA0AAAHnSURBVHjazZjZkoMgEEXbwCjgEsF9iZnM9v+fOOgkD1GJgv0wt/KQKvUU0E1zaTj9iehf0rRgobZJyPThJHhwSA0OqsmDNIEIOSXgqGT8+g4ihJzBWWcykeAo50GCw5w7SYNOBzmapCFwYJ2fVlyPCBA0jqjGANUEUAakhwQJDiiBBgfUQIsDQsKYRCll7Mp5MCpNuzSd/gWcc8b0w20C70o1yCj2taq3papKP4jjSA4q7LgRE3zmQng7JbL8K1jn9JlnqUu/ximFZy1Rrszr4jkoXy5U4TlJLSIeuYGieS5w3w3kz+d2y9xA2TwFQuEGEuEMpFxBal/Q4s2lK2ZBk+uvlXzYyC9Jd0U/BJpGwiL+9NsE0s/CdwtQbAYBMGWeX/wMYi9BOl9lthPkvwYBdIZV9JklCFiZCxSQfqlAAl0VCogiTa372LXYdCP8wd7wbyVkvjchzXvNdosYQD/jprXa/cYyUmzUYDkvbAKnsDmX2sXBVmIV/871OErnB2SOdECiHdloJsJxbiu2xunQXsTM0fp5/bqJvEk7MyoDo7/maVkU2h6P/riqVtzx3R5Hg+pf2ONVw55OsjXs/+A20uJds9AufmhXUbTLMd51Ha+BgNTSwGuyoLV98BpReK0xvGYdRvvwF9UdH4E1PN98AAAAAElFTkSuQmCC", "ChatGPT": "data:image/png;base64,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", "Claude": "data:image/png;base64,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", "Gemini": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAMAAABiM0N1AAACWFBMVEX+/v40ifsAAAD///81lO9LivUtto0xqbAym9T1VVVOlO5the4xpMhPxnHrZW1Mt4ouxXbVao7vWWprxmlKqa6teMvu1Sv+/v7+/v4wvHf3+tPudG70yhiWfNjFdqiKgumLt++5d7bwuShvqe2P1FGv10rwlk1NmNlumM+QyFfVd5HQ6fr50hr39a7+/v7+/v7+/v4usqqryEj0ZFv0xib31tf56+5OpcdqtYpx02+Nh9O02vjGbqbQyC/O0zbU9PL2TU7xhVPuqTLwqJlQyIVvpqyNm7GMt3WwhbSnhM7QtUfJ55bxeFjthoPrk5L22kwwrZtSvXdsvXZ4tuqvm5Cvulehy/Sz1Dyy6OS68tDG8tXthWv5ysny43L564v66Nd5jdljk+h2zF5y1JKU12mJ25Cyp3bOhI3SmG3RqVXP3EzK2fjK42rztbPy4lf556g4puUjwYFTrpt2yreLkcuOqJSI262X5ru4jZWlsmy8zT3dZHLiZYLzqWzvqKf5yVT31noew3Beoepfvb1ey6F6rZJy0Fp52KGKfuGZnZ6dl+Gfr36ZqeeFsIeHwmSMweyN0NaU48Skl6KiopGl2mao346245yn4a7ZiXrHk4DenrjHl8bCpWjbuzfNt+P0kGj6o0b3slLxwGn1yJP3wLzrzeP61bL94zb58IsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADKrpqBAAAAyHRSTlP+/wAE/////////////////////////02z////////////////////////////fofA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEkbLDQAAAQlSURBVHjardj5V9pYFAfwhyHBBMMOFiKLFQSxFGVRQcGlooAVOy7j2lar1Wq1M+10nU7b2fd93/ftz5z7HtCjFueFhHs8/uAJn/N910eSd1FTuRj4aY32oDqqJ9rKkA+SQlWHOYsU1FmmKhGIYZpakcJqxZ+uQAzDnEKK6xRDJKTWqUpItVORAGqiOckkTQIE0fuclB6u0TsOiWjJH8f5x7RrcCLq/inxI9P0/YSogZISP2JIUiMh6k48sIzw/AF1X6Io5Yq+aR6g6T7KZVFE+56uGTBkoP3f6F/3Ek+gElJZaxLP8xaLIZxUCZUMBHrF/L0650CqOGHPX2qcy9MGYCwGs9nj+aFPBXSOOBazechjL/ys3PlTivMkz5Cn3V4oXFfqJMnCHoLT3m63e73vK1xcX0mKGww4z5Ddbnd7vd4PlTnnpHgcO2Zw3O53vXq93qeo0ZJEHA/0x+12A6PfYH0K8qyex07Yg/vjxnFYlhXqli6Dc16SwuDgdVUcXL46nV9GAQofzaOBYoWObvnO3486R0dHV3fAyRfc6WoeDGm0bMeg3Dh/POoEaPXbnZ18vpBOpw87WBJ8wzIY1wu///ZrJ9S17+7fz+fT6fVKezRPC5Y3SGdefXJ6bGwMnGvz859P3L69vq4/yuBQWsF3ncYkTmNod/fH7fn5iYlQKLQhHHcwJQi+E1NFLl2ccYADVSzubm9/8R6BBOFZp0x1PN9dS7k0M+M409aWAOqnYnHhwQd37uRyoVBQgNLUkjDlO265bvzjOAMMrkQmU1xYeDD50Vu5XH8QIK1WU7uAEja6j0GQBqREoq0tk8nEYguTkwMDOZsNJO1JEP47G+yu0SAI5XA4spmXY7EuDN0CqL/5JEiL90HNNv17w4Erm8XQx7OzA0abzdbSXFMCha2plBcYwbGy2cXFWFeXtQIR6dk8bMf/76TIxb297GIgAJB11giSrkYkiDNH39uR/b1AGbI+Z7xl0+maj0tazeuyvreuqf3Aot9/BUNGgFqOSlqNIPueFNkPBPx+q1UkUFUiFvwSBuXfkFxTARwJICNAuipEsHpubFj6shKJu3AoEjhz9d79p7b8b1tF6BJ3eHFBBQ+kqa3UFREkjkjlTRD8RMmD7eutlFUUuQrU0qJ9sXlO0aPW9RWGnBzuEpbAGVb28HddTYlYulCR+hU6CK1sliNxXG8vOEvKX5C+ST2FenWfqnn3uyqKJo5IujeG1UDLKdFUjmRbQkhdJJOTSC+pfM9eHgfoJscZVQZC6C5EMt2UEaiHHgmKW6IytGMW2jS9ZnK+SbsqSj/43YNAzs/oBz/qUXQF2j1O3UOMjMPxOybnpozDMf24fs/kvCvnuE4dIKyMG5dlDRCoI40VWofISKNxQ5aGjX0aN4hq3GisccO6RowP/wPjUrb5035baAAAAABJRU5ErkJggg=="};
const C = {
  bg:{dark:'#23232B',light:'#F2F2F7'}, card:{dark:'#2E2E38',light:'#FFFFFF'},
  tile:{dark:'#3A3A46',light:'#F2F2F7'}, text:{dark:'#F2F2F7',light:'#1C1C1E'},
  sub:{dark:'#9A9AA8',light:'#6E6E73'}, blue:{dark:'#5E9BFF',light:'#2F6FEB'},
  purple:{dark:'#B18CFF',light:'#7B54D6'}, green:{dark:'#3DDC84',light:'#1FA85A'},
  red:{dark:'#FF5A5A',light:'#E5383B'}, orange:{dark:'#FFB340',light:'#E08A00'},
};
const txt=(text,size,color,weight,align)=>({type:'text',text,font:weight?{size,weight}:{size},textColor:color,maxLines:1,minScale:0.6,...(align?{textAlign:align}:{})});
const sym=(name,size,color)=>({type:'image',src:'sf-symbol:'+name,width:size,height:size,color});
const row=(children,extra)=>({type:'stack',direction:'row',alignItems:'center',gap:4,children,...(extra||{})});
const col=(children,extra)=>({type:'stack',direction:'column',alignItems:'start',gap:1,children,...(extra||{})});
const flag=cc=>cc?String.fromCodePoint(...[...cc.toUpperCase()].map(c=>127397+c.charCodeAt(0))):'🌐';
function gauge(pct,label){
  const colr=pct>=99?'#2FBF71':pct>=50?'#FFB340':'#FF5A5A'; let dots='';
  for(let i=0;i<20;i++){const a=Math.PI*(1-i/19);const x=(42+36*Math.cos(a)).toFixed(1),y=(40-36*Math.sin(a)).toFixed(1);
    dots+="<circle cx='"+x+"' cy='"+y+"' r='2.2' fill='"+(i/19<=pct/100?colr:'#48484F')+"'/>";}
  const svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 84 52'>"+dots+
    "<text x='42' y='38' text-anchor='middle' font-size='19' font-weight='700' fill='"+colr+"'>"+pct+"</text>"+
    "<text x='42' y='50' text-anchor='middle' font-size='8' fill='#8E8E93'>"+label+"</text></svg>";
  return {type:'image',src:'data:image/svg+xml,'+encodeURIComponent(svg),width:70,height:43};
}
export default async function(ctx){
  async function req(url,policy){
    const t=Date.now();
    try{const r=await ctx.http.get(url,{timeout:8000,policy,headers:{'User-Agent':'Mozilla/5.0'}});
      return {ok:r.status<500,status:r.status,ms:Date.now()-t,resp:r};}
    catch(_){return {ok:false,status:0,ms:Date.now()-t};}
  }
  async function ipInfo(policy){
    const r=await req('http://ip-api.com/json/?lang=zh-CN',policy);
    try{const j=await r.resp.json();
      return {loc:(j.country||'')+' '+(j.city||''),country:j.country||'未知',ip:j.query||'—',
              isp:j.isp||j.org||'—',as:(j.as||'').split(' ')[0],cc:j.countryCode,ms:r.ms};}
    catch(_){return {loc:'未知',country:'未知',ip:'—',isp:'—',as:'',cc:'',ms:r.ms};}
  }
  const [mIP,aIP,nf,dis,yt,gpt,cl,gem]=await Promise.all([
    ipInfo(MEDIA),ipInfo(AI),
    req('https://www.netflix.com/title/81280792',MEDIA),
    req('https://www.disneyplus.com/',MEDIA),
    req('https://www.youtube.com/premium',MEDIA),
    req('https://chatgpt.com/cdn-cgi/trace',AI),
    req('https://claude.ai/',AI),
    req('https://gemini.google.com/',AI),
  ]);
  const now=new Date(),hhmm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  const media=[{name:'Netflix',r:nf},{name:'Disney+',r:dis},{name:'YouTube',r:yt}];
  const ai=[{name:'ChatGPT',r:gpt},{name:'Claude',r:cl},{name:'Gemini',r:gem}];
  const mOk=media.filter(i=>i.r.ok).length,aOk=ai.filter(i=>i.r.ok).length;
  const avg=a=>{const o=a.filter(i=>i.r.ok);return o.length?Math.round(o.reduce((s,i)=>s+i.r.ms,0)/o.length):0;};

  function tile(i){
    return col([
      {type:'image',src:ICONS[i.name],width:20,height:20,borderRadius:5,opacity:i.r.ok?1:0.32},
      txt(i.name,9,C.text,'semibold','center'),
      txt(i.r.ok?'✓ '+i.r.ms+'ms':'✕ '+(i.r.status||'超时'),8,i.r.ok?C.green:C.red,null,'center'),
    ],{alignItems:'center',backgroundColor:C.tile,borderRadius:10,flex:1,height:50,padding:[4,2,3,2]});
  }
  function serviceCard(title,symName,items){
    const ok=items.filter(i=>i.r.ok).length;
    return col([
      row([sym(symName,11,C.blue),txt(title,12,C.text,'bold'),{type:'spacer'},
           txt(ok+'/'+items.length,11,C.blue,'semibold')],{height:14}),
      row(items.map(tile),{height:50}),
    ],{backgroundColor:C.card,borderRadius:14,flex:1,gap:5,height:83,padding:[7,6,7,6]});
  }
  function stat(symName,symColor,label,value){
    return col([row([sym(symName,9,symColor),txt(label,9,C.sub)],{gap:2}),
                txt(value,12,C.text,'bold')],{flex:1});
  }
  function foot(label,value,color){
    return col([txt(label,9,C.sub),txt(value,11,color||C.text,'bold')],{flex:1});
  }

  return {type:'widget',backgroundColor:C.bg,padding:10,gap:6,children:[
    // 1 标题行（照雷达）
    row([sym('waveform.path.ecg',15,C.blue),txt('分开检测',15,C.text,'bold'),txt(hhmm,10,C.purple),
         {type:'spacer'},{type:'spacer'},
         row([txt('分开策略',11,'#FFFFFF','semibold')],{backgroundColor:'#2E6BFF',borderRadius:12,padding:[3,8,3,8]})],
        {gap:6}),
    // 2 概览条（照雷达 height 44 五列）
    col([row([
      stat('play.rectangle.fill',C.purple,'流媒体',mOk+'/3'),
      stat('sparkles',C.blue,'AI 服务',aOk+'/3'),
      stat('globe',C.green,'流媒体地区',flag(mIP.cc)+' '+mIP.country),
      stat('sparkles',C.purple,'AI 地区',flag(aIP.cc)+' '+aIP.country),
      stat('bolt.fill',C.orange,'AI 延迟',avg(ai)?avg(ai)+' ms':'—'),
    ])],{backgroundColor:C.card,borderRadius:14,gap:4,height:44,padding:[7,10,7,10]}),
    // 3 双出口卡（左照雷达出口卡+仪表，右照雷达 Proxies 卡）
    row([
      col([row([
        col([txt('流媒体出口',10,C.blue,'semibold'),txt(mIP.loc,11,C.text,'bold'),txt(mIP.ip,9,C.sub)],{flex:1}),
        gauge(Math.round(mOk/3*100),'流媒体可用'),
      ],{gap:6})],{backgroundColor:C.card,borderRadius:14,flex:1,gap:4,padding:[7,10,7,10]}),
      col([
        row([sym('sparkles',11,C.purple),txt('AI 出口',12,C.text,'bold'),{type:'spacer'},
             txt(flag(aIP.cc)+' '+aIP.country,11,C.purple)],{gap:5}),
        row([sym('bolt.fill',13,C.orange),txt(avg(ai)?avg(ai)+' ms':'—',17,C.orange,'bold'),
             {type:'spacer'},sym('arrow.clockwise',11,C.purple)],{gap:5}),
        txt(aIP.ip+' · 上次检测 '+hhmm,10,C.sub),
      ],{backgroundColor:C.card,borderRadius:14,flex:1,gap:3,padding:[7,10,7,10]}),
    ],{alignItems:'start',gap:6}),
    // 4 双服务卡（照雷达瓷砖，品牌图标）
    row([serviceCard('流媒体','play.rectangle.fill',media),
         serviceCard('AI 服务','sparkles',ai)],{alignItems:'start',gap:6,height:83}),
    // 5 底栏（照雷达 ISP 栏）
    col([row([
      col([txt('流媒体 ISP',9,C.sub),txt(mIP.isp,10,C.blue,'semibold')],{flex:1}),
      col([txt('AI ISP',9,C.sub),txt(aIP.isp,10,C.blue,'semibold')],{flex:1}),
      foot('流媒体 AS',mIP.as||'—'),
      foot('AI AS',aIP.as||'—'),
      col([txt('检测 ›',9,C.sub),txt(hhmm,11,C.purple,'bold')],{flex:1}),
    ])],{backgroundColor:C.card,borderRadius:14,gap:4,padding:[7,10,7,10]}),
  ]};
}
