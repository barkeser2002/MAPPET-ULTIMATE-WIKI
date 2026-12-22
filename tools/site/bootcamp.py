# -*- coding: utf-8 -*-
"""Mappet Bootcamp: tarayıcıda kod yazılan kursun sayfalarını üretir.

uret.py çağırır; tek başına yalnız dersleri JSON olarak yazmak için çalışır
(test aracı tools/site/bootcamp/sina.js bunu kullanır):

    python tools/site/bootcamp.py --json

Yeni ders eklenince wiki'deki ders listesini (bootcamp/index*.md) yeniler:

    python tools/site/bootcamp.py --dizin

Dersler tools/site/bootcamp/dersler/*.md dosyalarındadır; biçimi aynı klasördeki
OKU.md anlatır. Canlı sesli anlatım bootcamp/anlatim/ klasöründedir ve yayını o
belirler: <slug>.json dosyası depoda olan ders açıktır, olmayan ders haritada
"Yakında" görünür ve adresinde kısa bir bekleme sayfası durur. Denemek için bütün
dersleri açan seçenek: uret.py --taslak-dersler
"""

import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "bootcamp"))
import dunyalar

BURASI = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURASI))
DERSLER = os.path.join(BURASI, 'bootcamp', 'dersler')
ANLATIM = 'bootcamp/anlatim'
TASLAK = False   # uret.py --taslak-dersler: anlatımı olmayan dersleri de aç (yalnız deneme için)
ACILIS = 'Dersler sesli anlatımları hazır oldukça sırayla açılır; açık olanlar [haritada](https://mappet.bariskeser.com/bootcamp/).'
GIRIS = 'bootcamp/index.html'
SERBEST = 'bootcamp/serbest.html'
SERTIFIKA = 'bootcamp/sertifika.html'
OZEL = ('baslangic', 'cozum', 'ipucu', 'denetim', 'secenek', 'gorev', 'yanlis', 'baska', 'kurulum', 'adimlar', 'liste', 'tasi')

# Kursun planı: (kimlik, ad, özet, zemin dokusu, [(konu, özet, parça sayısı)]). Ders dosyasındaki "seviye:" kimliği,
# "bolum:" konunun adını taşır. Dersi henüz yazılmamış parçalar haritada "hazırlanıyor" görünür.
SEVIYELER = [
    ('kolay', 'Kolay', 'Hiç kod yazmamış olana. Sonunda kendi şans kutunu yazmış ve oyununa koymuş olursun.', 'dirt', [
        ('İlk scriptin', 'Çalıştır, değiştir, boz ve düzelt.', 3),
        ('Kodun dili', 'Bütün scriptlerin kurulduğu altı parça.', 6),
        ('Gerçek oyunda', 'Mappet\'i kur, paneli tanı, scriptini kendi dünyanda çalıştır.', 3),
        ('Oyuna bağla', 'Hatırlayan, tetiklenen ve zamanı bekleyen scriptler.', 4),
        ('Kendi sistemin', 'Hepsini birleştiren ilk projen.', 2)]),
    ('orta', 'Orta', 'Kendi köyünü kur: komut, özel eşya, bölge, NPC, diyalog, görev.', 'stone', [
        ('Veriyi düzenle', 'Ayar tablosu, ada göre bulma, süzme ve sıralama.', 3),
        ('Sohbet komutları', 'Yazılanı parçala, yanlış girdiyi yakala.', 2),
        ('Eşya ve envanter', 'Say, eksilt, ver; kendi özel eşyanı yap, sandığı oku.', 4),
        ('Dünya ve bloklar', 'Alan doldur, gizli kapı aç, eskisini geri koy.', 2),
        ('Yön ve varlıklar', 'Bakılan yöne atıl, yakındakileri bul, it ve çek.', 3),
        ('Tekrarlayan işler', 'Kendini kuran döngü ve üst üste binmeyen iş.', 2),
        ('His ve geri bildirim', 'Parçacık, ses ve başlıkla oyuncuya hissettir.', 2),
        ('Bölge ve koşul', 'Kod yazmadan çalışan alanlar ve "eğer"ler.', 3),
        ('NPC ve konuşma', 'Köyüne konuşan, dolaşan, dövüşen karakterler.', 4),
        ('Görev, fraksiyon, üretim', 'Hedef, ödül, itibar ve kendi tariflerin.', 4),
        ('Görünüm, ses, HUD', 'Kılık değiştir, kendi sesini ve resmini ekle.', 3),
        ('Seviye projesi: günlük görev ve yaşayan köy', 'Görev sistemini kur, köyüne yerleştir.', 4)]),
    ('zor', 'Zor', 'Profesyonel düzey: sağlam, hızlı ve güvenli kod; yetenekler, arayüzler, gerçek sunucu.', 'nether_brick', [
        ('Temiz kod', 'Okunan, parçalanabilen, yeniden kullanılan kod.', 5),
        ('Hata yönetimi', 'Bozulduğunda bile oyuncuyu yarı yolda bırakmayan kod.', 4),
        ('Hata ayıklama yöntemi', 'Tahminle değil, yöntemle bul.', 5),
        ('Kalıcı veri', 'Eski kaydı bozmadan değişen veri.', 6),
        ('Performans', 'Sunucuyu dondurmadan çok iş yap.', 5),
        ('Güvenlik', 'Hile yapan oyuncuyu hesaba kat.', 5),
        ('Durum makinesi', 'Karışan bayrakların yerine düzenli geçişler.', 4),
        ('Yetenek sistemi', 'Mermi, isabet, menzil, tuşlar ve tek tabloda yetenekler.', 7),
        ('Arayüz', 'Düğmeli, formlu, canlı paneller.', 9),
        ('Athena UI', 'Tuval üstünde daha gösterişli ekranlar.', 3),
        ('Olay ve fonksiyon düğümleri', 'Kutuları bağlayarak kurulan işler.', 2),
        ('Morph ve sahne', 'Koddan görünüm, poz, animasyon ve kamera.', 3),
        ('Dünya işleri', 'Toplu blok, ışın izleme, boyutlar.', 3),
        ('Java ve dış dünya', 'Mappet\'in yetmediği yer ve internete bağlanmak.', 2),
        ('Sunucuya çıkış', 'Yedek, paket, kurulum ve bakım.', 4),
        ('Bitirme projesi: boss arenası', 'Baştan sona bir boss arenası ve mezuniyet projen.', 5)]),
]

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


