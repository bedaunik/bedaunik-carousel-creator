// Mesin gambar: satu fungsi draw() dipakai untuk editor, thumbnail, dan ekspor.
const media=new Map(); // id -> {kind:'image'|'video'|'font', blob, name, src(img/video/canvas), w,h,dur}
let onAsset=()=>{};    // dipanggil saat font atau media baru siap

// ---- warna ----
const hex=c=>{c=c.replace('#','');if(c.length==3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const lum=c=>{const[r,g,b]=hex(c).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const on=c=>lum(c)>.36?'#141414':'#ffffff';
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function palette(p,s){
 const c={...p.theme,...(s.th||{})},g=s.grad===undefined?p.grad:s.grad;
 if(g){const cs=g.slice(1),m=cs.length>2?cs[1]:mix(cs[0],cs[1],.5);c.text=on(m);c.soft=mix(c.text,m,.28);c.grad=g}
 c.onAccent=on(c.accent);c.onCard=on(c.card);c.onB1=on(c.b1);c.onB2=on(c.b2);return c}
const col=(pal,v)=>v&&v[0]=='#'?v:pal[v]||pal.text;

// ---- font ----
const fontState={};
const unb64=t=>{const b=atob(t.trim()),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
// versi offline: font tertanam di halaman sebagai <script class="fp" data-n data-w data-s>
// versi web: window.FPACK={nama:[[tebal,'l'|'jp',url]]}, diunduh saat dipakai
const RNG={jp:'U+2100-2121,U+2123-2190,U+2192,U+2194-2211,U+2213-2214,U+2216-27BF,U+2E80-9FFF,U+F900-FAFF,U+FE30-FE4F,U+FF00-FFEF',l:'U+0000-024F,U+02BB-02DC,U+2000-20CF,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'};
const packFont=name=>{const u=window.FPACK?.[name];if(u){for(const[w,k,url]of u)document.fonts.add(new FontFace(name,`url(${url})`,{weight:w,unicodeRange:RNG[k]}));return Promise.resolve()}
 const l=[...document.querySelectorAll('script.fp')].filter(t=>t.dataset.n==name);return l.length&&Promise.all(l.map(async t=>{const f=new FontFace(name,unb64(t.textContent),{weight:t.dataset.w,unicodeRange:RNG[t.dataset.s]||RNG.l});document.fonts.add(await f.load())}))};
const customFonts={}; // nama -> 1
function fontCss(name){
 if(customFonts[name]||fontState['css:'+name])return fontState['css:'+name]||Promise.resolve();
 const pk=packFont(name);if(pk)return fontState['css:'+name]=pk;
 const f=FONTS.find(f=>f[0]==name),q=f?(f[2].length>1?':wght@'+f[2].join(';'):''):':wght@400;700';
 const add=q=>new Promise((ok,no)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(name).replace(/%20/g,'+')+q+'&display=swap';l.onload=ok;l.onerror=no;document.head.append(l)});
 return fontState['css:'+name]=add(q).catch(e=>f?0:add('')).catch(()=>{fontState['bad:'+name]=1})}
const wt=(name,b)=>{const f=FONTS.find(f=>f[0]==name);if(!f)return customFonts[name]?400:b?700:400;return b?f[2][f[2].length-1]:f[2][0]};
const glyphs=t=>[...new Set(t)].filter(c=>c>'\u02ff').sort().join('');
function needFont(name,b,text){
 const w=wt(name,b),g=glyphs(text),k=name+w+g;
 if(fontState[k])return fontState[k].p;
 const o=fontState[k]={};
 o.p=(async()=>{await fontCss(name);try{await Promise.race([document.fonts.load(`${w} 40px "${name}"`,'Aa'+g),new Promise(r=>setTimeout(r,9000))])}catch(e){}cache.clear();o.ok=1;onAsset()})();
 return o.p}
const famOf=(p,e)=>e.f=='head'?p.fonts[0]:e.f=='body'?p.fonts[1]:e.f||p.fonts[1];
const fstr=(name,b,fs)=>`${wt(name,b)} ${fs}px "${name}","Noto Sans JP",system-ui,sans-serif`;

// ---- teks ----
const cache=new Map(),mc=document.createElement('canvas').getContext('2d');
const CJK=/[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/;
function runs(line){
 const out=[];line.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/).forEach(s=>{if(!s)return;
  if(/^\*\*[^*]+\*\*$/.test(s))out.push({t:s.slice(2,-2),b:1});else if(/^\*[^*]+\*$/.test(s))out.push({t:s.slice(1,-1),a:1});else out.push({t:s})});return out}
const plain=t=>t.replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*\n]+)\*/g,'$1');
function wrap(p,e,fs){
 const fam=famOf(p,e),ls=(e.ls||0)*fs/100;
 const meas=(t,b)=>{mc.font=fstr(fam,b,fs);if('letterSpacing' in mc)mc.letterSpacing=ls+'px';return mc.measureText(t).width};
 const src=e.up?e.text.toUpperCase():e.text,lines=[];let over=false;
 src.split('\n').forEach(raw=>{
  const m=raw.match(/^\s*(?:[-•]\s+|(\d+)[.)]\s+)(.*)$/),bul=m?(m[1]?m[1]+'.':'•'):'',ind=bul?fs*(m[1]?1.15:.85):0;
  const max=e.w-ind-(e.box=='hug'?fs*1.3:e.box=='line'?fs*.5:0);
  let cur={segs:[],w:0,bul,ind},prevBreak=true;
  const toks=[];runs(m?m[2]:raw).forEach(r=>{const b=r.b||e.b?1:0;(r.t.match(/\s+|[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]|[^\s\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]+/g)||[]).forEach(t=>{const sp=/^\s+$/.test(t),cj=CJK.test(t);
    toks.push({t:sp?' ':t,b,a:r.a,sp,brk:sp||cj||prevBreak});prevBreak=sp||cj})});
  const groups=[];toks.forEach(t=>{t.w=meas(t.t,t.b);if(t.brk||!groups.length)groups.push([t]);else groups[groups.length-1].push(t)});
  groups.forEach(g=>{const w=g.reduce((s,t)=>s+t.w,0);
   if(w>max)over=true;
   if(cur.w+w>max+.5&&cur.segs.length&&!g[0].sp){lines.push(cur);cur={segs:[],w:0,bul:'',ind}}
   if(g[0].sp&&!cur.segs.length)return;
   g.forEach(t=>{const l=cur.segs[cur.segs.length-1];if(l&&l.b==t.b&&l.a==t.a){l.t+=t.t;l.w+=t.w}else cur.segs.push({t:t.t,b:t.b,a:t.a,w:t.w})});cur.w+=w});
  lines.push(cur)});
 lines.forEach(l=>{const s=l.segs[l.segs.length-1];if(s&&/\s$/.test(s.t)){const w=meas(' ',s.b);s.t=s.t.slice(0,-1);s.w-=w;l.w-=w}});
 return{lines,over,fs,ls,h:lines.length*fs*e.lh}}
