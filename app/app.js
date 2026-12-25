// Antarmuka editor
const $=q=>document.querySelector(q),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IC={star:'m12 3 2.700 5.800 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.800z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',undo:'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',redo:'m15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',down:'M12 3v12m-5-5 5 5 5-5M4 20h16',copy:'M9 9h11v11H9zM5 15H4V4h11v1',left:'M19 12H5m6-6-6 6 6 6',right:'M5 12h14m-6-6 6 6-6 6',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',layout:'M4 4h16v16H4zM4 10h16M10 10v10',pencil:'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4',palette:'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.500-2.300-.6-1.600.3-2.700 2-2.700H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11h.01M10.500 7.500h.01M15 8h.01',sliders:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',x:'M6 6l12 12M18 6 6 18',text:'M5 6V4h14v2M12 4v16M9 20h6',photo:'M4 5h16v14H4zM4 16l5-4 4 3 3-2 4 3M9 9h.01',tag:'M4 8h16v8H4zM8 12h8',box:'M5 5h14v14H5z',circle:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z',line:'M4 12h16',arrow:'M4 12h16m-6-6 6 6-6 6',paper:'M6 3h9l4 4v14H6zM9 11h7M9 15h7M9 7h3',book:'M4 5h12v15H6a2 2 0 0 1-2-2zM16 8h4v10a2 2 0 0 1-4 0M7 9h6M7 12h6M7 15h4',link:'M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 6 6l1-1',h2:'M5 5v14M13 5v14M5 12h8M17 12.500a2 2 0 1 1 3.500 1.300L17 19h4',list:'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',quote:'M5 5v14M10 8h10M10 12h10M10 16h6',rec:'M3 6h18v12H3zM10 9.500v5l4.500-2.500z',help:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .800-1 1.700M12 16.800h.01',lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',open2:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 6.500-1.800',up:'M12 19V5m-6 6 6-6 6 6',many:'M4 4h9v9H4zM16 8h4v12H8v-4',group:'M4 4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 4v4M8 8h8v8H8z',ungroup:'M4 4h9v9H4zM16 11h4v9h-9v-4',minus:'M5 12h14',dv:'M4 4h16M4 20h16M7 9.500h10v5H7z',dh:'M4 4v16M20 4v16M9.500 7h5v10h-5z',dn:'M12 5v14m-6-6 6 6 6-6',swap:'M4 8h14l-4-4M20 16H6l4 4',crop:'M7 2v15h15M2 7h15v15',check:'M5 12l5 5L20 7',play:'M7 4v16l13-8z',pause:'M8 5v14M16 5v14',plus:'M12 5v14M5 12h14',al:'M4 6h16M4 12h9M4 18h13',ac:'M4 6h16M8 12h8M6 18h12',ar:'M4 6h16M11 12h9M7 18h13',vt:'M4 4h16M12 20V9m-4 4 4-4 4 4',vm:'M4 12h16M12 3v5M12 21v-5',vb:'M4 20h16M12 4v11m-4-4 4 4 4-4',save:'M12 3v12m-5-5 5 5 5-5M4 20h16',open:'M12 16V4M7 9l5-5 5 5M4 20h16'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
document.querySelectorAll('i[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i));

const keep=(k,v)=>{try{if(v===undefined)return localStorage[k];localStorage[k]=v}catch(e){}};
let UI=keep('geserTampilan')||'dark';const applyUI=()=>document.documentElement.style.colorScheme=UI;applyUI();
let P,cur=0,sel=null,crop=false,tab='layout',mode='ganti',scopeAll=true,safeOn=false,hist=[],hi=-1,k=.3,playing=false,edit=null,pickCb=null,fontFor=null;
// NAT: aplikasi Android, DESK: aplikasi Windows/Mac/Linux, keduanya kosong di browser biasa
const NAT=window.BCCAndroid||null,DESK=window.bccDesktop||null;
let layCat='Semua';
let multi=[],many=false; // multi: dua elemen atau lebih yang terpilih (saat itu sel kosong)
const ME=()=>S().els.filter(e=>multi.includes(e.id));
function norm(){if(sel)multi=[];else if(multi.length){multi=ME().map(e=>e.id);if(multi.length==1){sel=multi[0];multi=[]}}}
const small=()=>innerWidth<=820,S=()=>P.slides[cur],E=()=>sel&&S().els.find(e=>e.id==sel);
let tt;const toast=m=>{const t=$('#toast');($('#dlg').open?$('#dlg'):document.body).append(t);t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3400)};

// ---- penyimpanan di browser ----
let dbp;const idb=()=>dbp||=new Promise((ok,no)=>{const r=indexedDB.open('geser',2);r.onupgradeneeded=()=>['proj','media','meta'].forEach(s=>r.result.objectStoreNames.contains(s)||r.result.createObjectStore(s,{keyPath:'id'}));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(s,m,f)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction(s,m),r=f(t.objectStore(s));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)})};
let st,saveBad=0;
let dirty=false;const save=()=>{dirty=true;clearTimeout(st);$('#saved').textContent='Menyimpan';st=setTimeout(saveNow,500)};
async function saveNow(){clearTimeout(st);if(!P||!dirty)return;dirty=false;P.at=Date.now();try{await tx('proj','readwrite',s=>s.put(JSON.parse(JSON.stringify(P))));try{localStorage.geserLast=P.id}catch(e){}bkAdd(P.id);status();if(!saveNow.p){saveNow.p=1;navigator.storage?.persist?.().catch(()=>{})}}catch(e){dirty=true;$('#saved').textContent='Belum tersimpan';if(!saveBad++)toast('Browser menolak menyimpan. Simpan filenya lewat tab Brand & ukuran supaya aman.')}}
addEventListener('pagehide',saveNow);document.addEventListener('visibilitychange',()=>document.hidden&&saveNow());
const mids=p=>{const s=new Set([p.brand&&p.brand.img||'']);const sl=p.slides||[];sl.forEach(x=>{x.els.forEach(e=>e.m&&s.add(e.m));Object.values(x.stash||{}).forEach(v=>v&&v.m&&s.add(v.m))});(p.fonts||[]).concat(sl.flatMap(x=>x.els.map(e=>e.f))).forEach(f=>f&&s.add('font:'+f));s.delete('');return s};

// decode() kadang menolak gambar yang sebenarnya bisa tampil, jadi cek juga lewat onload
const ready=im=>im.decode().catch(()=>new Promise((ok,no)=>{const f=()=>im.naturalWidth?ok():no(Error('gambar'));if(im.complete)f();else{im.onload=f;im.onerror=f}}));
// kenali jenis file dari isinya, bukan dari namanya
async function sniff(f){const b=new Uint8Array(await f.slice(0,32).arrayBuffer()),t=String.fromCharCode(...b);if(t.slice(4,8)=='ftyp'){const br=t.slice(8,12);return/^(hei[cxms]|hev[cxms]|mif1|msf1)$/.test(br)&&!t.includes('avif')?'heic':/^avi[fs]$/.test(br)||t.includes('avif')?'image':'video'}
 if(b[0]==0x1a&&b[1]==0x45)return'video';if(/^(\x89PNG|\xff\xd8\xff|GIF8|BM)/.test(t)||t.slice(8,12)=='WEBP')return'image';return/^video\//.test(f.type)||/\.(mp4|mov|webm|m4v|mkv|avi|3gp)$/i.test(f.name||'')?'video':'image'}
let hq;const heicLib=()=>hq||=(async()=>{const t=document.getElementById('lib-heic');return import(t?URL.createObjectURL(new Blob([unb64(t.textContent)],{type:'text/javascript'})):new URL('lib/heic-to-1.6.7.js',document.baseURI).href)})().catch(e=>{hq=null;throw e});
const badFile=(f,e)=>{console.warn('File gagal dibaca:',f.name,f.type,f.size,e);return'“'+(f.name||'File itu')+'” '+(!f.size?'kosong. Kalau dari Google Drive atau OneDrive, unduh dulu sampai selesai.':/video/.test(e&&e.message)||/^video/.test(f.type)?'memakai format video yang tidak bisa dibaca browser. Ubah dulu ke MP4 (H.264).':'rusak atau bukan foto yang bisa dibaca. Coba simpan ulang sebagai JPG atau PNG.')};
async function mount(r){ // {id,kind,blob,name}
 if(media.has(r.id))return media.get(r.id);const m={...r};
 if(r.kind=='font'){const f=new FontFace(r.name,await r.blob.arrayBuffer());await f.load();document.fonts.add(f);customFonts[r.name]=1;media.set(r.id,m);cache.clear();return m}
 const url=URL.createObjectURL(r.blob);
 if(r.kind=='image'){const im=new Image();im.src=url;await ready(im);m.src=im;m.w=im.naturalWidth||800;m.h=im.naturalHeight||800}
 else{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=url;
  await new Promise((ok,no)=>{v.onloadedmetadata=ok;v.onerror=()=>no(Error('video'));setTimeout(()=>no(Error('video')),15000)});
  if(!v.videoWidth)throw Error('video');
  if(!isFinite(v.duration)){v.currentTime=1e7;await new Promise(ok=>{const f=()=>isFinite(v.duration)&&ok();v.ondurationchange=f;v.ontimeupdate=f;setTimeout(ok,4000)})}
  if(!isFinite(v.duration)||!v.duration)throw Error('video');
  m.src=v;m.w=v.videoWidth;m.h=v.videoHeight;m.dur=v.duration;
  v.addEventListener('seeked',()=>{if(!m.poster&&v.readyState>1){const c=document.createElement('canvas'),q=Math.min(1,900/Math.max(m.w,m.h));c.width=m.w*q;c.height=m.h*q;c.getContext('2d').drawImage(v,0,0,c.width,c.height);m.poster=c}onAsset()});v.currentTime=.05}
 media.set(r.id,m);onAsset();return m}
async function addMedia(file){
 const real=await sniff(file),kind=real=='video'?'video':'image',nm=file.name;if(real=='heic'){toast('Mengubah foto HEIC');const h=await heicLib();const c=await h.heicTo({blob:file,type:'image/jpeg',quality:.93});file=new File([c],nm||'foto.jpg',{type:'image/jpeg'})}let blob=file;
 if(kind=='image'){const im=new Image(),u=URL.createObjectURL(file);im.src=u;await ready(im);const w=im.naturalWidth||1000,h=im.naturalHeight||1000,q=Math.min(1,2400/Math.max(w,h));
  if(q<1||!/^image\/(png|jpeg|webp|gif)$/.test(file.type)){const c=document.createElement('canvas');c.width=Math.round(w*q);c.height=Math.round(h*q);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const png=!/jpe?g/.test(file.type);blob=await new Promise(r=>c.toBlob(r,png?'image/webp':'image/jpeg',.93))}
  URL.revokeObjectURL(u)}
 const r={id:uid(),kind,blob,name:file.name||kind};const m=await mount(r);
 try{await tx('media','readwrite',s=>s.put(r))}catch(e){toast('Media dipakai, tapi belum bisa disimpan di browser ini.')}
 return m}
async function loadMedia(p){const miss=[...mids(p)].filter(id=>!media.has(id));let lost=0;for(const id of miss){try{const r=await tx('media','readonly',s=>s.get(id));if(r)await mount(r);else if(!FONTS.some(f=>'font:'+f[0]==id)&&!/^font:(head|body)$/.test(id)&&!id.startsWith('font:'))lost++}catch(e){console.warn(e);if(!id.startsWith('font:'))lost++}}return lost}
async function gcMedia(){try{const ps=await tx('proj','readonly',s=>s.getAll()),keep=new Set(ps.flatMap(p=>[...mids(p)]));if(P)hist.forEach(h=>mids(JSON.parse(h)).forEach(x=>keep.add(x)));const ks=await tx('media','readonly',s=>s.getAllKeys());for(const x of ks)if(!keep.has(x)&&!x.startsWith('font:'))await tx('media','readwrite',s=>s.delete(x))}catch(e){}}

// ---- riwayat ----
function commit(panel=true){const j=JSON.stringify(P);if(j!=hist[hi]){hist=hist.slice(Math.max(0,hi-70),hi+1);hist.push(j);hi=hist.length-1;save()}btns();refresh(panel)}
function go(d){if(hi+d<0||hi+d>=hist.length)return;endEdit(1);hi+=d;P=JSON.parse(hist[hi]);cur=Math.min(cur,P.slides.length-1);if(!E())sel=null;crop=false;fit();save();btns();refresh()}
const btns=()=>{$('#undo').disabled=hi<=0;$('#redo').disabled=hi>=hist.length-1};
// penunjuk untuk carousel pertama: ganti foto, periksa teks, ekspor
let lkFoto=false;const lkOn=()=>/^on/.test(keep('bccLangkah')||''),lkAkhir=()=>{keep('bccLangkah','off');langkah()};
function langkah(){const b=$('#langkah');if(!P||!lkOn()||polos()){b.hidden=true;document.body.classList.remove('pandu');return}
 const kosong=P.slides.some(s=>s.els.some(e=>e.t=='img'&&!e.m)),teks=keep('bccLangkah')=='on teks';if(kosong)lkFoto=true;
 const l=[...(lkFoto?[['lk-foto','Ganti foto',!kosong]]:[]),['lk-teks','Periksa teks',teks],['export','Ekspor',false]],k=l.findIndex(x=>!x[2]);
 b.hidden=false;document.body.classList.add('pandu');const h=l.map(([a,n,ok],i)=>`<button data-act="${a}" class="${ok?'ok':i==k?'on':''}"><i>${ok?ic('check'):i+1}</i>${n}</button>`).join('')+`<button class="ic" data-act="lk-x" aria-label="Tutup penunjuk langkah">${ic('x')}</button>`;if(b._h!=h)b.innerHTML=b._h=h}
function openP(p,i=0){lkFoto=false;stop();Z=1;multi=[];many=false;clearTimeout(st);dirty=false;P=p;P.theme.name={Kertas:'Terang',Tinta:'Gelap'}[P.theme.name]||P.theme.name;cur=i;sel=null;crop=false;hist=[JSON.stringify(P)];hi=0;$('#pname').value=P.name;btns();fit();refresh();loadMedia(P).then(n=>{refresh();if(n&&P==p)toast(n+' foto atau video tidak ditemukan di perangkat ini. Pilih ulang filenya.')})}

// ---- gambar layar ----
let rq=0;const paint=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;paintNow()})};
function paintNow(){if(!P)return;norm();const c=$('#cv');draw(c.getContext('2d'),P,cur,c.width/P.size[1],{edit:1,skip:edit&&edit.id});overlay()}
const OFF=()=>small()?0:16;
let Z=1,ox=0,oy=0,hand=false;const clampZ=z=>Math.max(1,Math.min(6,z));
function setZoom(z,x,y){Z=clampZ(z);ox=x;oy=y;fit()}
function zoomBy(q,cx,cy){const r=$('#stage').getBoundingClientRect(),z=clampZ(Z*q),f=z/Z,x=(cx??r.left+r.width/2)-r.left-r.width/2,y=(cy??r.top+r.height/2)-r.top-r.height/2-OFF();setZoom(z,x-(x-ox)*f,y-(y-oy)*f)}
function fit(){
 const s=$('#stage').getBoundingClientRect(),pad=small()?14:46,[,W,H]=P.size;k=Math.max(.05,Math.min((s.width-pad*2)/W,(s.height-pad*2)/H))*Z;{const mx=Math.max(0,(W*k-s.width)/2+pad*2),my=Math.max(0,(H*k-s.height)/2+pad*2);if(Z<=1.001)ox=oy=0;ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy));$('#zoom').classList.toggle('z',Z>1.001);$('#zp').textContent=Math.round(Z*100)+'%'}
 const pg=$('#page'),w=W*k,h=H*k,d=Math.min(devicePixelRatio||1,2.5,2800/Math.max(w,h));pg.style.cssText=`width:${w}px;height:${h}px;left:${(s.width-w)/2+ox}px;top:${(s.height-h)/2+oy+OFF()}px`;
 const c=$('#cv');c.width=Math.round(w*d);c.height=Math.round(h*d);paintNow();placeEd()}
new ResizeObserver(()=>P&&fit()).observe($('#stage'));
function overlay(){
 const b=$('#sel'),e=E(),[,W,H]=P.size,ms=ME();b.hidden=!e&&!ms.length||!!edit;$('#mo').innerHTML=ms.map(e=>`<s style="left:${e.x*k}px;top:${e.y*k}px;width:${e.w*k}px;height:${e.h*k}px;transform:rotate(${e.rot||0}deg)"></s>`).join('');
 if(ms.length){const q=bbox(ms);b.className='';b.style.cssText=`left:${q.x*k}px;top:${q.y*k}px;width:${q.w*k}px;height:${q.h*k}px`;if(b.dataset.key!='multi'){b.dataset.key='multi';b.innerHTML=[['nw',0,0],['ne',100,0],['sw',0,100],['se',100,100]].map(h=>`<u data-h="${h[0]}" style="left:${h[1]}%;top:${h[2]}%"></u>`).join('')}}
 if(e){b.className=crop?'crop':'';b.style.cssText=`left:${e.x*k}px;top:${e.y*k}px;width:${e.w*k}px;height:${e.h*k}px;transform:rotate(${e.rot||0}deg)`;
  const key=e.id+crop+(e.lk||0)+(e.w*k<70)+(e.h*k<70)+e.t;if(b.dataset.key!=key){b.dataset.key=key;const ln=e.t=='line'||e.t=='arrow',H_=[];
   if(!crop&&!e.lk){if(!ln)[['nw',0,0],['ne',100,0],['sw',0,100],['se',100,100]].forEach(a=>H_.push([...a,'']));
    if(e.w*k>=70||ln)H_.push(['w',0,50,'s'],['e',100,50,'s']);if(e.h*k>=70&&!ln)H_.push(['n',50,0,'s'],['s',50,100,'s'])}
   b.innerHTML=H_.map(h=>`<u data-h="${h[0]}" class="${h[3]}" style="left:${h[1]}%;top:${h[2]}%"></u>`).join('')+(crop||e.lk?'':`<u data-h="rot" class="r" style="left:50%;top:calc(100% + 30px)"></u>`)}
  const rot=b.querySelector('.r');if(rot){const low=(e.y+e.h)*k+44>H*k+($('#stage').clientHeight-H*k)/2;rot.style.top=low?'-30px':'calc(100% + 30px)';if(e.h>=H-2)rot.style.top='calc(100% - 30px)'}}
 const s=$('#safe');s.hidden=!safeOn;if(safeOn){const r=W/H,g=r>.75?[(W-H*.75)/2,0,H*.75,H]:[0,(H-W/.75)/2,W,W/.75];s.style.cssText=`left:${g[0]*k}px;top:${g[1]*k}px;width:${g[2]*k}px;height:${g[3]*k}px`}
 const vids=vidEls();$('#play').hidden=!vids.length;$('#play').innerHTML=ic(playing?'pause':'play')}
const vidEls=(s=S())=>s.els.filter(e=>e.t=='img'&&media.get(e.m)?.kind=='video');

let tq;function thumbsUI(){langkah();
 const box=$('#thumbs');while(box.children.length>P.slides.length+1)box.children[0].remove();
 if(!box.querySelector('.add')){const a=document.createElement('button');a.className='add';a.dataset.act='s-add';a.setAttribute('aria-label','Tambah slide');a.innerHTML=ic('plus');box.append(a)}
 while(box.children.length<P.slides.length+1){const b=document.createElement('button');b.innerHTML='<canvas></canvas><span></span>';box.insertBefore(b,box.lastChild)}
 [...box.children].slice(0,-1).forEach((b,i)=>{b.dataset.slide=i;b.className=i==cur?'on':'';b.lastChild.textContent=i+1;b.setAttribute('aria-label','Slide '+(i+1))});
 clearTimeout(tq);tq=setTimeout(()=>{[...box.children].slice(0,-1).forEach((b,i)=>P.slides[i]&&thumb(b.firstChild,P,i,152))},60);
 const o=box.children[cur];if(o){const l=o.offsetLeft-box.offsetLeft;if(l<box.scrollLeft||l+o.offsetWidth>box.scrollLeft+box.clientWidth)box.scrollLeft=l-60}}
let aq;onAsset=()=>{clearTimeout(aq);aq=setTimeout(()=>{if(!P)return;paint();thumbsUI();miniatures();galPaint();nkPaint();muPaint()},120)};
function refresh(pan=true){norm();paint();thumbsUI();tools();if(pan)panel()}

function tools(){
 const e=E(),b=(a,i,l,c='')=>`<button data-act="${a}" class="${c}" title="${l}" aria-label="${l}">${ic(i)}<span class="lb">${l}</span></button>`;
 const G=ME(),oneG=G.length&&G[0].g&&G.every(e=>e.g==G[0].g);
 $('#tools').innerHTML=G.length?`<span>${G.length} dipilih</span>`+(oneG?b('ungroup','ungroup','Lepas grup','hot keep'):b('group','group','Jadikan grup','hot keep'))+b('style','sliders','Rata')+b('mdup','copy','Duplikat')+b('mdel','trash','Hapus')+'<span class="sp"></span>'+b('desel','x','Selesai')
 :many?`<span>Ketuk elemen yang mau dipilih</span><span class="sp"></span>`+b('many','x','Selesai'):!e&&!small()?'':!e?b('naskah','paper','Naskah','hot keep')+b('tpl','layout','Template','keep')+b('tulis','book','Draft','keep')+b('add-text','text','Teks','keep')+b('add-img','photo','Media','keep')+b('yt','rec','YouTube')+b('add-label','tag','Label')+b('add-box','box','Blok')+b('add-circle','circle','Lingkaran')+b('add-line','line','Garis')+b('add-shape','star','Hiasan')+b('add-arrow','arrow','Panah')+b('many','many','Pilih banyak')
 :crop?`<span>Geser isi foto, cubit untuk zoom</span><span class="sp"></span>`+b('crop','check','Selesai','hot keep')
 :(e.t=='text'?b('type','pencil','Tulis','hot keep'):e.t=='img'?b('replace','swap',e.m?'Ganti':'Pilih foto atau video','hot keep')+(e.m?b('crop','crop','Atur isi'):''):'')+b('style','sliders','Edit')+b('dup','copy','Duplikat')+b('up','up','Ke depan')+b('dn','dn','Ke belakang')+b('lock',e.lk?'lock':'open2',e.lk?'Buka kunci':'Kunci')+b('del','trash','Hapus')+'<span class="sp"></span>'+b('desel','x','Selesai')}

