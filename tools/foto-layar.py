# Memotret ulang docs/gambar dari www/index.html (butuh Playwright dan Chrome)
import pathlib
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent;G=R/'docs/gambar'
def buka(b,w,h,**k):
    g=b.new_context(viewport={'width':w,'height':h},**k).new_page();g.goto((R/'www/index.html').as_uri());g.wait_for_timeout(2500)
    g.evaluate("(async()=>{$('#dlg').close();P.brand.handle='@beda.unik';openP(fromTpl(TPL.find(t=>t.id=='kosakata'),P));$('#toast').classList.remove('on')})()");g.wait_for_timeout(1500);g.evaluate("goSlide(1)");g.wait_for_timeout(900);return g
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=buka(b,1360,820)
    f=lambda n:(g.wait_for_timeout(900),g.evaluate("$('#toast').classList.remove('on')"),g.wait_for_timeout(300),g.screenshot(path=str(G/(n+'.jpg')),type='jpeg',quality=88))
    g.evaluate("sel=S().els.find(e=>e.t=='text'&&/推/.test(e.text)).id;refresh()");g.click('[data-tab=edit]');f('editor')
    g.evaluate("sel=null;refresh();gallery()");g.wait_for_timeout(800);g.evaluate("document.querySelector('[data-newkit=tpl]')?.click()");g.wait_for_timeout(1500);f('template')
    g.evaluate("$('#dlg').close()");g.wait_for_timeout(300);g.evaluate(r"naskah('Tempel, lalu jadi\n\n1. Tulis poinnya\nSatu bagian untuk satu slide.\n\nYang perlu disiapkan\n- Naskah\n- Foto\n- Lima menit\n\nSuka tipsnya?\nSimpan dan bagikan')");f('naskah')
    g.evaluate("$('#dlg').close()");g.wait_for_timeout(300);g.click('[data-act=export]');f('ekspor')
    g.evaluate("$('#dlg').close()");g.wait_for_timeout(300);g.evaluate("tulisan()");g.wait_for_timeout(500);g.click('[data-act=a-new]');g.wait_for_timeout(400)
    g.fill('#at','Kenapa kita suka idol lokal');g.fill('#apr','Beda Unik');g.fill('#abd','Contoh isi draft. Setiap perubahan tersimpan otomatis.\n\n## Bagian pertama\nTulis isinya di sini.\n\n## Bagian kedua\n- Poin satu\n- Poin dua');g.click('[data-ast=Draft]');g.wait_for_timeout(1200);f('tulisan')
    import io
    from PIL import Image
    im=Image.new('RGB',(832,813),'#ffffff')
    for i in(0,1):
        h=buka(b,390,813);h.evaluate("sel=null;refresh()")
        if i:h.click('[data-tab=gaya]')
        h.wait_for_timeout(900);h.evaluate("$('#toast').classList.remove('on')");h.wait_for_timeout(300);im.paste(Image.open(io.BytesIO(h.screenshot())),(i*442,0))
    im.save(G/'hp.jpg',quality=88)
    b.close()
