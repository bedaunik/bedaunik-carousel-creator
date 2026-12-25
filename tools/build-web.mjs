// Situs creator.bedaunik.com. Hasil: www-web/ (halaman depan dari situs/) dan www-web/demo/ (aplikasi, font dan pustaka diunduh saat dipakai)
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {createHash} from 'node:crypto';import {marked} from 'marked';
const SITUS='https://creator.bedaunik.com/',URL_=SITUS+'demo/',REPO='https://github.com/bedaunik/bedaunik-carousel-creator';
const root=path.resolve(import.meta.dirname,'..'),P=(...a)=>path.join(root,...a),R=f=>fs.readFileSync(P(f),'utf8'),web=P('www-web'),out=path.join(web,'demo');
fs.rmSync(web,{recursive:true,force:true});for(const d of['font','lib'])fs.mkdirSync(path.join(out,d),{recursive:true});
const ctx={};vm.createContext(ctx);vm.runInContext(R('app/data.js')+';globalThis.F=FONTS',ctx);
const pack={};
const add=(n,w,sub,k)=>{const s=n.toLowerCase().replace(/ /g,'-'),ver=JSON.parse(R(`node_modules/@fontsource/${s}/package.json`)).version,to=`font/${s}-${sub}-${w}-${ver}.woff2`;
 fs.copyFileSync(P('node_modules/@fontsource',s,'files',`${s}-${sub}-${w}-normal.woff2`),path.join(out,to));(pack[n]||=[]).push([String(w),k,to])};
