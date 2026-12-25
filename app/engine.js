// Mesin gambar: satu fungsi draw() dipakai untuk editor, thumbnail, dan ekspor.
const media=new Map(); // id -> {kind:'image'|'video'|'font', blob, name, src(img/video/canvas), w,h,dur}
let onAsset=()=>{};    // dipanggil saat font atau media baru siap

// ---- warna ----
const hex=c=>{c=c.replace('#','');if(c.length==3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const lum=c=>{const[r,g,b]=hex(c).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const on=c=>lum(c)>.36?'#141414':'#ffffff';
const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const ctr=(a,b)=>{a=lum(a);b=lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
function palette(p,s){
 const c={...p.theme,...(s.th||{})},g=s.grad===undefined?p.grad:s.grad;
 if(g){const cs=g.slice(1),m=cs.length>2?cs[1]:mix(cs[0],cs[1],.5);c.text=on(m);c.soft=mix(c.text,m,.28);c.grad=g;const ok=v=>ctr(v,m)>=2.6&&cs.every(x=>ctr(v,x)>=1.7);if(!ok(c.accent))c.accent=[c.bg,c.b2,c.card].find(ok)||c.text}
 const ink=b=>on(b)=='#ffffff'?'#ffffff':[c.text,c.bg,...(on(c.bg)=='#ffffff'?[mix(c.bg,'#000000',.6)]:[])].find(v=>lum(v)<.1&&ctr(v,b)>=4.5)||'#141414';
 c.onText=ctr(c.bg,c.text)>=4?c.bg:on(c.text);c.onAccent=ink(c.accent);c.onCard=ink(c.card);c.onB1=ink(c.b1);c.onB2=ink(c.b2);
 c.cardAccent=ctr(c.accent,c.card)>=3?c.accent:[c.bg,c.b2].find(v=>ctr(v,c.card)>=3)||c.onCard;return c}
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

function rr(c,x,y,w,h,r){c.beginPath();if(r<0){const q=Math.min(w/2,h);c.roundRect(x,y,w,h,[q,q,0,0]);return}r=Math.max(0,Math.min(r||0,w/2,h/2));c.roundRect(x,y,w,h,r)}
function drawText(c,p,pal,e){
 if(!e.text.trim())return;
 const L=layout(p,e),fs=L.fs,lh=fs*e.lh,fam=famOf(p,e),color=col(pal,e.c);
 let y=e.va=='middle'?e.y+(e.h-L.h)/2:e.va=='bottom'?e.y+e.h-L.h:e.y;
 const px=e.box=='hug'?fs*.65:e.box=='line'?fs*.25:0,wMax=Math.max(...L.lines.map(l=>l.w+l.ind));
 const xOf=l=>{const w=l.w+l.ind;return e.al=='center'?e.x+(e.w-w)/2:e.al=='right'?e.x+e.w-w-px:e.x+px};
 if(e.box=='hug'){const w=wMax+px*2,x=e.al=='center'?e.x+(e.w-w)/2:e.al=='right'?e.x+e.w-w:e.x,pad=fs*.32;c.fillStyle=c.strokeStyle=col(pal,e.bc||'accent');rr(c,x,y-pad+ (e.va=='top'?pad:0),w,L.h+pad*2,e.br??18);if(e.bo){c.lineWidth=e.bo;c.stroke()}else c.fill();if(e.va=='top')y+=pad}
 if(e.box=='line'){c.fillStyle=col(pal,e.bc||'accent');L.lines.forEach((l,i)=>{if(l.w){rr(c,xOf(l)-px,y+i*lh+lh*.02,l.w+l.ind+px*2,lh*1.02,e.br??0);c.fill()}})}
 if(e.sdw){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=fs*.25*c._s;c.shadowOffsetY=fs*.04*c._s}
 c.textBaseline='alphabetic';c.textAlign='left';if('letterSpacing' in c)c.letterSpacing=L.ls+'px';
 L.lines.forEach((l,i)=>{let x=xOf(l);const by=y+i*lh+lh/2+fs*.345;
  if(l.bul){c.fillStyle=e.c=='onCard'?pal.cardAccent:col(pal,e.box||e.c=='onAccent'?e.c:'accent');if(l.bul=='•'){c.beginPath();c.arc(x+fs*.2,by-fs*.32,fs*.12,0,7);c.fill()}else{c.font=fstr(fam,1,fs);c.fillText(l.bul,x,by)}}
  x+=l.ind;l.segs.forEach(s=>{c.font=fstr(fam,s.b,fs);if(s.a&&e.mk&&s.t.trim()){const g=fs*.08;c.fillStyle=pal.accent;c.fillRect(x-g,by-fs*.78,c.measureText(s.t.trimEnd()).width+g*2,fs*1.02);c.fillStyle=pal.onAccent;c.fillText(s.t,x,by);x+=s.w;return}
   const em=s.a&&!e.box&&(e.c=='onCard'?pal.cardAccent!=pal.onCard&&pal.cardAccent:e.c=='onAccent'||pal.accent==color?0:pal.accent);c.fillStyle=em||color;c.fillText(s.t,x,by);
   if(s.a&&!em&&s.t.trim()){c.globalAlpha*=.9;c.fillRect(x,by+fs*.1,c.measureText(s.t.trimEnd()).width,fs*.06);c.globalAlpha/=.9}x+=s.w})});
 if('letterSpacing' in c)c.letterSpacing='0px';c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0}

function drawImg(c,p,pal,e,o){
 let m=media.get(e.m),src=m&&(o.frames&&o.frames[e.id]||m.src);const{x,y,w,h}=e;
 if(!m&&o.ex){const L=TPLF[o.ex]||[0,1,2,3],n=o.n++;src=cfOf(L[(n+(o.one?o.i||0:0))%L.length],o.ex=='utas'?1:Math.floor(n/L.length)+(o.i||0)+o.ex.charCodeAt(0)+o.ex.length);m={kind:'image',w:src.width,h:src.height}}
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

// ---- hiasan: digambar mengikuti kotak x,y,w,h ----
function drawShape(c,pal,e){
 const{x,y,w,h,k}=e,cx=x+w/2,cy=y+h/2,m=Math.min(w,h),f=col(pal,e.c);c.fillStyle=c.strokeStyle=f;c.lineCap=c.lineJoin='round';
 if(e.sw){c.shadowColor='rgba(0,0,0,'+e.sw+')';c.shadowBlur=60*c._s;c.shadowOffsetY=20*c._s}
 if(e.fx){c.translate(x*2+w,0);c.scale(-1,1)}
 const X=u=>x+u*w,Y=v=>y+v*h,poly=(n,a,b,o=0)=>{c.beginPath();for(let i=0;i<n*2;i++){const q=i%2?b:a,t=Math.PI*i/n-Math.PI/2+o;c[i?'lineTo':'moveTo'](cx+Math.cos(t)*w/2*q,cy+Math.sin(t)*h/2*q)}c.closePath();c.fill()},path=(s,lw)=>{c.lineWidth=lw;c.beginPath();s.forEach((q,i)=>q.length==2?c[i?'lineTo':'moveTo'](X(q[0]),Y(q[1])):c.bezierCurveTo(X(q[0]),Y(q[1]),X(q[2]),Y(q[3]),X(q[4]),Y(q[5])));};
 if(k=='burst')poly(16,1,.8);
 else if(k=='star')poly(5,1,.42);
 else if(k=='spark'){c.beginPath();c.moveTo(X(.5),y);for(const[a,b]of[[1,.5],[.5,1],[0,.5],[.5,0]])c.quadraticCurveTo(cx,cy,X(a),Y(b));c.fill()}
 else if(k=='heart'){path([[.5,.95],[.12,.68,0,.48,0,.3],[0,.02,.38,-.06,.5,.24],[.62,-.06,1,.02,1,.3],[1,.48,.88,.68,.5,.95]],1);c.fill()}
 else if(k=='flower'){for(let i=0;i<6;i++){const t=Math.PI*i/3;c.beginPath();c.ellipse(cx+Math.cos(t)*w*.27,cy+Math.sin(t)*h*.27,w*.22,h*.22,0,0,7);c.fill()}c.beginPath();c.ellipse(cx,cy,w*.24,h*.24,0,0,7);c.fill();c.fillStyle=pal.bg;c.beginPath();c.ellipse(cx,cy,w*.12,h*.12,0,0,7);c.fill()}
 else if(k=='bolt'){path([[.6,0],[.12,.56],[.44,.56],[.34,1],[.88,.4],[.54,.4]],m*.04);c.closePath();c.fill();c.stroke()}
 else if(k=='bubble'){const b=h*.84,q=Math.min(b*.42,64);rr(c,x,y,w,b,q);c.fill();c.shadowColor='transparent';c.beginPath();c.moveTo(x+q*.9,y+b-2);c.quadraticCurveTo(x+q*.9,y+h*.96,x+q*.35,y+h);c.quadraticCurveTo(x+q*1.7,y+h*.97,x+q*2.3,y+b-2);c.fill()}
 else if(k=='ticket'){const n=y+h*(e.nt||.62),q=Math.min(44,m*.09),g=Math.min(48,m*.1);c.beginPath();c.moveTo(x+g,y);c.lineTo(x+w-g,y);c.arcTo(x+w,y,x+w,y+g,g);c.lineTo(x+w,n-q);c.arc(x+w,n,q,-Math.PI/2,Math.PI/2,true);c.lineTo(x+w,y+h-g);c.arcTo(x+w,y+h,x+w-g,y+h,g);c.lineTo(x+g,y+h);c.arcTo(x,y+h,x,y+h-g,g);c.lineTo(x,n+q);c.arc(x,n,q,Math.PI/2,-Math.PI/2,true);c.lineTo(x,y+g);c.arcTo(x,y,x+g,y,g);c.fill()}
 else if(k=='tape'){const n=6,d=Math.min(w*.04,14);c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);for(let i=1;i<=n;i++)c.lineTo(x+w-(i%2?d:0),y+h*i/n);c.lineTo(x,y+h);for(let i=n-1;i>0;i--)c.lineTo(x+(i%2?d:0),y+h*i/n);c.closePath();c.fill()}
 else if(k=='ring'){path([[.62,.05],[.2,-.03,.0,.25,.02,.55],[.05,.9,.4,1,.65,.95],[.95,.88,1.02,.5,.95,.32],[.86,.06,.5,-.02,.3,.1]],Math.max(6,m*.045));c.stroke()}
 else if(k=='scribble'){path([[0,.35],[.3,.05,.7,.05,1,.2],[.7,.25,.35,.4,.12,.62],[.4,.5,.7,.5,.9,.6],[.7,.68,.55,.78,.42,.95]],Math.max(6,h*.13));c.stroke()}
 else if(k=='wave'){const n=Math.max(2,Math.round(w/h/1.2));c.lineWidth=Math.max(6,h*.16);c.beginPath();const a=h*.38;for(let i=0;i<=n*16;i++){const u=i/(n*16);c[i?'lineTo':'moveTo'](x+c.lineWidth/2+u*(w-c.lineWidth),cy+Math.sin(u*n*Math.PI*2)*a)}c.stroke()}
 else if(k=='halftone'){const n=Math.max(8,Math.round(Math.max(w,h)/38)),g=Math.max(w,h)/n;c.beginPath();for(let j=0;j*g<h;j++)for(let i=0;i*g<w;i++){const px=x+(i+.5+(j%2)*.5)*g,py=y+(j+.5)*g,d=Math.hypot((px-cx)/(w/2),(py-cy)/(h/2)),q=(1-d)*g*.62;if(q>1&&px<x+w){c.moveTo(px+q,py);c.arc(px,py,q,0,7)}}c.fill()}
 else if(k=='dots'){const nx=Math.max(2,Math.round(w/52)),ny=Math.max(2,Math.round(h/52));c.beginPath();for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const px=x+(i+.5)*w/nx,py=y+(j+.5)*h/ny;c.moveTo(px+8,py);c.arc(px,py,8,0,7)}c.fill()}
 else if(k=='speed'){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const R=Math.hypot(w,h)/2*1.05,N=64;let z=7;const rnd=()=>(z=z*16807%2147483647)/2147483647;c.beginPath();for(let i=0;i<N;i++){const t=(i+rnd()*.7)/N*Math.PI*2,a=.006+rnd()*.022,q=.62+rnd()*.24,ex=Math.cos(t),ey=Math.sin(t);c.moveTo(cx+ex*w/2*q,cy+ey*h/2*q);c.lineTo(cx+Math.cos(t-a)*R,cy+Math.sin(t-a)*R);c.lineTo(cx+Math.cos(t+a)*R,cy+Math.sin(t+a)*R)}c.fill();c.restore()}
 else if(k=='struk'){const n=Math.round(w/44),s=w/n,d=s*.42;c.beginPath();c.moveTo(x,y+d);for(let i=0;i<n;i++){c.lineTo(x+(i+.5)*s,y);c.lineTo(x+(i+1)*s,y+d)}c.lineTo(x+w,y+h-d);for(let i=n;i>0;i--){c.lineTo(x+(i-.5)*s,y+h);c.lineTo(x+(i-1)*s,y+h-d)}c.closePath();c.fill()}
 else if(k=='tenda'){const n=Math.max(5,Math.round(w/135)),s=w/n;for(let i=0;i<n;i++){c.fillStyle=i%2?pal.card:f;c.beginPath();c.moveTo(x+i*s,y);c.lineTo(x+(i+1)*s,y);c.lineTo(x+(i+1)*s,y+h-s/2);c.arc(x+(i+.5)*s,y+h-s/2,s/2,0,Math.PI);c.closePath();c.fill()}}
 else if(k=='konfeti'){let z=11;const R=()=>(z=z*16807%2147483647)/2147483647,cl=[f,pal.b2,pal.b1,pal.text],n=Math.round(w*h/9500);for(let i=0;i<n;i++){const a=R(),b=R(),q=R()*6.3,s=12+R()*16,dx=(a-.5)*2,dy=(b-.5)*2,g=R();if(dx*dx*.7+dy*dy*1.05<.52)continue;c.save();c.translate(x+a*w,y+b*h);c.rotate(q);c.fillStyle=c.strokeStyle=cl[i%4];if(g<.4)c.fillRect(-s,-s*.4,s*2,s*.8);else if(g<.7){c.beginPath();c.arc(0,0,s*.6,0,7);c.fill()}else{c.lineWidth=6;c.beginPath();c.moveTo(-s*1.4,0);c.quadraticCurveTo(-s*.7,-s,0,0);c.quadraticCurveTo(s*.7,s,s*1.4,0);c.stroke()}c.restore()}}
 else if(k=='bauhaus'){const n=Math.max(2,Math.round(w/(h/2))),s=w/n,t=h/2,cl=[f,pal.b2,pal.text,pal.b1],S=[0,1,2,3,4,1,3,0,2,4];for(let j=0;j<2;j++)for(let i=0;i<n;i++){const a=x+i*s,b=y+j*t,u=S[(i+j*n)%10];c.fillStyle=cl[(i*3+j*2+1)%4];c.fillRect(a,b,s+.5,t+.5);c.fillStyle=cl[(i*3+j*2+(u%2?2:3))%4];c.beginPath();if(u==0)c.arc(a+s/2,b+t/2,Math.min(s,t)*.36,0,7);else if(u==1){c.moveTo(a,b);c.arc(a,b,Math.min(s,t),0,Math.PI/2)}else if(u==2){c.moveTo(a,b+t);c.lineTo(a+s,b);c.lineTo(a+s,b+t)}else if(u==3){c.moveTo(a+s,b+t);c.arc(a+s,b+t,Math.min(s,t),Math.PI,Math.PI*1.5)}else{c.rect(a,b,s/2,t/2);c.rect(a+s/2,b+t/2,s/2,t/2)}c.fill()}}
 else if(k=='suara'){const n=Math.round(w/26),s=w/n;for(let i=0;i<n;i++){const v=Math.abs(Math.sin(i*.9)*.5+Math.sin(i*.37+1)*.35+Math.sin(i*2.1)*.2),q=Math.max(.1,Math.min(1,v*1.15))*h;c.globalAlpha*=i/n>.45?.35:1;rr(c,x+i*s+s*.2,cy-q/2,s*.6,q,s*.3);c.fill();if(i/n>.45)c.globalAlpha/=.35}}
 else if(k=='sinar'){const n=18,R=Math.hypot(w,h);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(let i=0;i<n;i++){const a=i*Math.PI*2/n;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.lineTo(cx+Math.cos(a+Math.PI/n)*R,cy+Math.sin(a+Math.PI/n)*R);c.fill()}c.restore()}
 else if(k=='putar'){path([[.2,.08],[.92,.5],[.2,.92]],m*.1);c.closePath();c.fill();c.stroke()}
 else if(k=='putus'){c.lineWidth=Math.max(3,Math.min(h,8));c.setLineDash([c.lineWidth*3,c.lineWidth*3.4]);c.beginPath();c.moveTo(x,cy);c.lineTo(x+w,cy);c.stroke();c.setLineDash([])}
 else if(k=='check'){path([[.08,.55],[.38,.84],[.92,.18]],m*.17);c.stroke()}
 else if(k=='cross'){path([[.14,.14],[.86,.86]],m*.17);c.stroke();path([[.86,.14],[.14,.86]],m*.17);c.stroke()}
 else if(k=='bookmark'){const q=m*.12;c.lineWidth=q;c.beginPath();c.moveTo(x+q/2,y+q/2);c.lineTo(x+w-q/2,y+q/2);c.lineTo(x+w-q/2,y+h-q/2);c.lineTo(cx,y+h*.72);c.lineTo(x+q/2,y+h-q/2);c.closePath();c.fill();c.stroke()}}
function drawCal(c,p,pal,e){
 const[Y,Mo]=(/^\d{4}-\d\d$/.test(e.ym||'')?e.ym:nextYm()).split('-').map(Number),first=(new Date(Y,Mo-1,1).getDay()+6)%7,days=new Date(Y,Mo,0).getDate(),rows=Math.ceil((first+days)/7),gw=e.w/7,top=e.h*.2,hh=e.h*.12,gh=(e.h-top-hh)/rows,mk=new Set(String(e.mk||'').split(/[^\d]+/).map(Number)),F0=p.fonts[0],F1=p.fonts[1];
 needFont(F0,1,'A');needFont(F1,1,'A');needFont(F1,0,'A');c.textBaseline='middle';c.textAlign='left';c.fillStyle=pal.text;c.font=fstr(F0,1,Math.min(64,top*.66));c.fillText(new Date(Y,Mo-1,1).toLocaleDateString('id-ID',{month:'long',year:'numeric'}),e.x,e.y+top*.42);
 c.textAlign='center';c.font=fstr(F1,1,Math.min(34,hh*.62));c.fillStyle=pal.soft;'Sen Sel Rab Kam Jum Sab Min'.split(' ').forEach((d,i)=>c.fillText(d,e.x+(i+.5)*gw,e.y+top+hh/2));
 for(let d=1;d<=days;d++){const n=first+d-1,X=e.x+(n%7+.5)*gw,Y_=e.y+top+hh+(Math.floor(n/7)+.5)*gh,on_=mk.has(d),q=Math.min(gw,gh)*.44;if(on_){c.fillStyle=col(pal,e.c);c.beginPath();c.arc(X,Y_,q,0,7);c.fill()}c.fillStyle=on_?on(col(pal,e.c)):pal.text;c.font=fstr(F1,on_?1:0,Math.min(44,q*1.05));c.fillText(d,X,Y_+2)}
 c.textAlign='left'}

function drawEl(c,p,pal,e,o){
 c.save();c.globalAlpha=(e.op??1)*(o.edit&&e.ph?.42:1);
 if(e.rot){const cx=e.x+e.w/2,cy=e.y+e.h/2;c.translate(cx,cy);c.rotate(e.rot*Math.PI/180);c.translate(-cx,-cy)}
 if(e.t=='text')drawText(c,p,pal,e);
 else if(e.t=='img')drawImg(c,p,pal,e,o);
 else if(e.t=='shape')drawShape(c,pal,e);
 else if(e.t=='cal')drawCal(c,p,pal,e);
 else if(e.t=='box'||e.t=='circle'){if(e.sw){c.shadowColor='rgba(0,0,0,'+e.sw+')';c.shadowBlur=60*c._s;c.shadowOffsetY=20*c._s}
  if(e.t=='box')rr(c,e.x,e.y,e.w,e.h,e.r);else{c.beginPath();c.ellipse(e.x+e.w/2,e.y+e.h/2,e.w/2,e.h/2,0,0,7)}
  if(e.ol){c.lineWidth=e.ol;c.strokeStyle=col(pal,e.c);c.stroke()}else{c.fillStyle=col(pal,e.c);c.fill()}}
 else drawLine(c,pal,e);
 c.restore()}

let noise;
function grain(c,W,H,a){
 if(!noise){noise=document.createElement('canvas');noise.width=noise.height=256;const n=noise.getContext('2d'),d=n.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=255}n.putImageData(d,0,0)}
 c.save();c.globalAlpha=a*.5;c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,W,H);c.restore()}
// hiasan tepi: satu warna aksen, dipakai template kategori Bedaunik
function edge(c,W,H,k,a){
 const R=(o,x,y,w,h,r=0)=>{c.globalAlpha=o;rr(c,x,y,w,h,r);c.fill()},S=(o,x,y,w,h,l)=>{c.globalAlpha=o;c.lineWidth=l;c.strokeRect(x,y,w,h)};
 c.save();c.fillStyle=c.strokeStyle=a;
 if(k=='garis')R(1,0,0,W,16);
 else if(k=='bingkai')S(1,37,37,W-74,H-74,3);
 else if(k=='sisi')R(1,0,0,24,H);
 else if(k=='sudut')R(1,W-40,H*.415,40,H*.19);
 else if(k=='kurung'){c.lineWidth=7;c.beginPath();for(const[x,y,u,v]of[[33,33,1,1],[W-33,33,-1,1],[33,H-33,1,-1],[W-33,H-33,-1,-1]]){c.moveTo(x+60*u,y);c.lineTo(x,y);c.lineTo(x,y+60*v)}c.stroke()}
 else if(k=='lingkar'){c.lineWidth=5;[[470,.5],[330,.4],[190,.3]].forEach(([q,o])=>{c.globalAlpha=o;c.beginPath();c.arc(W,H,q,0,7);c.stroke()})}
 else if(k=='ganda'){R(1,M,130,W-M*2,4);R(1,M,H-134,W-M*2,4)}
 else if(k=='titik'){for(let i=0;i<10;i++)for(let j=0;j<10;j++){const o=.6-Math.hypot(399-i*42,399-j*42)/620;if(o>.04){c.globalAlpha=o;c.beginPath();c.arc(W-399+i*42,H-399+j*42,6,0,7);c.fill()}}}
 else if(k=='kartu')R(.09,46,128,W-92,H-256,44);
 else if(k=='pitaatas')R(.13,0,0,W,146);
 else if(k=='pitabawah')R(.13,0,H-150,W,150);
 else if(k=='bulat'){c.globalAlpha=.13;c.beginPath();c.arc(W-80,80,260,0,7);c.fill()}
 else if(k=='tebal')S(.16,15,15,W-30,H-30,30);
 else if(k=='duasisi'){R(1,0,0,36,H);R(.35,36,0,12,H)}
 else if(k=='kotak'){R(.2,W-M-64,150,64,64);S(1,W-M-46,134,64,64,4)}
 else if(k=='penuh'){c.globalAlpha=.24;c.beginPath();for(let y=45;y<H;y+=90)for(let x=45;x<W;x+=90){c.moveTo(x+4,y);c.arc(x,y,4,0,7)}c.fill()}
 c.restore()}
function pattern(c,W,H,kind,color,pal){
 if(kind.startsWith('x-'))return edge(c,W,H,kind.slice(2),pal.accent);
 c.save();c.globalAlpha=.13;c.strokeStyle=c.fillStyle=color;c.lineWidth=2;c.beginPath();const g=60;
 if(kind=='dot'){for(let y=g/2;y<H;y+=g)for(let x=g/2;x<W;x+=g){c.moveTo(x+4,y);c.arc(x,y,4,0,7)}c.globalAlpha=.2;c.fill()}
 else if(kind=='buku'){c.globalAlpha=.16;for(let y=168;y<H-110;y+=84){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();c.beginPath();c.globalAlpha=.55;c.strokeStyle='#e2806f';c.lineWidth=3;c.moveTo(54,0);c.lineTo(54,H);c.stroke()}
 else if(kind=='papan'){c.globalAlpha=1;const w=34;c.fillStyle='#8a5a34';c.rect(0,0,W,H);c.rect(w,w,W-w*2,H-w*2);c.fill('evenodd');c.globalAlpha=.05;c.fillStyle='#ffffff';for(let i=0;i<7;i++){c.beginPath();c.ellipse(W*((i*.37)%1),H*((i*.29+.1)%1),W*.32,H*.05,-.35,0,7);c.fill()}}
 else if(kind=='surat'){c.globalAlpha=1;const w=30,q=(L,put)=>{const n=Math.round(L/108)*2,s=L/n;for(let i=0;i<n;i++){c.fillStyle=i%2?'#2f4f86':'#c8402f';c.beginPath();put(i*s+s*.25,s*.5,w*.8);c.fill()}},P4=a=>{a.forEach(([x,y],k)=>c[k?'lineTo':'moveTo'](x,y))};
  q(W,(a,l,d)=>P4([[a+d,0],[a+l+d,0],[a+l,w],[a,w]]));q(W,(a,l,d)=>P4([[a+d,H-w],[a+l+d,H-w],[a+l,H],[a,H]]));q(H,(a,l,d)=>P4([[0,a+d],[w,a],[w,a+l],[0,a+l+d]]));q(H,(a,l,d)=>P4([[W-w,a+d],[W,a],[W,a+l],[W-w,a+l+d]]))}
 else{if(kind=='grid'||kind=='line')for(let y=g;y<H;y+=g){c.moveTo(0,y);c.lineTo(W,y)}
  if(kind=='grid')for(let x=g;x<W;x+=g){c.moveTo(x,0);c.lineTo(x,H)}
  if(kind=='diag')for(let x=-H;x<W;x+=g){c.moveTo(x,H);c.lineTo(x+H,0)}
  if(kind=='ring')for(let r=90;r<H*1.3;r+=90){c.moveTo(W+r,0);c.arc(W,0,r,0,Math.PI)}
  c.stroke()}
 c.restore()}

function drawBrand(c,p,pal,s,i,ed){
 const ghost=ed&&!p.brand.handle&&!p.brand.logo&&!p.brand.img,b=ghost?{...p.brand,handle:'@namaakun'}:p.brand,[,W,H]=p.size;if(!b.show||s.nob)return;
 const full=s.els.find(e=>e.t=='img'&&e.w>=W-2&&e.h>=H-2&&(e.op??1)==1),color=full?'#ffffff':pal.text,y=H-76,fam=p.fonts[1];
 needFont(fam,1,b.handle+b.logo);c.save();c.fillStyle=color;c.textBaseline='middle';c.font=fstr(fam,1,36);
 const m=media.get(b.img);let x=M;
 if(!b.dash&&m&&m.src){const h=60,w=Math.min(260,m.w/m.h*h);c.drawImage(m.src,x,y-h/2,w,h);x+=w+22}
 else if(!b.dash&&b.logo){c.font=fstr(p.fonts[0],1,40);needFont(p.fonts[0],1,b.logo);c.fillText(b.logo,x,y);x+=c.measureText(b.logo).width+26}
 c.font=fstr(fam,1,36);c.globalAlpha=.85;
 if(b.bar){c.save();c.globalAlpha=1;c.fillStyle=pal.accent;c.fillRect(0,0,W*(i+1)/p.slides.length,16);c.restore()}
 const last=i==p.slides.length-1;let rx=W-M;
 if(b.dash){const n=p.slides.length,w=Math.max(8,Math.min(36,(W*.55-6*n)/(n+1)));let q=M;for(let j=0;j<n;j++){const v=j==i?w*2:w;c.globalAlpha=j==i?1:.25;rr(c,q,y-4,v,8,4);c.fill();q+=v+7}
  c.globalAlpha=1;c.textAlign='right';c.fillStyle=full?'#ffffff':pal.accent;c.font=fstr(fam,1,34);const t=i==0?'Geser':last?'Simpan':String(i+1).padStart(2,'0')+'/'+String(n).padStart(2,'0');if(i==0){c.lineWidth=5;c.lineCap=c.lineJoin='round';c.strokeStyle=c.fillStyle;c.beginPath();c.moveTo(rx-44,y);c.lineTo(rx,y);c.moveTo(rx-15,y-14);c.lineTo(rx,y);c.lineTo(rx-15,y+14);c.stroke();rx-=60}c.fillText(t,rx,y);
  c.textAlign='left';c.fillStyle=color;c.globalAlpha=ghost?.32:1;if('letterSpacing' in c)c.letterSpacing='3px';let hx=M;if(m&&m.src){const h=52,w2=Math.min(220,m.w/m.h*h);c.drawImage(m.src,M,76-h/2,w2,h);hx+=w2+20}c.font=fstr(fam,1,34);c.fillText(b.logo||b.handle,hx,76);if('letterSpacing' in c)c.letterSpacing='0px';c.restore();return}
 if(b.swipe&&!last){c.strokeStyle=color;c.lineWidth=5;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(rx-58,y);c.lineTo(rx,y);c.moveTo(rx-18,y-17);c.lineTo(rx,y);c.lineTo(rx-18,y+17);c.stroke();rx-=84}
 if(b.num){const t=(i+1)+'/'+p.slides.length;c.textAlign='right';c.fillText(t,rx,y);rx-=c.measureText(t).width+28}
 if(ghost)c.globalAlpha=.32;if(b.handle){if(x>M){c.textAlign='right';c.fillText(b.handle,rx,y)}else{c.textAlign='left';c.fillText(b.handle,M,y)}}
 c.restore()}

// o: {edit, skip:id elemen yang disembunyikan, frames:{idElemen:canvas}}
function draw(c,p,i,scale,o={}){
 const s=p.slides[i],[,W,H]=p.size,pal=palette(p,s);c._s=scale;if(o.ex)o.one=s.els.filter(e=>e.t=='img').length<2;
 c.setTransform(scale,0,0,scale,0,0);c.globalAlpha=1;c.fillStyle=pal.bg;c.fillRect(0,0,W,H);
 if(pal.grad){const g=pal.grad,cs=g.slice(1);let gr;if(g[0]=='r')gr=c.createRadialGradient(W*.5,H*.1,0,W*.5,H*.1,Math.hypot(W,H)*.95);
  else{const a=(g[0]-90)*Math.PI/180,l=(Math.abs(W*Math.cos(a))+Math.abs(H*Math.sin(a)))/2;gr=c.createLinearGradient(W/2-Math.cos(a)*l,H/2-Math.sin(a)*l,W/2+Math.cos(a)*l,H/2+Math.sin(a)*l)}
  cs.forEach((x,k)=>gr.addColorStop(k/(cs.length-1),x));c.fillStyle=gr;c.fillRect(0,0,W,H)}
 if(p.pat)pattern(c,W,H,p.pat,pal.text,pal);
 if(p.grain)grain(c,W,H,p.grain);
 // elemen yang menyambung dari slide sebelumnya
 if(i&&!s.els.some(e=>e.t=='img'&&e.w>=W&&e.h>=H)){const q=p.slides[i-1],qp=palette(p,q);q.els.forEach(e=>{if(e.span&&e.x+e.w>W){c.save();c.translate(-W,0);drawEl(c,p,qp,e,{...o,edit:0});c.restore()}})}
 s.els.forEach(e=>{if(e.id==o.skip||(!o.edit&&!o.all&&e.ph))return;drawEl(c,p,pal,e,o)});
 drawBrand(c,p,pal,s,i,o.edit)}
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
  const it=[];for(let i=1;i<6;i++)if(u['a'+i]!=null||u['b'+i]!=null)it.push('- '+[u['a'+i]&&'**'+plain(u['a'+i])+'**',u['b'+i]].filter(Boolean).join(' '));
  if(it.length)u.body=it.join('\n');else if(u.sub!=null&&!has('sub'))u.body=u.sub}
 if(has('sub')&&u.sub==null&&u.body!=null&&!has('body'))u.sub=u.body.replace(/^- /gm,'');
 if(has('a1')&&u.a1==null&&u.body){u.body.split('\n').filter(l=>l.trim()).slice(0,5).forEach((l,i)=>{l=l.replace(/^\s*(?:[-•]|\d+[.)])\s+/,'');const m=l.match(/^\*\*([^*]+)\*\*\s*(.+)$/)||l.match(/^([^:]{2,40}):\s+(.+)$/);u['a'+(i+1)]=m?m[1]:l;u['b'+(i+1)]=m?m[2]:''})}
 // foto kosong diisi foto yang ada
 const pics=[1,2,3,4].map(i=>c['img'+i]).filter(Boolean);let k=0;for(let i=1;i<5;i++)if(has('img'+i)&&pics[k])u['img'+i]=pics[k++];
 const free=s.els.filter(e=>!e.slot&&!e.deco);
 s.els=[...build(p,layId,u,1),...free];s.stash=stash;s.lay=layId}