function layout(p,e){
 const k=[e.text,e.w|0,e.h|0,e.fs,e.f,e.b,e.lh,e.ls,e.up,e.box,p.fonts].join('|');let r=cache.get(k);if(r)return r;
 needFont(famOf(p,e),e.b,e.text);if(/\*\*/.test(e.text)&&!e.b)needFont(famOf(p,e),1,e.text);
 const fit=f=>{const r=wrap(p,e,f);r.ok=!r.over&&r.h<=e.h+f*(e.lh-1)*.6+2;return r};
 r=fit(e.fs);
 if(!r.ok){let lo=Math.max(10,e.fs*.2),hi=e.fs,best=null;for(let i=0;i<9;i++){const m=(lo+hi)/2,t=fit(m);if(t.ok){best=t;lo=m}else hi=m}r=best||wrap(p,e,lo)}
 if(cache.size>900)cache.clear();cache.set(k,r);return r}

function rr(c,x,y,w,h,r){c.beginPath();r=Math.max(0,Math.min(r||0,w/2,h/2));c.roundRect(x,y,w,h,r)}
function drawText(c,p,pal,e){
 if(!e.text.trim())return;
 const L=layout(p,e),fs=L.fs,lh=fs*e.lh,fam=famOf(p,e),color=col(pal,e.c);
 let y=e.va=='middle'?e.y+(e.h-L.h)/2:e.va=='bottom'?e.y+e.h-L.h:e.y;
 const px=e.box=='hug'?fs*.65:e.box=='line'?fs*.25:0,wMax=Math.max(...L.lines.map(l=>l.w+l.ind));
 const xOf=l=>{const w=l.w+l.ind;return e.al=='center'?e.x+(e.w-w)/2:e.al=='right'?e.x+e.w-w-px:e.x+px};
 if(e.box=='hug'){const w=wMax+px*2,x=e.al=='center'?e.x+(e.w-w)/2:e.al=='right'?e.x+e.w-w:e.x,pad=fs*.32;c.fillStyle=col(pal,e.bc||'accent');rr(c,x,y-pad+ (e.va=='top'?pad:0),w,L.h+pad*2,e.br??18);c.fill();if(e.va=='top')y+=pad}
 if(e.box=='line'){c.fillStyle=col(pal,e.bc||'accent');L.lines.forEach((l,i)=>{if(l.w){rr(c,xOf(l)-px,y+i*lh+lh*.02,l.w+l.ind+px*2,lh*1.02,e.br??0);c.fill()}})}
 if(e.sdw){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=fs*.25*c._s;c.shadowOffsetY=fs*.04*c._s}
 c.textBaseline='alphabetic';c.textAlign='left';if('letterSpacing' in c)c.letterSpacing=L.ls+'px';
 L.lines.forEach((l,i)=>{let x=xOf(l);const by=y+i*lh+lh/2+fs*.345;
  if(l.bul){c.fillStyle=col(pal,e.box?e.c:'accent');if(l.bul=='•'){c.beginPath();c.arc(x+fs*.2,by-fs*.32,fs*.12,0,7);c.fill()}else{c.font=fstr(fam,1,fs);c.fillText(l.bul,x,by)}}
  x+=l.ind;l.segs.forEach(s=>{c.font=fstr(fam,s.b,fs);c.fillStyle=s.a?(e.box?color:col(pal,'accent')):color;c.fillText(s.t,x,by);x+=s.w})});
 if('letterSpacing' in c)c.letterSpacing='0px';c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0}

