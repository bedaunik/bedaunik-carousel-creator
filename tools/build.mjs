// Menggabungkan app/ + font + pustaka video jadi satu halaman offline: www/index.html
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';
const root=path.resolve(import.meta.dirname,'..'),R=f=>fs.readFileSync(path.join(root,f),'utf8'),B=f=>fs.readFileSync(path.join(root,'node_modules',f)).toString('base64');
const ctx={};vm.createContext(ctx);vm.runInContext(R('app/data.js')+';globalThis.F=FONTS',ctx);
const font=(n,w,sub,k)=>{const s=n.toLowerCase().replace(/ /g,'-');return `<script type="text/plain" class="fp" data-n="${n}" data-w="${w}" data-s="${k}">${B(`@fontsource/${s}/files/${s}-${sub}-${w}-normal.woff2`)}</script>`};
const pack=[];for(const[n,g,ws]of ctx.F)for(const w of ws){pack.push(font(n,w,'latin','l'));if(g=='Jepang')pack.push(font(n,w,'japanese','jp'))}
pack.push(font('Zen Kaku Gothic New',700,'latin','l'));
const libs=[['lib-mb','mediabunny/dist/bundles/mediabunny.min.cjs'],['lib-aac','@mediabunny/aac-encoder/dist/bundles/mediabunny-aac-encoder.min.js'],['lib-heic','heic-to/dist/csp/heic-to.min.js']].map(([i,f])=>`<script type="text/plain" id="${i}">${B(f)}</script>`);
const js=f=>'<script>\n'+R('app/'+f).replaceAll('</script','<\\/script')+'\n</script>',tag='<script src="data.js"></script><script src="engine.js"></script><script src="app.js"></script>';
let h=R('app/index.html').replace(/<link rel="(preconnect|stylesheet)" href="https:\/\/fonts[^>]*>\n/g,'').replace('<link rel="stylesheet" href="app.css">',()=>'<style>'+R('app/app.css')+'</style>');
if(!h.includes(tag))throw Error('susunan <script> di app/index.html berubah');
h=h.replace(tag,()=>[...pack,...libs,js('data.js'),js('engine.js'),'<script>fontCss("Zen Kaku Gothic New")</script>',js('app.js').replace('__VERSI__',JSON.parse(R('package.json')).version)].join('\n')).replace('<title>','<!-- Memuat Mediabunny (MPL-2.0), heic-to/libheif (LGPL-3.0), dan font Google Fonts (OFL/Apache). Lihat THIRD_PARTY.md -->\n<title>');
for(const d of['www','desktop/www','android/app/src/main/assets/www']){fs.mkdirSync(path.join(root,d),{recursive:true});fs.writeFileSync(path.join(root,d,'index.html'),h)}
console.log('www/index.html',(h.length/1e6).toFixed(1)+' MB');