// nama akun terakhir yang ditulis, dipakai di carousel baru
const myHandle=()=>{try{return localStorage.bccHandle||''}catch(e){return''}};
const temaOf=t=>({...(typeof t.theme=='string'?THEMES.find(x=>x.name==t.theme):t.theme)});
function fromTpl(t,keep){
 const p={id:uid(),name:t.name,size:[...(keep?.size||SIZES[0])],theme:temaOf(t),grad:t.grad||null,pat:t.pat||'',grain:t.grain||0,...(t.own?{own:1}:{}),fonts:[...t.fonts],brand:{...(keep?.brand?{...keep.brand,handle:myHandle()||keep.brand.handle}:{show:1,logo:'',handle:myHandle(),img:'',num:0,swipe:1}),bar:0,dash:0,...t.brand},slides:[],at:Date.now()};
 p.slides=t.s.map(([l,c,th])=>({...newSlide(p,l,c,l=='f5'?1:0),...(th?{th:{...THEMES.find(x=>x.name==th)}}:{})}));return p}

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

// ---- foto contoh, hanya tampil di galeri template ----
function contohFoto(k,n=0,w=432,h=540){const t=1,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.scale(w/1080,h/1350);const R=(s=>()=>(s=s*16807%2147483647)/2147483647)(k*91+17+n),G=(a,...q)=>{const g=x.createLinearGradient(0,0,0,a);q.forEach((v,i)=>g.addColorStop(i/(q.length-1),v));return g},F=(f,p)=>{x.fillStyle=f;x.beginPath();p();x.fill()};
 if(k==0){x.fillStyle=G(1000,'#2b3a8c','#e8728a','#ffc98a');x.fillRect(0,0,1080,1350);F('#fff1cf',()=>x.arc(690,560-t*26,120,0,7));[['#8a5a9c',640,190],['#5b3f86',790,170],['#37295f',960,150],['#1d1739',1130,110]].forEach(([f,y,a],i)=>F(f,()=>{x.moveTo(0,1350);for(let u=0;u<=12;u++)x.lineTo(u*90,y-(u%2?a*(.5+R()*.6):a*.1*R())+i*4);x.lineTo(1080,1350)}));for(let i=0;i<16;i++){const X=i*72+R()*30,Y=1250+R()*40,s=.8+R()*.7;F('#0f0c22',()=>{x.moveTo(X,Y-170*s);x.lineTo(X+46*s,Y+40);x.lineTo(X-46*s,Y+40)})}}
 else if(k==1){x.fillStyle=G(1350,'#f3dcc0','#e3b98d');x.fillRect(0,0,1080,1350);F('#fff3de',()=>x.rect(120,110,360,520));F('#bcd9e6',()=>x.rect(145,135,310,470));F('#fff3de',()=>{x.rect(290,135,20,470);x.rect(145,360,310,18)});x.fillStyle=G(1350,'#8a5434','#6b3d24');x.fillRect(0,900,1080,450);F('#00000022',()=>x.ellipse(560,1085,330,60,0,0,7));F('#f7efe3',()=>x.ellipse(550,1065,310,52,0,0,7));x.strokeStyle='#d9472f';x.lineWidth=44;x.beginPath();x.ellipse(750,880,95,95,0,-1.5,1.7);x.stroke();F('#e2573d',()=>{x.moveTo(330,740);x.lineTo(770,740);x.quadraticCurveTo(760,1060,640,1062);x.lineTo(460,1062);x.quadraticCurveTo(340,1060,330,740)});F('#c9412a',()=>x.ellipse(550,742,220,46,0,0,7));F('#3b1f12',()=>x.ellipse(550,746,196,36,0,0,7));x.strokeStyle='#ffffffb0';x.lineWidth=18;x.lineCap='round';for(let i=0;i<3;i++){x.beginPath();for(let u=0;u<=20;u++){const Y=690-u*15,X=460+i*90+Math.sin(u*.45+t*4+i)*22;x[u?'lineTo':'moveTo'](X,Y)}x.stroke()}}
 else if(k==2){x.fillStyle=G(1100,'#0d1238','#3a2a78','#d8577e');x.fillRect(0,0,1080,1350);for(let i=0;i<40;i++)F('#ffffff'+(Math.sin(t*3+i)>.2?'cc':'55'),()=>x.arc(R()*1080,R()*520,2+R()*2.5,0,7));F('#ffe9b8',()=>x.arc(820,240,74,0,7));[['#4a3a8c',640,.5],['#2a2160',800,.72],['#120f33',960,1]].forEach(([f,y,o],j)=>{let X=-20;while(X<1080){const W=90+R()*110,Y=y-R()*(300-j*40);F(f,()=>x.rect(X,Y,W-8,1350-Y));if(j)for(let a=X+16;a<X+W-34;a+=32)for(let b=Y+24;b<1330;b+=44)if(R()>.52){F(Math.sin(t*2+a*b)>-.85?'#ffd36e':'#7a6a9c',()=>x.rect(a,b,16,24))}X+=W}})}
 else if(k==3){x.fillStyle=G(1350,'#dff0e2','#b8dcc6');x.fillRect(0,0,1080,1350);F('#ffffff90',()=>x.arc(780,330,190,0,7));x.fillStyle=G(1350,'#e9cfa8','#d9b482');x.fillRect(0,1080,1080,270);const s=Math.sin(t*2)*.05;for(let i=0;i<9;i++){const a=-1.35+i*.34+s*(1+i%3),L=430+((i*37)%5)*46;x.save();x.translate(540,840);x.rotate(a);F(['#1f6b4a','#2f8a5c','#46a36f'][i%3],()=>{x.moveTo(0,0);x.bezierCurveTo(-110,-L*.4,-80,-L*.85,0,-L);x.bezierCurveTo(80,-L*.85,110,-L*.4,0,0)});x.strokeStyle='#ffffff50';x.lineWidth=5;x.beginPath();x.moveTo(0,-20);x.lineTo(0,-L*.86);x.stroke();x.restore()}F('#00000020',()=>x.ellipse(550,1182,230,34,0,0,7));F('#e06a4a',()=>{x.moveTo(350,830);x.lineTo(730,830);x.lineTo(680,1180);x.lineTo(400,1180)});F('#c9553a',()=>x.rect(330,800,420,70))}
 else if(k==4){const v=[['#f4c9b4','#7c3f58','#e2a37f','#2f2430'],['#bcd6ee','#2c5aa0','#c98a63','#1e1a24'],['#f3dd9f','#2f6b54','#eab894','#5a3423'],['#d9cdf3','#c2473f','#a86c48','#17131a']][n%4];x.fillStyle=G(1350,v[0],v[0]);x.fillRect(0,0,1080,1350);F('#ffffff55',()=>x.arc(540,600,430,0,7));F(v[3],()=>x.ellipse(540,560,250,290,0,0,7));if(n%2)F(v[3],()=>x.rect(290,560,500,330));F(v[2],()=>x.rect(470,740,140,200));F(v[1],()=>{x.moveTo(110,1350);x.quadraticCurveTo(130,940,430,900);x.quadraticCurveTo(540,1000,650,900);x.quadraticCurveTo(950,940,970,1350)});F(v[2],()=>x.ellipse(540,620,178,222,0,0,7));F(v[3],()=>{x.moveTo(350,600);x.quadraticCurveTo(380,330,560,350);x.quadraticCurveTo(740,360,732,600);x.quadraticCurveTo(700,470,560,470);x.quadraticCurveTo(420,480,350,600)});F('#2a1c1c',()=>{x.arc(474,630,13,0,7);x.arc(606,630,13,0,7)});x.strokeStyle='#2a1c1c';x.lineWidth=10;x.lineCap='round';x.beginPath();x.arc(540,690,52,.35,2.8);x.stroke()}
 else if(k==5){const v=[['#e9eef0','#d8e0e2','#2f6f73','#235659'],['#f6e3dc','#efd2c8','#b8423a','#93322c'],['#e8e4f4','#d8d1ec','#5a4bb0','#463a8d']][n%3];x.fillStyle=G(1350,v[0],v[0]);x.fillRect(0,0,1080,1350);F(v[1],()=>x.rect(0,960,1080,390));F('#00000022',()=>x.ellipse(545,1110,330,44,0,0,7));x.strokeStyle=v[3];x.lineWidth=34;x.beginPath();x.arc(540,520,140,Math.PI,0);x.stroke();F(v[2],()=>{x.moveTo(270,500);x.lineTo(810,500);x.lineTo(860,1100);x.lineTo(220,1100)});F(v[3],()=>{x.arc(400,560,17,0,7);x.arc(680,560,17,0,7)});F('#ffffffe6',()=>x.arc(540,810,92,0,7));F(v[2],()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?25:60;x.lineTo(540+Math.cos(a)*r,810+Math.sin(a)*r)}})}
 else if(k==6){x.fillStyle=G(1350,'#f2d9b8','#e8c598');x.fillRect(0,0,1080,1350);for(let i=0;i<6;i++)F('#ffffff30',()=>x.rect(0,i*240,1080,90));F('#00000025',()=>x.arc(555,705,400,0,7));F('#fbf6ec',()=>x.arc(540,680,400,0,7));F('#d98b3a',()=>x.arc(540,680,330,0,7));x.strokeStyle='#f6d58a';x.lineWidth=22;x.lineCap='round';for(let i=0;i<9;i++){x.beginPath();x.arc(470+i*12,760-i*14,110+i*14,.4+i*.12,2.5+i*.1);x.stroke()}F('#fffdf6',()=>x.ellipse(660,560,112,96,.4,0,7));F('#f7a928',()=>x.arc(664,562,50,0,7));for(let i=0;i<14;i++)F(i%2?'#4f9a4a':'#7cc06a',()=>x.arc(330+R()*200,520+R()*150,15+R()*9,0,7));F('#c8432f',()=>{x.ellipse(420,850,60,24,.5,0,7)});x.strokeStyle='#8a4b2a';x.lineWidth=20;x.beginPath();x.moveTo(960,190);x.lineTo(880,1240);x.moveTo(1020,200);x.lineTo(945,1245);x.stroke()}
 else if(k==8){x.fillStyle=G(1350,'#f1e6d4','#e2d0b4');x.fillRect(0,0,1080,1350);x.fillStyle='#9b6b43';x.fillRect(0,1030,1080,320);[['#2f5d62',700,120,-10],['#c4574a',640,130,30],['#e8b04a',720,100,-20],['#39466b',600,140,24]].forEach(([f,w,h,d],i)=>{const Y=1030-[120,250,350,490][i];F(f,()=>x.roundRect(540-w/2+d,Y,w,h,14));F('#fff8ea',()=>x.rect(540+w/2+d-46,Y+16,46,h-32));F('#ffffff55',()=>x.rect(540-w/2+d+60,Y,16,h))});F('#5a8f6b',()=>{x.ellipse(500,400,70,130,-.5,0,7);x.ellipse(590,370,70,140,.45,0,7)});F('#d98b6a',()=>x.rect(480,440,130,104))}
 else if(k==9){x.fillStyle=G(1350,'#d6e4dc','#bcd3c6');x.fillRect(0,0,1080,1350);F('#ffffff60',()=>x.arc(540,620,420,0,7));const o=['#e29a55','#5b5a63','#f0e6d8'][n%3],d=['#c77a35','#43424b','#d9c8b0'][n%3];F(o,()=>x.ellipse(540,1180,330,400,0,0,7));F(o,()=>{x.moveTo(290,560);x.lineTo(300,290);x.lineTo(480,420);x.moveTo(790,560);x.lineTo(780,290);x.lineTo(600,420)});F('#f3b7a8',()=>{x.moveTo(330,470);x.lineTo(335,350);x.lineTo(430,430);x.moveTo(750,470);x.lineTo(745,350);x.lineTo(650,430)});F(o,()=>x.ellipse(540,620,280,240,0,0,7));F(d,()=>{x.rect(515,390,14,90);x.rect(555,390,14,90);x.rect(475,400,14,64)});F('#fffaf2',()=>x.ellipse(540,720,130,90,0,0,7));F('#23201f',()=>{x.ellipse(430,600,30,40,0,0,7);x.ellipse(650,600,30,40,0,0,7)});F('#ffffff',()=>{x.arc(440,586,10,0,7);x.arc(660,586,10,0,7)});F('#d9705f',()=>x.ellipse(540,680,24,16,0,0,7));x.strokeStyle='#23201f';x.lineWidth=7;x.beginPath();x.arc(508,700,32,0,2.6);x.stroke();x.beginPath();x.arc(572,700,32,.55,3.14);x.stroke()}
 else if(k==10){x.fillStyle=G(1100,'#1a0f33','#5a1f63','#d1495b');x.fillRect(0,0,1080,1350);[[200,-.25,'#ffd97a'],[540,0,'#ffffff'],[880,.25,'#8fd3ff']].forEach(([a,q,f])=>{x.globalAlpha=.32;F(f,()=>{x.moveTo(a-20,0);x.lineTo(a+20,0);x.lineTo(a+240-q*1500,1000);x.lineTo(a-240-q*1500,1000)});x.globalAlpha=1;F(f,()=>x.arc(a,10,34,0,7))});F('#160b26',()=>x.rect(0,900,1080,60));F('#160b26',()=>{x.arc(540,600,54,0,7);x.rect(500,640,80,170);x.rect(500,800,32,110);x.rect(548,800,32,110)});x.strokeStyle='#160b26';x.lineWidth=30;x.lineCap='round';x.beginPath();x.moveTo(580,670);x.lineTo(690,540);x.moveTo(505,680);x.lineTo(430,620);x.stroke();for(let i=0;i<22;i++){const X=i*52+R()*20,Y=1090+R()*90;F('#0c0617',()=>{x.arc(X,Y,44,0,7);x.rect(X-50,Y+30,100,400)});if(i%3==0){x.strokeStyle='#0c0617';x.lineWidth=24;x.beginPath();x.moveTo(X,Y+50);x.lineTo(X+R()*50-25,Y-130);x.stroke()}}}
 else if(k==11){x.fillStyle=G(700,'#8fd0ea','#d8f0f2');x.fillRect(0,0,1080,1350);F('#fff4cf',()=>x.arc(800,250,95,0,7));F('#2e93ad',()=>x.rect(0,600,1080,300));F('#5fb8c4',()=>x.rect(0,770,1080,170));x.fillStyle=G(1350,'#f2dcae','#e9c987');x.beginPath();x.moveTo(0,900);x.quadraticCurveTo(400,830,1080,940);x.lineTo(1080,1350);x.lineTo(0,1350);x.fill();F('#ffffffcc',()=>{x.moveTo(0,890);x.quadraticCurveTo(400,820,1080,930);x.lineTo(1080,950);x.quadraticCurveTo(400,845,0,915)});x.strokeStyle='#8a5a3a';x.lineWidth=18;x.beginPath();x.moveTo(330,720);x.lineTo(360,1160);x.stroke();for(let i=0;i<6;i++)F(i%2?'#fff6e8':'#e0574a',()=>{x.moveTo(322,560);x.quadraticCurveTo(60+i*88,600,20+i*103,800-i*12);x.quadraticCurveTo(72+i*103,760-i*12,123+i*103,788-i*12);x.quadraticCurveTo(140+i*88,600,322,560)});F('#ffffff',()=>{x.ellipse(620,1130,170,44,.05,0,7)});F('#3f8fa8',()=>x.rect(520,1105,200,20))}
 else{x.fillStyle=G(900,'#bfe0f2','#f3efdf');x.fillRect(0,0,1080,1350);F('#fff8',()=>{x.ellipse(250,240,130,42,0,0,7);x.ellipse(820,170,150,46,0,0,7)});F('#7fb77a',()=>x.rect(0,1010,1080,340));F('#5b9a62',()=>{x.arc(120,900,150,0,7);x.arc(985,880,170,0,7)});F('#fbf3e6',()=>x.rect(230,620,620,430));F('#b8503c',()=>{x.moveTo(170,640);x.lineTo(540,350);x.lineTo(910,640)});F('#6d3b2c',()=>x.rect(480,800,130,250));[[290,730],[670,730]].forEach(([a,b])=>{F('#6fa9c9',()=>x.rect(a,b,130,140));F('#fbf3e6',()=>{x.rect(a+60,b,10,140);x.rect(a,b+64,130,10)})});F('#e8dcc4',()=>{x.moveTo(480,1050);x.lineTo(610,1050);x.lineTo(720,1350);x.lineTo(370,1350)})}
 return c}