function drawImg(c,p,pal,e,o){
 const m=media.get(e.m),{x,y,w,h}=e;let src=m&&(o.frames&&o.frames[e.id]||m.src);
 if(m&&m.kind=='video'&&src instanceof HTMLVideoElement&&src.readyState<2)src=m.poster||null;
 if(e.sw&&(src||!e.fit)){c.save();c.shadowColor='rgba(0,0,0,'+e.sw+')';c.shadowBlur=60*c._s;c.shadowOffsetY=20*c._s;c.fillStyle='#888';rr(c,x+2,y+2,w-4,h-4,e.r);c.fill();c.restore()}
 c.save();rr(c,x,y,w,h,e.r);c.clip();
 if(!src){const g=c.createLinearGradient(x,y,x+w,y+h);const a=mix(pal.b1,pal.bg,.05);g.addColorStop(0,a);g.addColorStop(1,mix(pal.b2,pal.soft,.18));c.fillStyle=g;c.fillRect(x,y,w,h);
  if(o.edit){const s=Math.min(w,h,520)*.16,cx=x+w/2,cy=y+h*(h>w*1.1&&w>900?.26:.5);c.strokeStyle=col(pal,'onB2');c.globalAlpha*=.5;c.lineWidth=s*.07;c.lineJoin='round';rr(c,cx-s/2,cy-s*.4,s,s*.8,s*.12);c.stroke();c.beginPath();c.arc(cx-s*.2,cy-s*.12,s*.08,0,7);c.moveTo(cx-s/2,cy+s*.25);c.lineTo(cx-s*.1,cy+s*.02);c.lineTo(cx+s*.12,cy+s*.2);c.lineTo(cx+s*.28,cy+s*.06);c.lineTo(cx+s/2,cy+s*.26);c.stroke()}}
 else{const sw=m.w,sh=m.h,k=(e.fit?Math.min(w/sw,h/sh):Math.max(w/sw,h/sh))*(e.z||1),dw=sw*k,dh=sh*k;
  const fl=[];if(e.bw)fl.push('grayscale(1)');if(e.br!=null&&e.br!=1)fl.push('brightness('+e.br+')');if(e.ct&&e.ct!=1)fl.push('contrast('+e.ct+')');if(e.bl)fl.push('blur('+e.bl*c._s+'px)');if(fl.length)c.filter=fl.join(' ');
  if(e.fx){c.translate(x*2+w,0);c.scale(-1,1)}
  c.drawImage(src,x+(w-dw)/2+(e.px||0)*Math.abs(dw-w)/2,y+(h-dh)/2+(e.py||0)*Math.abs(dh-h)/2,dw,dh);if(fl.length)c.filter='none';if(e.fx){c.scale(-1,1);c.translate(-(x*2+w),0)}}
 if(e.sh){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(.15,'rgba(0,0,0,'+e.sh*.12+')');g.addColorStop(1,'rgba(0,0,0,'+e.sh+')');c.fillStyle=g;c.fillRect(x,y,w,h)}
 c.restore()}