// ---- panel ----
const TOK=[['text','Teks'],['soft','Teks lembut'],['accent','Aksen'],['bg','Latar'],['b1','Blok 1'],['b2','Blok 2'],['card','Kartu'],['#ffffff','Putih'],['#141414','Hitam']];
const sl=(l,key,a,b,s,v,f='')=>`<label class="sl"><span>${l}</span><input type="range" id="r-${key.replace('.','-')}" data-k="${key}" min="${a}" max="${b}" step="${s}" value="${v}"><output>${fmt(v,f)}</output></label>`.replace('data-k','data-f="'+f+'" data-k');
const fmt=(v,f)=>f=='%'?Math.round(v*100)+'%':f=='s'?(+v).toFixed(1)+' dtk':f=='°'?Math.round(v)+'°':+(+v).toFixed(2)+'';
const seg=(key,o,v)=>`<div class="seg">${o.map(([a,l,t])=>`<button data-set="${key}" data-v="${a}" class="${String(v)==String(a)?'on':''}" ${t?`aria-label="${t}" title="${t}"`:''}>${IC[l]&&t?ic(l):l}</button>`).join('')}</div>`;
const cols=(key,v)=>{const pal=palette(P,S());return`<div class="sw">${TOK.map(([t,n])=>`<button data-set="${key}" data-v="${t}" class="${v==t?'on':''}" style="background:${col(pal,t)}" aria-label="${n}" title="${n}"></button>`).join('')}<label title="Warna lain"><input type="color" aria-label="Warna lain" data-color="${key}" value="${/^#.{6}$/.test(v)?v:col(pal,v)}"></label></div>`};
const ck=(key,l,v)=>`<label class="ck"><input type="checkbox" data-ck="${key}" ${v?'checked':''}>${l}</label>`;
const sec=(h,b)=>`<section>${h?`<h3>${h}</h3>`:''}${b}</section>`;
const SLOT={head:'Judul',sub:'Subjudul',body:'Isi',label:'Label',num:'Angka atau tanda',cat:'Catatan kecil'};
const slotName=e=>SLOT[e.slot]||(/^a\d/.test(e.slot||'')?'Butir '+e.slot[1]:/^b\d/.test(e.slot||'')?'Isi butir '+e.slot[1]:e.t=='img'?(media.get(e.m)?.kind=='video'?'Video':'Foto'):'Teks');

const UKUR={'4:5':['Feed','Paling lazim untuk carousel dan postingan Instagram.'],'3:4':['Grid profil','Pas dengan grid profil Instagram. Beberapa alat penjadwal belum menerimanya.'],'1:1':['Kotak','Untuk postingan kotak.'],'9:16':['Story, Reels','Layar penuh, untuk Story, Reels, dan TikTok.']};
function panel(){
 document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab==tab&&(!small()||document.body.classList.contains('sheet'))));
 if(small()&&!document.body.classList.contains('sheet'))return;
 const pb=$('#pbody'),e=E(),same=pb.dataset.t==tab+(tab=='edit'?sel+multi.join()+cur:''),sc=$('#panel').scrollTop;let h='';
 if(tab=='layout'){
  h+=sec('Seluruh carousel',`<button class="alt" data-act="restyle">${ic('palette')}Ganti template</button>`);
  h+=sec('Susunan slide '+(cur+1),seg('mode',[['ganti','Ganti slide ini'],['baru','Tambah slide baru']],mode)+`<p class="n">Teks dan foto ikut pindah ke susunan yang dipilih.</p>`);
  const gs=[...new Set(LAY.map(l=>l.g))];h+=`<div class="chips">${['Semua',...gs].map(g=>`<button data-lcat="${g}" class="${layCat==g?'on':''}">${g}</button>`).join('')}</div>`;
  gs.filter(g=>layCat=='Semua'||g==layCat).forEach(g=>h+=sec(layCat=='Semua'?g:'',`<div class="g3">${LAY.filter(l=>l.g==g).map(l=>`<button data-lay="${l.id}" class="${S().lay==l.id&&mode=='ganti'?'on':''}"><canvas></canvas>${l.name}</button>`).join('')}</div>`));}
 if(tab=='edit'){
  if(multi.length)h+=sec(multi.length+' elemen dipilih',`<p class="n">Ratakan satu sama lain</p><div class="seg">${[['l','al','Rata kiri'],['cx','ac','Rata tengah mendatar'],['r','ar','Rata kanan'],['t','vt','Rata atas'],['cy','vm','Rata tengah tegak'],['b','vb','Rata bawah']].map(a=>`<button data-al="${a[0]}" aria-label="${a[2]}" title="${a[2]}">${ic(a[1])}</button>`).join('')}</div><div class="row"><button class="alt" data-al="dv">${ic('dv')}Jarak tegak</button><button class="alt" data-al="dh">${ic('dh')}Jarak datar</button></div>`);
  else if(!e){const L=S().els.filter(x=>x.t=='text'&&!x.deco),I_=S().els.filter(x=>x.t=='img');
   h+=sec('Isi slide '+(cur+1),L.map(x=>`<label><p class="n">${slotName(x)}</p><textarea rows="${Math.min(6,Math.max(1,x.text.split('\n').length+(x.text.length>40)))}" id="x-${x.id}" data-text="${x.id}" placeholder="${esc(x.ph?x.text:'Kosong')}">${x.ph?'':esc(x.text)}</textarea></label>`).join('')+I_.map(x=>`<div class="im"><canvas width="104" height="104" data-pic="${x.id}"></canvas><span>${slotName(x)}</span><button class="alt" data-fill="${x.id}">${x.m?'Ganti':'Pilih'}</button></div>`).join('')+(L.length||I_.length?'':'<p class="n">Slide ini kosong. Tambah teks atau foto dari baris alat, atau pilih susunan di tab Susunan.</p>')+`<p class="n">**tebal** untuk huruf tebal, *kata* untuk warna aksen, awali baris dengan - untuk daftar.</p>`)+(S().els.length?sec('Lapisan',`<div class="ly">${[...S().els].reverse().map(x=>`<div><button data-pick="${x.id}">${ic({text:'text',img:'photo',box:'box',circle:'circle',line:'line',arrow:'arrow',shape:'star',cal:'cal'}[x.t])}<span>${esc(x.t=='text'?plain(x.text).slice(0,40)||'Teks':{img:slotName(x),box:'Blok',circle:'Lingkaran',line:'Garis',arrow:'Panah',cal:'Kalender',shape:(SHAPES.find(q=>q[0]==x.k)||['','Hiasan'])[1]}[x.t])}</span></button><button class="ic" data-lk="${x.id}" aria-label="${x.lk?'Buka kunci':'Kunci'}">${ic(x.lk?'lock':'open2')}</button></div>`).join('')}</div>`):'')+sec('',ck('s.nob','Sembunyikan identitas di slide ini',S().nob))}
  else if(e.t=='text')h+=sec('Teks',`<textarea rows="3" id="x-${e.id}" data-text="${e.id}" placeholder="${esc(e.ph?e.text:'Tulis di sini')}">${e.ph?'':esc(e.text)}</textarea><div class="row"><button class="alt" data-wrap="**"><b>Tebal</b></button><button class="alt" data-wrap="*" style="color:var(--hot)">Aksen</button><button class="alt" data-wrap="- ">Daftar</button></div>`)
   +sec('Huruf',`<button class="alt fb" data-font="el"><span style="font-family:'${esc(famOf(P,e))}',sans-serif">${esc(famOf(P,e))}</span><small>${e.f=='head'?'Font judul':e.f=='body'?'Font isi':'Khusus'}</small></button>`+sl('Ukuran','fs',14,460,1,e.fs)+seg('b',[[0,'Biasa'],[1,'Tebal']],e.b||0)+seg('al',[['left','al','Rata kiri'],['center','ac','Rata tengah'],['right','ar','Rata kanan']],e.al)+seg('va',[['top','vt','Atas'],['middle','vm','Tengah'],['bottom','vb','Bawah']],e.va)+sl('Jarak baris','lh',.8,2.2,.02,e.lh)+sl('Jarak huruf','ls',-8,30,.5,e.ls||0)+ck('up','Huruf besar semua',e.up)+ck('sdw','Bayangan',e.sdw)+ck('mk','Tandai *kata* dengan stabilo',e.mk))
   +sec('Warna teks',cols('c',e.c))+sec('Latar teks',seg('box',[['','Tidak ada'],['hug','Kotak'],['line','Per baris']],e.box||'')+(e.box?cols('bc',e.bc||'accent')+sl('Lengkung','br',0,90,1,e.br??(e.box=='hug'?18:0)):''))+(e.slot?sec('',`<button class="alt" data-act="same">Samakan ${slotName(e).toLowerCase()} di semua slide</button>`):'')
  else if(e.t=='img'){const m=media.get(e.m),v=m?.kind=='video';
   h+=sec(v?'Video':'Foto',`<div class="row"><button class="alt" data-act="replace">${ic('swap')}${e.m?'Ganti':'Pilih file'}</button>${e.m?`<button class="alt" data-act="crop">${ic('crop')}Atur isi</button>`:''}</div>`+(e.m?sl('Zoom','z',1,4,.01,e.z||1):''))
   +(v?sec('Potong video',sl('Mulai','t0',0,m.dur.toFixed(1),.1,e.t0||0,'s')+sl('Selesai','t1',0,m.dur.toFixed(1),.1,e.t1||m.dur,'s')+ck('mute','Tanpa suara',e.mute)):'')
   +sec('Bentuk',sl('Lengkung','r',0,200,1,Math.min(e.r||0,200))+`<div class="row"><button class="alt" data-shape="full">Penuh satu slide</button><button class="alt" data-shape="round">Bulat</button></div>`+ck('fit','Tampilkan utuh tanpa dipotong',e.fit)+ck('span','Sambung ke slide berikutnya',e.span))
   +(e.m?sec('Tampilan',sl('Gelap bawah','sh',0,1,.01,e.sh||0,'%')+sl('Terang','br',.3,1.8,.01,e.br??1,'%')+sl('Kontras','ct',.5,1.8,.01,e.ct||1,'%')+sl('Buram','bl',0,40,1,e.bl||0)+sl('Bayangan','sw',0,.8,.01,e.sw||0,'%')+ck('bw','Hitam putih',e.bw)+ck('fx','Balik kiri kanan',e.fx)):'')}
  else if(e.t=='line'||e.t=='arrow')h+=sec(e.t=='line'?'Garis':'Panah',sl('Tebal','th',2,60,1,e.th||8)+ck('dash','Putus-putus',e.dash)+ck('cv','Melengkung',e.cv))+sec('Warna',cols('c',e.c))
  else if(e.t=='shape')h+=sec('Hiasan',`<div class="shp">${SHAPES.map(a=>`<button data-shk="${a[0]}" class="${e.k==a[0]?'on':''}" aria-label="${a[1]}" title="${a[1]}"><canvas data-shp="${a[0]}" width="96" height="96"></canvas></button>`).join('')}</div>`+ck('fx','Balik kiri kanan',e.fx)+sl('Bayangan','sw',0,.8,.01,e.sw||0,'%'))+sec('Warna',cols('c',e.c));
  else if(e.t=='cal')h+=sec('Kalender',`<label><p class="n">Bulan</p><input type="month" id="cal-ym" data-cal="ym" value="${esc(e.ym||'')}"></label><label><p class="n">Tanggal yang ditandai</p><input type="text" id="cal-mk" data-cal="mk" value="${esc(e.mk||'')}" placeholder="5, 12, 20" maxlength="90"></label>`)+sec('Warna tanda',cols('c',e.c));
  else h+=sec(e.t=='box'?'Blok':'Lingkaran',(e.t=='box'?sl('Lengkung','r',0,300,1,Math.min(300,e.r||0)):'')+sl('Garis tepi','ol',0,40,1,e.ol||0)+sl('Bayangan','sw',0,.8,.01,e.sw||0,'%'))+sec('Warna',cols('c',e.c));
  if(e)h+=sec('Posisi',`<div class="seg">${[['l','al','Rata kiri slide'],['cx','ac','Tengah mendatar'],['r','ar','Rata kanan slide'],['t','vt','Rata atas slide'],['cy','vm','Tengah tegak'],['b','vb','Rata bawah slide']].map(a=>`<button data-pos="${a[0]}" aria-label="${a[2]}" title="${a[2]}">${ic(a[1])}</button>`).join('')}</div>`+sl('Transparansi','op',.05,1,.01,e.op??1,'%')+sl('Putar','rot',-180,180,1,e.rot||0,'°'))}
 if(tab=='gaya'){const pal=scopeAll?P.theme:{...P.theme,...S().th},g=scopeAll||S().grad===undefined?P.grad:S().grad;
  const thBtn=(t,i)=>`<button data-theme-i="${i}" class="${t.name==pal.name?'on':''}" title="${t.name}" aria-label="Tema ${t.name}" style="background:${t.bg};color:${t.text};font-family:'${esc(P.fonts[0])}',sans-serif">${i<2?`<b>${t.name}</b>`:'Aa'}<span><em style="background:${t.b1}"></em><em style="background:${t.b2}"></em><em style="background:${t.accent}"></em></span></button>`;
  h+=sec('Tema warna',seg('scope',[[1,'Semua slide'],[0,'Slide ini saja']],scopeAll?1:0)+`<div class="th two">${THEMES.slice(0,2).map(thBtn).join('')}</div><p class="n">Warna lain</p><div class="th">${THEMES.slice(2).map((t,i)=>thBtn(t,i+2)).join('')}</div>`)
  +sec('Font',`<button class="alt fb" data-font="0"><span style="font:700 17px '${esc(P.fonts[0])}',sans-serif">${esc(P.fonts[0])}</span><small>Judul</small></button><button class="alt fb" data-font="1"><span style="font-family:'${esc(P.fonts[1])}',sans-serif">${esc(P.fonts[1])}</span><small>Isi</small></button>${[...new Set(PAIRS.map(f=>f[2]||'Pilihan utama'))].map(g=>`<p class="n" style="margin:12px 0 6px">${g}</p><div class="chips">${PAIRS.map((f,i)=>(f[2]||'Pilihan utama')!=g?'':`<button data-pair="${i}" class="${f[0]==P.fonts[0]&&f[1]==P.fonts[1]?'on':''}">${f[0]==f[1]?f[0]:f[0]+' + '+f[1]}</button>`).join('')}</div>`).join('')}`)
  +sec('Latar gradasi',`<div class="gr"><button data-grad="" class="${g?'':'on'}" aria-label="Tanpa gradasi" title="Tanpa gradasi">${ic('x')}</button>${GRADS.map((a,i)=>`<button data-grad="${i}" class="${g&&g.join()==a.join()?'on':''}" aria-label="Gradasi ${i+1}" style="background:${a[0]=='r'?'radial-gradient(circle at 50% 10%':'linear-gradient('+a[0]+'deg'},${a.slice(1).join()})"></button>`).join('')}</div><p class="n">Warna teks menyesuaikan terang gelapnya latar.</p>`)
  +sec('Tekstur dan tepi',`<div class="chips">${PATS.map(a=>`<button data-set="p.pat" data-v="${a[0]}" class="${(P.pat||'')==a[0]?'on':''}">${a[1]}</button>`).join('')}</div>`+sl('Bintik film','p.grain',0,1,.01,P.grain||0,'%'))
  +sec('Atur warna sendiri',`<div class="cl">${[['bg','Latar'],['text','Teks'],['soft','Teks lembut'],['accent','Aksen'],['b1','Blok 1'],['b2','Blok 2'],['card','Kartu']].map(([a,l])=>`<label><b style="background:${pal[a]}"></b>${l}<input type="color" data-tc="${a}" value="${pal[a]}" aria-label="${l}"></label>`).join('')}</div>`)}
 if(tab=='atur')h+=sec('Ukuran',seg('size',SIZES.map(s=>[s[0],`<span class="uk">${s[0]}<small>${UKUR[s[0]]?.[0]||''}</small></span>`]),P.size[0])+`<p class="n">${UKUR[P.size[0]]?.[1]||''} ${P.size[1]} × ${P.size[2]} piksel.</p>`+ck('safe','Garis batas potongan 3:4 di grid profil',safeOn))
  +sec('Identitas',ck('b.show','Tampilkan di semua slide',P.brand.show)+`<label><p class="n">Nama akun</p><input type="text" id="b-handle" data-b="handle" value="${esc(P.brand.handle)}" maxlength="40"></label><label><p class="n">Logo teks</p><input type="text" id="b-logo" data-b="logo" value="${esc(P.brand.logo)}" maxlength="24"></label><div class="row"><button class="alt" data-act="logo">${ic('photo')}${P.brand.img?'Ganti logo':'Logo gambar'}</button>${P.brand.img?'<button class="alt" data-act="nologo">Hapus logo</button>':''}</div>`+ck('b.num','Nomor halaman',P.brand.num)+ck('b.swipe','Panah geser',P.brand.swipe)+ck('b.bar','Garis kemajuan di tepi atas',P.brand.bar)+ck('b.dash','Nama di atas, garis halaman di bawah',P.brand.dash))
  +sec('Tampilan aplikasi',seg('ui',[['dark','Gelap'],['light','Terang']],UI))+sec('Brand',`<p class="n">Nama akun, logo, font, dan warna yang bisa dipakai lagi. Buat satu untuk tiap akun.</p>${kitChips()}<button class="alt" data-act="mu-baru">${ic('plus')}Buat brand baru</button><button class="alt" data-act="kit">${ic('save')}${KITS.some(k=>k.name==kitNama())?'Simpan perubahan brand':'Simpan carousel ini jadi brand'}</button>`)+sec('Template sendiri',`<button class="alt" data-act="astpl">${ic('layout')}Simpan carousel ini jadi template</button>`)+(BK.can?sec('Cadangan otomatis',BK.dir?`<div class="im">${ic(BK.on?'check':'folder')}<span><strong>${esc(BK.dir.name)}</strong><br><small style="color:var(--soft)">${BK.on?'Aktif, disimpan tiap ada perubahan':'Butuh izin lagi setelah browser ditutup'}</small></span></div><div class="row">${BK.on?'':'<button class="go" style="margin:0;height:44px;flex:1" data-act="bkgo">Lanjutkan</button>'}<button class="alt" data-act="bkpick">Ganti folder</button><button class="alt" data-act="bkoff">Matikan</button></div>`:`<p class="n">Pilih satu folder di laptop. Semua carousel, tulisan, foto, dan video disalin ke situ otomatis. Kalau data browser hilang, pilih folder yang sama untuk memulihkannya.</p><button class="alt" data-act="bkpick">${ic('folder')}Pilih folder</button>`):'')+sec('Bantuan',`<div class="row"><button class="alt" data-act="guide">${ic('help')}Buka panduan</button>${window.claude?'':`<button class="alt" data-act="cekver">${ic('down')}Cek versi</button>`}</div>${VER?`<p class="n">Versi ${VER}</p>`:''}`)+sec('File proyek',`<div class="row"><button class="alt" data-act="pfile">${ic('save')}Carousel ini</button><button class="alt" data-act="pall">${ic('folder')}Cadangkan semua</button></div><button class="alt" data-act="popen">${ic('open')}Buka file atau cadangan</button><p class="n">Semua tersimpan di perangkat ini. Cadangan berisi semua carousel, tulisan, template, dan brand kit. Foto, video, dan font unggahan ikut di dalam file.</p>`)+sec('','<claude-share></claude-share>');
 pb.innerHTML=h;pb.dataset.t=tab+(tab=='edit'?sel+multi.join()+cur:'');$('#panel').scrollTop=same?sc:0;miniatures()}
const shpThumb=el=>el.querySelectorAll('[data-shp]').forEach(c=>{const x=c.getContext('2d'),k=c.dataset.shp,q={bubble:[8,18,80,62],ticket:[20,8,56,80],tape:[8,34,80,28],scribble:[8,30,80,36],wave:[8,34,80,28],bookmark:[26,12,44,72]}[k]||[12,12,72,72];x._s=1;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,96,96);const f=k=='halftone'||k=='dots'||k=='speed'?6:1;x.scale(1/f,1/f);const[a,b,w,h]=q.map(v=>v*f);drawShape(x,{bg:'#000'},{k,x:a,y:b,w,h,c:getComputedStyle(c).color.startsWith('rgb(2')?'#f4f4f5':'#18181a'});x.setTransform(1,0,0,1,0,0)});
function miniatures(){
 const pb=$('#pbody');if(!P)return;shpThumb(pb);
 if(tab=='layout'){pb.querySelectorAll('[data-lay]').forEach(b=>{const s={els:build(P,b.dataset.lay,{},0)},q={...P,brand:{show:0},slides:[s]};thumb(b.firstChild,q,0,190)})}
 pb.querySelectorAll('[data-pic]').forEach(c=>{const e=S().els.find(x=>x.id==c.dataset.pic);if(!e)return;const x=c.getContext('2d');x._s=1;x.clearRect(0,0,104,104);drawImg(x,P,palette(P,S()),{...e,x:0,y:0,w:104,h:104,r:0,sh:0,sw:0,bl:0},{edit:1})})}
// ---- ubah nilai ----
function setVal(key,v){
 if(key=='mode'){mode=v;return panel()}
 if(key=='scope'){scopeAll=v==1;return panel()}
 if(key=='ui'){UI=v;keep('geserTampilan',v);applyUI();return panel()}
 if(key=='size'){setSize(v);return}
 if(key.startsWith('p.')){P[key.slice(2)]=v;return}
 const e=E();if(!e)return;
 if(key=='b')v=+v;e[key]=v;
 if(key=='t0'||key=='t1'){const m=media.get(e.m);v=+v;if(key=='t0'&&v>=(e.t1||m.dur)-.3)e.t0=Math.max(0,(e.t1||m.dur)-.3);if(key=='t1'&&v<=(e.t0||0)+.3)e.t1=(e.t0||0)+.3;if(m.src.fastSeek||1)m.src.currentTime=key=='t0'?e.t0:Math.max(0,e.t1-.05)}}