for(const[n,g,ws]of ctx.F)for(const w of ws){add(n,w,'latin','l');if(g=='Jepang')add(n,w,'japanese','jp')}
if(!pack['Zen Kaku Gothic New'].some(x=>x[0]=='700'))add('Zen Kaku Gothic New',700,'latin','l');
const js=R('app/app.js');
for(const[re,src]of[[/lib\/mediabunny-[\d.]+\.js/,'mediabunny/dist/bundles/mediabunny.min.cjs'],[/lib\/aac-encoder\.js/,'@mediabunny/aac-encoder/dist/bundles/mediabunny-aac-encoder.min.js'],[/lib\/heic-to-[\d.]+\.js/,'heic-to/dist/csp/heic-to.min.js']]){const m=js.match(re);if(!m)throw Error('jalur pustaka berubah: '+re);fs.copyFileSync(P('node_modules',src),path.join(out,m[0]))}
const files=['app.css','data.js','engine.js','app.js'],v=createHash('sha256').update(files.map(f=>R('app/'+f)).join('')+R('app/index.html')+R('tools/build-web.mjs')+R('package.json')).digest('hex').slice(0,10);
for(const f of files)fs.writeFileSync(path.join(out,f),R('app/'+f).replace('__VERSI__',JSON.parse(R('package.json')).version));
fs.copyFileSync(P('desktop/build/icon.png'),path.join(out,'icon.png'));fs.copyFileSync(P('docs/gambar/editor.jpg'),path.join(web,'og.jpg'));
const D='Buat carousel lebih cepat: tempel naskah, langsung jadi slide. Gratis, tanpa akun, dan datamu tetap di perangkatmu.';
let h=R('app/index.html').replace(/<link rel="(preconnect|stylesheet)" href="https:\/\/fonts[^>]*>\n/g,'').replace(/<meta name="claude:search"[^>]*>\n/,'');
const tag='<script src="data.js"></script><script src="engine.js"></script><script src="app.js"></script>';if(!h.includes(tag))throw Error('susunan <script> berubah');
h=h.replace('<link rel="stylesheet" href="app.css">',`<link rel="stylesheet" href="app.css?${v}">
<meta name="description" content="${D}"><link rel="canonical" href="${URL_}"><meta name="theme-color" content="#18181a">
<link rel="icon" href="icon.png"><link rel="apple-touch-icon" href="icon.png"><link rel="manifest" href="manifest.webmanifest">
<meta property="og:type" content="website"><meta property="og:url" content="${URL_}"><meta property="og:title" content="Bedaunik Carousel Creator"><meta property="og:description" content="${D}"><meta property="og:image" content="${SITUS}og.jpg"><meta name="twitter:card" content="summary_large_image">`)
 .replace(tag,()=>`<script>window.WEBV='${REPO}/releases/latest';window.FPACK=${JSON.stringify(pack)}</script>
<script src="data.js?${v}"></script><script src="engine.js?${v}"></script><script>fontCss("Zen Kaku Gothic New")</script><script src="app.js?${v}"></script>
<script>(async()=>{let t;try{t=localStorage.bccNaskah;delete localStorage.bccNaskah}catch(e){}if(!t)return;for(let i=0;i<80&&!(P&&($('#dlg').open||i>30));i++)await new Promise(r=>setTimeout(r,100));$('#dlg').close();await new Promise(r=>setTimeout(r,120));await saveNow();openP(startStyle(fromTpl(TPL[0],P)));await naskah(t);runNaskah(1)})();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>`);
fs.writeFileSync(path.join(out,'index.html'),h);
fs.writeFileSync(path.join(out,'manifest.webmanifest'),JSON.stringify({name:'Bedaunik Carousel Creator',short_name:'Carousel Creator',lang:'id',start_url:'./',scope:'./',display:'standalone',background_color:'#18181a',theme_color:'#18181a',icons:[{src:'icon.png',sizes:'1024x1024',type:'image/png'}]}));
const core=['./','app.css?'+v,'data.js?'+v,'engine.js?'+v,'app.js?'+v,'icon.png','manifest.webmanifest','lib/mediabunny-'+js.match(/lib\/mediabunny-([\d.]+)\.js/)[1]+'.js',...pack['Zen Kaku Gothic New'].filter(x=>x[1]=='l').map(x=>x[2])];
fs.writeFileSync(path.join(out,'sw.js'),`const C='inti-${v}',F='aset',CORE=${JSON.stringify(core)};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!=F).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
 if(r.mode=='navigate')return e.respondWith(fetch(r).catch(()=>caches.match('./')));
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(s=>{if(s.ok&&/\\/(font|lib)\\//.test(u.pathname)){const k=s.clone();e.waitUntil(caches.open(F).then(c=>c.put(r,k)))}return s})))});
`);
// halaman depan
const pz=js.match(/function parseNaskah\(t\)\{[\s\S]*?\}\)\}\n/)[0],fz=(n,w)=>'demo/'+(pack[n].find(x=>x[0]==w&&x[1]=='l')||(()=>{throw Error('font '+n+w)})())[2],T='Bedaunik Carousel Creator';
const isi=h=>h.replace('/*PARSE*/',()=>pz).replace(/\b([BN])(400|700|800)\b/g,(_,k,w)=>{const s=k=='B'?'bricolage-grotesque':'newsreader',to=`${s}-${w}.woff2`;fs.copyFileSync(P('node_modules/@fontsource',s,'files',`${s}-latin-${w}-normal.woff2`),path.join(web,to));return to}).replace('ZEN500',fz('Zen Kaku Gothic New',500)).replace('ZEN700',fz('Zen Kaku Gothic New',700)).replaceAll('UNDUH/',REPO+'/releases/latest/download/').replaceAll('REPO/',REPO+'/').replaceAll('"REPO"','"'+REPO+'"');
const kepala=(t,k,u)=>`<meta name="description" content="${k}"><link rel="canonical" href="${u}"><meta name="theme-color" content="#e74c3c"><link rel="icon" href="demo/icon.png">
<meta property="og:type" content="website"><meta property="og:url" content="${u}"><meta property="og:title" content="${t}"><meta property="og:description" content="${k}"><meta property="og:image" content="${SITUS}og.jpg"><meta name="twitter:card" content="summary_large_image">`;
const d=isi(R('situs/index.html').replace('<!--KEPALA-->',kepala(T,D,SITUS)));
// panduan dan studi kasus: isinya dari docs/*.md, tampilannya dari situs/panduan.html
for(const[f,ke,h1,judul,ket,lain]of[['PANDUAN','panduan','Panduan pemakaian','Panduan '+T,'Cara memakai Bedaunik Carousel Creator, dari proyek pertama, brand kit, sampai ekspor.','<a href="studi-kasus-media.html">Contoh nyata: media baru, dari berita sampai siap terbit</a>'],
 ['STUDI-KASUS-MEDIA','studi-kasus-media','Dari berita sampai siap terbit','Studi kasus media: '+T,'Contoh langkah demi langkah: membuat brand, menempel berita, memilih template, sampai carousel siap terbit.','<a href="panduan.html">Buka panduan lengkap</a>']]){const md=R(`docs/${f}.md`),bag=md.split(/\n(?=## )/),slug=t=>t.toLowerCase().replace(/[^\p{L}\p{N} -]/gu,'').trim().replace(/ /g,'-'),daftar=[];
 const lead=bag[0].split('\n').filter(l=>l&&!/^(#|\d)/.test(l)).join(' ');
 const badan=bag.slice(1).map(b=>{const t=b.match(/^## (.+)/)[1],[,n,j]=t.match(/^(\d+)\. (.+)/);daftar.push(`<li><a href="#${slug(t)}">${j}</a></li>`);
  return `<section id="${slug(t)}"><h2><i>${n}</i>${j}</h2>${marked.parse(b.replace(/^## .+\n/,''))}</section>`}).join('\n')
  .replace(/<p><img src="gambar\/([\w-]+\.jpg)" alt="([^"]*)"><\/p>/g,(_,f,a)=>{fs.mkdirSync(path.join(web,'gambar'),{recursive:true});const p=P('docs/gambar',f),b=fs.readFileSync(p);fs.copyFileSync(p,path.join(web,'gambar',f));
   let i=2;while(!(b[i]==255&&b[i+1]>=0xc0&&b[i+1]<=0xc2))i+=2+b.readUInt16BE(i+2);return `<figure><a href="gambar/${f}" aria-label="Perbesar gambar: ${a}"><img src="gambar/${f}" width="${b.readUInt16BE(i+7)}" height="${b.readUInt16BE(i+5)}" loading="lazy" alt="${a}"></a></figure>`})
  .replace(/<table>/g,'<div class="tb"><table>').replace(/<\/table>/g,'</table></div>');
 const tk=t=>t.replaceAll('href="PANDUAN.md','href="panduan.html').replaceAll('href="STUDI-KASUS-MEDIA.md','href="studi-kasus-media.html');
 fs.writeFileSync(path.join(web,ke+'.html'),isi(R('situs/panduan.html').replaceAll('<!--JUDUL-->',judul).replace('<!--H1-->',h1).replace('<!--LAIN-->',lain).replace('<!--KEPALA-->',kepala(judul,ket,SITUS+ke+'.html')).replace('<!--LEAD-->',()=>lead).replaceAll('<!--DAFTAR-->',()=>daftar.join('')).replace('<!--ISI-->',()=>tk(badan))))}
fs.writeFileSync(path.join(web,'index.html'),d);for(const f of fs.readdirSync(P('situs')))if(!f.endsWith('.html'))fs.copyFileSync(P('situs',f),path.join(web,f));fs.copyFileSync(P('docs/gambar/editor.jpg'),path.join(web,'editor.jpg'));
console.log('www-web',v,Object.keys(pack).length,'font');
