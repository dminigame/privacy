const texts = {
  en: require('../policies/en.json'),
  'zh-CN': require('../policies/zh-CN.json'),
  'zh-TW': require('../policies/zh-TW.json')
};
const games = {
  '1': {name:'TidyFin: Photo Cleaner', id:'com.pili.tideclean', key:'fin'},
  '2': {name:'Unplug Rush: Cable Puzzle', id:'com.xqon.ybjs', key:'game'}
};
const pages = ['privacy','terms','support','delete'];
const labels = {en:'English','zh-CN':'简体中文','zh-TW':'繁體中文'};
const email = 'ljj84914009@gmail.com';

function language(header) {
  const prefs = header.toLowerCase().split(',').map(part => {
    const [tag,q='1'] = part.trim().split(/;\s*q=/);
    return {tag,q:Number(q)};
  }).filter(p=>p.q>0).sort((a,b)=>b.q-a.q);
  for (const {tag} of prefs) {
    if (/^en(-|$)/.test(tag)) return 'en';
    if (/^zh(-|$)/.test(tag)) return /-(hant|hk|mo|tw)/.test(tag) ? 'zh-TW' : 'zh-CN';
  }
  return 'en';
}

module.exports = function policy(req,res) {
  const q = new URL(req.url,'https://localhost').searchParams;
  const ext = q.has('v') ? q.get('ext') : '2';
  const product = Object.hasOwn(games,ext) && games[ext];
  const lang = q.get('lang') ?? language(req.headers['accept-language'] || '');
  const page = pages.indexOf(q.get('page') ?? 'privacy');
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('Vary','Accept-Language');
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'");
  if (!product || q.get('name') !== product.name || page < 0 || !Object.hasOwn(texts,lang) ||
      (q.has('v') && (q.get('v') !== '2' || q.get('type') !== 'ios')) ||
      ['name','type','v','ext','lang','page'].some(k => q.getAll(k).length>1)) {
    res.statusCode = 404;
    return res.end('Policy not configured. Please check the product link.');
  }
  const t = texts[lang];
  const title = t.labels[page];
  function link(i,l,label,current) {
    const params = new URLSearchParams({v:'2',type:'ios',ext,name:product.name,page:pages[i],lang:l});
    return `<a lang="${l}" href="/?${params.toString().replaceAll('&','&amp;')}"${current?' aria-current="page"':''}>${label}</a>`;
  }
  res.setHeader('Content-Language',lang);
  res.end(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<title>${title} · ${product.name}</title><link rel="stylesheet" href="/policies/site.css"></head>
<body><header><strong>${product.name}</strong>
<nav>${Object.entries(labels).map(([l,name])=>link(page,l,name,l===lang)).join(' ')}</nav></header>
<nav>${pages.map((_,i)=>link(i,lang,t.labels[i],i===page)).join(' ')}</nav>
<main><h1>${title}</h1><small>iOS · ${product.id} · 2026-12-31</small>
${t[product.key][page]}
${page===0 || page===3 ? t.common : ''}
</main><footer>XQON TECHNOLOGY LIMITED<br>Rm 510, 5/F, THE CLOUD, 111 TUNG CHAU ST, Tai Kok Tsui, Hong Kong<br>
<a href="mailto:${email}">${email}</a></footer></body></html>`);
};