function setSize(n){const s=SIZES.find(s=>s[0]==n),oh=P.size[2],nh=s[2],q=nh/oh;P.slides.forEach(sl=>sl.els.forEach(e=>{
  if(e.h>=oh-2){e.y=e.y*q;e.h=nh;return}
  const sq=e.t=='img'&&e.r>=900||e.t=='circle'||e.t=='shape'||e.t=='line'||e.t=='arrow'||(e.t=='box'&&e.h<12),cy=(e.y+e.h/2)*q;if(!sq)e.h*=q;e.y=cy-e.h/2}));P.size=[...s];fit();commit()}
const newEl=(o,ph)=>{const e={id:uid(),rot:0,...o};if(ph)e.ph=1;S().els.push(e);sel=e.id;crop=false;commit();return e};
function dupEl(e=E()){if(!e)return;newEl({...JSON.parse(JSON.stringify(e)),slot:undefined,deco:undefined,g:undefined,x:e.x+36,y:e.y+36,ph:undefined})}
function select(id){if(sel==id&&!multi.length)return;multi=[];sel=id;crop=false;if(sel&&!small()&&tab!='edit')tab='edit';refresh()}
const ebox=e=>{const a=(e.rot||0)*Math.PI/180,c=Math.abs(Math.cos(a)),n=Math.abs(Math.sin(a)),w=e.w*c+e.h*n,h=e.w*n+e.h*c;return{x:e.x+e.w/2-w/2,y:e.y+e.h/2-h/2,w,h}};
const bbox=a=>{const b=a.map(ebox),x=Math.min(...b.map(q=>q.x)),y=Math.min(...b.map(q=>q.y));return{x,y,w:Math.max(...b.map(q=>q.x+q.w))-x,h:Math.max(...b.map(q=>q.y+q.h))-y}};
const mates=e=>e.g?S().els.filter(x=>x.g==e.g).map(x=>x.id):[e.id];
function pick(ids){ids=[...new Set(ids)];if(ids.length<2){many=many&&ids.length>0;return select(ids[0]||null)}sel=null;multi=ids;crop=false;if(!small()&&tab!='edit')tab='edit';refresh()}
// kartu bawaan layout membawa isinya saat digeser
const carry=b=>[b,...(b.deco&&(b.t=='box'||b.t=='shape'&&/bubble|ticket/.test(b.k))&&b.h>20&&b.w<P.size[1]?S().els.filter(e=>{const x=e.x+e.w/2,y=e.y+e.h/2;return e!=b&&!e.lk&&!cover(e)&&S().els.indexOf(e)>S().els.indexOf(b)&&e.w<=b.w+2&&e.h<=b.h+2&&x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h}):[])];
function dupMany(src=ME()){const m={},c=src.map(e=>{const q={...JSON.parse(JSON.stringify(e)),id:uid(),x:e.x+36,y:e.y+36};delete q.slot;delete q.deco;delete q.ph;if(q.g)q.g=m[q.g]||=uid();return q});S().els.push(...c);sel=null;multi=c.map(e=>e.id);commit()}
function align(how){const a=ME(),B_=bbox(a),un=[];a.forEach(e=>{if(e.g&&how!='x'){let u=un.find(u=>u.g==e.g);if(!u)un.push(u={g:e.g,els:[]});u.els.push(e)}else un.push({els:[e]})});
 const mv=(u,dx,dy)=>u.els.forEach(e=>{e.x+=dx;e.y+=dy}),U=un.length>1?un:a.map(e=>({els:[e]}));U.forEach(u=>u.b=bbox(u.els));
 const f={l:u=>[B_.x-u.b.x,0],cx:u=>[B_.x+B_.w/2-u.b.x-u.b.w/2,0],r:u=>[B_.x+B_.w-u.b.x-u.b.w,0],t:u=>[0,B_.y-u.b.y],cy:u=>[0,B_.y+B_.h/2-u.b.y-u.b.h/2],b:u=>[0,B_.y+B_.h-u.b.y-u.b.h]}[how];
 if(f)U.forEach(u=>mv(u,...f(u)));else{const v=how=='dv',p=v?'y':'x',l=v?'h':'w';if(U.length<3)return toast('Pilih minimal tiga elemen untuk meratakan jarak.');U.sort((q,w)=>q.b[p]-w.b[p]);const gap=(B_[l]-U.reduce((n,u)=>n+u.b[l],0))/(U.length-1);let at=B_[p];U.forEach(u=>{const d=at-u.b[p];mv(u,v?0:d,v?d:0);at+=u.b[l]+gap})}
 commit()}
function goSlide(i){endEdit();stop();cur=Math.max(0,Math.min(P.slides.length-1,i));sel=null;crop=false;refresh()}

// ---- kanvas: sentuh, seret, ubah ukuran ----
const pts=new Map();let g=null,lastTap={t:0};
const local=ev=>{const r=$('#page').getBoundingClientRect();return[(ev.clientX-r.left)/k,(ev.clientY-r.top)/k]};
const rotp=(x,y,a)=>{a*=Math.PI/180;return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]};
const inside=(e,x,y,pad=0)=>{const[u,v]=rotp(x-e.x-e.w/2,y-e.y-e.h/2,-(e.rot||0));return Math.abs(u)<=e.w/2+pad&&Math.abs(v)<=Math.max(e.h/2,24/k*.5)+pad};
function textHit(e,x,y){ // hanya area hurufnya, supaya kotak kosong tidak menghalangi
 if(e.t!='text')return true;const L=layout(P,e),top=e.va=='middle'?e.y+(e.h-L.h)/2:e.va=='bottom'?e.y+e.h-L.h:e.y,[u,v]=rotp(x-e.x-e.w/2,y-e.y-e.h/2,-(e.rot||0));return v+e.y+e.h/2>top-20&&v+e.y+e.h/2<top+L.h+20}
const hit=(x,y)=>{const a=[...S().els].reverse();return a.find(e=>!e.lk&&inside(e,x,y)&&textHit(e,x,y))};
const cover=e=>e.t=='img'&&e.w>=P.size[1]-2&&e.h>=P.size[2]-2;
function snap(e,mine=[e]){
 const[,W,H]=P.size,th=7/k,os=S().els.filter(o=>!mine.includes(o)&&!cover(o));let gx=null,gy=null;
 const run=(pos,len,full,a,b)=>{const c=[0,M,full/2,full-M,full,...os.flatMap(o=>[o[a],o[a]+o[b]/2,o[a]+o[b]])];let best=th,d=0,at=null;for(const q of[0,len/2,len])for(const t of c){const v=t-(pos+q);if(Math.abs(v)<best){best=Math.abs(v);d=v;at=t}}return[d,at]};
 if(!e.rot){const[a,x]=run(e.x,e.w,W,'x','w'),[b,y]=run(e.y,e.h,H,'y','h');e.x+=a;e.y+=b;gx=x;gy=y}
 $('#gx').hidden=gx==null;$('#gy').hidden=gy==null;$('#gx').style.left=gx*k+'px';$('#gy').style.top=gy*k+'px'}
$('#stage').addEventListener('pointerdown',ev=>{
 if(ev.target.closest('#play,#ed'))return;if(edit){endEdit();return}
 if(document.activeElement&&document.activeElement!=document.body)document.activeElement.blur();
 if(ev.target.closest('#zoom'))return;ev.preventDefault();$('#stage').setPointerCapture(ev.pointerId);pts.set(ev.pointerId,[ev.clientX,ev.clientY]);const e=E(),[x,y]=local(ev);
 if(ev.button==1||hand){g={m:'hand',cx:ev.clientX,cy:ev.clientY,ox,oy};return}
 if(pts.size==2&&(!e||e.lk)&&(!g||g.m!='mmove'&&g.m!='msize')){const[a,b]=[...pts.values()];$('#mq').hidden=true;g={m:'zp',d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:Z,px:(a[0]+b[0])/2,py:(a[1]+b[1])/2,ox,oy};return}
 if(pts.size==2&&e&&!e.lk){const[a,b]=[...pts.values()];g={m:'pinch',d:Math.hypot(a[0]-b[0],a[1]-b[1]),a:Math.atan2(b[1]-a[1],b[0]-a[0]),o:{...e},moved:1};return}
 const h=ev.target.dataset.h;
 if(h&&multi.length){const a=ME();g={m:'msize',h,x,y,b:bbox(a),set:a.map(e=>[e,{...e}]),moved:0};return}
 if(h&&e){g={m:h=='rot'?'rot':'size',h,x,y,o:{...e},moved:0};return}
 if(crop){if(e&&inside(e,x,y)){g={m:'pan',x,y,o:{...e},moved:0};return}crop=false;refresh();return}
 const t=e&&!e.lk&&inside(e,x,y)&&!cover(e)&&(e.t!='text'||textHit(e,x,y))?e:hit(x,y);
 g={m:'tap',x,y,cx:ev.clientX,cy:ev.clientY,hit:t&&t.id,o:t&&{...t},was:sel,add:ev.shiftKey||ev.ctrlKey||ev.metaKey||many,touch:ev.pointerType=='touch'}});
$('#stage').addEventListener('pointermove',ev=>{
 if(!g||!pts.has(ev.pointerId))return;pts.set(ev.pointerId,[ev.clientX,ev.clientY]);const[x,y]=local(ev);
 if(g.m=='tap'){if(Math.hypot(ev.clientX-g.cx,ev.clientY-g.cy)<(g.touch?8:4))return;
  const t=g.hit&&S().els.find(e=>e.id==g.hit),grab=a=>{g.m='mmove';g.set=a.map(e=>[e,{...e}]);g.b=bbox(a)},ib=multi.length&&bbox(ME());
  if(multi.length&&(t&&multi.includes(t.id)||ib&&x>ib.x&&x<ib.x+ib.w&&y>ib.y&&y<ib.y+ib.h&&!g.add))grab(ME());
  else if(t&&!cover(t)&&!g.add&&t.g&&E()?.g!=t.g){sel=null;multi=mates(t);norm();tools();grab(ME())}
  else if(t&&!cover(t)&&!g.add&&!t.g&&!ev.altKey&&carry(t).length>1){sel=t.id;multi=[];tools();grab(carry(t))}
  else if(!t||cover(t)&&(g.was!=t.id||!t.m)||g.add&&!g.touch){if(Z>1.01&&g.touch)Object.assign(g,{m:'hand',ox,oy});else g.m=g.touch?'swipe':'mq'}
  if(g.m!='tap'){}else{if(sel!=t.id){sel=t.id;multi=[];tools()}g.m=cover(t)?'pan':'move'}}
 if(g.m=='hand'){setZoom(Z,g.ox+ev.clientX-g.cx,g.oy+ev.clientY-g.cy);return}
 if(g.m=='zp'){if(pts.size<2)return;const[a,b]=[...pts.values()],z=clampZ(g.z*Math.hypot(a[0]-b[0],a[1]-b[1])/g.d),r=$('#stage').getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2+OFF(),q=z/g.z;setZoom(z,(a[0]+b[0])/2-cx-(g.px-cx-g.ox)*q,(a[1]+b[1])/2-cy-(g.py-cy-g.oy)*q);return}
 if(g.m=='mq'){const l=Math.min(x,g.x),t=Math.min(y,g.y);g.r={x:l,y:t,w:Math.abs(x-g.x),h:Math.abs(y-g.y)};const q=$('#mq');q.hidden=false;q.style.cssText=`left:${l*k}px;top:${t*k}px;width:${g.r.w*k}px;height:${g.r.h*k}px`;return}
 if(g.m=='mmove'){g.moved=1;let dx=x-g.x,dy=y-g.y;if(ev.shiftKey){Math.abs(dx)>Math.abs(dy)?dy=0:dx=0}const v={x:g.b.x+dx,y:g.b.y+dy,w:g.b.w,h:g.b.h};if(!ev.altKey)snap(v,g.set.map(a=>a[0]));dx=v.x-g.b.x;dy=v.y-g.b.y;g.set.forEach(([e,o])=>{e.x=o.x+dx;e.y=o.y+dy});paint();return}
 if(g.m=='msize'){g.moved=1;const b=g.b,L=g.h.includes('w'),T_=g.h.includes('n'),ax=L?b.x+b.w:b.x,ay=T_?b.y+b.h:b.y,q=Math.max(.1,Math.max((L?ax-x:x-ax)/b.w,(T_?ay-y:y-ay)/b.h));g.set.forEach(([e,o])=>{e.w=o.w*q;e.h=o.h*q;e.x=ax+(o.x-ax)*q;e.y=ay+(o.y-ay)*q;if(o.fs)e.fs=o.fs*q;if(o.th)e.th=Math.max(1,o.th*q);if(o.r&&o.r<900)e.r=o.r*q});paint();return}
 const e=E();if(g.m=='swipe'){return}if(!e)return;g.moved=1;
 if(g.m=='move'){e.x=g.o.x+x-g.x;e.y=g.o.y+y-g.y;if(ev.shiftKey){Math.abs(x-g.x)>Math.abs(y-g.y)?e.y=g.o.y:e.x=g.o.x}if(!ev.altKey)snap(e)}
 if(g.m=='pan')panImg(e,g.o,x-g.x,y-g.y);
 if(g.m=='rot'){const cx=e.x+e.w/2,cy=e.y+e.h/2,a0=Math.atan2(g.y-cy,g.x-cx),a=Math.atan2(y-cy,x-cx);let r=(g.o.rot||0)+(a-a0)*180/Math.PI;r=((r+540)%360)-180;for(const t of[-180,-90,0,90,180])if(Math.abs(r-t)<4)r=t;e.rot=Math.round(r)}
 if(g.m=='size')resize(e,g,x,y);
 if(g.m=='pinch'&&pts.size==2){const[a,b]=[...pts.values()],q=Math.hypot(a[0]-b[0],a[1]-b[1])/g.d,o=g.o;
  if(crop||cover(o))e.z=Math.max(1,Math.min(5,(o.z||1)*q));else{const cx=o.x+o.w/2,cy=o.y+o.h/2;e.w=Math.max(30,o.w*q);e.h=Math.max(20,o.h*q);e.x=cx-e.w/2;e.y=cy-e.h/2;if(o.fs)e.fs=Math.max(12,o.fs*q);let r=(o.rot||0)+(Math.atan2(b[1]-a[1],b[0]-a[0])-g.a)*180/Math.PI;r=((r+540)%360)-180;e.rot=Math.abs(r)<6?0:Math.round(r)}}
 paint()});
function panImg(e,o,dx,dy){const m=media.get(e.m);if(!m)return;const q=(e.fit?Math.min:Math.max)(e.w/m.w,e.h/m.h)*(e.z||1),[u,v]=rotp(dx,dy,-(e.rot||0)),X=Math.abs(m.w*q-e.w)/2,Y=Math.abs(m.h*q-e.h)/2,c=v=>Math.max(-1,Math.min(1,v));e.px=X>1?c((o.px||0)+u/X):0;e.py=Y>1?c((o.py||0)+v/Y):0}
function resize(e,g,x,y){
 const o=g.o,h=g.h,[dx,dy]=rotp(x-g.x,y-g.y,-(o.rot||0));let w=o.w,H=o.h,ax=0,ay=0;
 if(h.includes('e')){w=o.w+dx;ax=-1}if(h.includes('w')){w=o.w-dx;ax=1}if(h.includes('s')){H=o.h+dy;ay=-1}if(h.includes('n')){H=o.h-dy;ay=1}
 if(h.length==2&&!(e.t=='box'&&!e.r&&false)){const q=Math.max(.05,Math.abs(w/o.w-1)>Math.abs(H/o.h-1)?w/o.w:H/o.h);w=o.w*q;H=o.h*q;if(o.fs)e.fs=Math.max(10,o.fs*q)}
 w=Math.max(24,w);H=Math.max(e.t=='text'?20:4,H);
 const cx=o.x+o.w/2,cy=o.y+o.h/2,[sx,sy]=rotp(-ax*(w-o.w)/2,-ay*(H-o.h)/2,o.rot||0);e.w=w;e.h=H;e.x=cx+sx-w/2;e.y=cy+sy-H/2}
const up=ev=>{
 if(!pts.has(ev.pointerId))return;pts.delete(ev.pointerId);$('#gx').hidden=$('#gy').hidden=true;if(!g)return;const G=g;
 if(G.m=='pinch'){if(pts.size==0){g=null;commit()}return}
 if(G.m=='zp'){if(!pts.size)g=null;return}
 if(pts.size)return;g=null;$('#mq').hidden=true;if(G.m=='hand')return;
 if(G.m=='mq'){const q=G.r;if(!q)return;const h=S().els.filter(e=>{const b=ebox(e);return!e.lk&&!cover(e)&&b.x<q.x+q.w&&b.x+b.w>q.x&&b.y<q.y+q.h&&b.y+b.h>q.y}).flatMap(mates);return pick(G.add?[...multi,...(sel?[sel]:[]),...h]:h)}
 if(G.m=='swipe'){const d=ev.clientX-G.cx;if(Math.abs(d)>50)goSlide(cur+(d<0?1:-1));return}
 if(G.m=='tap'){if(ev.type=='pointercancel')return;if(G.add){const t=S().els.find(e=>e.id==G.hit);if(!t||cover(t))return;const now=multi.length?multi:sel?[sel]:[],m=mates(t);return pick(now.includes(t.id)?now.filter(i=>!m.includes(i)):[...now,...m])}const now=Date.now(),dbl=G.hit&&lastTap.id==G.hit&&now-lastTap.t<420;lastTap={id:G.hit,t:now};
  if(dbl){select(G.hit);const e=E();if(e.t=='text')startEdit(e);else if(e.t=='img'){if(e.m){crop=true;refresh()}else pickFor(e.id)}lastTap={t:0}}
  else{const e=S().els.find(e=>e.id==G.hit);if(e&&e.t=='img'&&!e.m&&G.was==e.id&&sel==e.id)pickFor(e.id);else if(e&&e.g&&E()?.g!=e.g)pick(mates(e));else select(G.hit||null)}return}
 if(G.moved)commit()};
$('#stage').addEventListener('pointerup',up);$('#stage').addEventListener('pointercancel',up);
$('#stage').addEventListener('wheel',ev=>{const e=E();if(ev.ctrlKey||ev.metaKey){ev.preventDefault();return zoomBy(Math.exp(-ev.deltaY/(Math.abs(ev.deltaY)<40?120:500)),ev.clientX,ev.clientY)}if(Z>1.001&&!crop){ev.preventDefault();return setZoom(Z,ox-(ev.shiftKey?ev.deltaY:ev.deltaX),oy-(ev.shiftKey?0:ev.deltaY))}if(e&&e.t=='img'&&e.m&&(crop||cover(e))){ev.preventDefault();e.z=Math.max(1,Math.min(5,(e.z||1)*Math.exp(-ev.deltaY/500)));paint();clearTimeout(window._wz);window._wz=setTimeout(()=>commit(),300)}},{passive:false});

// ---- tulis langsung di kanvas ----
function startEdit(e){
 endEdit();stop();const t=document.createElement('textarea');t.id='ed';t.setAttribute('aria-label','Tulis teks');t.value=e.ph?'':e.text;t.placeholder=e.ph?e.text:'Tulis di sini';edit={id:e.id,t,ph:e.ph,old:e.text};$('#ov').append(t);document.body.classList.add('typing');
 t.oninput=()=>{const x=E();if(!x)return;x.text=t.value;delete x.ph;placeEd()};t.onblur=()=>setTimeout(()=>edit&&edit.t==t&&endEdit(),0);t.onkeydown=v=>{v.stopPropagation();if(v.key=='Escape')endEdit()};
 placeEd();paint();t.focus();if(!e.ph)t.select()}
function placeEd(){if(!edit)return;const e=E(),t=edit.t;if(!e)return;const L=layout(P,{...e,text:e.text||'A'}),fs=L.fs*k,pal=palette(P,S()),pad=e.va=='middle'?Math.max(0,(e.h-L.h)/2):e.va=='bottom'?Math.max(0,e.h-L.h):0;
 t.style.cssText=`left:${e.x*k}px;top:${e.y*k}px;width:${e.w*k}px;height:${Math.max(e.h,L.h)*k}px;padding-top:${pad*k}px;font:${wt(famOf(P,e),e.b)} ${fs}px/${e.lh} "${famOf(P,e)}","Noto Sans JP",sans-serif;letter-spacing:${L.ls*k}px;text-align:${e.al};transform:rotate(${e.rot||0}deg);color:${e.box?pal.text:col(pal,e.c)};${e.up?'text-transform:uppercase;':''}caret-color:var(--hot);background:${lum(pal.bg)>.36||pal.grad?'#ffffff14':'#00000014'}`}
function endEdit(quiet){if(!edit)return;const{t,id,ph,old}=edit;edit=null;t.remove();document.body.classList.remove('typing');const e=S().els.find(x=>x.id==id);if(e&&!e.text.trim()){if(ph){e.text=old;e.ph=1}else if(!e.slot)S().els=S().els.filter(x=>x!=e)}if(!quiet)commit()}

// ---- foto dan video ----
function pickFor(id){pickCb=async fs=>{const m=await addMedia(fs[0]),e=S().els.find(x=>x.id==id);if(e){Object.assign(e,{m:m.id,z:1,px:0,py:0});delete e.t0;delete e.t1;sel=id;commit()}if(fs.length>1)await spread(fs.slice(1))};$('#fmedia').multiple=true;$('#fmedia').click()}
async function spread(fs){ // isi tempat foto kosong berurutan, sisanya jadi slide baru
 const bad=[];for(const f of fs){let m;try{m=await addMedia(f)}catch(e){bad.push(badFile(f,e));continue}
  let s,e;for(const q of P.slides.slice(cur).concat(P.slides.slice(0,cur))){e=q.els.find(x=>x.t=='img'&&!x.m);if(e){s=q;break}}
  if(e)e.m=m.id;else if(P.slides.length<20){const q=newSlide(P,'f1',{img1:{m:m.id}});let at=P.slides.length;if(/^e/.test(P.slides[at-1].lay))at--;P.slides.splice(at,0,q)}}
 commit();if(bad.length)setTimeout(()=>toast(bad.length>1?bad.length+' file dilewati. '+bad[0]:bad[0]),50)}