function drawLine(c,pal,e){
 const y=e.y+e.h/2,x2=e.x+e.w,t=e.th||8;c.strokeStyle=col(pal,e.c);c.lineWidth=t;c.lineCap=e.dash?'butt':'round';c.lineJoin='round';c.setLineDash(e.dash?[t*3,t*2]:[]);
 c.beginPath();let ang=0;
 if(e.cv){const k=e.h*.9;c.moveTo(e.x,e.y+e.h);c.quadraticCurveTo(e.x+e.w*.5,e.y+e.h-k*1.9,x2,y+e.h*.1);ang=Math.atan2(y+e.h*.1-(e.y+e.h-k*1.9),e.w*.5);c.stroke()}
 else{c.moveTo(e.x+t/2,y);c.lineTo(x2-t/2,y);c.stroke()}
 c.setLineDash([]);
 if(e.t=='arrow'){const s=Math.max(26,t*4),X=x2-(e.cv?0:t/2),Y=e.cv?y+e.h*.1:y;c.beginPath();[.6,-.6].forEach(a=>{c.moveTo(X,Y);c.lineTo(X-Math.cos(ang+a)*s,Y-Math.sin(ang+a)*s)});c.stroke()}}

function drawEl(c,p,pal,e,o){
 c.save();c.globalAlpha=(e.op??1)*(o.edit&&e.ph?.42:1);
 if(e.rot){const cx=e.x+e.w/2,cy=e.y+e.h/2;c.translate(cx,cy);c.rotate(e.rot*Math.PI/180);c.translate(-cx,-cy)}
 if(e.t=='text')drawText(c,p,pal,e);
 else if(e.t=='img')drawImg(c,p,pal,e,o);
 else if(e.t=='box'||e.t=='circle'){if(e.sw){c.shadowColor='rgba(0,0,0,'+e.sw+')';c.shadowBlur=60*c._s;c.shadowOffsetY=20*c._s}
  if(e.t=='box')rr(c,e.x,e.y,e.w,e.h,e.r);else{c.beginPath();c.ellipse(e.x+e.w/2,e.y+e.h/2,e.w/2,e.h/2,0,0,7)}
  if(e.ol){c.lineWidth=e.ol;c.strokeStyle=col(pal,e.c);c.stroke()}else{c.fillStyle=col(pal,e.c);c.fill()}}
 else drawLine(c,pal,e);
 c.restore()}

