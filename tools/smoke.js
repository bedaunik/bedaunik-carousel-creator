// Uji cepat yang dijalankan di dalam aplikasi hasil build (desktop dan Android)
(async()=>{const r={ua:navigator.userAgent.match(/(Electron|Chrome)\/[\d.]+/g)?.join(' ')},wait=t=>new Promise(x=>setTimeout(x,t));
try{for(let i=0;i<40&&(typeof P=='undefined'||!P);i++)await wait(250);await wait(1500);$('#dlg').close();
 let bad=0;for(const f of FONTS){await fontCss(f[0]);if(![...document.fonts].some(x=>x.family.replace(/"/g,'')==f[0]&&x.status=='loaded'))bad++}r.fontGagal=bad;
 await lib();const M_=Mediabunny,c=document.createElement('canvas');c.width=640;c.height=480;const x=c.getContext('2d'),codec=await M_.getFirstEncodableVideoCodec(['avc','vp9','vp8'],{width:640,height:480}),out=new M_.Output({format:new M_.Mp4OutputFormat(),target:new M_.BufferTarget()}),cs=new M_.CanvasSource(c,{codec,bitrate:1e6}),as=new M_.AudioBufferSource({codec:'aac',bitrate:128e3});
 out.addVideoTrack(cs);out.addAudioTrack(as);await out.start();const ab=new AudioBuffer({length:48000,sampleRate:48000,numberOfChannels:2});await as.add(ab);as.close();for(let i=0;i<30;i++){x.fillStyle=`hsl(${i*12} 90% 50%)`;x.fillRect(0,0,640,480);await cs.add(i/30,1/30)}cs.close();await out.finalize();
 await useFiles([new File([out.target.buffer],'uji.mp4',{type:'video/mp4'})]);r.videoMasuk=vidEls().length;
 await fontsReady();const t=Date.now(),m=await movie(cur),inp=new M_.Input({source:new M_.BlobSource(m),formats:M_.ALL_FORMATS});r.mp4=[m.size,(await inp.getPrimaryVideoTrack()).codec,(await inp.getPrimaryAudioTrack())?.codec,Date.now()-t+'ms'].join(' ');
 const png=await still(0,'png');r.png=png.size;save();await saveNow();r.tersimpan=(await tx('proj','readonly',s=>s.getAll())).length;
 if(NAT){r.galeri=[await natSave('uji-slide.png',png),await natSave('uji-video.mp4',m),await natSave('uji.zip',await zip([{name:'a.png',blob:png}]))].join(' | ')}
 if(DESK&&window.__uji){await ytRec();await wait(2500);REC&&REC.stop();await wait(5000);const v=[...media.values()].pop();r.rekam=[v.kind,v.w,v.h,(v.dur||0).toFixed(1),v.blob.type].join(' ')}
 r.ok=!bad&&r.videoMasuk>0&&m.size>1000&&r.tersimpan>0}catch(e){r.err=String(e&&e.stack||e).slice(0,600)}
const j=JSON.stringify(r);console.log('BCC_SMOKE '+j);return j})()