function placeFree(m){const[,W,H]=P.size,q=Math.min(W*.7/m.w,H*.6/m.h),w=m.w*q,h=m.h*q;newEl(I(undefined,(W-w)/2,(H-h)/2,w,h,{m:m.id}))}
async function useFiles(fs){fs=[...fs].filter(f=>!/^(text|audio|application\/(pdf|zip|json))/.test(f.type));if(!fs.length)return;toast('Memuat file');
 try{const e=E(),empty=e&&e.t=='img'&&!e.m?e:S().els.find(x=>x.t=='img'&&!x.m);if(fs.length==1&&!empty)placeFree(await addMedia(fs[0]));else if(fs.length==1){empty.m=(await addMedia(fs[0])).id;sel=empty.id;commit()}else await spread(fs);offToast()}catch(e){toast(badFile(fs[0],e))}}
const offToast=()=>{if(/^(Memuat|Mengubah)/.test($('#toast').textContent))$('#toast').classList.remove('on')};
$('#fmedia').onchange=async ev=>{const fs=[...ev.target.files];ev.target.value='';if(!fs.length)return;const cb=pickCb;pickCb=null;try{if(cb){toast('Memuat file');await cb(fs);offToast()}else await useFiles(fs)}catch(e){toast(badFile(fs[0],e))}};
addEventListener('paste',ev=>{if(/TEXTAREA|INPUT/.test(ev.target.tagName))return;const f=[...ev.clipboardData.files];if(f.length){ev.preventDefault();useFiles(f)}else{const t=ev.clipboardData.getData('text/plain');if(t.trim()){ev.preventDefault();if(ytId(t))ytDlg(t.trim());else if(/\n\s*\n/.test(t))naskah(t);else addText(t.trim())}}});
addEventListener('dragover',ev=>{ev.preventDefault();document.body.classList.add('drop')});addEventListener('dragleave',ev=>{if(!ev.relatedTarget)document.body.classList.remove('drop')});addEventListener('drop',ev=>{ev.preventDefault();document.body.classList.remove('drop');useFiles(ev.dataTransfer.files)});
const addText=t=>{const[,W,H]=P.size;return newEl({t:'text',text:t||'Teks baru',x:M,y:H*.4,w:W-M*2,h:H*.2,fs:64,f:'body',b:0,c:'text',al:'left',va:'top',lh:1.3},!t)};
function stop(){if(playing){playing=false;P&&vidEls().forEach(e=>media.get(e.m).src.pause())}}
function play(){if(playing){stop();paint();return}playing=true;const vs=vidEls();vs.forEach(e=>{const v=media.get(e.m).src;v.muted=!!e.mute;v.currentTime=e.t0||0;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})});
 const loop=()=>{if(!playing)return;vs.forEach(e=>{const m=media.get(e.m),v=m.src;if(v.currentTime>=(e.t1||m.dur)-.03||v.ended){v.currentTime=e.t0||0;v.play().catch(()=>{})}});paintNow();requestAnimationFrame(loop)};loop()}

// ---- video YouTube: diputar di tab lain, direkam jadi file supaya bisa ikut diekspor ----
const ytId=t=>(t.trim().match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:\S*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})\S*$/)||[])[1];
const ytT=t=>{const m=t.match(/[?&](?:t|start)=(?:(\d+)h)?(?:(\d+)m)?(\d+)?s?/);return m?(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0):0};
let REC=null;const canRec=()=>!window.claude&&navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia&&window.MediaRecorder;
function ytDlg(t=''){
 stop();if(!canRec())return dlg('Video dari YouTube',`<p style="margin:0">${NAT?'Di Android, rekaman belum tersedia. Pakai aplikasi versi laptop, lalu pindahkan klipnya ke HP.':window.claude?'Perekaman diblokir di halaman Claude. Pakai aplikasi laptop atau file offline <strong>Bedaunik Carousel Creator.html</strong> di Chrome atau Edge.':'Browser ini tidak bisa merekam tab. Pakai Chrome atau Edge di laptop.'}</p><p class="n">Kalau file videonya sudah ada, langsung masukkan lewat Foto atau video.</p>`);
 dlg('Video dari YouTube',`<input type="text" id="ytl" placeholder="Tempel link YouTube" autocomplete="off" value="${esc(t)}"><p class="n" id="ytm"></p><ol class="st"><li>${DESK?'Buka videonya di jendela baru, lalu jeda.':'Buka videonya, jeda, lalu pilih layar penuh.'}<a class="alt" id="yto" target="_blank" rel="noopener">${ic('rec')}Buka video</a></li><li>${DESK?'Kembali ke sini dan mulai rekam. Jendela videonya otomatis terpilih, lengkap dengan suara.':'Kembali ke sini dan mulai rekam. Pilih tab YouTube dan nyalakan <strong>Bagikan juga audio tab</strong>.'}<button class="go" style="margin:0;height:44px" data-act="yt-rec">Mulai rekam</button></li><li>Putar bagian yang mau diambil, lalu tekan <strong>${DESK?'Berhenti':'Berhenti berbagi'}</strong>${DESK?' di sini':''}. Klipnya langsung masuk ke slide dan bisa dipotong lagi.</li></ol><p class="n">Paling lama 2 menit. Pakai video milikmu atau yang sudah diizinkan pemiliknya.</p>`);
 const u=()=>{const v=$('#ytl').value,id=ytId(v),a=$('#yto');if(id){const s=ytT(v);a.href='https://www.youtube.com/watch?v='+id+(s?'&t='+s+'s':'');a.style.opacity=1}else{a.removeAttribute('href');a.style.opacity=.4}$('#ytm').textContent=v.trim()&&!id?'Link itu bukan link video YouTube.':''};$('#ytl').oninput=u;u();if(!t)$('#ytl').focus()}
async function ytRec(){
 let st;try{st=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:30,width:{ideal:1920},height:{ideal:1080}},audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,suppressLocalAudioPlayback:false},selfBrowserSurface:'exclude',systemAudio:'include'})}catch(e){return toast(DESK?'Buka videonya dulu lewat langkah 1.':e.name=='NotAllowedError'?'Rekaman dibatalkan.':'Browser menolak merekam. Pakai Chrome atau Edge di laptop.')}
 const ty=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x)),mr=new MediaRecorder(st,{mimeType:ty,videoBitsPerSecond:12e6,audioBitsPerSecond:16e4}),ch=[],t0=Date.now(),snd=st.getAudioTracks().length>0;
 $('#dlg').close();const bar=document.createElement('div');bar.id='rec';bar.innerHTML=`<b></b><span>Merekam 0:00</span><button data-act="yt-stop">Berhenti</button>`;document.body.append(bar);
 const tick=setInterval(()=>{const n=Math.floor((Date.now()-t0)/1000);bar.children[1].textContent='Merekam '+Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(n>=120)REC&&REC.stop()},500);
 REC={stop:()=>{if(mr.state!='inactive')mr.stop()}};st.getVideoTracks()[0].onended=REC.stop;mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
 mr.onstop=async()=>{clearInterval(tick);bar.remove();REC=null;DESK&&DESK.done();st.getTracks().forEach(t=>t.stop());const raw=new Blob(ch,{type:'video/webm'});if(!raw.size)return toast('Rekamannya kosong. Coba lagi.');toast('Memuat rekaman');
  let f=raw,ext='webm';try{await lib();const{Input,Output,BlobSource,ALL_FORMATS,Conversion,Mp4OutputFormat,BufferTarget}=Mediabunny,out=new Output({format:new Mp4OutputFormat({fastStart:'in-memory'}),target:new BufferTarget()}),cv=await Conversion.init({input:new Input({source:new BlobSource(raw),formats:ALL_FORMATS}),output:out,showWarnings:false});await cv.execute();f=new Blob([out.target.buffer],{type:'video/mp4'});ext='mp4'}catch(e){console.warn(e)}
  await useFiles([new File([f],'rekaman.'+ext,{type:f.type})]);if(!snd)toast('Rekaman masuk tanpa suara. Nyalakan “Bagikan juga audio tab” kalau butuh suaranya.')};
 mr.start(1000)}

// ---- naskah jadi slide ----
function parseNaskah(t){
 const bl=t.replace(/\r/g,'').split(/\n\s*(?:-{3,}|={3,})\s*\n|\n\s*\n+/).map(b=>b.trim()).filter(Boolean).map(b=>b.replace(/^\s*(?:slide|halaman|hal)\s*\d+\s*[:.\-–]?\s*/i,'').trim()).filter(Boolean).slice(0,arguments[1]||20);
 return bl.map((b,i)=>{const L=b.split('\n').map(x=>x.trim()).filter(Boolean),last=i==bl.length-1&&bl.length>2;let head=L[0].replace(/^#+\s*/,''),rest=L.slice(1);const li=/^(?:[-•]|\d+[.)])\s+/,nm=head.match(/^(\d{1,2})[.)]\s+(.+)$/);
  if(i==0)return{lay:null,c:{head,...(rest.length?{sub:rest.join(' ')}:{})}};
  if(last&&/follow|ikuti|simpan|share|bagikan|kirim|komen|komentar|link|klik|bio/i.test(b)){const lb=rest.length>1?rest.pop():null;return{lay:'e1',c:{head,body:rest.join('\n'),...(lb?{label:lb}:{})}}}
  if(L.every(x=>li.test(x))&&L.length>1)return{lay:'d1',c:{head:'',body:L.join('\n')}};
  const pct=head.match(/^((?:Rp\s?)?[\d.,]+\s?(?:%|x|rb|jt|k|juta|ribu|miliar)?)$/i);
  if(pct&&rest.length)return{lay:'a1',c:{label:'',num:pct[1],head:rest.join(' ')}};
  const kt=head.match(/^["“]([^"“”]+)["”]\s*(.*)$/),oleh=kt&&kt[2].match(/^[,.\s–—-]*(?:(?:kata|ujar|tutur|ucap|jelas|terang|ungkap|papar|imbuh|sebut|tambah|kutip)(?:nya)?\b[,\s]*|[–—-]\s*)(.*)$/i);
  if(/^["“]/.test(head)&&(!kt||!kt[2]||oleh))return{lay:'t3',c:{num:'“',head:(kt?kt[1].trim().replace(/,$/,'.'):head.replace(/^["“]|["”]$/g,'')),sub:[oleh&&oleh[1].replace(/\.$/,'').replace(/^./,x=>x.toUpperCase()),rest.join(' ').replace(/^[-–—]\s*/,'')].filter(Boolean).join(', ')}};
  const items=rest.filter(x=>li.test(x));
  if(items.length>=2){if(items.length<5&&items.length>2&&items.every(x=>/^[^:]{2,30}:\s/.test(x.replace(li,'')))){const c={head};items.forEach((x,j)=>{const m=x.replace(li,'').match(/^([^:]+):\s+(.+)$/);c['a'+(j+1)]=m[1];c['b'+(j+1)]=m[2]});return{lay:items.length==3?'d2':'d3',c}}return{lay:'d1',c:{head,body:rest.join('\n')}}}
  if(nm)return{lay:'t2',c:{num:nm[1],head:nm[2],body:rest.join('\n')}};
  if(!rest.length)return head.length>110?{lay:'t1',c:{head:'',body:head}}:{lay:'t4',c:{head}};return{lay:'t1',c:{head,body:rest.join('\n')}}})}
// st: gaya yang dipakai ('now' seperti sekarang, light, dark, tpl, atau id brand). tp: id template, kosong berarti tanpa template
const NK={st:'light',tp:'',art:null,t:'',wait:0};let nkT;
const SARAN=['berita','budaya','koran','fakta','tier','praorder','tempel','mingguan','sains','catatan'];
async function naskah(t='',art=null,lanjut){
 await kitsLoad();if(!gayaAda(newKit))newKit='light';
 let pulih=0;if(!lanjut){NK.art=art;NK.src=t;const d=drafBaca()[art||'-'];if(d&&(art?d.src==t:!t)){t=d.t;pulih=1}const k=kitOf(P);Object.assign(NK,{art,tp:'',st:art?newKit:k?k.id:'now'})}
 dlg(art?'Draft jadi carousel':'Tempel naskah',`<p class="n nkp"><span>Baris kosong memisahkan slide. Baris pertama jadi judulnya.</span><button data-act="nk-contoh">Pakai contoh</button></p><textarea id="nk" rows="${small()?8:11}" placeholder="Judul carousel&#10;Satu kalimat penjelas&#10;&#10;1. Poin pertama&#10;Penjelasannya di sini&#10;&#10;Yang perlu disiapkan&#10;- Barang satu&#10;- Barang dua&#10;&#10;Suka kontennya?&#10;Simpan dan bagikan">${esc(t)}</textarea>${pulih?`<p class="n nkp nku"><span>Naskah terakhirmu dikembalikan.</span><button data-act="nk-ulang">${art?'Ambil ulang dari draft':'Kosongkan'}</button></p>`:''}<p class="n" id="nkc" role="status"></p><div id="nkg"></div><div class="nkb"><button class="go" data-act="nk-new">Jadikan carousel</button>${art||polos()?'':'<div class="row"><button class="alt" data-act="nk-add">Tambah di akhir</button><button class="alt" data-act="nk-ganti">Ganti isinya</button></div>'}</div>`);
 const u=awal=>{NK.t=$('#nk').value;nkHitung();if(!awal)nkDraf(NK.t);clearTimeout(nkT);nkT=setTimeout(nkPaint,300)};$('#nk').oninput=()=>u();nkGaya();u(1);if(!lanjut)$('#nk').focus()}
function nkHitung(){$('[data-act=nk-contoh]').hidden=!!NK.t.trim();const n=parseNaskah(NK.t,999).length,e=$('#nkc');e.classList.toggle('awas',n>20);e.textContent=n>20?`Paling banyak 20 slide. ${n-20} bagian terakhir tidak ikut, jadi ringkas atau gabung dulu.`:n?n+' slide':''}
// naskah yang belum jadi disimpan, supaya tidak hilang kalau jendelanya tertutup. Satu untuk naskah lepas, satu untuk tiap tulisan
const drafBaca=()=>{try{return JSON.parse(keep('bccDraf')||'{}')}catch(e){return{}}};
function nkDraf(t){const d=drafBaca(),k=NK.art||'-';delete d[k];if(t!=null&&t.trim()&&t!=NK.src)d[k]={t,src:NK.src};keep('bccDraf',JSON.stringify(Object.fromEntries(Object.entries(d).slice(-15))))}
function nkGaya(){const f=favs(NK.st),l=[...new Set([...f,...(NK.tp&&!f.includes(NK.tp)?[NK.tp]:[]),...SARAN])].map(id=>TPL.find(t=>t.id==id)).filter(Boolean).slice(0,Math.max(10,f.length+4));
 const sc=$('#nkg .nks')?.scrollLeft||0;
 $('#nkg').innerHTML=`<div class="gs"><small>Warna</small>${gayaChips('nkst',NK.st,NK.art?['light','dark','tpl']:['now','light','dark','tpl'])}</div><div class="nkh"><small>Template</small><button data-act="nk-all">Lihat semua</button></div><div class="nks" role="group" aria-label="Template">${[{id:'',name:'Tanpa template'},...l].map(t=>`<button data-nktp="${t.id}" class="${NK.tp==t.id?'on':''}" aria-pressed="${NK.tp==t.id}"><canvas></canvas><span>${f.includes(t.id)?ic('star'):''}${esc(t.name)}</span></button>`).join('')}</div>`;
 $('#nkg .nks').scrollLeft=sc;nkPaint()}
// gambar kecilnya memakai judul yang sedang ditulis
function nkPaint(){const g=$('#nkg');if(!g||!P)return;const b=parseNaskah($('#nk').value).slice(0,1);if(!b.length)b.push({lay:null,c:{head:'Judul carousel',sub:'Satu kalimat penjelas'}});
 g.querySelectorAll('[data-nktp]').forEach(e=>{const p=nkBase();rakit(p,b,NK.st,e.dataset.nktp);thumb(e.firstChild,p,0,200,{})})}
const nkBase=()=>NK.art?fromTpl(TPL[0],P):{...P,brand:{...P.brand},slides:P.slides.slice(0,1)};
// carousel yang belum diisi apa-apa boleh dipakai langsung
const polos=()=>P.slides.length==1&&!P.slides[0].els.some(e=>!e.deco&&(e.m||e.t=='text'&&!e.ph&&e.text)||!e.deco&&!/^(text|img)$/.test(e.t));
async function nkNew(){if(!parseNaskah($('#nk').value).length)return toast('Naskahnya masih kosong.');
 const id=NK.art,lama=P,kosong=polos();await saveNow();const p=fromTpl(TPL[0],P),ada=!kosong&&await tx('proj','readonly',s=>s.get(lama.id)).catch(()=>1);if(!ada)p.id=lama.id;
 if(NK.st=='now')Object.assign(p,{theme:{...lama.theme},fonts:[...lama.fonts],grad:lama.grad,pat:lama.pat,grain:lama.grain,brand:{...lama.brand},slides:lama.slides.slice(0,1)});
 openP(p);runNaskah(1);if(id)P.art=id;hist=[JSON.stringify(P)];hi=0;btns();save();if(ada)toast(P.slides.length+' slide siap di carousel baru. Yang tadi ada di ikon folder.')}
function rakit(p,b,st,tp){const cov=/^c/.test(p.slides[0]?.lay)?p.slides[0].lay:'c2',t=TPL.find(t=>t.id==tp);dandan(p,st,t);
 p.slides=b.map(x=>nkSlide(p,x,x.lay||cov));if(t)susun(p,t);if(st!='now')p.slides.forEach(s=>{delete s.th;delete s.grad})}
function nkSlide(p,x,l,rep=1){const s=newSlide(p,l,x.lay||rep?x.c:{head:x.c.head,body:x.c.sub||''},0);s.els=s.els.filter(e=>!(e.t=='text'&&!e.deco&&(e.text===''||x.c[e.slot]==null&&!(x.c.sub&&e.slot=='body'&&!rep))));return s}
function runNaskah(rep){const b=parseNaskah($('#nk').value);if(!b.length)return toast('Naskahnya masih kosong.');
 if(rep){rakit(P,b,NK.st,NK.tp);if(NK.st!='now')ingat(NK.st);if(TPL.some(t=>t.name==P.name)){P.name=plain(b[0].c.head).slice(0,60);$('#pname').value=P.name}cur=0;cache.clear();loadMedia(P).then(refresh)}else{cur=P.slides.length;if(cur+b.length>20)b.sisa=cur+b.length-20;P.slides=P.slides.concat(b.map(x=>nkSlide(P,x,x.lay||'t1',0))).slice(0,20);cur=Math.min(cur,P.slides.length-1)}
 nkDraf(null);sel=null;$('#dlg').close();commit();toast(b.sisa?`Batasnya 20 slide, jadi ${b.sisa} bagian terakhir tidak ikut.`:b.length+' slide siap. Susunan dan warnanya bisa diganti.')}
// warna, font, dan tekstur: dari template dulu, lalu ditimpa gaya yang dipilih
function dandan(p,st,t){if(st=='now')return;if(t){p.theme=temaOf(t);p.fonts=[...t.fonts];p.grad=t.grad||null;p.pat=t.pat||'';p.grain=t.grain||0;p.brand.bar=t.brand?.bar||0;p.brand.dash=t.brand?.dash||0}
 const i={light:0,dark:1}[st];if(i!=null){p.theme={...THEMES[i]};p.grad=null}else{const k=KITS.find(k=>k.id==st);if(k)pakai(p,k)}}
function susun(p,t){const n=p.slides.length,L=t.s.map(x=>x[0]);
 const mid=L.slice(1,-1);let q=0;p.slides.forEach((s,i)=>{const c=extract(s);let l;if(i==0)l=L[0];else if(i==n-1&&n>2&&/^e/.test(s.lay))l=L[L.length-1];else{ // cocokkan dengan isi
   const txt=!!(c.body||c.a1),pic=!!c.img1;l=/^[adtpqri]/.test(s.lay)&&(!pic||layOf(s.lay).fn(1080,1350).some(e=>e.t=='img'))?s.lay:pic?(txt?'f2':'f1'):mid[q++%mid.length]||s.lay}
  if(l!=s.lay&&(i==0||i==n-1)){const w=layOf(l).fn(1080,1350).filter(e=>!e.deco&&e.slot).map(e=>e.slot); // jangan sampai judul hilang, atau ada tempat angka dan pilihan yang kosong
   if(w.some(k=>/^(num|a1)$/.test(k)&&!c[k])||c.head&&!w.includes('head')||i&&c.body&&!w.some(k=>/^(body|sub)$/.test(k)))l=s.lay}
  if(l!=s.lay){relayout(p,s,l);const x=s.els.filter(e=>e.ph&&e.t=='text');s.els=s.els.filter(e=>!x.includes(e));
   x.forEach(e=>{const X=e.x+e.w/2,Y=e.y+e.h/2,di=(a,u,v)=>u>a.x&&u<a.x+a.w&&v>a.y&&v<a.y+a.h;s.els=s.els.filter(a=>!(a.deco&&/^(box|shape|circle)$/.test(a.t)&&a.h<p.size[2]*.4&&a.w<p.size[1]&&di(a,X,Y)&&!s.els.some(o=>o.t=='text'&&di(a,o.x+o.w/2,o.y+o.h/2))))})}})}
function restyle(id,st='tpl'){const t=TPL.find(t=>t.id==id);dandan(P,st,t);if(st!='now')P.slides.forEach(s=>{delete s.th;delete s.grad});susun(P,t);sel=null;cache.clear();commit();loadMedia(P).then(refresh)}

// ---- dialog ----
function dlg(t,h){GAL.on=false;$('#dlg').classList.remove('wide','write','mu');$('#dt').textContent=t;$('#db').innerHTML=h;if(!$('#dlg').open){$('#dlg').showModal();$('#dt').focus()}$('#db').scrollTop=0}
$('#dlg').addEventListener('close',()=>{document.body.append($('#toast'));artFlush();if(NK.wait){NK.wait=0;setTimeout(()=>naskah(NK.t,NK.art,1))}pvOn=false;GAL.on=false;$('#db').innerHTML=''});$('#dlg').addEventListener('click',e=>{if(e.target==$('#dlg')&&!busy)$('#dlg').close()});$('#dlg').addEventListener('cancel',e=>{if(busy)e.preventDefault()});
// Galeri: template bawaan, carousel tersimpan, dan template sendiri
const GAL={tab:'tpl',cat:'Semua',q:'',mode:'new',on:false,st:'tpl'};
const galSt=()=>GAL.mode=='new'?newKit:GAL.mode=='naskah'?NK.st:GAL.st;
const projects=()=>gallery('saya');
async function gallery(tab='tpl',mode='new'){
 await saveNow();Object.assign(GAL,{tab,mode,q:'',cat:'Semua'});await kitsLoad();if(!gayaAda(newKit))newKit='light';GAL.st=kitOf(P)?.id||'tpl';Object.keys(tplP).forEach(k=>delete tplP[k]);if(mode=='naskah')NK.wait=1;
 dlg({restyle:'Ganti template',naskah:'Pilih template'}[mode]||'Mulai dan buka',(mode!='new'?`<p class="n">${mode=='naskah'?'Naskahmu tetap ada. Pilih satu untuk kembali.':'Teks dan foto tetap, susunannya mengikuti template.'}</p>`:`<div class="seg">${[['tpl','Template'],['saya','Carousel saya'],['punya','Template saya']].map(a=>`<button data-gtab="${a[0]}">${a[1]}</button>`).join('')}</div>`)+(mode=='new'?`<label class="gh"><span>Nama akunmu</span><input type="text" id="gh" placeholder="@namaakun, muncul di tiap slide" maxlength="40" autocomplete="off" autocapitalize="none" value="${esc(myHandle())}"></label>`:'')+`<input type="search" id="gq" placeholder="Cari" autocomplete="off"><div id="gf"></div><div id="gg" class="gal"></div>`);
 $('#dlg').classList.add('wide');GAL.on=true;if($('#gh'))$('#gh').oninput=e=>{try{localStorage.bccHandle=e.target.value.trim()}catch(x){}Object.values(tplP).forEach(p=>{if(p.brand&&!KITS.some(k=>k.brand&&k.brand.handle&&k.brand.handle==p.brand.handle))p.brand.handle=myHandle()});clearTimeout(gallery.t);gallery.t=setTimeout(galPaint,250)};$('#gq').oninput=e=>{GAL.q=e.target.value.toLowerCase();galList()};galList()}
const tplP={};
const card=(attr,name,sub,extra='')=>`<div class="gc"><button ${attr}><canvas></canvas><strong>${esc(name)}</strong><small>${esc(sub)}</small></button>${extra}</div>`;
async function galList(){
 const g=$('#gg');if(!g)return;const T_=GAL.tab,q=GAL.q;document.querySelectorAll('[data-gtab]').forEach(b=>b.classList.toggle('on',b.dataset.gtab==T_));
 if(T_=='tpl'){const cats=TCAT,F=favs(galSt());if(GAL.cat=='Favorit'&&!F.length)GAL.cat='Semua';$('#gf').innerHTML=`<div class="chips">${(F.length?['Favorit']:[]).concat(cats).map(c=>`<button data-gcat="${c}" class="${GAL.cat==c?'on':''}">${c}</button>`).join('')}</div>${GAL.mode=='new'?`<div class="gs"><small>Warna</small>${gayaChips('newkit',newKit)}</div>`:GAL.mode=='restyle'?`<div class="gs"><small>Warna</small>${gayaChips('galst',GAL.st,['now','tpl'])}</div>`:''}`;
  const l=TPL.filter(t=>(GAL.mode=='new'||t.id!='kosong')&&(q?(t.name+t.desc+t.k).toLowerCase().includes(q):GAL.cat=='Semua'||(GAL.cat=='Favorit'?F.includes(t.id):t.k==GAL.cat)));if(!q){l.sort((a,b)=>F.includes(b.id)-F.includes(a.id));if(GAL.cat=='Semua'&&GAL.mode=='new')l.unshift(...l.splice(l.findIndex(t=>t.id=='kosong'),1))}
  g.innerHTML=l.map(t=>card(`data-${{new:'new',naskah:'nkpick'}[GAL.mode]||'restyle'}="${t.id}"`,t.name,t.desc,t.id=='kosong'?'':`<span class="ga">${favBtn(t.id,F.includes(t.id))}</span>`)).join('')||'<p class="n">Tidak ada template yang cocok.</p>';return galPaint()}
 $('#gf').innerHTML='';let ps=[];try{ps=(await tx('proj','readonly',s=>s.getAll())).filter(p=>p.slides)}catch(e){}
 ps=ps.filter(p=>!!p.tpl==(T_=='punya')&&(!q||p.name.toLowerCase().includes(q))).sort((a,b)=>b.at-a.at);if(GAL.tab!=T_)return;
 g.innerHTML=ps.map(p=>card(p.tpl?`data-usetpl="${p.id}"`:`data-open="${p.id}"`,p.name,p.slides.length+' slide, '+new Date(p.at).toLocaleDateString('id-ID',{day:'numeric',month:'short'})+(p.id==P.id?', terbuka':''),`<span class="ga">${p.tpl?'':`<button class="ic" data-copyp="${p.id}" aria-label="Duplikat" title="Duplikat">${ic('copy')}</button>`}${p.id==P.id?'':`<button class="ic" data-delp="${p.id}" aria-label="Hapus" title="Hapus">${ic('trash')}</button>`}</span>`)).join('')||`<p class="n">${q?'Tidak ada yang cocok.':T_=='punya'?'Belum ada. Simpan carousel lewat tab Brand & ukuran, bagian Template sendiri.':'Belum ada carousel tersimpan. Mulai dari tab Template.'}</p>`;
 for(const p of ps){await loadMedia({...p,slides:p.slides.slice(0,1)});const b=g.querySelector(`[data-open="${p.id}"],[data-usetpl="${p.id}"]`);if(b){b._p=p;thumb(b.firstChild,p,0,300)}}}
let galIO;
function galPaint(){const g=$('#gg');if(!g||!GAL.on)return;galIO?.disconnect();galIO=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){galIO.unobserve(x.target);x.target._go()}}),{root:g.closest('dialog'),rootMargin:'300px'});g.querySelectorAll('[data-new],[data-restyle],[data-nkpick]').forEach(b=>{b._go=()=>{const t=TPL.find(t=>t.id==(b.dataset.new||b.dataset.restyle||b.dataset.nkpick)),st=galSt(),k=t.id+GAL.mode+st,p=tplP[k]||=GAL.mode=='new'?startStyle(fromTpl(t)):(p=>{if(st=='now')Object.assign(p,{theme:P.theme,fonts:P.fonts,grad:P.grad,pat:P.pat,grain:P.grain,brand:P.brand});else dandan(p,st);if(st!='tpl')p.slides.forEach(s=>{delete s.th;delete s.grad});return p})(fromTpl(t,NK.wait&&NK.art?P:undefined));b._p=p;b._x=t.id;thumb(b.firstChild,p,0,300,{ex:t.id,n:0})};galIO.observe(b)})
 ;g.querySelectorAll('[data-open],[data-usetpl]').forEach(b=>b._p&&thumb(b.firstChild,b._p,0,300))}