let noise;
function grain(c,W,H,a){
 if(!noise){noise=document.createElement('canvas');noise.width=noise.height=256;const n=noise.getContext('2d'),d=n.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=255}n.putImageData(d,0,0)}
 c.save();c.globalAlpha=a*.5;c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,W,H);c.restore()}
function pattern(c,W,H,kind,color){
 c.save();c.globalAlpha=.13;c.strokeStyle=c.fillStyle=color;c.lineWidth=2;c.beginPath();const g=60;
 if(kind=='dot'){for(let y=g/2;y<H;y+=g)for(let x=g/2;x<W;x+=g){c.moveTo(x+4,y);c.arc(x,y,4,0,7)}c.globalAlpha=.2;c.fill()}
 else{if(kind=='grid'||kind=='line')for(let y=g;y<H;y+=g){c.moveTo(0,y);c.lineTo(W,y)}
  if(kind=='grid')for(let x=g;x<W;x+=g){c.moveTo(x,0);c.lineTo(x,H)}
  if(kind=='diag')for(let x=-H;x<W;x+=g){c.moveTo(x,H);c.lineTo(x+H,0)}
  if(kind=='ring')for(let r=90;r<H*1.3;r+=90){c.moveTo(W+r,0);c.arc(W,0,r,0,Math.PI)}
  c.stroke()}
 c.restore()}

function drawBrand(c,p,pal,s,i){
 const b=p.brand,[,W,H]=p.size;if(!b.show||s.nob)return;
 const full=s.els.find(e=>e.t=='img'&&e.w>=W-2&&e.h>=H-2&&(e.op??1)==1),color=full?'#ffffff':pal.text,y=H-76,fam=p.fonts[1];
 needFont(fam,1,b.handle+b.logo);c.save();c.fillStyle=color;c.textBaseline='middle';c.font=fstr(fam,1,30);
 let x=M;const m=media.get(b.img);
 if(m&&m.src){const h=60,w=Math.min(260,m.w/m.h*h);c.drawImage(m.src,x,y-h/2,w,h);x+=w+22}
 else if(b.logo){c.font=fstr(p.fonts[0],1,40);needFont(p.fonts[0],1,b.logo);c.fillText(b.logo,x,y);x+=c.measureText(b.logo).width+26}
 c.font=fstr(fam,1,30);c.globalAlpha=.85;
 const last=i==p.slides.length-1;let rx=W-M;
 if(b.swipe&&!last){c.strokeStyle=color;c.lineWidth=5;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(rx-58,y);c.lineTo(rx,y);c.moveTo(rx-18,y-17);c.lineTo(rx,y);c.lineTo(rx-18,y+17);c.stroke();rx-=84}
 if(b.num){const t=(i+1)+'/'+p.slides.length;c.textAlign='right';c.fillText(t,rx,y);rx-=c.measureText(t).width+28}
 if(b.handle){if(x>M){c.textAlign='right';c.fillText(b.handle,rx,y)}else{c.textAlign='left';c.fillText(b.handle,M,y)}}
 c.restore()}

