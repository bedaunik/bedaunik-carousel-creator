// Versi web (creator.bedaunik.com): font dan pustaka jadi file terpisah, diunduh saat dipakai. Hasil: www-web/
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import {createHash} from 'node:crypto';
const URL_='https://creator.bedaunik.com/',REPO='https://github.com/bedaunik/bedaunik-carousel-creator';
const root=path.resolve(import.meta.dirname,'..'),P=(...a)=>path.join(root,...a),R=f=>fs.readFileSync(P(f),'utf8'),out=P('www-web');
fs.rmSync(out,{recursive:true,force:true});for(const d of['font','lib'])fs.mkdirSync(path.join(out,d),{recursive:true});
const ctx={};vm.createContext(ctx);vm.runInContext(R('app/data.js')+';globalThis.F=FONTS',ctx);
const pack={};
const add=(n,w,sub,k)=>{const s=n.toLowerCase().replace(/ /g,'-'),ver=JSON.parse(R(`node_modules/@fontsource/${s}/package.json`)).version,to=`font/${s}-${sub}-${w}-${ver}.woff2`;
 fs.copyFileSync(P('node_modules/@fontsource',s,'files',`${s}-${sub}-${w}-normal.woff2`),path.join(out,to));(pack[n]||=[]).push([String(w),k,to])};
for(const[n,g,ws]of ctx.F)for(const w of ws){add(n,w,'latin','l');if(g=='Jepang')add(n,w,'japanese','jp')}
if(!pack['Zen Kaku Gothic New'].some(x=>x[0]=='700'))add('Zen Kaku Gothic New',700,'latin','l');
const js=R('app/app.js');
for(const[re,src]of[[/lib\/mediabunny-[\d.]+\.js/,'mediabunny/dist/bundles/mediabunny.min.cjs'],[/lib\/aac-encoder\.js/,'@mediabunny/aac-encoder/dist/bundles/mediabunny-aac-encoder.min.js'],[/lib\/heic-to-[\d.]+\.js/,'heic-to/dist/csp/heic-to.min.js']]){const m=js.match(re);if(!m)throw Error('jalur pustaka berubah: '+re);fs.copyFileSync(P('node_modules',src),path.join(out,m[0]))}
const files=['app.css','data.js','engine.js','app.js'],v=createHash('sha256').update(files.map(f=>R('app/'+f)).join('')+R('app/index.html')+R('tools/build-web.mjs')).digest('hex').slice(0,10);
for(const f of files)fs.copyFileSync(P('app',f),path.join(out,f));
fs.copyFileSync(P('desktop/build/icon.png'),path.join(out,'icon.png'));fs.copyFileSync(P('docs/gambar/editor.jpg'),path.join(out,'og.jpg'));
const D='Buat carousel lebih cepat: tempel naskah, langsung jadi slide. Gratis, tanpa akun, dan datamu tetap di perangkatmu.';
let h=R('app/index.html').replace(/<link rel="(preconnect|stylesheet)" href="https:\/\/fonts[^>]*>\n/g,'').replace(/<meta name="claude:search"[^>]*>\n/,'');
const tag='<script src="data.js"></script><script src="engine.js"></script><script src="app.js"></script>';if(!h.includes(tag))throw Error('susunan <script> berubah');
h=h.replace('<link rel="stylesheet" href="app.css">',`<link rel="stylesheet" href="app.css?${v}">
<meta name="description" content="${D}"><link rel="canonical" href="${URL_}"><meta name="theme-color" content="#18181a">
<link rel="icon" href="icon.png"><link rel="apple-touch-icon" href="icon.png"><link rel="manifest" href="manifest.webmanifest">
<meta property="og:type" content="website"><meta property="og:url" content="${URL_}"><meta property="og:title" content="Bedaunik Carousel Creator"><meta property="og:description" content="${D}"><meta property="og:image" content="${URL_}og.jpg"><meta name="twitter:card" content="summary_large_image">`)
 .replace(tag,()=>`<script>window.WEBV='${REPO}/releases/latest';window.FPACK=${JSON.stringify(pack)}</script>
<script src="data.js?${v}"></script><script src="engine.js?${v}"></script><script>fontCss("Zen Kaku Gothic New")</script><script src="app.js?${v}"></script>
<script>if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>`);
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
console.log('www-web',v,Object.keys(pack).length,'font');