// arahkan kursor ke kartu untuk melihat slide berikutnya
{let ht,hb;const off=()=>{clearInterval(ht);if(hb&&hb._p&&hb.isConnected)thumb(hb.firstChild,hb._p,0,300,hb._x&&{ex:hb._x,n:0});hb=null};
$('#dlg').addEventListener('pointerover',ev=>{if(ev.pointerType!='mouse')return;const b=ev.target.closest('.gc>button');if(b==hb)return;off();if(!b||!b._p||b._p.slides.length<2)return;hb=b;let i=0;ht=setInterval(()=>{if(!b.isConnected)return clearInterval(ht);i=(i+1)%b._p.slides.length;thumb(b.firstChild,b._p,i,300,b._x&&{ex:b._x,n:0,i})},750)});$('#dlg').addEventListener('pointerleave',off);$('#dlg').addEventListener('close',off)}
// ---- tulisan: draft artikel, disimpan bersama carousel di browser dan ikut cadangan ----
const AST=['Ide','Draft','Siap','Terbit'],stN=s=>s=='Draft'?'Ditulis':s;let ART=null,ARTS=[],artT,artDirty=false;const AF={q:'',st:'',pr:''};
const artFile=n=>(n||'tulisan').replace(/[^\p{L}\p{N}._ -]/gu,' ').trim().replace(/\s+/g,'-').slice(0,60)||'tulisan';
const artLoad=async()=>{try{ARTS=(await tx('proj','readonly',s=>s.getAll())).filter(p=>p.art===1).sort((a,b)=>b.at-a.at)}catch(e){ARTS=[]}};
async function artFlush(){clearTimeout(artT);if(!artDirty||!ART)return;artDirty=false;if(!ART.name.trim()&&!ART.body.trim())return;ART.at=Date.now();await putRec({...ART});const s=$('#as');if(s)s.textContent=artInfo()+', tersimpan'}
const artInfo=()=>{const n=(ART.body.match(/\S+/g)||[]).length;return n?n+' kata, '+Math.max(1,Math.round(n/200))+' menit baca':'Belum ada isi'};
async function tulisan(id){
 endEdit();await saveNow();Object.assign(AF,{q:'',st:'',pr:''});ART=null;
 dlg('Draft',`<div id="aw"><div id="al"><div class="row"><input type="search" id="aq" placeholder="Cari draft" autocomplete="off"><button class="go" data-act="a-new">${ic('plus')}Baru</button></div><div id="af"></div><div id="ai"></div></div><div id="ae"></div></div>`);$('#dlg').classList.add('wide','write');
 $('#aq').oninput=e=>{AF.q=e.target.value.toLowerCase();artList(1)};await artList();const go=id||(typeof P.art=='string'&&ARTS.some(a=>a.id==P.art)?P.art:null);if(go)artOpen(go);else if(!small()&&ARTS[0])artOpen(ARTS[0].id);else if(!small())artOpen(null);else artEmpty()}
const artEmpty=()=>{$('#ae').innerHTML=''};
async function artList(keepRows){
 if(!keepRows)await artLoad();const box=$('#ai');if(!box)return;const prs=[...new Set(ARTS.map(a=>a.pr).filter(Boolean))].sort();if(AF.pr&&!prs.includes(AF.pr))AF.pr='';
 $('#af').innerHTML=ARTS.length?`<div class="chips"><button data-af="" class="${AF.st?'':'on'}">Semua</button>${AST.map(s=>{const n=ARTS.filter(a=>a.st==s).length;return n?`<button data-af="${s}" class="${AF.st==s?'on':''}">${stN(s)} ${n}</button>`:''}).join('')}</div>${prs.length?`<div class="chips pr"><button data-ap="" class="${AF.pr?'':'on'}">Semua proyek</button>${prs.map(x=>`<button data-ap="${esc(x)}" class="${AF.pr==x?'on':''}">${esc(x)}</button>`).join('')}</div>`:''}`:'';
 const l=ARTS.filter(a=>(!AF.st||a.st==AF.st)&&(!AF.pr||a.pr==AF.pr)&&(!AF.q||(a.name+' '+a.body+' '+a.pr).toLowerCase().includes(AF.q)));
 box.innerHTML=l.map(a=>`<button data-art="${a.id}" class="${ART&&ART.id==a.id?'on':''}"><strong>${esc(a.name||'Tanpa judul')}</strong><span>${esc(plain(a.body).replace(/^[#>\-\s]+/gm,' ').slice(0,90)||'Belum ada isi')}</span><small><b class="s${AST.indexOf(a.st)}"></b>${stN(a.st)}${a.pr?' · '+esc(a.pr):''} · ${new Date(a.at).toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</small></button>`).join('')||`<p class="n">${ARTS.length?'Tidak ada yang cocok.':'Belum ada tulisan. Draft pertamamu muncul di sini.'}</p>`}
async function artOpen(id){
 await artFlush();const a=id&&ARTS.find(a=>a.id==id);ART=a?{...a}:{id:uid(),art:1,name:'',body:'',st:'Draft',pr:AF.pr||'',at:Date.now(),born:Date.now()};
 $('#ae').innerHTML=`<div class="ah"><button class="ic bk" data-act="a-back" aria-label="Kembali ke daftar">${ic('left')}</button><div class="seg">${AST.map(s=>`<button data-ast="${s}" class="${ART.st==s?'on':''}">${stN(s)}</button>`).join('')}</div><input type="text" id="apr" list="aprl" placeholder="Proyek" aria-label="Proyek" maxlength="40" autocomplete="off" value="${esc(ART.pr)}"><datalist id="aprl">${[...new Set(ARTS.map(a=>a.pr).filter(Boolean))].map(x=>`<option value="${esc(x)}">`).join('')}</datalist></div>
 <textarea id="at" rows="1" placeholder="Judul" aria-label="Judul" maxlength="200">${esc(ART.name)}</textarea>
 <div class="ab"><button class="ic" data-amk="## " title="Judul bagian" aria-label="Judul bagian">${ic('h2')}</button><button class="ic" data-amk="**" title="Tebal" aria-label="Tebal"><b>B</b></button><button class="ic" data-amk="- " title="Daftar" aria-label="Daftar">${ic('list')}</button><button class="ic" data-amk="> " title="Kutipan" aria-label="Kutipan">${ic('quote')}</button><span id="as"></span></div>
 <textarea id="abd" placeholder="Mulai menulis" aria-label="Isi tulisan">${esc(ART.body)}</textarea>
 <div id="ak"></div>
 <div class="ax"><button class="go" data-act="a-car">${ic('layout')}Jadikan carousel</button><button class="alt" data-act="a-copy" aria-label="Salin">${ic('copy')}<span>Salin</span></button><button class="ic" data-act="a-txt" title="Unduh TXT" aria-label="Unduh TXT">${ic('down')}</button><button class="ic" data-act="a-dup" title="Duplikat" aria-label="Duplikat">${ic('swap')}</button><button class="ic" data-act="a-del" title="Hapus" aria-label="Hapus">${ic('trash')}</button></div>`;
 $('#aw').classList.add('ed');$('#as').textContent=artInfo();const t=$('#at'),grow=()=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'};grow();
 t.oninput=()=>{ART.name=t.value.replace(/\n/g,' ');grow();artTouch()};t.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#abd').focus()}};
 $('#abd').oninput=e=>{ART.body=e.target.value;artTouch()};$('#abd').onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='b'){e.preventDefault();artMark('**')}else if(e.key=='Enter'&&!e.shiftKey)artEnter(e)};
 $('#apr').oninput=e=>{ART.pr=e.target.value.trim();artTouch()};
 document.querySelectorAll('#ai [data-art]').forEach(b=>b.classList.toggle('on',b.dataset.art==ART.id));artLinks();if(!a)t.focus()}
function artTouch(){artDirty=true;$('#as').textContent=artInfo();clearTimeout(artT);artT=setTimeout(async()=>{await artFlush();artList()},600)}
async function artLinks(){const box=$('#ak');if(!box||!ART)return;let ps=[];try{ps=(await tx('proj','readonly',s=>s.getAll())).filter(p=>p.slides&&!p.tpl&&p.art==ART.id)}catch(e){}
 if($('#ak')!=box)return;box.innerHTML=ps.map(p=>`<button class="lk" data-open="${p.id}">${ic('layout')}${esc(p.name)}</button>`).join('')+`<button class="lk" data-act="a-link">${ic('link')}${P.art==ART.id?'Lepas dari carousel terbuka':'Kaitkan ke carousel terbuka'}</button>`}
