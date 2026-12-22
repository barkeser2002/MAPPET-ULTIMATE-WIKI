# -*- coding: utf-8 -*-
"""Mappet Bootcamp: tarayıcıda kod yazılan kursun sayfalarını üretir.

uret.py çağırır; tek başına yalnız dersleri JSON olarak yazmak için çalışır
(test aracı tools/site/bootcamp/sina.js bunu kullanır):

    python tools/site/bootcamp.py --json

Dersler tools/site/bootcamp/dersler/*.md dosyalarındadır; biçimi aynı klasördeki
OKU.md anlatır. Canlı sesli anlatım bootcamp/anlatim/ klasöründedir; bir dersin
<slug>.json dosyası varsa oynatıcı derse kendiliğinden girer.
"""

import glob
import json
import os
import re
import sys

BURASI = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURASI))
DERSLER = os.path.join(BURASI, 'bootcamp', 'dersler')
ANLATIM = 'bootcamp/anlatim'
GIRIS = 'bootcamp/index.html'
SERBEST = 'bootcamp/serbest.html'
OZEL = ('baslangic', 'cozum', 'ipucu', 'denetim', 'secenek', 'gorev', 'yanlis', 'baska')

# Kurs girişindeki küçük editörde duran script
DENEME = '''function main(c)
{
    var p = c.getSubject();

    p.sendTitle("§aBunu sen yaptın");
    p.setMotion(0, 0.7, 0);
}'''

# API özetinde (ai/api.txt) alt sınıfı belirtilmiş olanlar
UST_SINIF = {'IScriptPlayer': 'IScriptEntity', 'IScriptNpc': 'IScriptEntity', 'IScriptEntityItem': 'IScriptEntity',
             'INBTCompound': 'INBT', 'INBTList': 'INBT'}


# --------------------------------------------------------------------------
# Ders dosyalarını okuma
# --------------------------------------------------------------------------

class DersHatasi(Exception):
    pass


def _alanlar(satirlar):
    """Baştaki 'ad: değer' satırları. (alanlar, kalan satırlar)"""
    alan = {}
    i = 0
    while i < len(satirlar) and not satirlar[i].strip():
        i += 1
    while i < len(satirlar):
        m = re.match(r'^([a-z_]+): (.*)$', satirlar[i])
        if not m:
            break
        alan[m.group(1)] = m.group(2).strip()
        i += 1
    return alan, satirlar[i:]


def _ozel_bloklar(satirlar, yer):
    """```gorev gibi özel blokları ayırır. (kalan metin, {tür: [içerik]})"""
    kalan, bloklar, tur, tampon = [], {t: [] for t in OZEL}, None, []
    cit = None
    for satir in satirlar:
        if tur is None and cit is None:
            m = re.match(r'^(`{3,})(\w+)?\s*$', satir)
            if m and m.group(2) in OZEL:
                tur, tampon, isaret = m.group(2), [], m.group(1)
                continue
            if m:
                cit = m.group(1)
            kalan.append(satir)
        elif tur is not None:
            if satir.rstrip() == isaret:
                bloklar[tur].append('\n'.join(tampon))
                tur = None
            else:
                tampon.append(satir)
        else:
            kalan.append(satir)
            if satir.rstrip() == cit:
                cit = None
    if tur:
        raise DersHatasi('%s: kapanmamış ```%s bloğu' % (yer, tur))
    return '\n'.join(kalan).strip('\n'), bloklar


def _secenekler(metin, yer):
    sonuc = []
    for satir in metin.split('\n'):
        if not satir.strip():
            continue
        m = re.match(r'^- \[( |x)\] (.+?) :: (.+)$', satir)
        if not m:
            raise DersHatasi('%s: seçenek satırı "- [x] metin :: açıklama" biçiminde olmalı: %s' % (yer, satir))
        sonuc.append({'dogru': m.group(1) == 'x', 'metin': m.group(2), 'aciklama': m.group(3)})
    if sum(s['dogru'] for s in sonuc) != 1:
        raise DersHatasi('%s: tam bir doğru seçenek olmalı' % yer)
    return sonuc