def _satirlar(metin, desen, yer, bicim):
    """Her satırı desene uyan kısa listeler (```liste, ```tasi)."""
    l = []
    for satir in filter(str.strip, metin.split('\n')):
        m = re.match(desen, satir)
        if not m:
            raise DersHatasi('%s: satır %s biçiminde olmalı: %s' % (yer, bicim, satir))
        l.append(m.groups())
    return l


def _json(metin, yer, ne):
    try:
        return json.loads(metin or '{}')
    except ValueError as e:
        raise DersHatasi('%s: %s JSON değil: %s' % (yer, ne, e))


def _ortam(metin, yer):
    """Adımın dünyası. "dunya": "demirci" yazılmışsa bootcamp/dunyalar.py'deki bloklar eklenir."""
    o = _json(metin, yer, 'ortam satırı')
    ad = o.pop('dunya', None)
    if ad:
        if ad not in dunyalar.DUNYA:
            raise DersHatasi('%s: "%s" adında hazır dünya yok (dunyalar.py)' % (yer, ad))
        o['bloklar'] = dunyalar.DUNYA[ad]() + o.get('bloklar', [])
    return o


def ders_oku(yol):
    ad = os.path.basename(yol)
    with open(yol, encoding='utf-8-sig', newline='') as d:
        metin = d.read().replace('\r\n', '\n')
    bas, *parcalar = re.split(r'^## (.+)$', metin, flags=re.M)
    satirlar = bas.split('\n')
    if not satirlar[0].startswith('# '):
        raise DersHatasi(ad + ': ilk satır "# Başlık" olmalı')
    alan, kalan = _alanlar(satirlar[1:])
    for gerekli in ('slug', 'seviye', 'bolum', 'hedef', 'ozet', 'sure', 'simge'):
        if gerekli not in alan:
            raise DersHatasi('%s: "%s:" satırı eksik' % (ad, gerekli))
    if alan['bolum'] not in [k[0] for s in SEVIYELER if s[0] == alan['seviye'] for k in s[4]]:
        raise DersHatasi('%s: "%s" seviyesinde "%s" konusu yok (bootcamp.py, SEVIYELER)' % (ad, alan['seviye'], alan['bolum']))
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
        elif blok['liste']:
            adim.update(tur='liste', liste=[{'metin': m, 'aciklama': a} for m, a in _satirlar(
                blok['liste'][0], r'^- (.+?) :: (.+)$', yer, '"- metin :: açıklama"')])
        elif blok['tasi']:
            l = _satirlar(blok['tasi'][0], r'^- (.+?) => (.+?) :: (.+)$', yer, '"- parça => kutu :: açıklama"')
            adim.update(tur='tasi', gorev='\n\n'.join(blok['gorev']), kutular=list(dict.fromkeys(k for _, k, _ in l)),
                        parcalar=[{'metin': m, 'kutu': k, 'aciklama': a} for m, k, a in l])
        else:
            panel = bool(blok['kurulum'])
            for gerekli in ('kurulum', 'cozum', 'denetim', 'gorev', 'adimlar') if panel else ('baslangic', 'cozum', 'denetim', 'gorev'):
                if not blok[gerekli]:
                    raise DersHatasi('%s: ```%s bloğu eksik' % (yer, gerekli))
            etiketler = re.findall(r'^dene\("((?:[^"\\]|\\.)*)"', blok['denetim'][0], re.M)
            if not etiketler:
                raise DersHatasi('%s: denetimde satır başında dene("...") yok' % yer)
            adim.update(tur='panel' if panel else 'kod', gorev='\n\n'.join(blok['gorev']), cozum=blok['cozum'][0],
                        ipucu=blok['ipucu'], denetim=blok['denetim'][0], ortam=_ortam(alan.get('ortam'), yer), yanlis=blok['yanlis'], baska=blok['baska'],
                        hazir=alan.get('hazir') == 'evet', etiketler=[json.loads('"%s"' % e) for e in etiketler])
            if panel:
                adim.update(kurulum=_json(blok['kurulum'][0], yer, '```kurulum bloğu'), adimlar=blok['adimlar'][0], ac=alan.get('ac', ''),
                            bolumler=[b.strip() for b in alan.get('bolumler', '').split(',') if b.strip()])
            else:
                adim['baslangic'] = blok['baslangic'][0]
        ders['adimlar'].append(adim)
    return ders