function artSet(v,a,z){const t=$('#abd');t.focus();t.setSelectionRange(0,t.value.length);if(!document.execCommand('insertText',false,v))t.value=v;t.setSelectionRange(a,z);ART.body=t.value;artTouch()}
function artMark(m){const t=$('#abd'),v=t.value,a=t.selectionStart,z=t.selectionEnd;
 if(m=='**'){const s=v.slice(a,z)||'tebal',c=s.trim();return artSet(v.slice(0,a)+s.replace(c,'**'+c+'**')+v.slice(z),a+2,a+2+c.length)}
 const s=v.lastIndexOf('\n',a-1)+1,e0=v.indexOf('\n',z),e=e0<0?v.length:e0,L=v.slice(s,e).split('\n'),all=L.every(l=>l.startsWith(m)),n=L.map(l=>all?l.slice(m.length):m+l.replace(/^(## |- |> )/,'')).join('\n');artSet(v.slice(0,s)+n+v.slice(e),s+n.length,s+n.length)}
function artEnter(e){const t=e.target,a=t.selectionStart,s=t.value.lastIndexOf('\n',a-1)+1,l=t.value.slice(s,a),m=l.match(/^(- |(\d+)\. )(.*)$/);if(!m||a!=t.selectionEnd)return;e.preventDefault();
 if(!m[3].trim()){t.setSelectionRange(s,a);document.execCommand('delete')}else document.execCommand('insertText',false,'\n'+(m[2]?+m[2]+1+'. ':'- '));ART.body=t.value;artTouch()}
function artHtml(a){const inl=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*\n]+)\*/g,'<em>$1</em>'),out=[];let ls=null,p=[];
 const fp=()=>{if(p.length)out.push('<p>'+p.map(inl).join('<br>')+'</p>');p=[]},fl=()=>{if(ls)out.push(`<${ls.t}>${ls.i.map(x=>'<li>'+inl(x)+'</li>').join('')}</${ls.t}>`);ls=null};
 a.body.split('\n').forEach(l=>{let m;if(m=l.match(/^#{1,3}\s+(.+)/)){fp();fl();out.push('<h2>'+inl(m[1])+'</h2>')}else if(m=l.match(/^(?:([-•])|\d+[.)])\s+(.+)/)){fp();const t=m[1]?'ul':'ol';if(ls&&ls.t!=t)fl();(ls||={t,i:[]}).i.push(m[2])}else if(m=l.match(/^>\s?(.+)/)){fp();fl();out.push('<blockquote>'+inl(m[1])+'</blockquote>')}else if(!l.trim()){fp();fl()}else{fl();p.push(l)}});fp();fl();return out.join('\n')}
async function artCopy(){const h=artHtml(ART),t=plain(ART.body).replace(/^#{1,3}\s+/gm,'').replace(/^>\s?/gm,'');if(!t.trim())return toast('Tulisannya masih kosong.');
 try{await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([h],{type:'text/html'}),'text/plain':new Blob([t],{type:'text/plain'})})]);toast('Isi tersalin dengan formatnya. Tempel di Blogger atau Google Docs.')}
 catch(e){try{await navigator.clipboard.writeText(t);toast('Isi tersalin sebagai teks biasa.')}catch(e){const b=$('#abd');b.focus();b.select();toast('Browser menolak menyalin. Teksnya sudah dipilih, tekan Ctrl+C.')}}}
async function artDel(){const b=$('[data-act=a-del]');if(!b.dataset.sure){b.dataset.sure=1;b.style.color='var(--hot)';return toast('Ketuk sekali lagi untuk menghapus draft ini.')}
 clearTimeout(artT);artDirty=false;const id=ART.id;await delRec(id);ART=null;if(P.art==id){P.art=null;save()}await artList();$('#aw').classList.remove('ed');artEmpty();if(!small()&&ARTS[0])artOpen(ARTS[0].id);else if(!small())artOpen(null);toast('Draft dihapus.')}
// artikel -> naskah: tiap bagian jadi satu slide, paragraf panjang dipecah per kalimat
function artNaskah(a){
 const sent=t=>t.split(/(?<=[.!?。！？]["”’')*]*)\s+/).filter(Boolean),out=[a.name||'Judul carousel'],secs=[];let cur=null;
 a.body.split(/\n/).forEach(l=>{const m=l.match(/^#{1,3}\s+(.+)/);if(m)secs.push(cur={h:m[1],b:[]});else{if(!cur)secs.push(cur={h:'',b:[]});cur.b.push(l)}});
 const put=(h,t)=>{const s=sent(t);let c=[],n=0,H=h;const go=()=>{if(c.length||H){out.push([H,c.join(' ')].filter(Boolean).join('\n'))}c=[];n=0;H=''};
  s.forEach(x=>{if(n&&n+x.length>300)go();if(!H&&!c.length&&x.length<=90&&s.length>1){H=x.replace(/\.(\**)$/,'$1');return}c.push(x);n+=x.length});go()};
 secs.forEach((q,i)=>{let h=q.h;q.b.join('\n').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).forEach(p=>{
   if(/^["“][^"“”]+["”],?\s*(?:[–—-]|(?:kata|ujar|tutur|ucap|jelas|terang|ungkap|papar|imbuh|sebut|tambah)(?:nya)?\b)[^"“”]{0,120}$/i.test(p)){if(h){out.push(h);h=''}out.push(p.replace(/\n/g,' '));return}
   if(/^>\s?/.test(p)){out.push('"'+p.replace(/^>\s?/gm,'').replace(/\n/g,' ')+'"');return}
   const L=p.split('\n'),li=L.filter(x=>/^([-•]|\d+[.)])\s/.test(x));if(li.length>1){const lead=L.filter(x=>!li.includes(x)).join(' ');for(let j=0;j<li.length;j+=5)out.push([h||lead||'Daftar',...li.slice(j,j+5)].join('\n'));h='';return}
   if(i==0&&!q.h&&out.length==1&&sent(p)[0].length<=140){const s=sent(p);out[0]+='\n'+s.shift();if(!s.length)return;p=s.join(' ')}
   put(h,L.length>1?p.replace(/\n/g,' '):p);h=''});if(h)out.push(h)});
 artNaskah.n=out.length;return out.join('\n\n')}
async function artCarousel(){if(!ART.body.trim()&&!ART.name.trim())return toast('Tulisannya masih kosong.');await artFlush();const a={...ART};ART=null;await naskah(artNaskah(a),a.id);if(artNaskah.n>20)toast('Draft ini jadi '+artNaskah.n+' slide, padahal batasnya 20. Ringkas dulu, karena slide setelah ke-20 tidak ikut.')}

// ---- panduan ----
const GUIDE=[
 ['Mulai cepat',['Tekan <b>Template</b>, tulis nama akunmu, pilih kategori, lalu klik salah satu. Atau tekan <b>Naskah</b> dan tempel tulisanmu: baris kosong memisahkan slide. Brand dan template bisa dipilih langsung di situ.','Klik dua kali teks untuk menulis langsung di slide.','Klik dua kali tempat foto yang kosong untuk mengisinya. Pilih banyak foto sekaligus supaya terisi berurutan.','Tekan <b>Ekspor</b> untuk menyimpan semua slide.']],
 ['Mengatur slide',['Tekan <b>+</b> di baris bawah untuk menambah slide, lalu pilih susunannya. Duplikat, pindah, dan hapus slide juga ada di situ. Seret gambar kecilnya untuk mengubah urutan. Di HP, tahan sebentar dulu.','Tab <b>Susunan</b> mengganti tata letak slide. Teks dan fotonya ikut pindah.','<b>Ganti template</b> di atas tab <b>Susunan</b> mengubah tampilan seluruh carousel tanpa menghapus isinya. Warna dan font brandmu tetap dipakai.']],
 ['Menggeser dan merapikan',['Klik elemen untuk memilih, seret untuk memindah, tarik sudutnya untuk mengubah ukuran, dan titik merah untuk memutar.','Tahan <b>Shift</b> sambil klik, atau seret kotak dari area kosong, untuk memilih banyak. Setelah itu bisa dijadikan grup.','Kartu bawaan susunan membawa isinya saat digeser. Tahan <b>Alt</b> kalau hanya mau menggeser kartunya.','Zoom: <b>Ctrl</b> dan scroll, atau cubit layar di HP.']],
 ['Teks, font, dan warna',['Tombol <b>Hiasan</b> menambah stiker, balon kata, halftone, selotip, dan bentuk lain. Warnanya ikut tema.','Di dalam teks: <b>**tebal**</b> untuk huruf tebal, <b>*kata*</b> untuk warna aksen atau stabilo, dan awali baris dengan <b>-</b> untuk daftar.','Tab <b>Warna & font</b> berisi tema, font, gradasi, dan tekstur. Pilih <b>Slide ini saja</b> kalau tidak mau mengubah semuanya.','Punya font sendiri? Buka <b>Pilih font</b>, lalu <b>Unggah font</b>.']],
 ['Foto dan video',['Klik dua kali foto untuk menggeser dan memperbesar isinya.','Video bisa dipotong awal dan akhirnya di tab <b>Edit</b>. Slide berisi video diekspor sebagai MP4 dengan suara.','<b>Sambung ke slide berikutnya</b> membuat satu foto melintasi dua slide.','Tombol <b>YouTube</b> merekam potongan video jadi klip. Hanya di laptop. Pakai video milikmu atau yang sudah diizinkan.']],
 ['Draft',['Simpan ide dan tulisan di <b>Draft</b>, lengkap dengan status dan nama proyek.','<b>Jadikan carousel</b> memecah tulisan jadi slide baru. <b>Salin</b> menyalin isinya beserta formatnya.']],
 ['Proyek dan brand',['Satu carousel adalah satu proyek. Ganti namanya di bagian atas, dan buka lagi lewat ikon folder.','<b>Naskah</b> selalu membuat carousel baru. Kalau mau mengubah yang sedang dibuka, pilih <b>Tambah di akhir</b> atau <b>Ganti isinya</b>.','Untuk membuat brand, buka tab <b>Brand & ukuran</b> dan tekan <b>Buat brand baru</b>. Buat satu untuk tiap akun, lalu pilih namanya di baris <b>Warna</b> saat memulai carousel.','Tekan bintang di sebuah template untuk menjadikannya favorit. Tiap brand punya favoritnya sendiri, dan muncul paling depan di <b>Template</b> dan <b>Naskah</b>.','Mau mengubah brand? Ubah warna, font, atau logonya di carousel yang memakainya, lalu tekan <b>Simpan perubahan brand</b>. Proyek lama tidak ikut berubah.','Carousel yang sudah jadi bisa disimpan sebagai template di tab <b>Brand & ukuran</b>.']],
 ['Cadangan dan pindah perangkat',['Semua data hanya ada di perangkat ini, tidak dikirim ke mana pun.','Di laptop, nyalakan <b>Cadangan otomatis</b> di tab <b>Brand & ukuran</b> dan pilih satu folder.','Untuk pindah perangkat: <b>Cadangkan semua</b> di perangkat lama, lalu <b>Buka file atau cadangan</b> di perangkat baru.']],
 ['Tombol cepat di laptop',['<b>Ctrl+Z</b> urungkan, <b>Ctrl+Y</b> ulangi, <b>Ctrl+D</b> duplikat, <b>Ctrl+G</b> grup, <b>Ctrl+A</b> pilih semua.','<b>Panah</b> menggeser elemen, atau pindah slide kalau tidak ada yang dipilih. <b>Delete</b> menghapus.','<b>Ctrl+0</b> kembali pas layar. Tahan <b>Spasi</b> sambil menyeret untuk menggeser tampilan.']]];
// ---- cek versi baru: satu-satunya bagian yang menghubungi GitHub, dan hanya saat tombolnya ditekan ----
const VER='__VERSI__'.replace(/^__.*/,''),REPO_='bedaunik/bedaunik-carousel-creator';
const lebihBaru=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++)if((x[i]||0)!=(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
async function cekVer(){
 const p=t=>`<p style="margin:0">${t}</p>`,isi=h=>{const e=$('#cv-isi');if(e&&$('#dlg').open)e.innerHTML=h};
 dlg('Versi aplikasi',`<div id="cv-isi" role="status">${p('Mengecek versi terbaru')}</div>`);
 if(window.WEBV)return isi(p(`Kamu memakai versi ${VER} di browser. Versi web diperbarui sendiri, cukup muat ulang halamannya.`));
 const ct=new AbortController(),tm=setTimeout(()=>ct.abort(),12000);
 try{const r=await fetch(`https://api.github.com/repos/${REPO_}/releases/latest`,{signal:ct.signal,cache:'no-store'});if(!r.ok)throw Error(r.status);
  const v=String((await r.json()).tag_name||'').replace(/^v/,'');if(!/^\d+(\.\d+)*$/.test(v))throw Error('versi');
  if(!lebihBaru(v,VER))return isi(p(`Versi ${VER} sudah yang terbaru.`));
  const f=NAT?'Android.apk':!DESK?'Offline.html':/Windows/.test(navigator.userAgent)?'Windows.exe':'',u=f?`https://github.com/${REPO_}/releases/latest/download/Bedaunik-Carousel-Creator-${f}`:'https://creator.bedaunik.com/#unduh';
  isi(p(`<strong>Versi ${v} sudah tersedia.</strong> Kamu memakai versi ${VER}.`)+`<a class="go" id="cv-un" href="${u}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;height:44px;margin:16px 0 0;text-decoration:none">Unduh versi ${v}</a><p class="n" style="margin-top:14px">${NAT||DESK?'Pasang langsung di atas versi lama. Jangan hapus aplikasi lamanya dulu, karena carouselmu tersimpan di situ.':'Simpan filenya di tempat dan nama yang sama dengan file lama.'} Supaya aman, tekan <b>Cadangkan semua</b> di tab <b>Brand & ukuran</b> sebelum memasang.</p>`)
 }catch(e){isi(p('Belum bisa mengecek. Pastikan perangkatmu tersambung internet, lalu coba lagi.')+`<button class="alt" data-act="cekver" style="margin-top:16px">Coba lagi</button><p class="n" style="margin-top:14px">Kamu memakai versi ${VER}. Aplikasinya tetap bisa dipakai tanpa internet.</p>`)}finally{clearTimeout(tm)}}
function guide(){dlg('Panduan',`<p style="margin:0 0 12px"><a href="https://creator.bedaunik.com/panduan.html" target="_blank" rel="noopener">Buka panduan lengkap bergambar</a></p>`+(window.WEBV?`<p style="margin:0 0 12px">Carouselmu tersimpan di browser ini saja. Untuk pemakaian rutin, unduh juga aplikasinya. <a href="${WEBV}" target="_blank" rel="noopener">Unduh untuk Windows, Mac, Linux, dan Android</a></p>`:'')+GUIDE.map((g,i)=>`<details ${i?'':'open'}><summary>${g[0]}</summary><ul>${g[1].map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join(''))}
// tombol kembali di Android: tutup yang sedang terbuka dulu
window.bccBack=()=>{if(busy)return true;if($('#dlg').open){if($('#aw')?.classList.contains('ed')&&small())ACT['a-back']();else $('#dlg').close();return true}if(edit){endEdit();return true}if(document.body.classList.contains('sheet')){document.body.classList.remove('sheet');panel();return true}if(sel||multi.length||many){ACT.desel();return true}return false};

let ftCat='Semua';function fontDlg(){dlg('Pilih font',`<input type="search" id="fq" placeholder="Cari, atau ketik nama font Google lain" autocomplete="off"><div class="chips">${['Semua',...new Set(FONTS.map(f=>f[1]))].map(c=>`<button data-fcat="${c}">${c}</button>`).join('')}<button data-act="upfont">Unggah font</button></div><div class="fl"></div>`);$('#fq').oninput=fontList;fontList()}
const fio=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){fontCss(x.target.dataset.pickf);fio.unobserve(x.target)}}),{rootMargin:'120px'});
function fontList(){const q=$('#fq').value.trim(),l=q.toLowerCase(),now=fontFor=='el'?E()&&famOf(P,E()):P.fonts[fontFor],all=[...Object.keys(customFonts).map(n=>[n,'Punyamu']),...FONTS];
 const r=all.filter(f=>(!q||f[0].toLowerCase().includes(l))&&(q||ftCat=='Semua'||f[1]==ftCat||f[1]=='Punyamu'));document.querySelectorAll('[data-fcat]').forEach(b=>b.classList.toggle('on',b.dataset.fcat==ftCat&&!q));
 $('.fl').innerHTML=(fontFor=='el'&&!q?`<button data-pickf="head"><span>Ikut font judul</span></button><button data-pickf="body"><span>Ikut font isi</span></button>`:'')+r.map(f=>`<button data-pickf="${esc(f[0])}" class="${f[0]==now?'on':''}"><span style="font-family:'${esc(f[0])}',sans-serif">${f[1]=='Jepang'?esc(f[0])+' あア亜':esc(f[0])}</span><small>${f[1]}</small></button>`).join('')+(q&&!r.some(f=>f[0].toLowerCase()==l)?`<button data-gfont="1"><span style="font-size:16px">Ambil “${esc(q)}” dari Google Fonts</span></button>`:'');
 document.querySelectorAll('.fl [data-pickf]').forEach(b=>/^(head|body)$/.test(b.dataset.pickf)||fio.observe(b))}
async function setFont(n){if(fontFor=='el'){const e=E();if(e)e.f=n}else P.fonts[fontFor]=n;cache.clear();$('#dlg').close();commit();if(!/^(head|body)$/.test(n)){await fontCss(n);if(fontState['bad:'+n])toast('Font “'+n+'” tidak ditemukan. '+(navigator.onLine?'Cek ejaannya.':'Font di luar daftar butuh internet, atau unggah filenya.'))}}
$('#ffont').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;const name=f.name.replace(/\.\w+$/,'').replace(/[^\w \-]/g,' ').trim(),r={id:'font:'+name,kind:'font',name,blob:f};try{await mount(r);await tx('media','readwrite',s=>s.put(r)).catch(()=>{});setFont(name)}catch(e){toast('File font itu tidak bisa dibaca. Pakai TTF, OTF, atau WOFF.')}};

// lepas pilihan supaya baris alat kembali ke menu utama setelah jendela ditutup
const lepas=()=>{if(sel||multi.length){sel=null;multi=[];crop=false;refresh()}};
let pvOn=false;function preview(){lepas();if(lkOn()){keep('bccLangkah','on teks');langkah()}
 endEdit();stop();dlg('Pratinjau',`<div class="pv" tabindex="0">${P.slides.map(()=>'<canvas></canvas>').join('')}</div><div class="dots">${P.slides.map((_,i)=>`<b class="${i==cur?'on':''}"></b>`).join('')}</div><div class="row"><button class="alt" data-pv="-1">${ic('left')}Sebelumnya</button><button class="alt" data-pv="1">Berikutnya${ic('right')}</button></div>`);
 const v=$('.pv'),cs=[...v.children],[,W,H]=P.size,w=Math.min(v.clientWidth,(innerHeight-230)*W/H);v.style.cssText=`width:${w}px;margin:auto`;const px=Math.round(w*Math.min(2.5,devicePixelRatio||1));cs.forEach((c,i)=>thumb(c,P,i,px,{}));
 v.scrollLeft=cur*w;let at=cur;pvOn=true;const start=i=>vidEls(P.slides[i]).forEach(e=>{const x=media.get(e.m).src;x.muted=!!e.mute;x.currentTime=e.t0||0;x.play().catch(()=>{x.muted=true;x.play().catch(()=>{})})}),halt=i=>vidEls(P.slides[i]).forEach(e=>media.get(e.m).src.pause());start(at);
 v.onscroll=()=>{const i=Math.round(v.scrollLeft/w);if(i!=at&&P.slides[i]){halt(at);at=i;start(i);document.querySelectorAll('.dots b').forEach((b,j)=>b.classList.toggle('on',j==i))}};
 const loop=()=>{if(!pvOn){halt(at);return}const vs=vidEls(P.slides[at]);if(vs.length){vs.forEach(e=>{const m=media.get(e.m),x=m.src;if(x.currentTime>=(e.t1||m.dur)-.03){x.currentTime=e.t0||0;x.play().catch(()=>{})}});draw(cs[at].getContext('2d'),P,at,cs[at].width/W,{})}requestAnimationFrame(loop)};loop()}

// ---- ekspor ----
let busy=false,fmtX='png',DL;
const dlReady=(async()=>{try{DL=window.claude&&await claude.use('downloads')}catch(e){}})();
const fname=()=>(P.name.trim()||'carousel').replace(/[^\p{L}\p{N}._ -]/gu,' ').replace(/\s+/g,'-').slice(0,60);
async function natSave(name,blob){
 const mime={png:'image/png',jpg:'image/jpeg',mp4:'video/mp4',pdf:'application/pdf',zip:'application/zip',txt:'text/plain'}[name.split('.').pop()]||'application/octet-stream',id=NAT.begin(name,mime);if(!id)throw Error('simpan');
 for(let o=0;o<blob.size;o+=393216){const b=new Uint8Array(await blob.slice(o,o+393216).arrayBuffer());let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));if(!NAT.write(id,btoa(s)))throw Error('simpan')}
 const w=NAT.finish(id);if(!w)throw Error('simpan');return w}
async function saveFile(name,blob){if(lkOn()&&/\.(zip|pdf)$/.test(name)&&!/^bedaunik-cadangan|-proyek\.zip$/.test(name))setTimeout(()=>{lkAkhir();toast('Selesai! Carousel pertamamu siap diunggah.')},600);
 if(NAT){try{toast('Tersimpan di '+await natSave(name,blob))}catch(e){console.warn(e);toast('Gagal menyimpan. Cek sisa penyimpanan di HP.')}return}
 if(window.claude)await dlReady;
 if(!DL){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();if(window.claude)toast('Kalau file tidak terunduh, buka halaman ini di browser atau komputer.');return}
 try{await DL.save({filename:name,data:blob});toast('Tersimpan: '+name)}catch(e){const c=e&&e.code;if(c=='declined')return;toast(c=='host_unavailable'?'Aplikasi Claude di perangkat ini tidak bisa menyimpan file. Buka lewat browser.':c=='rate_limited'?'Masih ada unduhan yang menunggu. Coba lagi sebentar.':c=='too_large'?'File terlalu besar. Unduh per slide.':'Unduhan gagal. Coba lagi, atau buka lewat browser.')}}
const fontsReady=async()=>{const a=[];P.slides.forEach(s=>s.els.forEach(e=>{if(e.t=='text'&&!e.ph)a.push(needFont(famOf(P,e),e.b,e.text),/\*\*/.test(e.text)&&needFont(famOf(P,e),1,e.text))}));await Promise.all(a);cache.clear()};
async function still(i,type){const[,W,H]=P.size,c=document.createElement('canvas');c.width=W;c.height=H;draw(c.getContext('2d'),P,i,1,{});return new Promise(r=>c.toBlob(r,type=='jpg'?'image/jpeg':'image/png',.94))}
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(Error('muat '+src));document.head.append(s)});let mb;
const packed=async(id,src)=>{const t=document.getElementById(id);if(!t)return script(src);const u=URL.createObjectURL(new Blob([unb64(t.textContent)],{type:'text/javascript'}));await script(u);URL.revokeObjectURL(u)};
const lib=()=>mb||=(async()=>{if(!window.VideoEncoder)throw Error('nocodec');if(!window.Mediabunny)await packed('lib-mb','lib/mediabunny-1.66.8.js');if(!await Mediabunny.canEncodeAudio('aac')){await packed('lib-aac','lib/aac-encoder.js');MediabunnyAacEncoder.registerAacEncoder()}})().catch(e=>{mb=null;throw e});
let notAvc=0; // perangkat tanpa pembuat H.264
async function movie(i,prog){
 await lib();const{Input,Output,BlobSource,ALL_FORMATS,CanvasSink,CanvasSource,AudioBufferSink,AudioBufferSource,Mp4OutputFormat,BufferTarget,getFirstEncodableVideoCodec}=Mediabunny;
 const[,W,H]=P.size,fps=30,vs=vidEls(P.slides[i]),src=[];let D=0,audio=null;
 for(const e of vs){const m=media.get(e.m),inp=new Input({source:new BlobSource(m.blob),formats:ALL_FORMATS}),t=await inp.getPrimaryVideoTrack();if(!t||!await t.canDecode())throw Error('decode');
  const t0=e.t0||0,d=Math.max(.2,Math.min(e.t1||m.dur,m.dur)-t0),first=await t.getFirstTimestamp();D=Math.max(D,d);src.push({e,t,t0,d,first});
  if(!e.mute&&!audio){const a=await inp.getPrimaryAudioTrack();if(a&&await a.canDecode())audio={a,t0,d}}}
 const N=Math.max(1,Math.round(D*fps)),its=src.map(s=>{const q=Math.min(1,1920/Math.max(media.get(s.e.m).w,media.get(s.e.m).h));return new CanvasSink(s.t,{poolSize:3,...(q<1?{width:Math.round(media.get(s.e.m).w*q)}:{})}).canvasesAtTimestamps((function*(){for(let n=0;n<N;n++)yield Math.max(s.first,s.t0+Math.min(n/fps,s.d-.02))})())});
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),codec=await getFirstEncodableVideoCodec(['avc','hevc','vp9','av1'],{width:W,height:H,bitrate:9e6});if(!codec)throw Error('nocodec');if(codec!='avc')notAvc=1;
 const out=new Output({format:new Mp4OutputFormat({fastStart:'in-memory'}),target:new BufferTarget()}),cs=new CanvasSource(c,{codec,bitrate:9e6,keyFrameInterval:1});out.addVideoTrack(cs,{frameRate:fps});let as;if(audio){as=new AudioBufferSource({codec:'aac',bitrate:16e4});out.addAudioTrack(as)}
 await out.start();const last={};
 const vid=async()=>{for(let n=0;n<N;n++){for(let j=0;j<src.length;j++){const f=(await its[j].next()).value;if(f)last[src[j].e.id]=f.canvas}draw(x,P,i,1,{frames:last});await cs.add(n/fps,1/fps);if(n%6==0)prog&&prog(n/N)}cs.close()};
 const aud=async()=>{if(!as)return;for await(const b of new AudioBufferSink(audio.a).buffers(audio.t0,audio.t0+audio.d))await as.add(b.buffer);as.close()};
 await Promise.all([vid(),aud()]);await out.finalize();prog&&prog(1);return new Blob([out.target.buffer],{type:'video/mp4'})}
const isMov=i=>vidEls(P.slides[i]).length>0;
async function one(i,prog){const n=fname()+'-'+String(i+1).padStart(2,'0');if(isMov(i))return{name:n+'.mp4',blob:await movie(i,prog)};return{name:n+'.'+fmtX,blob:await still(i,fmtX)}}
function exportDlg(){lepas();
 endEdit();stop();const ph=P.slides.reduce((s,q)=>s+q.els.filter(e=>e.t=='text'&&e.ph).length,0),im=P.slides.reduce((s,q)=>s+q.els.filter(e=>e.t=='img'&&!e.m).length,0),mv=P.slides.filter((_,i)=>isMov(i)).length;
 dlg('Ekspor',`${seg('fmt',[['png','PNG'],['jpg','JPG']],fmtX)}${ph||im?`<p class="n">${[im&&im+' tempat foto masih kosong dan akan terlihat sebagai blok warna',ph&&ph+' teks contoh belum diisi dan tidak ikut diekspor'].filter(Boolean).join('. ')}.</p>`:''}${P.brand.show&&!P.brand.handle&&!P.brand.logo&&!P.brand.img?'<p class="n nkp"><span>Nama akun belum diisi, jadi slidenya tanpa nama.</span><button data-act="isinama">Isi sekarang</button></p>':''}<div class="row"><button class="go" style="flex:2;height:48px;margin:0" data-act="xzip">${ic('down')}${NAT?'Simpan ke galeri':'Unduh semua (ZIP)'}</button>${NAT?'<button class="alt" style="height:48px" data-act="xzip2">ZIP</button>':''}<button class="alt" style="height:48px" data-act="xpdf">PDF</button></div><div id="xp" hidden><p class="n" id="xt"></p><div class="bar"><b></b></div></div><section>${P.slides.map((_,i)=>`<div class="li"><canvas></canvas><div><strong>Slide ${i+1}</strong><small>${isMov(i)?'Video MP4':'Gambar'}</small></div><button class="ic" data-x1="${i}" aria-label="Unduh slide ${i+1}">${ic('down')}</button></div>`).join('')}</section>${mv?'<p class="n">Slide berisi video diekspor sebagai MP4 lengkap dengan suaranya. Biarkan layar menyala sampai selesai.</p>':''}`);
 $('#db').querySelectorAll('.li canvas').forEach((c,i)=>thumb(c,P,i,100,{}))}
const prog=(t,v)=>{const b=$('#xp');if(!b)return;b.hidden=false;$('#xt').textContent=t;b.querySelector('b').style.width=v*100+'%'};
async function job(f){if(busy)return;busy=true;notAvc=0;document.querySelectorAll('#dlg button').forEach(b=>b.disabled=true);try{prog('Menyiapkan font',.02);await fontsReady();await f()}catch(e){console.error(e);toast(e.message=='nocodec'?'Browser ini belum bisa membuat MP4. Pakai Chrome atau Edge terbaru.':e.message=='decode'?'Format video ini tidak bisa dibaca browser. Ubah dulu ke MP4 biasa (H.264).':'Ekspor gagal. Coba lagi.')}busy=false;if(notAvc)toast('Videonya jadi, tapi perangkat ini tidak bisa membuat H.264. Instagram mungkin menolaknya. Ekspor slide videonya lewat laptop.');document.querySelectorAll('#dlg button').forEach(b=>b.disabled=false);const b=$('#xp');if(b)b.hidden=true}
const xZip=()=>job(async()=>{const fs=[],n=P.slides.length;for(let i=0;i<n;i++){prog('Slide '+(i+1)+' dari '+n,i/n);fs.push(await one(i,v=>prog('Slide '+(i+1)+' dari '+n+', video '+Math.round(v*100)+'%',(i+v)/n)));await new Promise(r=>setTimeout(r))}prog('Membungkus',1);await saveFile(fname()+'.zip',await zip(fs))});
const xAll=()=>job(async()=>{const n=P.slides.length;for(let i=0;i<n;i++){const l='Slide '+(i+1)+' dari '+n;prog(l,i/n);const f=await one(i,v=>prog(l+', video '+Math.round(v*100)+'%',(i+v)/n));await natSave(f.name,f.blob)}lkOn()&&lkAkhir();toast(n+' slide tersimpan di galeri, album Bedaunik.')});
const x1=i=>job(async()=>{const f=await one(i,v=>prog('Video '+Math.round(v*100)+'%',v));await saveFile(f.name,f.blob)});
const xPdf=()=>job(async()=>{const a=[];for(let i=0;i<P.slides.length;i++){prog('Slide '+(i+1),i/P.slides.length);a.push(await still(i,'jpg'))}await saveFile(fname()+'.pdf',await pdf(a,P.size[1],P.size[2]))});
async function projFile(all){
 await saveNow();toast('Menyiapkan file');let recs=[P];if(all){recs=await tx('proj','readonly',s=>s.getAll()).catch(()=>[]);if(!recs.some(r=>r.id==P.id))recs.push(P)}
 const fs=[],idx=[],ids=new Set(recs.flatMap(r=>[...mids(r)]));
 for(const id of ids){const m=media.get(id)||await tx('media','readonly',s=>s.get(id)).catch(()=>null);if(m&&m.blob){const n='media/'+idx.length;idx.push({id,kind:m.kind,name:m.name,type:m.blob.type,file:n});fs.push({name:n,blob:m.blob})}}
 fs.unshift({name:'geser.json',blob:new Blob([JSON.stringify(all?{v:2,all:recs,media:idx}:{v:1,p:P,media:idx})])});
 await saveFile(all?'bedaunik-cadangan-'+new Date().toLocaleDateString('sv')+'.zip':fname()+'-proyek.zip',await zip(fs))}
$('#fproj').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;try{const z=await unzip(f),j=JSON.parse(await z['geser.json'].text());if(!(j.all?j.all.length:j.p.slides.length))throw 0;await saveNow();
 for(const m of j.media){const r={id:m.id,kind:m.kind,name:m.name,blob:new Blob([z[m.file]],{type:m.type})};await tx('media','readwrite',s=>s.put(r)).catch(()=>{});if(!j.all||m.kind=='font')await mount(r)}
 if(j.all){let n=0;for(const p of j.all){const o=await tx('proj','readonly',s=>s.get(p.id));if(o&&o.at>=p.at)continue;if(o&&(o.slides||o.art)){const c=clone(o);c.name=(c.name+' (sebelum dipulihkan)').slice(0,80);c.at=o.at;await tx('proj','readwrite',s=>s.put(c))}await tx('proj','readwrite',s=>s.put(p));bkAdd(p.id);n++;if(p.id==P.id)openP(p)}await kitsLoad();toast(n?n+' isi cadangan dipulihkan.':'Semua isi cadangan sudah ada di sini.');return projects()}
 j.p.id=uid();openP(j.p);save();toast('Proyek dibuka')}catch(e){console.warn(e);toast('Ini bukan file proyek yang utuh.')}};

// ---- klik ----
const mvEl=d=>{const a=S().els,i=a.findIndex(e=>e.id==sel),j=i+d;if(i<0||j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];commit(false)};
const delEl=()=>{if(!E())return;S().els=S().els.filter(e=>e.id!=sel);sel=null;commit()};
const full=()=>P.slides.length>=20&&(toast('Maksimal 20 slide.'),1);
const ACT={'nk-contoh':()=>{$('#nk').value=CONTOH;$('#nk').oninput()},'mu-baru':()=>{MU=null;mulai(1,'brand')},'mu-1':()=>mulai(1),'mu-2':()=>{muBaca();mulai(2)},'mu-3':muSimpan,'mu-logo':()=>{muBaca();pickCb=async f=>{MU.img=(await addMedia(f[0])).id;mulai(1)};$('#fmedia').click()},'mu-nologo':()=>{muBaca();MU.img='';mulai(1)},'mu-naskah':async()=>{await saveNow();muKosong();MU=null;naskah()},'mu-tpl':()=>{MU=null;gallery()},'mu-nanti':()=>{MU=null;$('#dlg').close();panel()},'lk-foto':()=>{for(let i=0;i<P.slides.length;i++){const e=P.slides[i].els.find(e=>e.t=='img'&&!e.m);if(e){goSlide(i);sel=e.id;refresh();return pickFor(e.id)}}},'lk-teks':()=>preview(),'lk-x':()=>lkAkhir(),'nk-ganti':()=>runNaskah(1),'nk-ulang':()=>{$('#nk').value=NK.src;$('.nku').remove();$('#nk').oninput();$('#nk').focus()},isinama:()=>{$('#dlg').close();openTab('atur',1);setTimeout(()=>{const e=$('#b-handle');if(e){e.scrollIntoView({block:'center'});e.focus()}},60)},'nk-all':()=>gallery('tpl','naskah'),tpl:()=>gallery('tpl'),tulis:()=>tulisan(),'a-new':()=>artOpen(null),'a-back':()=>{artFlush();$('#aw').classList.remove('ed');artList()},'a-car':artCarousel,'a-copy':artCopy,'a-txt':()=>saveFile(artFile(ART.name)+'.txt',new Blob([(ART.name?ART.name+'\n\n':'')+ART.body],{type:'text/plain'})),'a-dup':async()=>{await artFlush();const c={...ART,id:uid(),name:(ART.name||'Tanpa judul')+' salinan',st:'Draft',at:Date.now()};await putRec(c);await artList();artOpen(c.id)},'a-del':artDel,'a-link':async()=>{await artFlush();P.art=P.art==ART.id?null:ART.id;save();await saveNow();artLinks()},restyle:()=>gallery('tpl','restyle'),undo:()=>go(-1),redo:()=>go(1),projects,preview,export:exportDlg,close:()=>busy||$('#dlg').close(),play,naskah:()=>naskah(),
 'nk-new':nkNew,'nk-add':()=>runNaskah(0),'add-text':()=>{const e=addText();startEdit(e)},'add-img':()=>{pickCb=null;$('#fmedia').click()},
 'add-label':()=>{const[,W,H]=P.size;newEl({t:'text',text:'Label',x:M,y:H*.1,w:460,h:80,fs:36,f:'body',b:1,c:'onAccent',al:'left',va:'top',lh:1.35,box:'hug',bc:'accent',br:60})},
 'add-box':()=>newEl(B(P.size[1]*.25,P.size[2]*.35,P.size[1]*.5,P.size[2]*.3,'b1',{r:32,deco:undefined})),'add-circle':()=>newEl({t:'circle',x:P.size[1]/2-180,y:P.size[2]/2-180,w:360,h:360,c:'accent'}),
 'add-shape':()=>{dlg('Tambah hiasan',`<div class="shp big">${SHAPES.map(a=>`<button data-shadd="${a[0]}"><canvas data-shp="${a[0]}" width="96" height="96"></canvas>${a[1]}</button>`).join('')}</div>`);shpThumb($('#db'))},'add-line':()=>newEl({t:'line',x:M,y:P.size[2]/2,w:P.size[1]-M*2,h:40,c:'text',th:8}),'add-arrow':()=>newEl({t:'arrow',x:P.size[1]*.3,y:P.size[2]/2-60,w:P.size[1]*.4,h:120,c:'accent',th:10,cv:1}),
 type:()=>startEdit(E()),replace:()=>pickFor(sel),crop:()=>{if(tab!='edit'&&!small())tab='edit';crop=!crop;refresh()},style:()=>openTab('edit',1),dup:()=>dupEl(),many:()=>{many=!many;if(!many)multi=[];refresh()},group:()=>{const id=uid(),a=ME();a.forEach(e=>e.g=id);const i=Math.max(...a.map(e=>S().els.indexOf(e)));const rest=S().els.filter((e,j)=>!a.includes(e)),n=S().els.slice(0,i+1).filter(e=>!a.includes(e)).length;S().els=[...rest.slice(0,n),...a,...rest.slice(n)];many=false;commit();toast('Jadi satu grup. Ketuk dua kali untuk mengubah satu elemen di dalamnya.')},ungroup:()=>{ME().forEach(e=>delete e.g);commit()},mdup:()=>dupMany(),mdel:()=>{const a=ME();S().els=S().els.filter(e=>!a.includes(e));multi=[];many=false;commit()},'z-in':()=>zoomBy(1.25),'z-out':()=>zoomBy(.8),'z-fit':()=>setZoom(1,0,0),bkpick:bkPick,bkgo:()=>bkStart(true),bkoff:bkOff,yt:()=>ytDlg(),'yt-rec':ytRec,'yt-stop':()=>REC&&REC.stop(),up:()=>mvEl(1),lock:()=>{const e=E();e.lk=e.lk?0:1;commit();if(e.lk)toast('Terkunci. Pilih lewat daftar Lapisan di tab Edit untuk membukanya.')},same,kit:saveKit,astpl:asTpl,dn:()=>mvEl(-1),del:delEl,desel:()=>{many=false;select(null)},
 's-add':()=>{if(full())return;P.slides.push(newSlide(P,'t1'));cur=P.slides.length-1;sel=null;mode='ganti';commit();openTab('layout',1);toast(`Slide ${cur+1} ditambahkan. Layoutnya bisa kamu ganti.`)},'s-dup':()=>{if(full())return;const s=JSON.parse(JSON.stringify(S()));s.id=uid();s.els.forEach(e=>e.id=uid());P.slides.splice(cur+1,0,s);cur++;sel=null;commit()},
 's-left':()=>shift(-1),'s-right':()=>shift(1),'s-del':()=>{if(P.slides.length<2)return toast('Carousel butuh minimal satu slide.');P.slides.splice(cur,1);cur=Math.min(cur,P.slides.length-1);sel=null;commit();toast('Slide dihapus. Bisa diurungkan.')},
 logo:()=>{pickCb=async f=>{P.brand.img=(await addMedia(f[0])).id;commit()};$('#fmedia').click()},nologo:()=>{P.brand.img='';commit()},pfile:()=>projFile(),pall:()=>projFile(1),popen:()=>$('#fproj').click(),upfont:()=>$('#ffont').click(),xzip:()=>NAT?xAll():xZip(),xzip2:()=>xZip(),guide,cekver:()=>cekVer(),xpdf:xPdf};
const shift=d=>{const j=cur+d;if(j<0||j>=P.slides.length)return;const[s]=P.slides.splice(cur,1);P.slides.splice(j,0,s);cur=j;commit()};
function openTab(t,force){const b=document.body.classList;if(small()&&!force&&tab==t&&b.contains('sheet'))b.remove('sheet');else{tab=t;if(small())b.add('sheet')}panel()}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.act)return ACT[d.act]();if(d.slide!=null)return dragged?0:goSlide(+d.slide);if(d.tab){if(d.tab=='layout')mode='ganti';return openTab(d.tab)}
 if(d.set=='fmt'){fmtX=d.v;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));return}
 if(d.set){setVal(d.set,d.v);if(!/^(mode|scope|size|ui)$/.test(d.set))commit();return}
 if(d.lay){if(mode=='baru'){if(full())return;P.slides.splice(++cur,0,newSlide(P,d.lay));sel=null}else{relayout(P,S(),d.lay);sel=null}return commit()}
 if(d.restyle){restyle(d.restyle,GAL.st);$('#dlg').close();return toast('Template diganti. Bisa diurungkan.')}
 if(d.new){await saveNow();const p=startStyle(fromTpl(TPL.find(t=>t.id==d.new),P));$('#dlg').close();openP(p);save();gcMedia();return}
 if(d.open){await saveNow();const p=await tx('proj','readonly',s=>s.get(d.open));if(p){$('#dlg').close();openP(p);try{localStorage.geserLast=p.id}catch(e){}}return}
 if(d.copyp){const p=await tx('proj','readonly',s=>s.get(d.copyp));p.id=uid();p.name+=' salinan';p.at=Date.now()-1;await tx('proj','readwrite',s=>s.put(p));bkAdd(p.id);return galList()}
 if(d.usetpl){await saveNow();const p=clone(await tx('proj','readonly',s=>s.get(d.usetpl)));delete p.tpl;useKit(p,KITS.find(k=>k.id==newKit));$('#dlg').close();openP(p);save();return}
 if(d.newkit!=null){ingat(d.newkit);return galList()}if(d.galst){GAL.st=d.galst;return galList()}
 if(d.mug!=null){MU.g=+d.mug;return mulai(2)}
 if(d.nkst){NK.st=d.nkst;return nkGaya()}if(d.nktp!=null){NK.tp=d.nktp;$('#nkg').querySelectorAll('[data-nktp]').forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});return}
 if(d.nkpick){NK.tp=d.nkpick;return $('#dlg').close()}if(d.fav)return favKlik(d.fav,b)
 if(d.gtab){GAL.tab=d.gtab;return galList()}if(d.gcat){GAL.cat=d.gcat;GAL.q=$('#gq').value='';return galList()}
 if(d.kit!=null){if(!d.kit)return;useKit(P,KITS.find(k=>k.id==d.kit));ingat(d.kit);commit();return toast('Brand diterapkan. Bisa diurungkan.')}
 if(d.delkit){if(!d.sure){d.sure=1;return toast('Ketuk sekali lagi untuk menghapus brand ini.')}await delRec(d.delkit);await kitsLoad();return panel()}
 if(d.art)return artOpen(d.art);if(d.af!=null){AF.st=d.af;return artList(1)}if(d.ap!=null){AF.pr=d.ap;return artList(1)}if(d.amk)return artMark(d.amk);
 if(d.ast){ART.st=d.ast;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));artDirty=true;await artFlush();return artList()}
 if(d.lcat){layCat=d.lcat;return panel()}
 if(d.al)return align(d.al);
 if(d.pick){sel=null;return select(d.pick)}if(d.lk){const x=S().els.find(x=>x.id==d.lk);x.lk=x.lk?0:1;return commit()}
 if(d.delp){if(!d.sure){d.sure=1;b.style.color='var(--hot)';return toast('Ketuk sekali lagi untuk menghapus selamanya.')}await delRec(d.delp);await gcMedia();return galList()}
 if(d.fill)return pickFor(d.fill);
 if(d.themeI!=null){const t={...THEMES[d.themeI]};if(scopeAll){P.theme=t;P.grad=null;P.slides.forEach(s=>{delete s.th;delete s.grad})}else{S().th=t;S().grad=null}return commit()}
 if(d.grad!=null){const v=d.grad===''?null:GRADS[d.grad];if(scopeAll){P.grad=v;P.slides.forEach(s=>delete s.grad)}else S().grad=v;return commit()}
 if(d.shadd){const k=d.shadd,[,W,H]=P.size,[w,h]={bubble:[520,300],ticket:[420,600],tape:[340,96],scribble:[480,130],wave:[480,110],halftone:[620,620],dots:[360,360],speed:[W,H],bookmark:[190,260]}[k]||[280,280];$('#dlg').close();newEl({t:'shape',k,x:(W-w)/2,y:(H-h)/2,w,h,c:k=='speed'?'b2':'accent'});if(k=='speed'){const a=S().els;a.unshift(a.pop());commit()}return}
 if(d.shk){const e=E();if(e){e.k=d.shk;commit()}return}
 if(d.pair){P.fonts=PAIRS[d.pair].slice(0,2);cache.clear();return commit()}
 if(d.font){fontFor=d.font=='el'?'el':+d.font;return fontDlg()}if(d.fcat){ftCat=d.fcat;$('#fq').value='';return fontList()}if(d.pickf)return setFont(d.pickf);
 if(d.gfont){const q=$('#fq').value.trim().replace(/\s+/g,' ').replace(/["'\\<>]/g,'').replace(/(^|\s)[a-z]/g,c=>c.toUpperCase());await fontCss(q);if(fontState['bad:'+q])return toast('Font “'+q+'” tidak ditemukan. '+(navigator.onLine?'Cek ejaannya.':'Font di luar daftar butuh internet, atau unggah filenya.'));return setFont(q)}
 if(d.pv){const v=$('.pv');return v.scrollBy({left:d.pv*v.clientWidth,behavior:'smooth'})}if(d.x1)return x1(+d.x1);
 const e=E();if(!e)return;const[,W,H]=P.size;
 if(d.wrap){const t=$('#pbody [data-text]'),a=t.selectionStart,z=t.selectionEnd,w=d.wrap;let v=t.value;if(!v)return t.focus();if(w=='- ')v=v.split('\n').every(l=>/^- /.test(l))?v.replace(/^- /gm,''):v.split('\n').map(l=>/^- /.test(l)||!l?l:'- '+l).join('\n');else{const s=v.slice(a,z)||v;v=a==z?w+v+w:v.slice(0,a)+w+s.trim()+w+(/\s$/.test(s)?' ':'')+v.slice(z)}e.text=v;delete e.ph;return commit()}
 if(d.shape=='full'){Object.assign(e,{x:0,y:0,w:W,h:H,r:0,rot:0});S().els=[e,...S().els.filter(x=>x!=e)];return commit()}
 if(d.shape=='round'){const q=Math.min(e.w,e.h);Object.assign(e,{x:e.x+(e.w-q)/2,y:e.y+(e.h-q)/2,w:q,h:q,r:999});return commit()}
 if(d.pos){({l:()=>e.x=M,cx:()=>e.x=(W-e.w)/2,r:()=>e.x=W-M-e.w,t:()=>e.y=M,cy:()=>e.y=(H-e.h)/2,b:()=>e.y=H-M-e.h})[d.pos]();commit()}});
document.addEventListener('input',ev=>{const t=ev.target,d=t.dataset;
 if(d.k){setVal(d.k,+t.value);t.nextElementSibling.textContent=fmt(t.value,d.f);paint()}
 else if(d.text){const e=S().els.find(x=>x.id==d.text);if(e){if(t.value||!t.placeholder||!e.ph)e.text=t.value;delete e.ph;paint()}}
 else if(d.color){setVal(d.color,t.value);paint()}
 else if(d.tc){const h=scopeAll?P.theme:(S().th={...P.theme,...S().th});h[d.tc]=t.value;h.name='';if(d.tc=='bg'){if(scopeAll)P.grad=null;else S().grad=null}t.parentNode.firstChild.style.background=t.value;paint()}
 else if(d.b){P.brand[d.b]=t.value;if(d.b=='handle')try{localStorage.bccHandle=t.value.trim()}catch(e){}paint()}
 else if(d.cal){const e=E();if(e){e[d.cal]=t.value;paint()}}
 else if(t.id=='pname')P.name=t.value});
document.addEventListener('change',ev=>{const t=ev.target,d=t.dataset;
 if(d.ck){const v=t.checked?1:0,q=d.ck;if(q=='safe'){safeOn=!!v;return paint()}if(q=='s.nob')S().nob=v;else if(q.startsWith('b.'))P.brand[q.slice(2)]=v;else E()&&(E()[q]=v);commit()}
 else if(d.k||d.text||d.b||d.cal||t.id=='pname')commit(false);else if(d.color||d.tc)commit()});
$('#pname').onkeydown=e=>{if(e.key=='Enter')e.target.blur()};
let clip=null;addEventListener('keyup',ev=>{if(ev.key==' '){hand=false;$('#stage').style.cursor=''}});
addEventListener('keydown',ev=>{
 if(/TEXTAREA|INPUT/.test(ev.target.tagName)&&ev.target.type!='range'&&ev.target.type!='checkbox'||$('#dlg').open)return;const c=ev.ctrlKey||ev.metaKey,K=ev.key.toLowerCase(),e=E(),ms=ME();
 if(K==' '&&(ev.target==document.body||ev.target.id=='stage')){ev.preventDefault();hand=true;$('#stage').style.cursor='grab';return}
 if(c&&/^[=+\-0]$/.test(K)){ev.preventDefault();return K=='0'?setZoom(1,0,0):zoomBy(K=='-'?.8:1.25)}
 if(c&&K=='a'){ev.preventDefault();return pick(S().els.filter(e=>!e.lk&&!cover(e)).map(e=>e.id))}
 if(c&&K=='g'){ev.preventDefault();return ms.length?ACT[ev.shiftKey?'ungroup':'group']():0}
 if(ms.length){if(c&&K=='d'){ev.preventDefault();return dupMany()}if(c&&K=='c'){clip=JSON.stringify(ms);return}if(K=='delete'||K=='backspace'){ev.preventDefault();return ACT.mdel()}
  if(K=='escape')return ACT.desel();if(K.startsWith('arrow')){ev.preventDefault();const s=ev.shiftKey?20:2;ms.forEach(e=>{if(K=='arrowleft')e.x-=s;if(K=='arrowright')e.x+=s;if(K=='arrowup')e.y-=s;if(K=='arrowdown')e.y+=s});paint();clearTimeout(window._ak);window._ak=setTimeout(()=>commit(false),350);return}}
 if(c&&K=='z'){ev.preventDefault();go(ev.shiftKey?1:-1)}else if(c&&K=='y'){ev.preventDefault();go(1)}else if(c&&K=='d'){ev.preventDefault();e?dupEl():ACT['s-dup']()}
 else if(c&&K=='c'&&e)clip=JSON.stringify(e);else if(c&&K=='v'&&clip){ev.preventDefault();{const q=JSON.parse(clip);Array.isArray(q)?dupMany(q):dupEl(q)}}
 else if(ev.target.type=='range')return;
 else if((K=='delete'||K=='backspace')&&e){ev.preventDefault();delEl()}else if(K=='escape')crop?(crop=false,refresh()):select(null);else if(K=='enter'&&e&&e.t=='text'&&ev.target==document.body){ev.preventDefault();startEdit(e)}
 else if(K.startsWith('arrow')){const s=ev.shiftKey?20:2;if(e){ev.preventDefault();if(K=='arrowleft')e.x-=s;if(K=='arrowright')e.x+=s;if(K=='arrowup')e.y-=s;if(K=='arrowdown')e.y+=s;paint();clearTimeout(window._ak);window._ak=setTimeout(()=>commit(false),350)}else if(K=='arrowleft')goSlide(cur-1);else if(K=='arrowright')goSlide(cur+1)}});

// ---- urutkan slide dengan seret (tahan dulu di layar sentuh) ----
let dr=null,dragged=false;
{const box=$('#thumbs');
box.addEventListener('pointerdown',ev=>{const b=ev.target.closest('[data-slide]');dragged=false;if(!b||P.slides.length<2)return;dr={i:+b.dataset.slide,x:ev.clientX,on:false,touch:ev.pointerType=='touch'};if(dr.touch)dr.t=setTimeout(()=>{if(dr){start();navigator.vibrate?.(12)}},320)});
const start=()=>{endEdit(1);stop();dr.on=dragged=true;cur=dr.i;sel=null;box.classList.add('drag');thumbsUI()};
addEventListener('pointermove',ev=>{if(!dr)return;if(!dr.on){if(Math.abs(ev.clientX-dr.x)>6){if(dr.touch){clearTimeout(dr.t);dr=null;return}start()}else return}
 const bs=[...box.querySelectorAll('[data-slide]')];let j=bs.findIndex(b=>{const r=b.getBoundingClientRect();return ev.clientX<r.left+r.width/2});if(j<0)j=bs.length;if(j>cur)j--;
 if(j!=cur){const[s]=P.slides.splice(cur,1);P.slides.splice(j,0,s);cur=j;thumbsUI();paint()}
 const r=box.getBoundingClientRect();if(ev.clientX>r.right-30)box.scrollLeft+=12;if(ev.clientX<r.left+30)box.scrollLeft-=12});
const end=()=>{if(!dr)return;clearTimeout(dr.t);const on=dr.on;dr=null;box.classList.remove('drag');if(on){commit();setTimeout(()=>dragged=false,60)}};addEventListener('pointerup',end);addEventListener('pointercancel',end);
box.addEventListener('touchmove',ev=>{if(dr&&dr.on)ev.preventDefault()},{passive:false});box.addEventListener('contextmenu',ev=>ev.preventDefault())}

// ---- brand kit, template sendiri, samakan gaya ----
let KITS=[],newKit=keep('geserNew')||'light';
// gaya awal carousel baru: terang, gelap, warna template, atau brand kit
const startStyle=p=>{const i={light:0,dark:1}[newKit];if(i!=null&&p.own)delete p.own;else if(i!=null){p.theme={...THEMES[i]};p.grad=null}else useKit(p,KITS.find(k=>k.id==newKit));return p};
const kitsLoad=async()=>{try{const a=await tx('proj','readonly',s=>s.getAll());FAV=a.find(p=>p.id=='favorit')?.favs||[];KITS=a.filter(p=>p.kit).sort((a,b)=>a.name.localeCompare(b.name))}catch(e){}};
const kitChips=()=>KITS.length?`<div class="chips">${KITS.map(x=>`<span class="kc"><button data-kit="${x.id}"><em style="background:${x.theme.bg}"></em><em style="background:${x.theme.accent}"></em>${esc(x.name)}</button><button data-delkit="${x.id}" aria-label="Hapus brand kit ${esc(x.name)}">${ic('x')}</button></span>`).join('')}</div>`:'';
const GAYA={now:'Seperti sekarang',light:'Terang',dark:'Gelap',tpl:'Warna template'};
const gayaChips=(d,v,l=['light','dark','tpl'])=>`<div class="chips">${KITS.map(k=>[k.id,k.name]).concat(l.map(x=>[x,GAYA[x]])).map(([i,n])=>`<button data-${d}="${i}" class="${v==i?'on':''}" aria-pressed="${v==i}">${esc(n)}</button>`).join('')}</div>`;
const gayaAda=x=>/^(light|dark|tpl)$/.test(x)||KITS.some(k=>k.id==x),ingat=x=>{newKit=x;keep('geserNew',x)};
// brand yang sedang dipakai sebuah carousel
const kitOf=p=>{const j=o=>JSON.stringify([o.fonts,Object.entries(o.theme).sort()]),l=KITS.filter(k=>j(k)==j(p));return l.find(k=>k.brand.handle==p.brand.handle)||l[0]};
// template favorit: tersimpan di brand kit, atau di catatan umum kalau tidak memakai brand. Dua-duanya ikut cadangan
let FAV=[];const favs=st=>(KITS.find(k=>k.id==st)||{fav:FAV}).fav||[];
const favBtn=(id,on)=>`<button class="ic fv ${on?'on':''}" data-fav="${id}" aria-pressed="${!!on}" aria-label="Favorit" title="Favorit">${ic('star')}</button>`;
async function favKlik(id,b){const st=galSt(),k=KITS.find(k=>k.id==st),l=favs(st),on=!l.includes(id),n=on?[...l,id]:l.filter(x=>x!=id);
 if(k)await putRec(Object.assign(k,{fav:n,at:Date.now()}));else{FAV=n;await putRec({id:'favorit',favs:n,at:Date.now()})}
 b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const c=$('#gf .chips'),f=c&&c.querySelector('[data-gcat=Favorit]');if(c&&n.length&&!f)c.insertAdjacentHTML('afterbegin','<button data-gcat="Favorit">Favorit</button>');else if(!n.length)f?.remove();
 toast(on?`Masuk favorit${k?' '+k.name:''}. Muncul paling depan di sini dan di Naskah.`:'Dikeluarkan dari favorit.')}
const pakai=(p,k)=>{p.brand={...p.brand,...k.brand};p.fonts=[...k.fonts];p.theme={...k.theme};p.grad=k.grad;p.pat=k.pat||'';p.grain=k.grain||0};
function useKit(p,k){if(!k)return;pakai(p,k);p.slides.forEach(s=>{delete s.th;delete s.grad});cache.clear();loadMedia(p).then(refresh)}
const kitNama=()=>(P.brand.logo||P.brand.handle||'Brand saya').replace(/^@/,'').trim()||'Brand saya';
async function saveKit(){const name=kitNama();const o=KITS.find(k=>k.name==name),k={id:o?o.id:uid(),kit:1,name,brand:{...P.brand},fonts:[...P.fonts],theme:{...P.theme},grad:P.grad,pat:P.pat,grain:P.grain,fav:o?.fav||[],at:Date.now()};await putRec(k);await kitsLoad();ingat(k.id);panel();toast(`Brand “${name}” ${o?'diperbarui':'disimpan'}.`)}
const clone=p=>{p=JSON.parse(JSON.stringify(p));p.id=uid();p.at=Date.now();return p};
async function asTpl(){const p=clone(P);p.tpl=1;await putRec(p);toast('Tersimpan di Carousel saya, bagian Template saya.')}
function same(){const e=E();let n=0;P.slides.forEach(s=>s.els.forEach(x=>{if(x!=e&&x.t=='text'&&x.slot==e.slot&&!x.deco){['f','b','fs','lh','ls','up','al','c','sdw','box','bc','br'].forEach(q=>e[q]===undefined?delete x[q]:x[q]=e[q]);n++}}));commit();toast(n?n+' teks disamakan. Bisa diurungkan.':'Belum ada teks sejenis di slide lain.')}
async function putRec(r){try{await tx('proj','readwrite',s=>s.put(r));bkAdd(r.id)}catch(e){toast('Browser menolak menyimpan.')}}

// ---- status dan hapus ----
function status(){$('#saved').textContent=BK.on?BK.jobs.size?'Mencadangkan':'Tersimpan dan dicadangkan':'Tersimpan di perangkat ini';const b=$('#bk');b.hidden=!BK.can||BK.on;b.textContent=BK.dir?'Lanjutkan cadangan':'Atur cadangan'}
async function delRec(id){const o=await tx('proj','readonly',s=>s.get(id));await tx('proj','readwrite',s=>s.delete(id));if(BK.dir&&!BK.on){const l=(await tx('meta','readonly',s=>s.get('bkdel')))?.v||[];await tx('meta','readwrite',s=>s.put({id:'bkdel',v:[...l,id]}))}if(BK.on)try{const keep=new Set((await tx('proj','readonly',s=>s.getAll())).concat(P||[]).flatMap(p=>[...mids(p)]));await(await BK.dir.getDirectoryHandle('carousel')).removeEntry(id+'.json');const d=await BK.dir.getDirectoryHandle('media');for(const m of o?mids(o):[])if(!keep.has(m)&&BK.have.has(bkName(m))){await d.removeEntry(bkName(m));BK.have.delete(bkName(m))}}catch(e){console.warn(e)}}

// ---- cadangan otomatis ke folder laptop (tanpa internet) ----
// carousel/<id>.json ditulis ulang tiap berubah, media/<id> cukup sekali.
const BK={can:!window.claude&&!!window.showDirectoryPicker,on:false,dir:null,jobs:new Set(),have:new Set()};let bt,bkBusy=false;
const bkName=m=>encodeURIComponent(m).replace(/%/g,'_');
const bkWrite=async(d,n,b)=>{const w=await(await d.getFileHandle(n,{create:true})).createWritable();await w.write(b);await w.close()};
function bkAdd(id){if(!BK.on)return;BK.jobs.add(id);clearTimeout(bt);bt=setTimeout(bkFlush,1500)}
async function bkFlush(){
 if(bkBusy||!BK.on)return;bkBusy=true;status();
 try{const cd=await BK.dir.getDirectoryHandle('carousel',{create:true}),md=await BK.dir.getDirectoryHandle('media',{create:true});
  while(BK.jobs.size){const id=[...BK.jobs][0],p=await tx('proj','readonly',s=>s.get(id));if(p){const list=[];for(const m of mids(p)){const r=await tx('media','readonly',s=>s.get(m));if(!r)continue;const n=bkName(m);if(!BK.have.has(n)){await bkWrite(md,n,r.blob);BK.have.add(n)}list.push({id:m,kind:r.kind,name:r.name,type:r.blob.type,file:n})}await bkWrite(cd,id+'.json',JSON.stringify({v:2,all:[p],media:list}))}BK.jobs.delete(id)}}
 catch(e){console.warn('cadangan',e);BK.on=false;toast(e.name=='NotFoundError'?'Folder cadangan tidak ditemukan. Pilih lagi di tab Brand & ukuran.':e.name=='QuotaExceededError'?'Disk penuh, cadangan berhenti.':'Cadangan berhenti. Tekan “Lanjutkan cadangan” di atas.')}
 bkBusy=false;status();if(BK.jobs.size&&BK.on)bkFlush()}
async function bkStart(ask){
 if(!BK.dir)return ask?bkPick():0;const o={mode:'readwrite'};let q=await BK.dir.queryPermission(o);if(q!='granted'&&ask)q=await BK.dir.requestPermission(o).catch(()=>'denied');if(q!='granted'){status();return}
 try{BK.have=new Set();const md=await BK.dir.getDirectoryHandle('media',{create:true});for await(const n of md.keys())BK.have.add(n);BK.on=true;const gone=(await tx('meta','readonly',s=>s.get('bkdel')))?.v||[];if(gone.length){const cd=await BK.dir.getDirectoryHandle('carousel',{create:true});for(const id of gone)await cd.removeEntry(id+'.json').catch(()=>{});await tx('meta','readwrite',s=>s.delete('bkdel'))}const n=await bkRestore();for(const p of await tx('proj','readonly',s=>s.getAll()))BK.jobs.add(p.id);await bkFlush();if(BK.on&&ask)toast(n?n+' carousel dipulihkan dari folder, dan cadangan otomatis aktif.':'Cadangan otomatis aktif.')}
 catch(e){console.warn(e);BK.on=false;toast('Folder itu tidak bisa dipakai. Pilih folder lain di tab Brand & ukuran.')}status();panel()}
async function bkPick(){let d;try{d=await showDirectoryPicker({id:'geser',mode:'readwrite',startIn:'documents'})}catch(e){if(e.name!='AbortError')toast('Folder itu tidak bisa dipakai. Pilih folder lain, misalnya di Dokumen.');return}
 BK.dir=d;await tx('meta','readwrite',s=>s.put({id:'bkdir',v:d})).catch(()=>{});await bkStart(true)}
async function bkOff(){BK.on=false;BK.dir=null;BK.jobs.clear();await tx('meta','readwrite',s=>s.delete('bkdir'));status();panel();toast('Cadangan otomatis dimatikan. File yang sudah ada di folder tidak dihapus.')}
async function bkRestore(){ // ambil carousel di folder yang belum ada atau lebih baru daripada yang di browser
 let cd,n=0;try{cd=await BK.dir.getDirectoryHandle('carousel')}catch(e){return 0}const md=await BK.dir.getDirectoryHandle('media');
 for await(const[nm,h]of cd.entries()){if(!nm.endsWith('.json'))continue;try{const j=JSON.parse(await(await h.getFile()).text()),p=j.all[0],o=await tx('proj','readonly',s=>s.get(p.id));if(o&&o.at>=p.at)continue;
  for(const m of j.media){if(await tx('media','readonly',s=>s.getKey(m.id)))continue;const f=await(await md.getFileHandle(m.file)).getFile(),r={id:m.id,kind:m.kind,name:m.name,blob:new Blob([await f.arrayBuffer()],{type:m.type})};await tx('media','readwrite',s=>s.put(r));if(m.kind=='font')await mount(r)}
  if(o&&(o.slides||o.art)){const c=clone(o);c.name=(c.name+' (sebelum dipulihkan)').slice(0,80);await tx('proj','readwrite',s=>s.put(c))}
  await tx('proj','readwrite',s=>s.put(p));n++;if(P&&p.id==P.id&&!dirty)openP(p)}catch(e){console.warn(nm,e)}}
 if(n)await kitsLoad();return n}

// ---- layar mulai: brand dan carousel pertama dalam tiga langkah ----
const CONTOH=`Meja rapi dalam sepuluh menit
Cukup dilakukan sebelum pulang

1. Kosongkan dulu
Pindahkan semua barang supaya kelihatan mana yang menumpuk.

2. Pilah jadi tiga
Dipakai tiap hari, sesekali, dan tidak pernah.

Yang perlu ada di meja
- Laptop
- Buku catatan
- Air minum

Mejamu tim rapi atau tim ramai?
Ceritakan di komentar`;
const GAYAKU=[['Tegas','Laut',['Barlow Condensed','Source Serif 4'],'#ffd23f'],['Bersih','Terang',['Schibsted Grotesk','Source Serif 4']],['Hangat','Kopi',['Yeseva One','Josefin Sans']],['Segar','Mint',['Young Serif','Zen Kaku Gothic New']],['Ceria','Mentega',['Lilita One','Nunito']],['Malam','Gelap',['Bricolage Grotesque','Newsreader']]];
let MU=null;
const muKit=i=>{const[,t,f,a]=GAYAKU[i];return{brand:{show:1,logo:MU.logo,handle:MU.handle,img:MU.img,num:0,swipe:1,bar:0,dash:0},fonts:[...f],theme:{...THEMES.find(x=>x.name==t),...(a?{accent:a}:{})},grad:null,pat:'',grain:0}};
function muBaca(){if($('#mu-h')){let h=$('#mu-h').value.trim();if(h&&!/[\s@]/.test(h))h='@'+h;MU.handle=h;MU.logo=$('#mu-l').value.trim()}}
function mulai(n=1,mode){if(!MU)MU={handle:mode=='brand'?'':myHandle(),logo:'',img:'',g:0,mode:mode||'awal',id:null};
 const kaki=(a,b)=>`<div class="row muk">${a}${b}</div>`,ke=`<p class="n">Langkah ${n} dari 3</p>`;
 if(n==1)dlg(MU.mode=='brand'?'Brand baru':'Kenalan dulu, yuk',`${ke}<label><span>Nama akun</span><input type="text" id="mu-h" placeholder="@namaakun" maxlength="40" autocomplete="off" autocapitalize="none" value="${esc(MU.handle)}"></label><label><span>Nama brand <small>boleh kosong</small></span><input type="text" id="mu-l" placeholder="Misalnya Kedai Pagi" maxlength="24" autocomplete="off" value="${esc(MU.logo)}"></label><div class="row"><button class="alt" data-act="mu-logo">${ic('photo')}${MU.img?'Ganti logo':'Tambah logo'}</button>${MU.img?'<button class="alt" data-act="mu-nologo">Hapus logo</button>':''}</div><p class="n">Muncul kecil di tiap slide, supaya orang tahu ini buatanmu. Semuanya bisa diubah nanti.</p>${kaki('','<button class="go" data-act="mu-2">Lanjut</button>')}${MU.mode=='brand'?'':'<button class="lkb" data-act="popen">Pindah dari perangkat lain? Buka file cadangan</button>'}`);
 if(n==2)dlg('Pilih gaya yang cocok',`${ke}<div class="mug" role="group" aria-label="Gaya">${GAYAKU.map((g,i)=>`<button data-mug="${i}" class="${MU.g==i?'on':''}" aria-pressed="${MU.g==i}"><canvas></canvas><span>${g[0]}</span></button>`).join('')}</div>${kaki('<button class="alt" data-act="mu-1">Kembali</button>','<button class="go" data-act="mu-3">Pakai gaya ini</button>')}`);
 if(n==3)dlg('Mulai dari mana?',`${ke}<button class="muc" data-act="mu-naskah">${ic('paper')}<span><strong>Tempel naskah</strong><small>Tulisannya sudah ada? Langsung dipecah jadi slide.</small></span></button><button class="muc" data-act="mu-tpl">${ic('layout')}<span><strong>Pilih template</strong><small>Mulai dari desain jadi, lalu ganti isinya.</small></span></button>${MU.mode=='brand'?'<button class="lkb" data-act="mu-nanti">Nanti saja</button>':''}`);
 $('#dlg').classList.add('mu');muPaint();if(n==1&&!small())$('#mu-h').focus()}
function muPaint(){const l=document.querySelectorAll('[data-mug]');if(!l.length||!MU)return;const b=parseNaskah('Judul *carouselmu*\nSatu kalimat penjelas');
 l.forEach((e,i)=>{const p=fromTpl(TPL[0]);pakai(p,muKit(i));rakit(p,b,'now','');thumb(e.firstChild,p,0,320,{})})}
async function muSimpan(){const dasar=(MU.logo||MU.handle||'Brand saya').replace(/^@/,'')||'Brand saya';let nama=dasar,i=2;while(KITS.some(k=>k.name==nama&&k.id!=MU.id))nama=dasar+' '+i++;
 const k={...(KITS.find(k=>k.id==MU.id)||{fav:[]}),id:MU.id||uid(),kit:1,name:nama,...muKit(MU.g),at:Date.now()};MU.id=k.id;await putRec(k);await kitsLoad();ingat(k.id);if(MU.handle)try{localStorage.bccHandle=MU.handle}catch(e){}
 if(MU.mode=='awal'){if(keep('bccLangkah')!='off')keep('bccLangkah','on');if(!hist[1]&&!dirty)muKosong()}panel();mulai(3)}
function muKosong(){const p=fromTpl(TPL.find(t=>t.id=='kosong'));pakai(p,KITS.find(k=>k.id==MU.id));openP(p)}

// ---- mulai ----
async function boot(d={}){
 try{const fs=await tx('media','readonly',s=>s.getAllKeys());for(const x of fs)if(String(x).startsWith('font:'))await mount(await tx('media','readonly',s=>s.get(x)))}catch(e){}
 let p=d&&d.p,i=d&&d.cur||0;if(!p)try{const id=localStorage.geserLast;if(id)p=await tx('proj','readonly',s=>s.get(id))}catch(e){}
 await kitsLoad();openP(p||fromTpl(TPL[0]),p?Math.min(i,p.slides.length-1):0);if(!p&&!(d&&d.p)){const a=await tx('proj','readonly',s=>s.getAll()).catch(()=>[]);a.length?gallery('tpl'):mulai()}if(BK.can)try{const m=await tx('meta','readonly',s=>s.get('bkdir'));if(m){BK.dir=m.v;await bkStart(false)}}catch(e){console.warn(e)}status()}
window.claude?.hot?.snapshot?.(()=>P?{p:JSON.parse(JSON.stringify(P)),cur}:{});
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