def ders_oku(yol):
    ad = os.path.basename(yol)
    with open(yol, encoding='utf-8-sig', newline='') as d:
        metin = d.read().replace('\r\n', '\n')
    bas, *parcalar = re.split(r'^## (.+)$', metin, flags=re.M)
    satirlar = bas.split('\n')
    if not satirlar[0].startswith('# '):
        raise DersHatasi(ad + ': ilk satır "# Başlık" olmalı')
    alan, kalan = _alanlar(satirlar[1:])
    for gerekli in ('slug', 'bolum', 'hedef', 'ozet', 'sure', 'simge'):
        if gerekli not in alan:
            raise DersHatasi('%s: "%s:" satırı eksik' % (ad, gerekli))
    ders = {'baslik': satirlar[0][2:].strip(), 'dosya': ad, 'giris': '\n'.join(kalan).strip('\n'), 'adimlar': [], 'son': ''}
    ders.update(alan)
    for baslik, govde in zip(parcalar[::2], parcalar[1::2]):
        yer = '%s, "%s"' % (ad, baslik)
        alan, kalan = _alanlar(govde.split('\n'))
        metin, blok = _ozel_bloklar(kalan, yer)
        if baslik.strip() == 'Son':
            ders['son'] = metin
            continue
        adim = {'ad': baslik.strip(), 'metin': metin, 'bravo': alan.get('bravo', '')}
        if blok['secenek']:
            adim.update(tur='soru', secenek=_secenekler(blok['secenek'][0], yer))
        else:
            for gerekli in ('baslangic', 'cozum', 'denetim', 'gorev'):
                if not blok[gerekli]:
                    raise DersHatasi('%s: ```%s bloğu eksik' % (yer, gerekli))
            etiketler = re.findall(r'^dene\("((?:[^"\\]|\\.)*)"', blok['denetim'][0], re.M)
            if not etiketler:
                raise DersHatasi('%s: denetimde satır başında dene("...") yok' % yer)
            try:
                ortam = json.loads(alan.get('ortam', '{}'))
            except ValueError as e:
                raise DersHatasi('%s: ortam satırı JSON değil: %s' % (yer, e))
            adim.update(tur='kod', gorev='\n\n'.join(blok['gorev']), baslangic=blok['baslangic'][0], cozum=blok['cozum'][0],
                        ipucu=blok['ipucu'], denetim=blok['denetim'][0], ortam=ortam, yanlis=blok['yanlis'], baska=blok['baska'],
                        hazir=alan.get('hazir') == 'evet', etiketler=[json.loads('"%s"' % e) for e in etiketler])
        ders['adimlar'].append(adim)
    return ders


def dersleri_oku():
    dersler = [ders_oku(y) for y in sorted(glob.glob(os.path.join(DERSLER, '*.md')))]
    for no, ders in enumerate(dersler, 1):
        ders.update(no=no, cikti='bootcamp/%s.html' % ders['slug'])
    return dersler


def api_tablosu():
    """ai/api.txt'den { sınıf: { yöntem: [[en az, en çok argüman]], __ust } }"""
    api, sinif = {}, None
    yol = os.path.join(KOK, 'ai', 'api.txt')
    if not os.path.exists(yol):
        return api
    with open(yol, encoding='utf-8') as d:
        for satir in d:
            m = re.match(r'^## (\w+)\s*$', satir)
            if m:
                sinif = api.setdefault(m.group(1), {})
                continue
            m = re.match(r'^- `(.+?)`', satir)
            m = m and re.search(r'(\w+)\((.*)\)$', m.group(1))
            if not m or sinif is None:
                continue
            duz = re.sub(r'<[^<>]*>', '', re.sub(r'<[^<>]*>', '', m.group(2)))
            sayi = duz.count(',') + 1 if duz.strip() else 0
            sinif.setdefault(m.group(1), []).append([sayi - 1, 99] if '...' in duz else [sayi, sayi])
    for alt, ust in UST_SINIF.items():
        if alt in api:
            api[alt]['__ust'] = ust
    if 'IScriptEntity' in api:
        api['IScriptEntity'].setdefault('isNpc', [[0, 0]])
    return api


# --------------------------------------------------------------------------
# Sayfalar
# --------------------------------------------------------------------------

def sayfalar():
    """Üretilecek sayfalar: [(ad, çıktı, açıklama)]. İlki kursun girişi. Ders yoksa boş."""
    dersler = dersleri_oku()
    if not dersler:
        return []
    return [('Bootcamp', GIRIS, '')] + [(d['baslik'], d['cikti'], d['hedef']) for d in dersler] + [('Serbest alan', SERBEST, '')]


def uret(u):
    """Kursun sayfalarını yazar. u: uret.py modülü."""
    dersler = dersleri_oku()
    if not dersler:
        return
    u.yaz('tema/bootcamp/api.js', 'self.MAPPET_API = %s;\n' % json.dumps(api_tablosu(), separators=(',', ':')))
    _giris(u, dersler)
    for i, ders in enumerate(dersler):
        _ders(u, ders, dersler[i + 1] if i + 1 < len(dersler) else None)
    _serbest(u)


