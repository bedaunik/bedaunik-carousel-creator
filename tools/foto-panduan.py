# Memotret gambar bernomor untuk docs/PANDUAN.md dari www/index.html (butuh Playwright, Chrome, dan Pillow)
import io,pathlib
from PIL import Image
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent;G=R/'docs/gambar'
BANTU='''window.SEC=t=>[...document.querySelectorAll('#pbody section')].find(s=>s.textContent.trim().startsWith(t));
window.CAP=(q,n,ax=0,ay=0)=>{const e=typeof q=='string'?document.querySelector(q):q;if(!e)throw Error('tidak ada: '+q);const r=e.getBoundingClientRect(),b=document.createElement('b');b.className='nmr';b.textContent=n;b.style.cssText=`position:fixed;z-index:99;left:${r.left+r.width*ax-15}px;top:${r.top+r.height*ay-15}px;width:30px;height:30px;border-radius:50%;background:#e74c3c;color:#fff;font:700 16px/30px "Zen Kaku Gothic New",sans-serif;text-align:center;box-shadow:0 0 0 3px #fff`;(document.querySelector('dialog[open]')||document.body).append(b)};
window.LEPAS=()=>document.querySelectorAll('.nmr').forEach(b=>b.remove())'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def buka(w,h,s=2,**k):
        g=b.new_context(viewport={'width':w,'height':h},device_scale_factor=s,**k).new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:200]));g.goto((R/'www/index.html').as_uri());g.wait_for_timeout(2500);g.evaluate(BANTU);return g
    def jeda(g,t=700):g.wait_for_timeout(t);g.evaluate("$('#toast').classList.remove('on')");g.wait_for_timeout(300)
    def ambil(g,clip=None):return Image.open(io.BytesIO(g.screenshot(**({'clip':clip} if clip else {})))).convert('RGB')
    def simpan(im,n,w=1360):
        if im.width>w:im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        im.save(G/(n+'.jpg'),quality=86);print(n,im.size)
    def kotak(g,q,pad=0):
        r=g.evaluate(f"(()=>{{const e={q},r=e.getBoundingClientRect();return[r.left,r.top,r.width,r.height]}})()");return {'x':max(0,r[0]-pad),'y':max(0,r[1]-pad),'width':r[2]+pad*2,'height':r[3]+pad*2}
    def jajar(ims,gap=28,bg='#0e0e10'):
        h=max(i.height for i in ims);o=Image.new('RGB',(sum(i.width for i in ims)+gap*(len(ims)+1),h+gap*2),bg);x=gap
        for i in ims:o.paste(i,(x,gap));x+=i.width+gap
        return o
    g=buka(1360,820)
    # layar mulai
    g.evaluate("document.querySelector('#dt').textContent");g.fill('#mu-h','@kedaipagi');g.fill('#mu-l','Kedai Pagi');jeda(g);m1=ambil(g,kotak(g,"$('#dlg')"));g.click('[data-act=mu-2]');jeda(g,1500);g.click('[data-mug="2"]');jeda(g,900);m2=ambil(g,kotak(g,"$('#dlg')"));g.click('[data-act=mu-3]');jeda(g,900);m3=ambil(g,kotak(g,"$('#dlg')"));simpan(jajar([m1,m2,m3]),'p-mulai');g.evaluate("$('#dlg').close();localStorage.bccLangkah='off'")
    g.evaluate("(async()=>{for(const k of KITS)await delRec(k.id);await kitsLoad()})()");jeda(g,400)
    g.evaluate("(async()=>{$('#dlg').close();openP(fromTpl(TPL.find(t=>t.id=='menu')));P.brand.handle='@kedaipagi';P.brand.logo='Kedai Pagi';P.name='Menu minggu ini';$('#pname').value=P.name;for(const s of P.slides)for(const e of s.els)delete e.ph;commit()})()");jeda(g,1500);g.evaluate("goSlide(1)")
    # 1. layar utama
    g.evaluate("sel=S().els.find(e=>e.slot=='head').id;refresh()");g.click('[data-tab=edit]');jeda(g)
    g.evaluate("CAP('#rail',1,.95,.06);CAP('[data-act=projects]',2,.5,1.15);CAP('#page',3,0,.45);CAP('#tools',4,1.03,.5);CAP('#thumbs',5,.02,0);CAP('#tabs',6,.02,.9);CAP('header .go',7,.5,1.1)");simpan(ambil(g),'p-layar');g.evaluate('LEPAS()')
    # 2. brand: identitas, gaya, simpan
    g.evaluate("sel=null;refresh()");g.click('[data-tab=atur]');jeda(g);
    def panel(judul,n,extra=''):
        g.evaluate(f"SEC('{judul}').scrollIntoView({{block:'start'}})");jeda(g,400);g.evaluate(f"CAP(SEC('{judul}'),{n},.93,{.16 if n==3 else .07});{extra}");im=ambil(g,kotak(g,"document.querySelector('#panel')"));g.evaluate('LEPAS()');return im
    a=panel('Identitas',1);g.click('[data-tab=gaya]');jeda(g);b2=panel('Tema warna',2);g.click('[data-tab=atur]');jeda(g);g.click('[data-act=kit]');jeda(g,900);c=panel('Brand',3);simpan(jajar([a,b2,c]),'p-brand')
    # brand kedua, lalu galeri dengan brand terpilih
    g.evaluate("(async()=>{P.brand.handle='@tanamrumah';P.brand.logo='Tanam Rumah';P.theme={...THEMES.find(t=>t.name=='Mint')};P.fonts=['Quicksand','Quicksand'];await saveKit()})()");jeda(g,900)
    g.evaluate("(async()=>{useKit(P,KITS.find(k=>k.name=='Kedai Pagi'));commit();await gallery();$('#gh').value='@kedaipagi'})()");jeda(g,1200)
    g.evaluate("[...document.querySelectorAll('[data-gcat]')].find(b=>b.textContent=='Bisnis').click()");jeda(g,600);g.evaluate("[...document.querySelectorAll('[data-newkit]')].find(b=>b.textContent=='Kedai Pagi').click()");jeda(g,2500)
    g.evaluate("CAP('#gh',1,1,0);CAP('[data-gcat=Bisnis]',2,1,0);CAP([...document.querySelectorAll('[data-newkit]')].find(b=>b.textContent=='Kedai Pagi'),3,1,0);CAP('#gg [data-new]',4,.96,.04)");simpan(ambil(g),'p-galeri');g.evaluate('LEPAS()')
    # 3. carousel saya
    g.evaluate("""(async()=>{for(const[i,n,k]of[['resep','Resep roti sobek','Kedai Pagi'],['tips','Tips simpan kopi','Kedai Pagi'],['b_pitaatas','Pupuk dari dapur','Tanam Rumah'],['kuis','Kuis tanaman hias','Tanam Rumah'],['catatan','Catatan akhir tahun','']]){const p=fromTpl(TPL.find(t=>t.id==i));if(k)useKit(p,KITS.find(x=>x.name==k));p.name=n;p.at=Date.now()-Math.random()*4e8;await putRec(p)}await saveNow();await gallery('saya')})()""");jeda(g,2600)
    g.evaluate("CAP('[data-gtab=saya]',1,.96,0);CAP('#gq',2,1,0);CAP('#gg .gc:nth-child(2) [data-open]',3,.5,.55);CAP('#gg .ga',4,1,0)");simpan(ambil(g),'p-saya');g.evaluate("LEPAS();$('#dlg').close()")
    # 4. teks dan foto di panel edit, plus layout
    g.evaluate("goSlide(1);sel=S().els.find(e=>e.slot=='head').id;refresh()");g.click('[data-tab=edit]');jeda(g);t=ambil(g,kotak(g,"document.querySelector('#panel')"))
    g.click('[data-tab=layout]');g.evaluate("sel=null;refresh()");jeda(g,1500);l=ambil(g,kotak(g,"document.querySelector('#panel')"))
    g.evaluate("(async()=>{const c=contohFoto(1,0,1080,1350),B=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));goSlide(0);let e=S().els.find(e=>e.t=='img');if(!e){for(let i=0;i<P.slides.length;i++){const x=P.slides[i].els.find(e=>e.t=='img');if(x){goSlide(i);e=x;break}}}if(e)sel=e.id;await useFiles([new File([B],'kopi.jpg',{type:'image/jpeg'})]);refresh()})()");jeda(g,1800)
    g.evaluate("const _f=S().els.find(e=>e.t=='img');sel=_f.id;tab='edit';refresh()");jeda(g);f=ambil(g,kotak(g,"document.querySelector('#panel')"));simpan(jajar([l,t,f]),'p-panel')
    # 5. cadangan
    g.evaluate("sel=null;refresh()");g.click('[data-tab=atur]');jeda(g);g.evaluate("(SEC('Cadangan otomatis')||SEC('Bantuan')).scrollIntoView({block:'start'})");jeda(g);print('cadangan otomatis',g.evaluate("!!SEC('Cadangan otomatis')"));z=ambil(g,kotak(g,"document.querySelector('#panel')"));z.save('/tmp/cad.png')
    # 6. HP bernomor
    ims=[]
    for i in(0,1,2):
        h=buka(390,813,2,is_mobile=True,has_touch=True);h.evaluate("(async()=>{$('#dlg').close();openP(fromTpl(TPL.find(t=>t.id=='menu')));P.brand.handle='@kedaipagi';commit();goSlide(1)})()");jeda(h,1200)
        if i==1:h.click('[data-tab=gaya]')
        if i==2:h.click('[data-act=export]')
        jeda(h);ims.append(ambil(h))
    simpan(jajar(ims,40),'p-hp')
    b.close()