// o: {edit, skip:id elemen yang disembunyikan, frames:{idElemen:canvas}}
function draw(c,p,i,scale,o={}){
 const s=p.slides[i],[,W,H]=p.size,pal=palette(p,s);c._s=scale;
 c.setTransform(scale,0,0,scale,0,0);c.globalAlpha=1;c.fillStyle=pal.bg;c.fillRect(0,0,W,H);
 if(pal.grad){const g=pal.grad,cs=g.slice(1);let gr;if(g[0]=='r')gr=c.createRadialGradient(W*.5,H*.1,0,W*.5,H*.1,Math.hypot(W,H)*.95);
  else{const a=(g[0]-90)*Math.PI/180,l=(Math.abs(W*Math.cos(a))+Math.abs(H*Math.sin(a)))/2;gr=c.createLinearGradient(W/2-Math.cos(a)*l,H/2-Math.sin(a)*l,W/2+Math.cos(a)*l,H/2+Math.sin(a)*l)}
  cs.forEach((x,k)=>gr.addColorStop(k/(cs.length-1),x));c.fillStyle=gr;c.fillRect(0,0,W,H)}
 if(p.pat)pattern(c,W,H,p.pat,pal.text);
 if(p.grain)grain(c,W,H,p.grain);
 // elemen yang menyambung dari slide sebelumnya
 if(i&&!s.els.some(e=>e.t=='img'&&e.w>=W&&e.h>=H)){const q=p.slides[i-1],qp=palette(p,q);q.els.forEach(e=>{if(e.span&&e.x+e.w>W){c.save();c.translate(-W,0);drawEl(c,p,qp,e,{...o,edit:0});c.restore()}})}
 s.els.forEach(e=>{if(e.id==o.skip||(!o.edit&&!o.all&&e.ph))return;drawEl(c,p,pal,e,o)});
 drawBrand(c,p,pal,s,i)}
const thumb=(cv,p,i,w,o)=>{const[,W,H]=p.size;cv.width=w;cv.height=Math.round(w*H/W);draw(cv.getContext('2d'),p,i,w/W,o||{edit:1})};

// ---- slide dan konten ----
function build(p,layId,content,ph){
 const els=layOf(layId).fn(p.size[1],p.size[2]).map(e=>({...e,id:uid()}));
 els.forEach(e=>{if(e.deco||!e.slot)return;const v=content[e.slot];
  if(e.t=='img'){if(v)Object.assign(e,v)}else if(v!=null)e.text=v;else if(ph)e.ph=1});
 return els}
const newSlide=(p,layId,content={},ph=1)=>({id:uid(),lay:layId,els:build(p,layId,content,ph),stash:{}});
// ambil isi slide supaya bisa dipindah ke layout lain
function extract(s){
 const c={...s.stash};s.els.forEach(e=>{if(!e.slot||e.deco)return;
  if(e.t=='img'){if(e.m)c[e.slot]={m:e.m,z:e.z,px:e.px,py:e.py,bw:e.bw,t0:e.t0,t1:e.t1,mute:e.mute}}else if(!e.ph)c[e.slot]=e.text});return c}
function relayout(p,s,layId){
 const c=extract(s),want=layOf(layId).fn(p.size[1],p.size[2]),has=k=>want.some(e=>e.slot==k&&!e.deco);
 const stash={...c},u={...c};
 if(has('body')&&u.body==null){ // poin kartu -> daftar
  const it=[];for(let i=1;i<5;i++)if(u['a'+i]!=null||u['b'+i]!=null)it.push('- '+[u['a'+i]&&'**'+plain(u['a'+i])+'**',u['b'+i]].filter(Boolean).join(' '));
  if(it.length)u.body=it.join('\n');else if(u.sub!=null&&!has('sub'))u.body=u.sub}
 if(has('sub')&&u.sub==null&&u.body!=null&&!has('body'))u.sub=u.body.replace(/^- /gm,'');
 if(has('a1')&&u.a1==null&&u.body){u.body.split('\n').filter(l=>l.trim()).slice(0,4).forEach((l,i)=>{l=l.replace(/^\s*(?:[-•]|\d+[.)])\s+/,'');const m=l.match(/^\*\*([^*]+)\*\*\s*(.+)$/)||l.match(/^([^:]{2,40}):\s+(.+)$/);u['a'+(i+1)]=m?m[1]:l;u['b'+(i+1)]=m?m[2]:''})}
 // foto kosong diisi foto yang ada
 const pics=[1,2,3,4].map(i=>c['img'+i]).filter(Boolean);let k=0;for(let i=1;i<5;i++)if(has('img'+i)&&pics[k])u['img'+i]=pics[k++];
 const free=s.els.filter(e=>!e.slot&&!e.deco);
 s.els=[...build(p,layId,u,1),...free];s.stash=stash;s.lay=layId}