def _md(u, metin, cikti):
    """Ders metnini çizer. Bağlantılar depo köküne göre yazılır: [ad](kopya-kagidi/state.md)"""
    sayfa = u.Sayfa('bootcamp/index.md')
    sayfa.cikti, sayfa.taban = cikti, ''
    hatalar = []
    env = {'sayfa': sayfa, 'hatalar': hatalar, 'baglantida': 0, 'api': u.api_adresi_yap(cikti), 'basliklar': iter(())}
    metin = metin.replace('](%s)' % SERBEST, '](%s)' % (u.Site.adres + SERBEST))  # wiki'de .md karşılığı yok
    html = u.MD.render(metin, env).replace(u.Site.adres + SERBEST, u.goreli(cikti, SERBEST))
    html = re.sub(r'<(h[23]) id="">', r'<\1>', html)
    html = re.sub(r'<a class="cipa"[^>]*>#</a>', '', html)
    if hatalar:
        u.Site.kurs_hatalari.extend((cikti, h[1], h[2]) for h in hatalar)
    return html


def _cerceve(u, cikti, baslik, aciklama, govde):
    kok = u.goreli(cikti, 'index.html')
    s = u.Site.surum
    ek = '<link rel="stylesheet" href="%stema/bootcamp/bootcamp.css?%s">' % (kok, s)
    ek += ''.join('<script src="%stema/bootcamp/%s.js?%s" defer></script>' % (kok, ad, s) for ad in ('simgeler', 'sahne', 'arayuz'))
    u.yaz(cikti, u.cerceve(cikti, baslik, aciklama, govde, sinif='kurs', menu=False, ek_bas=ek))