def dersleri_oku():
    dersler = [ders_oku(y) for y in sorted(glob.glob(os.path.join(DERSLER, '*.md')))]   # baştaki sayı müfredattaki yeridir
    for no, ders in enumerate(dersler, 1):
        ders.update(no=no, cikti='bootcamp/%s.html' % ders['slug'], acik=TASLAK or anlatimi_var(ders['slug']))
    return dersler


def anlatimi_var(slug):
    """Dersin sesli ve animasyonlu anlatımı depoda mı? Ders ancak o zaman yayınlanır."""
    klasor = os.path.join(KOK, *ANLATIM.split('/'))
    return all(os.path.exists(os.path.join(klasor, ad)) for ad in ('yonetmen.js', slug + '.json'))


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
            m = re.match(r'^class extends (\w+)', satir)
            if m and sinif is not None:
                sinif['__ust'] = m.group(1)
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
    return [('Bootcamp', GIRIS, 'Hiç kod bilmeyenler için, tarayıcıda oynanan Mappet kursu')] + [(d['baslik'], d['cikti'], d['hedef']) for d in dersler if d['acik']] + [('Serbest alan', SERBEST, ''), ('Bootcamp sertifikası', SERTIFIKA, 'Kursu bitirenin adına hazırlanan belge')]


def uret(u):
    """Kursun sayfalarını yazar. u: uret.py modülü."""
    dersler = dersleri_oku()
    if not dersler:
        return
    u.yaz('tema/bootcamp/api.js', 'self.MAPPET_API = %s;\n' % json.dumps(api_tablosu(), separators=(',', ':')))
    _giris(u, dersler)
    for i, ders in enumerate(dersler):
        if ders['acik']:
            _ders(u, dersler, ders, dersler[i + 1:])
        else:
            _yakinda(u, dersler, ders)
    _serbest(u)
    _sertifika(u, dersler)


def _md(u, metin, cikti):
    """Ders metnini çizer. Bağlantılar depo köküne göre yazılır: [ad](kopya-kagidi/state.md)"""
    sayfa = u.Sayfa('bootcamp/index.md')
    sayfa.cikti, sayfa.taban = cikti, ''
    hatalar = []
    env = {'sayfa': sayfa, 'hatalar': hatalar, 'baglantida': 0, 'api': u.api_adresi_yap(cikti), 'basliklar': iter(())}
    for h in (SERBEST, SERTIFIKA):  # wiki'de .md karşılığı yok
        metin = metin.replace('](%s)' % h, '](%s)' % (u.Site.adres + h))
    html = u.MD.render(metin, env)
    for h in (SERBEST, SERTIFIKA):
        html = html.replace(u.Site.adres + h, u.goreli(cikti, h))
    html = re.sub(r'<(h[23]) id="">', r'<\1>', html)
    html = re.sub(r'<a class="cipa"[^>]*>#</a>', '', html)
    if hatalar:
        u.Site.kurs_hatalari.extend((cikti, h[1], h[2]) for h in hatalar)
    return html


def _cerceve(u, cikti, baslik, aciklama, govde, endeks=True, betikler=('simgeler', 'sahne', 'sahne3b', 'uiistemci', 'uiciz', 'athenaciz', 'kosul', 'kayit', 'guvenlik', 'sunucu', 'mpanel', 'mpanel-betik', 'mpanel-sunucu', 'mpanel-dunya', 'mpanel-npc', 'mgraf', 'mpanel-olay', 'mpanel-boyut', 'mpanel-ag', 'mpanel-gorev', 'konusma', 'gunluk', 'kapekran', 'cizgi', 'tuslar', 'mpanel-tus', 'savas-ekran', 'arena-ekran', 'poz', 'gorunum3b', 'mpanel-gorunum', 'yuzey', 'arayuz')):
    kok = u.goreli(cikti, 'index.html')
    s = u.Site.surum
    ek = '<link rel="stylesheet" href="%stema/bootcamp/bootcamp.css?%s">' % (kok, s)
    ek += ''.join('<script src="%stema/bootcamp/%s.js?%s" defer></script>' % (kok, ad, s) for ad in betikler)
    if u.DISCORD['giris']:
        ek += '<script src="%stema/discord.js?%s" data-giris="%s" data-davet="%s" defer></script>' % (
            kok, s, u.kacir(u.DISCORD['giris']), u.kacir(u.DISCORD['davet']))
    u.yaz(cikti, u.cerceve(cikti, baslik, aciklama, govde, sinif='kurs', menu=False, endeks=endeks, ek_bas=ek))