function fromTpl(t,keep){
 const p={id:uid(),name:t.name,size:[...(keep?.size||SIZES[0])],theme:{...THEMES.find(x=>x.name==t.theme)},grad:null,pat:'',grain:0,fonts:[...t.fonts],brand:keep?.brand?{...keep.brand}:{show:1,logo:'',handle:'@beda.unik',img:'',num:0,swipe:1},slides:[],at:Date.now()};
 p.slides=t.s.map(([l,c])=>newSlide(p,l,c,l=='f5'?1:0));return p}

// ---- ZIP tanpa kompresi, dan PDF dari JPG ----
const CRC=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[i]=c}return t})();
const crc=u=>{let c=-1;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return(c^-1)>>>0};
async function zip(files){ // [{name,blob}]
 const te=new TextEncoder(),parts=[],cd=[];let off=0;
 for(const f of files){const d=new Uint8Array(await f.blob.arrayBuffer()),n=te.encode(f.name),c=crc(d);
  const h=(sig,extra)=>{const b=new DataView(new ArrayBuffer(extra?46:30));let o=0;const u4=v=>{b.setUint32(o,v,true);o+=4},u2=v=>{b.setUint16(o,v,true);o+=2};u4(sig);if(extra)u2(20);u2(20);u2(0x800);u2(0);u2(0);u2(0x5a21);u4(c);u4(d.length);u4(d.length);u2(n.length);u2(0);if(extra){u2(0);u2(0);u2(0);u4(0);u4(off)}return b.buffer};
  parts.push(h(0x04034b50),n,f.blob);cd.push(h(0x02014b50,1),n);off+=30+n.length+d.length}
 const cs=cd.reduce((s,b)=>s+b.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cd,e.buffer],{type:'application/zip'})}
async function unzip(blob){
 const d=new DataView(await blob.arrayBuffer()),out={},td=new TextDecoder();let o=0;
 while(o+30<d.byteLength&&d.getUint32(o,true)==0x04034b50){if(d.getUint16(o+8,true))throw Error('zip');const len=d.getUint32(o+18,true),nl=d.getUint16(o+26,true),xl=d.getUint16(o+28,true),n=td.decode(new Uint8Array(d.buffer,o+30,nl)),s=o+30+nl+xl;out[n]=blob.slice(s,s+len);o=s+len}
 return out}
async function pdf(jpgs,W,H){
 const parts=[],xr=[];let off=0;const put=x=>{const b=typeof x=='string'?new TextEncoder().encode(x):x;parts.push(b);off+=b.length},obj=(n,s)=>{xr[n]=off;put(n+' 0 obj\n'+s)};
 put('%PDF-1.4\n');const w=W*.5,h=H*.5,N=jpgs.length;
 obj(1,'<</Type/Catalog/Pages 2 0 R>>\nendobj\n');obj(2,`<</Type/Pages/Count ${N}/Kids[${jpgs.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>\nendobj\n`);
 for(let i=0;i<N;i++){const a=3+i*3,d=new Uint8Array(await jpgs[i].arrayBuffer()),s=`q ${w} 0 0 ${h} 0 0 cm /I Do Q`;
  obj(a,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Resources<</XObject<</I ${a+1} 0 R>>>>/Contents ${a+2} 0 R>>\nendobj\n`);
  obj(a+1,`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${d.length}>>\nstream\n`);put(d);put('\nendstream\nendobj\n');
  obj(a+2,`<</Length ${s.length}>>\nstream\n${s}\nendstream\nendobj\n`)}
 const x=off,n=3+N*3;put(`xref\n0 ${n}\n0000000000 65535 f \n`+xr.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${n}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'})}