def _veri(nesne):
    return '<script type="application/json" id="boot-veri">%s</script>' % json.dumps(nesne, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


def _anlatim(u, slug, cikti, baslik):
    """Dersin canlı anlatımı varsa başlat düğmesi ve oynatıcının yeri, yoksa boş."""
    klasor = os.path.join(KOK, *ANLATIM.split('/'))
    yol = os.path.join(klasor, slug + '.json')
    if not os.path.exists(yol) or not os.path.exists(os.path.join(klasor, 'oynatici.js')):
        return ''
    with open(yol, encoding='utf-8') as d:
        sure = json.load(d).get('sure') or 0
    return '''<div class="anlatim"><button class="anlatim-baslat" type="button" aria-label="%s, sesli anlatımı başlat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18l15-9z"/></svg><b>Anlatımı başlat</b><span>%s</span></button><div class="anlatim-yer" hidden></div></div>''' % (
        u.kacir(baslik), 'Sesli, %d dakika' % max(1, round(sure / 60)) if sure else 'Sesli')


def _yuva(simge):
    return '<span class="yuva"><img data-simge="%s" alt="" width="36" height="36"></span>' % simge


def _giris(u, dersler):
    cikti = GIRIS
    bolumler, sira = {}, []
    for d in dersler:
        if d['bolum'] not in bolumler:
            bolumler[d['bolum']] = []
            sira.append(d['bolum'])
        bolumler[d['bolum']].append(d)
    aciklama = {'İlk scriptin': 'Çalıştır, değiştir, boz ve düzelt.', 'Kodun dili': 'Bütün scriptlerin kurulduğu beş parça.',
                'Oyuna bağla': 'Hatırlayan, tetiklenen ve zamanı bekleyen scriptler.', 'Kendi sistemin': 'Hepsini birleştiren ilk projen.'}
    govde = ''
    for no, b in enumerate(sira, 1):
        satir = ''.join('<li data-ders="%s" data-adim="%d">%s<div><h3><a href="%s">%d. %s</a></h3><p>%s</p></div><span class="ders-durum">%d dakika</span></li>' % (
            d['slug'], len(d['adimlar']) + 1, _yuva(d['simge']), u.goreli(cikti, d['cikti']), d['no'], u.kacir(d['baslik']),
            u.kacir(d['ozet']), int(d['sure'])) for d in bolumler[b])
        govde += '<section class="bolum"><h2>%s</h2><p>%s</p><ol class="dersler">%s</ol></section>' % (u.kacir(b), u.kacir(aciklama.get(b, '')), satir)
    toplam = sum(int(d['sure']) for d in dersler)
    _cerceve(u, cikti, 'Mappet Bootcamp', 'Hiç kod yazmamış olanlar için, tarayıcıda kod yazarak ilerlenen %d derslik Türkçe Mappet kursu.' % len(dersler), f'''<main id="icerik" class="boot-giris">
<div class="kurs-ust"><div><div class="giris-yazi">
<h1>Sıfırdan Mappet scripti yaz</h1>
<p>{len(dersler)} ders, hiç kod bilmeyenler için. Kodu sayfaya yazarsın, taklit oyunda sonucunu hemen görürsün. Yanıldığında neyin eksik olduğunu Türkçe söyler. Kurulum gerekmez.</p>
<a class="ana-dugme devam" href="{u.goreli(cikti, dersler[0]['cikti'])}">İlk derse başla</a><a class="yan-bag" href="serbest.html">Serbest alanda dene</a>
</div>
<div class="tezgah giris-tezgah" aria-label="Hemen dene: kod ve taklit oyun"></div>
<div class="xp-kutu"><div class="xp" role="presentation"><i></i><b>0</b></div><p class="xp-yazi">Toplam yaklaşık {round(toplam / 60)} saat</p></div>
</div></div>
<div class="kurs-govde">
{govde}
<div class="kurs-not">
<section><h2>Oyundaki adın</h2><div class="ad-kutu"><input id="oyuncu-adi" type="text" maxlength="16" placeholder="Oyuncu" autocomplete="off" spellcheck="false" aria-label="Oyundaki adın"></div>
<p>Taklit oyunda karakterin bu adı taşır. İlerlemen ve yazdığın kodlar yalnızca bu tarayıcıda saklanır, hiçbir yere gönderilmez.</p>
<button class="sifirla" type="button" hidden>İlerlememi sıfırla</button></section>
<section><h2>Taklit oyun ne kadar gerçek</h2>
<p>Sayfadaki oyun gerçek Minecraft ya da Mappet değildir. Derslerde geçen emirleri Mappet'in kaynak koduna bakarak taklit eder: sohbet, can, eşya, state, zamanlama. Görüntü ve sesler temsilidir. Kod yazım kuralları gerçeğiyle aynıdır, yani burada çalışan ders kodunu oyundaki Mappet paneline yapıştırabilirsin.</p></section>
</div>
</div>
{_veri({'deneme': {'ad': 'Hemen dene', 'baslangic': DENEME, 'ortam': {}}})}
</main>''')


def _ders(u, ders, sonraki):
    cikti = ders['cikti']
    serit_adim = []
    veri = [{'tur': 'giris', 'ad': 'Giriş'}]
    parcalar = ['''<section class="adim" id="giris"><h1 tabindex="-1">%s</h1><p class="ders-hedef">%s</p>%s%s<p><button class="ileri" type="button">Derse başla</button></p></section>''' % (
        u.kacir(ders['baslik']), u.kacir(ders['hedef']),
        _anlatim(u, ders['slug'], cikti, ders['baslik']), _md(u, ders['giris'], cikti))]
    for no, a in enumerate(ders['adimlar'], 1):
        ic = '<h2 tabindex="-1">%s</h2>%s' % (u.kacir(a['ad']), _md(u, a['metin'], cikti))
        v = {'tur': a['tur'], 'ad': a['ad']}
        if a['bravo']:
            v['bravo'] = a['bravo']
        if a['tur'] == 'soru':
            v['secenek'] = [{'dogru': s['dogru'], 'aciklama': u.duz_metin(s['aciklama'])} for s in a['secenek']]
            ic += '<div class="soru" data-pagefind-ignore>%s<div class="soru-cevap" role="status" aria-live="polite"></div></div>' % ''.join(
                '<button type="button">%s</button>' % re.sub(r'^<p>|</p>\s*$', '', _md(u, s['metin'], cikti)) for s in a['secenek'])
        else:
            v.update(baslangic=a['baslangic'], cozum=a['cozum'], denetim=a['denetim'], ortam=a['ortam'])
            ic += '<div class="gorev"><h3>Görevin</h3>%s</div>' % _md(u, a['gorev'], cikti)
            ic += '<ul class="denetim" aria-label="Denetlenecekler">%s</ul>' % ''.join('<li>%s</li>' % u.kacir(e) for e in a['etiketler'])
            ic += '<div class="yardim" data-pagefind-ignore>%s<details><summary>Çözümü göster</summary>%s<button class="cozum-koy" type="button">Çözümü editöre koy</button></details></div>' % (
                ''.join('<details><summary>%s</summary>%s</details>' % ('İpucu %d' % (i + 1) if len(a['ipucu']) > 1 else 'İpucu', _md(u, m, cikti)) for i, m in enumerate(a['ipucu'])),
                u.kod_kutusu(a['cozum'], 'javascript', u.api_adresi_yap(cikti)))
        veri.append(v)
        parcalar.append('<section class="adim" id="adim-%d">%s</section>' % (no, ic))
        serit_adim.append('<li><a href="#adim-%d" title="%s"><span>%d</span></a></li>' % (no, u.kacir(a['ad']), no))
    ileri = '<a class="ana-dugme" href="%s">Sonraki ders: %s</a>' % (u.goreli(cikti, sonraki['cikti']), u.kacir(sonraki['baslik'])) if sonraki else (
        '<a class="ana-dugme" href="%s">Başlangıç çalışmalarına geç</a>' % u.baglanti_coz('calismalar/baslangic/index.md', _sayfa(u, cikti), []))
    parcalar.append('<section class="adim son-adim" id="son"><p>%s</p><h2 class="bitti-baslik" tabindex="-1">Dersin sonu</h2><p class="eksikler" hidden></p>%s<div class="son-baglar">%s<a href="%s">Bütün dersler</a>%s</div></section>' % (
        _yuva(ders['simge']), _md(u, ders['son'], cikti), ileri, u.goreli(cikti, GIRIS),
        '<a href="%s">Bu dersin yazılı hali</a>' % u.baglanti_coz('calismalar/ilk-adimlar/%s.md' % ders['slug'], _sayfa(u, cikti), [])
        if 'calismalar/ilk-adimlar/%s.md' % ders['slug'] in u.Site.harita else ''))
    serit = '<nav class="serit" aria-label="Ders"><a href="%s">Bootcamp</a><strong>%d. %s</strong><ol class="serit-adim"><li><a href="#giris" title="Giriş"><span class="im-giris"></span></a></li>%s<li><a href="#son" title="Dersin sonu"><span class="im-son"></span></a></li></ol></nav>' % (
        u.goreli(cikti, GIRIS), ders['no'], u.kacir(ders['baslik']), ''.join(serit_adim))
    _cerceve(u, cikti, '%s · Bootcamp %d. ders' % (ders['baslik'], ders['no']), ders['hedef'], f'''<main id="icerik" class="boot-ders" data-pagefind-body data-bolum="Bootcamp" data-ust="Bootcamp" data-pagefind-filter="bolum[data-bolum]" data-pagefind-meta="ust[data-ust], title:{u.kacir(ders['baslik'])}">
{serit}
<noscript><p class="adim">Kod yazıp çalıştırmak için tarayıcında JavaScript açık olmalı. Dersin metni aşağıda.</p></noscript>
{''.join(parcalar)}
<aside class="tezgah" aria-label="Kod ve taklit oyun" data-pagefind-ignore hidden></aside>
{_veri({'slug': ders['slug'], 'adimlar': veri})}
</main>''')


def _sayfa(u, cikti):
    s = u.Sayfa('bootcamp/index.md')
    s.cikti, s.taban = cikti, ''
    return s


def _serbest(u):
    cikti = SERBEST
    with open(os.path.join(BURASI, 'bootcamp', 'serbest.json'), encoding='utf-8') as d:
        ornekler = json.load(d)
    for o in ornekler:
        o['baslangic'] = '\n'.join(o['kod'])
        del o['kod']
    secim = ''.join('<option value="%d">%s</option>' % (i, u.kacir(o['ad'])) for i, o in enumerate(ornekler))
    _cerceve(u, cikti, 'Serbest alan · Bootcamp', 'Mappet scriptini tarayıcıda, taklit bir dünyada dene.', f'''<main id="icerik" class="boot-serbest">
<nav class="serit" aria-label="Bootcamp"><a href="./">Bootcamp</a><strong>Serbest alan</strong></nav>
<div class="serbest-ust"><div><h1>Serbest alan</h1><p>Görev yok, denetim yok. İstediğini yaz, çalıştır. <span class="ornek-not"></span></p></div>
<label>Neyle başlayalım<select id="ornek">{secim}</select></label></div>
<div class="tezgah"></div>
{_veri({'ornekler': ornekler})}
</main>''')


if __name__ == '__main__':
    if '--json' not in sys.argv:
        sys.exit(__doc__)
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        print(json.dumps({'dersler': dersleri_oku(), 'api': api_tablosu()}, ensure_ascii=False))
    except DersHatasi as e:
        sys.exit('Ders dosyası hatalı: %s' % e)