const CF={},cfOf=(k,n)=>CF[k+'-'+n]||=contohFoto(k,n);
const TPLF={cerita:[0,2,3],produk:[5],berita:[2],update:[2,3],wawancara:[4],top:[0,2,1,3],fakta:[3],ulasan:[2],profil:[4],rilis:[0],cosplay:[3],lineup:[4],dokumentasi:[2,0,4],promo:[5],testimoni:[4],sebelum:[7,3],tutorial:[3],kenalan:[4],dump:[0,1,2,3],resep:[6],menu:[1],properti:[7],tim:[4],porto:[5,3],komik:[4,2,1],kalender:[0],kilas:[0,7],utas:[4],surat:[0],koran:[1,0],lagu:[2,0],ceritafoto:[11,6,0],kilat:[2],kasus:[2],majalah:[7,4,3],resensi:[8],podcast:[4],mingguan:[2,11,6],budaya:[8,10,3,2],panggung:[10],seminar:[4],lokakarya:[6,4],undangan:[3],ultah:[6,9,2],bazar:[6,3,5],relawan:[11],turnamen:[2,10],kilatpromo:[5],ceritamerek:[6,1],layanan:[7,3,5],praorder:[5],sejarah:[11],sains:[3],ringkasbuku:[8],rekapbulan:[1,3,6],playlist:[2,11],jalan:[11,6],bacaan:[8],dulusekarang:[4],isitas:[5,8,3],peliharaan:[9],b_sisi:[1],b_kurung:[2],b_kartu:[6],b_bulat:[3],b_pitabawah:[7],b_kotak:[8],b_garis:[4],b_ganda:[0],b_titik:[11],b_tebal:[5]};