def _veri(nesne):
    return '<script type="application/json" id="boot-veri">%s</script>' % json.dumps(nesne, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


def _canli(u, slug):
    """Dersin seslendirmesi yayındaysa canlı dersi başlatan düğme, yoksa boş."""
    if not anlatimi_var(slug):
        return ''
    with open(os.path.join(KOK, *ANLATIM.split('/'), slug + '.json'), encoding='utf-8') as d:
        sure = json.load(d).get('sure') or 0
    return '<p class="canli-bas"><button class="canli-baslat" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18l15-9z"/></svg><b>Derse başla</b><span>%s</span></button></p>' % (
        'Sesli ve canlı, %d dakika' % max(1, round(sure / 60)) if sure else 'Sesli ve canlı')


def _yuva(simge):
    return '<span class="yuva"><img data-simge="%s" alt="" width="36" height="36"></span>' % simge


def _seviye(u, no, seviye, dersler):
    """Haritada bir seviye: konular ve ders yuvaları."""
    kimlik, ad, ozet, doku, konular = seviye
    benim = [d for d in dersler if d['seviye'] == kimlik]
    govde = ''
    for konu, konu_ozeti, plan in konular:
        if not benim:
            govde += '<section class="konu"><h3>%s</h3><p>%s %d ders.</p></section>' % (u.kacir(konu), u.kacir(konu_ozeti), plan)
            continue
        yuvalar = ''
        parca = [d for d in benim if d['bolum'] == konu]
        for d in parca:
            if not d['acik']:
                # data-ders yok: ne ilerleme çubuğu ne seviye bitişi ne de Discord rolü bu dersi sayar.
                yuvalar += '<li class="yakinda">%s<h4>%d. %s</h4><p>%s</p><span class="ders-durum">Yakında</span></li>' % (
                    _yuva(d['simge']), d['no'], u.kacir(d['baslik']), u.kacir(d['ozet']))
                continue
            oyunda = ','.join(str(i) for i, a in enumerate(d['adimlar'], 1) if a['tur'] == 'liste')
            yuvalar += '<li data-ders="%s" data-adim="%d"%s>%s<h4><a href="%s">%d. %s</a></h4><p>%s</p><span class="ders-durum">%d dakika</span></li>' % (
                d['slug'], len(d['adimlar']) + 1, ' data-oyunda="%s"' % oyunda if oyunda else '', _yuva(d['simge']), u.goreli(GIRIS, d['cikti']), d['no'], u.kacir(d['baslik']),
                u.kacir(d['ozet']), int(d['sure']))
        if len(parca) < plan:
            yuvalar += '<li class="yakinda"><span class="yuva"><b aria-hidden="true">?</b></span><h4>%s</h4></li>' % (
                'Hazırlanıyor' if plan - len(parca) == 1 else '%d parça hazırlanıyor' % (plan - len(parca)))
        govde += '<section class="konu"><div><h3>%s</h3><p>%s</p></div><ol class="parkur">%s</ol></section>' % (u.kacir(konu), u.kacir(konu_ozeti), yuvalar)
    toplam = sum(k[2] for k in konular)
    acik = [d for d in benim if d['acik']]
    durum = '%d ders, %d dakika anlatım' % (toplam, sum(int(d['sure']) for d in acik)) if len(acik) == toplam else (
        '%d dersin %d tanesi açık' % (toplam, len(acik)) if acik else '%d ders, yakında' % toplam)
    return '<section class="seviye%s" id="%s" data-doku="%s"><div class="sv-ic"><header><h2><span>Seviye %d</span>%s</h2><p>%s</p><p class="sv-durum">%s</p></header><div class="konular">%s</div></div></section>' % (
        '' if benim else ' bos', kimlik, doku, no, ad, u.kacir(ozet), durum, govde)


KAYIT_YEREL = 'Yalnızca bu tarayıcıda. Adın, bitirdiğin adımlar ve yazdığın kodlar hiçbir yere gönderilmez. Tarayıcı verilerini silersen ya da başka cihaza geçersen kurs baştan başlar.'
KAYIT_DISCORD = ('Giriş yapmazsan yalnızca bu tarayıcıda: tarayıcı verilerini silersen ya da başka cihaza geçersen kurs baştan başlar. '
                 'Discord ile giriş yaparsan bitirdiğin adımlar Discord numaranla birlikte saklanır ve öteki cihazlarına da gelir. Bu kaydı üst çubuktaki adına basıp istediğin an silebilirsin. '
                 'Karakterinin adı ve yazdığın kodlar her durumda yalnız bu tarayıcıda kalır.')


def _giris(u, dersler):
    cikti = GIRIS
    plan = sum(k[2] for s in SEVIYELER for k in s[4])
    harita = ''.join(_seviye(u, no, s, dersler) for no, s in enumerate(SEVIYELER, 1))
    acik = [d for d in dersler if d['acik']]
    _cerceve(u, cikti, 'Mappet Bootcamp', 'Hiç kod yazmamış olanlar için, tarayıcıda oyun gibi oynanan Türkçe Mappet kursu. Üç seviye, %d ders.' % plan, f'''<main id="icerik" class="boot-giris">
<section class="acilis">
<div class="acilis-dunya" aria-hidden="true"></div>
<div class="acilis-ic">
<h1>Mappet <span>Bootcamp</span></h1>
<p class="kivilcim" aria-hidden="true">Kurulum yok!</p>
<p class="acilis-soz">Hiç kod bilmeden başla, adım adım kendi sunucu sistemini yaz.</p>
<nav class="menu" aria-label="Kurs menüsü">
<a class="tas ana basla-tusu" href="{u.goreli(cikti, acik[0]['cikti']) if acik else '#harita'}">Mappet öğrenmeye başla</a>
<a class="tas" href="#harita">Bölüm seç</a>
<a class="tas" href="serbest.html">Serbest alan</a>
<a class="tas" href="sertifika.html">Sertifika</a>
<button class="tas ayar-ac" type="button" hidden>Ayarlar</button>
</nav>
<form class="pencere ad-pencere" hidden>
<label for="yeni-ad">Karakterinin adı ne olsun?</label>
<input id="yeni-ad" type="text" maxlength="16" placeholder="Oyuncu" autocomplete="off" spellcheck="false">
<p>Kodun bu karakteri oynatacak. Ad yalnızca bu tarayıcıda durur.</p>
<button class="tas ana" type="submit">Dünyaya gir</button><button class="tas geri" type="button">Geri</button>
</form>
<div class="pencere ayar-pencere" hidden>
<label for="oyuncu-adi">Karakterinin adı</label>
<input id="oyuncu-adi" type="text" maxlength="16" placeholder="Oyuncu" autocomplete="off" spellcheck="false">
<button class="tas ses" type="button">Ses: açık</button><button class="tas sifirla" type="button">İlerlemeyi sıfırla</button><button class="tas ana geri" type="button">Tamam</button>
</div>
</div>
<div class="xp-kutu"><div class="xp" role="presentation"><i></i><b>0</b></div><p class="xp-yazi">{len(acik)} ders açık</p></div>
</section>
<div class="harita" id="harita">
{harita}
<section class="seviye kurs-sonu" id="son" data-doku="gold_block"><div class="sv-ic"><div><h2><span>Kursun sonu</span>Sertifikan</h2>
<p>{plan} dersi ve mezuniyet projeni bitirince adına bir belge hazırlanır. Kursu hazırlayan Barış Keser imzalar; PNG ya da PDF olarak indirirsin.</p></div>
<a class="tas" href="sertifika.html">Sertifikaya bak</a></div></section>
</div>
<div class="kurs-govde kurs-not">
<section><h2>Taklit oyun ne kadar gerçek</h2>
<p>Buradaki oyun gerçek Minecraft ya da Mappet değildir. Derslerde geçen emirleri Mappet'in kaynak koduna bakarak taklit eder: sohbet, can, eşya, state, zamanlama. Görüntü ve sesler temsilidir. Kod yazım kuralları gerçeğiyle aynıdır, yani burada çalışan ders kodunu oyundaki Mappet paneline yapıştırabilirsin.</p></section>
<section><h2>İlerlemen nerede duruyor</h2>
<p>{KAYIT_DISCORD if u.DISCORD['giris'] else KAYIT_YEREL}</p></section>
</div>
<dialog class="kilit-kutusu" aria-labelledby="kilit-baslik"><h2 id="kilit-baslik">Bu ders kilitli</h2><p></p><div><a class="tas ana" href="#harita">Sıradaki derse git</a><a class="tas yine" href="#harita">Yine de aç</a><button class="tas kapat" type="button">Kapat</button></div></dialog>
</main>''', betikler=('simgeler', 'sahne', 'dunya', 'arayuz'))


def _yakinda(u, dersler, ders):
    """Anlatımı henüz yayınlanmamış dersin adresinde duran kısa sayfa. Ders içeriği burada yer almaz."""
    cikti = ders['cikti']
    acik = [d for d in dersler if d['acik']]
    onceki = [d for d in acik if d['no'] < ders['no']] or acik
    _cerceve(u, cikti, '%s, yakında · Bootcamp' % ders['baslik'], ders['hedef'], f'''<main id="icerik" class="boot-yakinda">
<nav class="serit" aria-label="Bootcamp"><a href="{u.goreli(cikti, GIRIS)}">Bootcamp</a><strong>{ders['no']}. {u.kacir(ders['baslik'])}</strong></nav>
<section class="adim">
<p>{_yuva(ders['simge'])}</p>
<h1>Bu ders yakında açılıyor</h1>
<p class="ders-hedef">{u.kacir(ders['baslik'])}</p>
<p>Dersler sesli ve animasyonlu anlatımları hazır oldukça sırayla açılır. Bu dersin anlatımı henüz hazır değil. Daha önce buraya geldiysen ilerlemen ve yazdığın kodlar tarayıcında duruyor, ders açılınca kaldığın yerden sürer.</p>
<div class="son-baglar">{'<a class="ana-dugme" href="%s">Açık derse git: %s</a>' % (u.goreli(cikti, onceki[-1]['cikti']), u.kacir(onceki[-1]['baslik'])) if acik else ''}<a href="{u.goreli(cikti, GIRIS)}#{ders['seviye']}">Haritaya dön</a></div>
</section>
</main>''', endeks=False, betikler=('simgeler', 'arayuz'))


def _md_satir(u, metin, cikti):
    """Tek satırlık yazı (onay kutusu): paragraf etiketi olmadan."""
    return re.sub(r'^<p>|</p>\s*$', '', _md(u, metin, cikti))


def _md_dugme(u, metin, cikti):
    """Düğmenin yazısı: içinde bağlantı kalmaz, yoksa tıklayan başka sayfaya gider."""
    return re.sub(r'</?a\b[^>]*>', '', _md_satir(u, metin, cikti))


def _ders(u, dersler, ders, sonrakiler):
    """sonrakiler: müfredatta bu dersten sonra gelenler; ilk açık olana geçilir."""
    cikti = ders['cikti']
    sonraki = next((d for d in sonrakiler if d['acik']), None)
    canli = _canli(u, ders['slug'])
    serit_adim = []
    veri = [{'tur': 'giris', 'ad': 'Giriş'}]
    parcalar = ['''<section class="adim" id="giris"><h1 tabindex="-1">%s</h1><p class="ders-hedef">%s</p>%s%s<p><button class="ileri" type="button">%s</button></p></section>''' % (
        u.kacir(ders['baslik']), u.kacir(ders['hedef']),
        canli, _md(u, ders['giris'], cikti), 'Okuyarak ilerle' if canli else 'Derse başla')]
    for no, a in enumerate(ders['adimlar'], 1):
        ic = '<h2 tabindex="-1">%s</h2>%s' % (u.kacir(a['ad']), _md(u, a['metin'], cikti))
        v = {'tur': a['tur'], 'ad': a['ad']}
        if a['bravo']:
            v['bravo'] = a['bravo']
        if a['tur'] == 'soru':
            v['secenek'] = [{'dogru': s['dogru'], 'aciklama': u.duz_metin(s['aciklama'])} for s in a['secenek']]
            ic += '<div class="soru" data-pagefind-ignore>%s<div class="soru-cevap" role="status" aria-live="polite"></div></div>' % ''.join(
                '<button type="button">%s</button>' % _md_dugme(u, s['metin'], cikti) for s in a['secenek'])
        elif a['tur'] == 'liste':
            ic += '<ul class="yapilacak" data-pagefind-ignore>%s</ul><p class="liste-durum" role="status"></p>' % ''.join(
                '<li><label><input type="checkbox"><span>%s</span></label><details><summary>Nasıl?</summary>%s</details></li>' % (
                    _md_satir(u, m['metin'], cikti), _md(u, m['aciklama'], cikti)) for m in a['liste'])
        elif a['tur'] == 'tasi':
            v['parca'] = [{'kutu': a['kutular'].index(p['kutu']), 'aciklama': u.duz_metin(p['aciklama'])} for p in a['parcalar']]
            ic += '<div class="gorev"><h3>Görevin</h3>%s</div>' % _md(u, a['gorev'], cikti)
            ic += '<div class="tasi" data-pagefind-ignore><div class="tasi-havuz" aria-label="Yerleştirilecekler">%s</div><div class="tasi-kutular">%s</div><div class="soru-cevap" role="status" aria-live="polite"></div></div>' % (
                ''.join('<button type="button" class="tasi-parca" data-no="%d" aria-pressed="false">%s</button>' % (i, _md_dugme(u, p['metin'], cikti)) for i, p in enumerate(a['parcalar'])),
                ''.join('<div class="tasi-kutu"><button type="button" data-kutu="%d">%s</button></div>' % (i, _md_dugme(u, k, cikti)) for i, k in enumerate(a['kutular'])))
        else:
            panel = a['tur'] == 'panel'
            v.update({k: a[k] for k in (('kurulum', 'bolumler', 'ac') if panel else ('baslangic',)) + ('cozum', 'denetim', 'ortam')})
            ic += '<div class="gorev"><h3>Görevin</h3>%s</div>' % _md(u, a['gorev'], cikti)
            ic += '<ul class="denetim" aria-label="Denetlenecekler">%s</ul>' % ''.join('<li>%s</li>' % u.kacir(e) for e in a['etiketler'])
            ic += '<div class="yardim" data-pagefind-ignore>%s<details><summary>Çözümü göster</summary>%s<button class="cozum-koy" type="button">%s</button></details></div>' % (
                ''.join('<details><summary>%s</summary>%s</details>' % ('İpucu %d' % (i + 1) if len(a['ipucu']) > 1 else 'İpucu', _md(u, m, cikti)) for i, m in enumerate(a['ipucu'])),
                _md(u, a['adimlar'], cikti) if panel else u.kod_kutusu(a['cozum'], 'javascript', u.api_adresi_yap(cikti)),
                'Benim yerime kur' if panel else 'Çözümü editöre koy')
        veri.append(v)
        parcalar.append('<section class="adim" id="adim-%d">%s</section>' % (no, ic))
        serit_adim.append('<li><a href="#adim-%d" title="%s"><span>%d</span></a></li>' % (no, u.kacir(a['ad']), no))
    ileri = '<a class="ana-dugme" href="%s">Sonraki ders: %s</a>' % (u.goreli(cikti, sonraki['cikti']), u.kacir(sonraki['baslik'])) if sonraki else (
        '<a class="ana-dugme" href="%s#%s">Haritaya dön</a><span class="siradaki-ders">Sıradaki ders yakında: %s</span>' % (u.goreli(cikti, GIRIS), ders['seviye'], u.kacir(sonrakiler[0]['baslik']))) if sonrakiler else (
        '<a class="ana-dugme" href="%s">Başlangıç çalışmalarına geç</a>' % u.baglanti_coz('calismalar/baslangic/index.md', _sayfa(u, cikti), []))
    parcalar.append('<section class="adim son-adim" id="son"><p>%s</p><h2 class="bitti-baslik" tabindex="-1">Dersin sonu</h2><p class="eksikler" hidden></p>%s<div class="son-baglar">%s%s%s</div></section>' % (
        _yuva(ders['simge']), _md(u, ders['son'], cikti), ileri,
        '' if sonrakiler and not sonraki else '<a href="%s#%s">Haritaya dön</a>' % (u.goreli(cikti, GIRIS), ders['seviye']),
        '<a href="%s">Bu dersin yazılı hali</a>' % u.baglanti_coz('calismalar/ilk-adimlar/%s.md' % ders['slug'], _sayfa(u, cikti), [])
        if 'calismalar/ilk-adimlar/%s.md' % ders['slug'] in u.Site.harita else ''))
    serit = '<nav class="serit" aria-label="Ders"><a href="%s">Bootcamp</a><strong>%d. %s</strong><ol class="serit-adim"><li><a href="#giris" title="Giriş"><span class="im-giris"></span></a></li>%s<li><a href="#son" title="Dersin sonu"><span class="im-son"></span></a></li></ol></nav>' % (
        u.goreli(cikti, GIRIS), ders['no'], u.kacir(ders['baslik']), ''.join(serit_adim))
    _cerceve(u, cikti, '%s · Bootcamp %d. ders' % (ders['baslik'], ders['no']), ders['hedef'], f'''<main id="icerik" class="boot-ders" data-pagefind-body data-bolum="Bootcamp" data-ust="Bootcamp" data-pagefind-filter="bolum[data-bolum]" data-pagefind-meta="ust[data-ust], title:{u.kacir(ders['baslik'])}">
{serit}
<noscript><p class="adim">Kod yazıp çalıştırmak için tarayıcında JavaScript açık olmalı. Dersin metni aşağıda.</p></noscript>
{''.join(parcalar)}
<aside class="tezgah" aria-label="Kod ve taklit oyun" data-pagefind-ignore hidden></aside>
{_veri({'slug': ders['slug'], 'baslik': ders['baslik'], 'simge': ders['simge'], 'seviye': _seviye_ozeti(ders['seviye'], dersler), 'adimlar': veri})}
</main>''')


def _seviye_ozeti(kimlik, dersler):
    """Ders sayfasının "seviye bitti" diyebilmesi için: ad, bütün dersleri açık mı, açık dersler ve adım sayıları."""
    ad, plan = [(s[1], sum(k[2] for k in s[4])) for s in SEVIYELER if s[0] == kimlik][0]
    benim = {d['slug']: len(d['adimlar']) + 1 for d in dersler if d['seviye'] == kimlik and d['acik']}
    return {'kimlik': kimlik, 'ad': ad, 'tam': len(benim) == plan, 'dersler': benim}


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


PROJELER = [('Kolay', 'Şans kutusu', 'chest'), ('Orta', 'Yaşayan köy', 'emerald'), ('Zor', 'Boss arenası', 'nether_star')]


def _sertifika(u, dersler):
    """Bitirme belgesi. Sayfa ilerlemeyi tarayıcıdaki kayıttan okur, belgeyi sertifika.js çizer."""
    plan = sum(k[2] for s in SEVIYELER for k in s[4])
    acik = [d for d in dersler if d['acik']]
    veri = {'plan': plan, 'tam': len(acik) == plan, 'zemin': [s[3] for s in SEVIYELER],
            'projeler': [{'seviye': s, 'ad': a, 'simge': i} for s, a, i in PROJELER],
            'dersler': [{'slug': d['slug'], 'baslik': d['baslik'], 'adres': u.goreli(SERTIFIKA, d['cikti']), 'adim': len(d['adimlar']) + 1,
                         'oyunda': [i for i, a in enumerate(d['adimlar'], 1) if a['tur'] == 'liste']} for d in acik]}
    not_ = '' if veri['tam'] else ' Dersler sesli anlatımları hazır oldukça açılıyor; şu an %d ders açık. Bitirdiklerin saklanır.' % len(acik)
    _cerceve(u, SERTIFIKA, 'Bootcamp sertifikası', 'Mappet Bootcamp kursunu bitirenin adına hazırlanan belge.', f'''<main id="icerik" class="boot-sertifika">
<nav class="serit" aria-label="Bootcamp"><a href="./">Bootcamp</a><strong>Sertifika</strong></nav>
<div class="srt">
<div class="srt-yan">
<section class="srt-kilitli">
<h1>Sertifikan burada hazırlanacak</h1>
<p>{plan} dersin hepsini ve mezuniyet projeni bitirince belge senin adına yazılır.{not_}</p>
<div class="xp-kutu"><div class="xp" role="presentation"><i></i><b>0</b></div><p class="xp-yazi">0 / {plan} ders bitti</p></div>
<a class="tas ana srt-git" href="./#harita">Devam et</a>
</section>
<form hidden>
<h1>Kursu bitirdin</h1>
<p>Belgede yazacak adı gir. İstersen gerçek adını, istersen oyundaki adını kullan.</p>
<label for="sertifika-ad">Belgedeki ad</label>
<input id="sertifika-ad" type="text" maxlength="40" autocomplete="name" spellcheck="false">
<div class="srt-indir"><button class="tas ana" type="button" data-tur="pdf">PDF indir</button><button class="tas" type="button" data-tur="png">PNG indir</button></div>
<p class="srt-not">Belge tarayıcında çizilir. Adın yalnız bu cihazda durur, hiçbir yere gönderilmez.</p>
</form>
</div>
<div class="srt-belge"><canvas width="3508" height="2480" role="img" aria-label="Mappet Bootcamp bitirme sertifikası, Barış Keser imzalı"></canvas></div>
</div>
<noscript><p>Belge tarayıcıda çizildiği için JavaScript açık olmalı.</p></noscript>
{_veri(veri)}
</main>''', betikler=('simgeler', 'sertifika'))


def dizin_yaz():
    """Wiki'deki ders listesini (bootcamp/index-2.md ve sonrası) ders dosyalarından yazar; index.md elle yazılır,
    burada yalnız parça satırı düzeltilir. Her sayfa wiki kuralı gereği 2048 baytın altında kalır."""
    dersler, sayfa_ = dersleri_oku(), []
    for kimlik, ad, aciklama, _, konular in SEVIYELER:
        benim = [d for d in dersler if d['seviye'] == kimlik]
        if not benim:
            continue
        bas = '%s seviye, %d ders. %s' % (ad, len(benim), aciklama)
        if kimlik == 'kolay':
            bas += ' Yazılı hali: [ilk adımlar](../calismalar/ilk-adimlar/index.md).'
        govde = bas + '\n\n' + ACILIS
        for konu, _, _ in konular:
            l = ['%d. %s' % (d['no'], d['baslik']) for d in benim if d['bolum'] == konu]
            if not l:
                continue
            parca = '\n\n## %s\n\n%s' % (konu, '\n'.join(l))
            if len((govde + parca).encode()) > 1850:
                sayfa_.append((ad, govde))
                govde = '%s seviye, devamı.' % ad
            govde += parca
        sayfa_.append((ad, govde))
    n, klasor = len(sayfa_) + 1, os.path.join(KOK, 'bootcamp')

    def yaz(no, metin):
        veri = ('\ufeff' + metin.rstrip() + '\n').replace('\n', '\r\n').encode()
        if len(veri) >= 2048:
            raise DersHatasi('bootcamp dizini %d. sayfa %d bayt' % (no, len(veri)))
        with open(os.path.join(klasor, 'index%s.md' % ('' if no == 1 else '-%d' % no)), 'wb') as f:
            f.write(veri)

    def gezinme(no):
        geri = '' if no == 1 else ' · [önceki](index%s.md)' % ('' if no == 2 else '-%d' % (no - 1))
        return 'Parça %d/%d%s%s' % (no, n, geri, '' if no == n else ' · [sonraki](index-%d.md)' % (no + 1))

    with open(os.path.join(klasor, 'index.md'), encoding='utf-8-sig') as f:
        yaz(1, re.sub(r'(?m)^Parça 1/\d+.*$', gezinme(1), f.read(), count=1))
    for i, (ad, govde) in enumerate(sayfa_, 2):
        yaz(i, '# Bootcamp dersleri: %s\n\n[← Master](../wiki.md)\n\n%s\n\n%s' % (ad.lower(), gezinme(i), govde))
    for no in range(n + 1, 100):   # liste kısaldıysa eski devam sayfaları kalmasın
        if os.path.exists(os.path.join(klasor, 'index-%d.md' % no)):
            os.remove(os.path.join(klasor, 'index-%d.md' % no))
    print('bootcamp/index.md ve %d liste sayfası yazıldı.' % len(sayfa_))


if __name__ == '__main__':
    if '--json' not in sys.argv and '--dizin' not in sys.argv:
        sys.exit(__doc__)
    try:
        if '--dizin' in sys.argv:
            dizin_yaz()
            sys.exit()
        sys.stdout.reconfigure(encoding='utf-8')
        print(json.dumps({'dersler': dersleri_oku(), 'api': api_tablosu()}, ensure_ascii=False))
    except DersHatasi as e:
        sys.exit('Ders dosyası hatalı: %s' % e)
