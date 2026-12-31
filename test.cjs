const assert = require('node:assert/strict');
const policy = require('./api/policy');
const rules = require('./vercel.json').routes;
function get(url,language='en') {
  const q=new URL(url,'https://example.org');
  if (!rules.some(r=>new RegExp('^'+r.src).test(q.pathname) &&
      r.has.every(h=>q.searchParams.get(h.key)===h.value) &&
      !(r.missing||[]).some(h=>q.searchParams.has(h.key)))) return 'legacy';
  const res={setHeader(){}, end(s){this.html=s}};
  policy({url,headers:{'accept-language':language}},res);
  return res.statusCode || res.html;
}
const game='/?name=Unplug%20Rush:%20Cable%20Puzzle';
const fin='/?v=2&type=ios&name=TidyFin:%20Photo%20Cleaner&ext=1';
for (const url of ['/','/?name=xx',game+'&v=1',game+'x','/index.html?name=CableUntangle'])
  assert.equal(get(url),'legacy');
assert.equal(get(game),get('/index.html?name=Unplug+Rush%3A+Cable+Puzzle'));
assert.match(get(game,'zh-Hant-HK,en;q=0.7'),/lang="zh-TW"/);
for (const url of [fin,game]){
  for (const lang of ['en','zh-CN','zh-TW']){
    for(const page of ['privacy','terms','support','delete']){
      const html=get(url+'&lang='+lang+'&page='+page);
      assert.ok(html.includes('lang="'+lang+'"') && html.includes('XQON TECHNOLOGY LIMITED'));
      assert.doesNotMatch(html,/Android|Google Play|HarmonyOS|Cable Untangle|<script/i);
      if(url===game)assert.doesNotMatch(html,/google|gmail(?!\.com)|tidyfin/i);
      for(const [,href] of html.matchAll(/href="(\/\?[^"]+)"/g))
        assert.ok(get(href.replaceAll('&amp;','&')).includes('<main>'));
    }
  }
}
for(const url of [fin+'&name=foo',fin.replace('ios','android'),fin+'&page=x','/?v=2',fin.replace('ext=1','ext=2')])
  assert.equal(get(url),404);
console.log('Passed: legacy, aliases, 24 localized pages, links and invalid routes');
