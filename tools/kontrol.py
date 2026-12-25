#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Wiki sayfalarını denetler: biçim, bağlantılar, parça gezinmesi ve kod örnekleri.

Kullanım (Python 3, ek paket gerekmez):

    python tools/kontrol.py                      bütün wiki
    python tools/kontrol.py rehberler teknikler  yalnız bu klasörler
    python tools/kontrol.py rehberler/arayuz/ilk-menu.md
    python tools/kontrol.py --degisen            main'den farklı olan sayfalar
    python tools/kontrol.py --ozet               yalnız türlere göre sayılar

HATA bulunursa çıkış kodu 1 olur. UYARI çıkış kodunu değiştirmez; --siki
verilirse uyarılar da hata sayılır.

Denetlenenler:

    bicim      UTF-8 BOM, CRLF, dosya sonunda tek satır sonu, 2048 bayt sınırı,
               yalnız büyük küçük harfle ayrılan adlar
    baglanti   göreli bağlantının hedefi (harf duyarlı) ve #başlık çapası
    parca      'Parça i/n' satırı, önceki/sonraki bağlantıları, eksik parça,
               dizindeki '(N parça)' sayıları
    kod-blogu  kapanmamış ``` bloğu
    yetim      wiki.md'den başlayarak bağlantıyla ulaşılamayan sayfa
    sozdizimi  javascript bloklarının ES5 olarak ayrıştırılması (Node gerekir)
    yontem     Mappet API'sinde olmayan yöntem, yanlış argüman sayısı ve
               Nashorn'da bulunmayan yeni JavaScript yöntemleri (Node gerekir)

Bilerek bozuk yazılmış örnekler: "## Hatalı kod" gibi, içinde "hatalı" ya da
"yanlış" geçen başlığın altındaki bloklar atlanır. Başka yerdeki bir örneği
atlamak için bloğun hemen üstüne şu satır konur; sayfada görünmez:

    <!-- kontrol: atla -->

scripts/ ve root-scripts/ sayfaları gerçek scriptlerin kopyasıdır; onlarda kod
denetlenmez, yalnız biçim ve bağlantılara bakılır.

raw/ ve tools/ wiki sayfası sayılmaz. tools/site/bootcamp/ altındaki ders
kaynaklarının biçimi başkadır; onları tools/site/bootcamp.py denetler.
"""

import argparse
import collections
import json
import os
import posixpath
import re
import shutil
import subprocess
import sys
from urllib.parse import unquote

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SINIR = 2048
SINIRSIZ = ('wiki.md', 'README.md')
# Kodu denetlenmeyen klasörler: gerçek scriptlerin kopyası ya da Javadoc metni.
KODU_ATLA = ('scripts/', 'root-scripts/', 'api/')
# Yeni sürüm yöntemlerini anlatan yerler: buralarda "yalnız yeni sürümde" uyarısı verilmez.
YENI_SURUM = ('yeni-surum/', 'yenilikler/', 'nashorn/', 'rehberler/athena-arayuz/', 'kopya-kagidi/athena-ui', 'ozel-alan/',
              'rehberler/icerik-kurulumu/', 'rehberler/video/')
# Başka klasördeki bir sayfa bunu ilk alt başlığından önce söylüyorsa o da yeni sürüm sayfasıdır.
YENI_NOTU = '**Yalnızca yeni sürümde'

BAGLANTI = re.compile(r'!?\[(?:[^\[\]\n]|\[[^\]\n]*\])*\]\((<[^>\n]+>|[^)\s]+)(?:\s+"[^"]*")?\)')
KOD_PARCASI = re.compile(r'(`+)(?!`).*?(?<!`)\1(?!`)')
CIT = re.compile(r'^\s*(```+|~~~+)\s*([^\s`]*)')
PARCA = re.compile(r'^Parça (\d+)/(\d+)((?: · \[(?:önceki|sonraki)\]\([^)]+\))*)$')
ATLA = re.compile(r'<!--\s*kontrol:\s*atla\s*-->')
HATALI_BASLIK = re.compile(r'^#{2,6} .*(hatalı|yanlış)', re.IGNORECASE)
# Adı yalnız harf büyüklüğüyle ayrıldığı için ai/api.txt'ye girmemiş yöntemler
EK_YONTEMLER = {'IScriptEntity': {'isNpc': [[0, 0, 'boolean']]}}

bulgular = []


def bulgu(tur, yol, satir, metin, uyari=False):
    bulgular.append(('UYARI' if uyari else 'HATA', tur, yol, satir, metin))


# --------------------------------------------------------------------------
# Okuma
# --------------------------------------------------------------------------

def tam(yol):
    return os.path.join(KOK, *yol.split('/'))


def ham_oku(yol):
    with open(tam(yol), 'rb') as f:
        return f.read()


def metin_oku(yol):
    return ham_oku(yol).decode('utf-8-sig', 'replace').replace('\r\n', '\n').replace('\r', '\n')


def dosya_agaci():
    """Depodaki bütün dosyalar ve klasörler, gerçek yazımlarıyla."""
    dosyalar, klasorler = set(), {'.'}
    for kok, altlar, adlar in os.walk(KOK):
        altlar[:] = [a for a in altlar if a not in ('.git', 'node_modules', '_site')]
        gore = os.path.relpath(kok, KOK).replace(os.sep, '/')
        on = '' if gore == '.' else gore + '/'
        klasorler.update(on + a for a in altlar)
        dosyalar.update(on + a for a in adlar)
    return dosyalar, klasorler


class Sayfa:
    """Satırları kod blokları ayrılmış bir sayfa."""

    def __init__(self, yol):
        self.yol = yol
        self.satirlar = metin_oku(yol).split('\n')
        self.duz = []           # (satır no, metin): kod bloğu dışındaki satırlar
        self.bloklar = []       # (satır no, dil, kod, atla)
        self.acik = 0           # kapanmamış bloğun başladığı satır
        self.ic_ice = []        # açık bir bloğun içinde yeniden açılan blokların satırları
        cit = None
        hatali = False          # "## Hatalı kod" başlığının altında mıyız
        for no, s in enumerate(self.satirlar, 1):
            m = CIT.match(s)
            if cit is None:
                if m:
                    onceki = next((x for x in reversed(self.satirlar[:no - 1]) if x.strip()), '')
                    cit = (m.group(1), no, m.group(2).lower(), [], hatali or bool(ATLA.search(onceki)))
                else:
                    if s.startswith('#'):
                        hatali = bool(HATALI_BASLIK.match(s))
                    self.duz.append((no, s))
            elif m and not m.group(2) and m.group(1)[0] == cit[0][0] and len(m.group(1)) >= len(cit[0]):
                self.bloklar.append((cit[1], cit[2], '\n'.join(cit[3]), cit[4]))
                cit = None
            else:
                if m and m.group(2) and m.group(1)[0] == cit[0][0] and len(m.group(1)) >= len(cit[0]):
                    self.ic_ice.append(no)
                cit[3].append(s)
        if cit is not None:
            self.acik = cit[1]
            self.bloklar.append((cit[1], cit[2], '\n'.join(cit[3]), cit[4]))

    def baglantilar(self):
        for no, s in self.duz:
            for m in BAGLANTI.finditer(KOD_PARCASI.sub(lambda k: ' ' * len(k.group(0)), s)):
                yield no, m.group(1).strip('<>')
            # [`kod`](hedef): etiketi kod olan bağlantı yukarıdaki silmeden sonra da bulunur

    def capalar(self):
        """GitHub'ın başlıklardan ürettiği çapa adları."""
        sayac = collections.Counter()
        sonuc = set()
        for _, s in self.duz:
            m = re.match(r'^ {0,3}#{1,6}\s+(.*?)\s*#*$', s)
            if m:
                ad = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', m.group(1)).replace('`', '').strip().lower()
                ad = re.sub(r'[^\w\- ]', '', ad).replace(' ', '-')
                sonuc.add(ad if not sayac[ad] else '%s-%d' % (ad, sayac[ad]))
                sayac[ad] += 1
            sonuc.update(re.findall(r'<a\s+(?:id|name)="([^"]+)"', s))
        return sonuc


sayfalar = {}


def sayfa(yol):
    if yol not in sayfalar:
        sayfalar[yol] = Sayfa(yol)
    return sayfalar[yol]


# --------------------------------------------------------------------------
# Biçim, bağlantı, parça
# --------------------------------------------------------------------------

def bicim_denetle(yol):
    veri = ham_oku(yol)
    if not veri.startswith(b'\xef\xbb\xbf'):
        bulgu('bicim', yol, 1, 'UTF-8 BOM yok')
    try:
        veri.decode('utf-8')
    except UnicodeDecodeError as e:
        bulgu('bicim', yol, 1, 'UTF-8 değil: %s' % e)
    if veri.count(b'\n') != veri.count(b'\r\n') or veri.count(b'\r') != veri.count(b'\r\n'):
        bulgu('bicim', yol, 1, 'satır sonları CRLF değil')
    if not veri.endswith(b'\n'):
        bulgu('bicim', yol, 1, 'dosya satır sonuyla bitmiyor')
    elif re.search(br'\n\r?\n$', veri):
        bulgu('bicim', yol, 1, 'dosya sonunda fazladan boş satır var', uyari=True)
    if len(veri) >= SINIR and yol not in SINIRSIZ:
        bulgu('bicim', yol, 1, '%d bayt; sınır %d (ad-2.md diye böl)' % (len(veri), SINIR))
    s = sayfa(yol)
    if not s.satirlar[0].startswith('# '):
        bulgu('bicim', yol, 1, 'ilk satır "# başlık" değil')
    if s.acik:
        bulgu('kod-blogu', yol, s.acik, 'kod bloğu kapanmamış')
    for no in s.ic_ice:
        bulgu('kod-blogu', yol, no, 'önceki kod bloğu kapanmadan yeni blok açılmış')


def baglanti_denetle(yol, dosyalar, klasorler):
    """Hedefleri denetler, ulaşılan sayfaları döndürür."""
    varilan = set()
    dizin = posixpath.dirname(yol)
    for no, hedef in sayfa(yol).baglantilar():
        if re.match(r'^[a-zA-Z][a-zA-Z0-9+.-]*:', hedef):
            continue
        kisim, _, capa = hedef.partition('#')
        gercek = posixpath.normpath(posixpath.join(dizin, unquote(kisim))) if kisim else yol
        if gercek in dosyalar:
            varilan.add(gercek)
            if capa and gercek.endswith('.md') and unquote(capa).lower() not in sayfa(gercek).capalar():
                bulgu('baglanti', yol, no, 'başlık bulunamadı: %s' % hedef)
        elif gercek not in klasorler:
            benzer = [d for d in dosyalar if d.lower() == gercek.lower()]
            bulgu('baglanti', yol, no, 'hedef yok: %s%s' % (hedef, ' (doğru yazım: %s)' % benzer[0] if benzer else ''))
    return varilan


def seri_koku(yol, dosyalar):
    m = re.match(r'^(.*)-(\d+)\.md$', yol)
    if m and int(m.group(2)) > 1 and m.group(1) + '.md' in dosyalar:
        # 'x-2.md' ancak kendi içinde Parça satırı varsa bir serinin parçasıdır
        if any(PARCA.match(s) for _, s in sayfa(yol).duz):
            return m.group(1) + '.md', int(m.group(2))
    return yol, 1


def parca_denetle(yol, dosyalar):
    s = sayfa(yol)
    kok, sira = seri_koku(yol, dosyalar)
    govde = kok[:-3]
    satir = next(((no, PARCA.match(x)) for no, x in s.duz if PARCA.match(x)), None)
    bozuk = next((no for no, x in s.duz if x.startswith('Parça ') and re.match(r'^Parça \d', x) and not PARCA.match(x)), 0)
    if bozuk:
        bulgu('parca', yol, bozuk, 'Parça satırının biçimi tanınmadı')
    if satir is None:
        if not bozuk and govde + '-2.md' in dosyalar and seri_koku(govde + '-2.md', dosyalar)[0] == yol:
            bulgu('parca', yol, 1, 'ikinci parçası var ama Parça satırı yok')
        return
    no, m = satir
    i, n = int(m.group(1)), int(m.group(2))
    if i != sira:
        bulgu('parca', yol, no, 'Parça %d yazıyor, dosya adına göre %d olmalı' % (i, sira))
    adlar = [posixpath.basename(govde) + ('.md' if k == 1 else '-%d.md' % k) for k in range(1, n + 1)]
    klasor = posixpath.dirname(yol)
    for ad in adlar:
        if posixpath.join(klasor, ad) not in dosyalar:
            bulgu('parca', yol, no, 'Parça %d/%d diyor ama %s yok' % (i, n, ad))
    if '%s-%d.md' % (govde, n + 1) in dosyalar and seri_koku('%s-%d.md' % (govde, n + 1), dosyalar)[0] == kok:
        bulgu('parca', yol, no, 'toplam %d yazıyor ama %d. parça da var' % (n, n + 1))
    beklenen = {}
    if sira > 1:
        beklenen['önceki'] = adlar[sira - 2] if sira - 2 < n else ''
    if sira < n:
        beklenen['sonraki'] = adlar[sira]
    bulunan = {a: unquote(b) for a, b in re.findall(r'\[(önceki|sonraki)\]\(([^)]+)\)', m.group(3))}
    for ad in ('önceki', 'sonraki'):
        if beklenen.get(ad) != bulunan.get(ad):
            bulgu('parca', yol, no, '%s bağlantısı %s olmalı, %s yazıyor' % (
                ad, beklenen.get(ad) or 'hiç', bulunan.get(ad) or 'yok'))


def parca_sayisi_denetle(yol, dosyalar):
    """'- [Ad](dosya.md) (3 parça)' satırındaki sayı gerçek parça sayısıyla aynı mı."""
    for no, s in sayfa(yol).duz:
        for hedef, ek in re.findall(r'^- \[[^\]]+\]\(([^)#]+\.md)\)(?: \((\d+) parça\))?', s):
            gercek = posixpath.normpath(posixpath.join(posixpath.dirname(yol), unquote(hedef)))
            if gercek not in dosyalar or posixpath.basename(gercek).startswith('index'):
                continue
            kok, _ = seri_koku(gercek, dosyalar)
            if kok != gercek:
                continue
            adet = 1
            while '%s-%d.md' % (kok[:-3], adet + 1) in dosyalar and \
                    seri_koku('%s-%d.md' % (kok[:-3], adet + 1), dosyalar)[0] == kok:
                adet += 1
            if ek and int(ek) != adet:
                bulgu('parca', yol, no, '%s için %s parça yazıyor, %d parça var' % (hedef, ek, adet))


# --------------------------------------------------------------------------
# Kod örnekleri
# --------------------------------------------------------------------------

def imza_oku(metin):
    """'List<X> ad(String a, int... b)' -> (ad, [en az, en çok, dönüş]); imza değilse None"""
    m = re.match(r'^(.+?) (\w+)\((.*)\)', metin)
    if not m:
        return None
    donus, ad, arg = m.groups()
    derinlik, adet = 0, 1 if arg.strip() else 0
    for h in arg:
        derinlik += (h in '<([') - (h in '>)]')
        adet += h == ',' and derinlik == 0
    degisken = '...' in arg
    return ad, [adet - 1 if degisken else adet, 99 if degisken else adet, donus]


def yeni_yontemleri_ekle(model):
    """ai/api.txt eski Javadoc'tur; yeni sürümün yöntemleri ai/api-turkce.txt'den eklenir, imzanın sonuna 1 konur."""
    sinif = None
    for s in metin_oku('ai/api-turkce.txt').split('\n'):
        m = re.match(r'^## (\w+)$', s)
        if m:
            sinif = model.setdefault(m.group(1), {'ust': None, 'yontemler': {}, 'alanlar': {}})
            eski = set(sinif['yontemler'])
            continue
        if sinif is None:
            continue
        m = re.match(r'^- Üst sınıf: (\w+)', s)
        if m:
            sinif['ust'] = sinif['ust'] or m.group(1)
        m = re.match(r'^- ((?:`[^`]+`(?: · )?)+)', s)
        for imza in re.findall(r'`([^`]+)`', m.group(1)) if m else ():
            oge = imza_oku(imza)
            if not oge:
                continue
            ad, y = oge
            liste = sinif['yontemler'].setdefault(ad, [])
            if not any(y[:2] == x[:2] for x in liste):
                liste.append(y if ad in eski and '//' not in imza else y + [1])


def api_modeli():
    """ai/api.txt ve ai/api-turkce.txt -> {sınıf: {ust, yontemler: {ad: [[en az, en çok, dönüş, yeni mi]]}, alanlar}}"""
    model = {}
    sinif = None
    for s in metin_oku('ai/api.txt').split('\n'):
        m = re.match(r'^## (\w+)$', s)
        if m:
            sinif = model[m.group(1)] = {'ust': None, 'yontemler': {}, 'alanlar': {}}
            continue
        if sinif is None:
            continue
        m = re.match(r'^(?:interface|class) extends (\w+)', s)
        if m:
            sinif['ust'] = m.group(1)
        m = re.match(r'^- `(.+? \w+\(.*\))`', s)
        if m:
            ad, y = imza_oku(m.group(1))
            sinif['yontemler'].setdefault(ad, []).append(y)
            continue
        m = re.match(r'^- `(\S+) (\w+)` \(alan\)', s)
        if m:
            sinif['alanlar'][m.group(2)] = m.group(1)
    for ad, ekler in EK_YONTEMLER.items():
        for yontem, imzalar in ekler.items():
            model[ad]['yontemler'].setdefault(yontem, imzalar)
    yeni_yontemleri_ekle(model)
    return {k: v for k, v in model.items() if v['yontemler'] or v['alanlar'] or v['ust']}


def yeni_surum_sayfasi(kok):
    """Bir serinin tamamı yeni sürümü mü anlatıyor? kok: serinin ilk sayfası."""
    return kok.startswith(YENI_SURUM) or YENI_NOTU in '\n'.join(sayfa(kok).satirlar).split('\n## ')[0]


def kod_denetle(yollar, dosyalar):
    node = shutil.which('node')
    if not node:
        print('Not: Node bulunamadı, kod örnekleri denetlenmedi.', file=sys.stderr)
        return
    seriler = collections.OrderedDict()
    for yol in yollar:
        if not yol.startswith(KODU_ATLA):
            kok, sira = seri_koku(yol, dosyalar)
            seriler.setdefault(kok, []).append((sira, yol))
    istek = {'api': api_modeli(), 'bloklar': []}
    for kok, parcalar in seriler.items():
        for _, yol in sorted(parcalar):
            for no, dil, kod, atla in sayfa(yol).bloklar:
                if dil in ('js', 'javascript') and not atla and kod.strip():
                    istek['bloklar'].append({'seri': kok, 'yol': yol, 'satir': no, 'kod': kod,
                                             'yeni': yeni_surum_sayfasi(kok)})
    if not istek['bloklar']:
        return
    sonuc = subprocess.run([node, '--expose-internals', '--no-warnings', tam('tools/kontrol-kod.js')],
                           input=json.dumps(istek).encode('utf-8'), stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if sonuc.returncode:
        print(sonuc.stderr.decode('utf-8', 'replace'), file=sys.stderr)
        sys.exit('tools/kontrol-kod.js çalışmadı')
    for b in json.loads(sonuc.stdout.decode('utf-8')):
        bulgu(b['tur'], b['yol'], b['satir'], b['metin'], b['uyari'])


# --------------------------------------------------------------------------

def degisen_sayfalar():
    def git(*arg):
        return subprocess.run(['git', '-c', 'core.quotepath=off', '-C', KOK] + list(arg), stdout=subprocess.PIPE,
                              stderr=subprocess.DEVNULL).stdout.decode('utf-8', 'replace').split('\n')
    taban = next((d for d in ('origin/main', 'main') if git('rev-parse', '--verify', d)[0]), 'HEAD')
    ata = git('merge-base', taban, 'HEAD')[0] or 'HEAD'
    return [y for y in git('diff', '--name-only', '--diff-filter=d', ata) + git('ls-files', '-o', '--exclude-standard') if y]


def main():
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description='Wiki sayfalarını denetler.')
    ap.add_argument('yol', nargs='*', help='denetlenecek klasör ya da sayfalar (varsayılan: hepsi)')
    ap.add_argument('--degisen', action='store_true', help="yalnız main'den farklı olan sayfalar")
    ap.add_argument('--kodsuz', action='store_true', help='kod örneklerini denetleme')
    ap.add_argument('--siki', action='store_true', help='uyarıları da hata say')
    ap.add_argument('--ozet', action='store_true', help='yalnız türlere göre sayıları yaz')
    a = ap.parse_args()

    dosyalar, klasorler = dosya_agaci()
    hepsi = sorted(d for d in dosyalar if d.endswith('.md') and not d.startswith(('raw/', 'tools/')))
    if a.degisen:
        degisen = set(degisen_sayfalar())
        secili = [d for d in hepsi if d in degisen]
    elif a.yol:
        istenen = [os.path.relpath(os.path.join(os.getcwd(), y), KOK).replace(os.sep, '/')
                   if os.path.exists(y) else y.replace(os.sep, '/').strip('/') for y in a.yol]
        secili = [d for d in hepsi if any(i == '.' or d == i or d.startswith(i + '/') for i in istenen)]
        if not secili:
            sys.exit('Denetlenecek sayfa bulunamadı: %s' % ' '.join(a.yol))
    else:
        secili = hepsi

    grup = collections.defaultdict(list)
    for d in dosyalar:
        grup[d.lower()].append(d)
    for adlar in grup.values():
        if len(adlar) > 1:
            bulgu('bicim', sorted(adlar)[0], 1, 'yalnız büyük küçük harfle ayrılan adlar: %s' % ', '.join(sorted(adlar)))

    # Yetim sayfa denetimi bütün bağlantıları ister; seçim dışındaki sayfaların bulguları atılır.
    komsular = {}
    for yol in hepsi:
        once = len(bulgular)
        komsular[yol] = baglanti_denetle(yol, dosyalar, klasorler)
        if yol not in secili:
            del bulgular[once:]
    gorulen, sira = {'wiki.md', 'README.md'}, ['wiki.md', 'README.md']
    while sira:
        for h in komsular.get(sira.pop(), ()):
            if h not in gorulen:
                gorulen.add(h)
                sira.append(h)
    for yol in secili:
        bicim_denetle(yol)
        parca_denetle(yol, dosyalar)
        parca_sayisi_denetle(yol, dosyalar)
        if yol not in gorulen:
            bulgu('yetim', yol, 1, "wiki.md'den bağlantıyla ulaşılamıyor")
    if not a.kodsuz:
        kod_denetle(secili, dosyalar)

    bulgular.sort(key=lambda b: (b[2], b[3], b[1]))
    if not a.ozet:
        for duzey, tur, yol, satir, metin in bulgular:
            print('%s:%d: %s [%s] %s' % (yol, satir, duzey, tur, metin))
    hata = sum(b[0] == 'HATA' for b in bulgular)
    uyari = len(bulgular) - hata
    for (duzey, tur), adet in sorted(collections.Counter(b[:2] for b in bulgular).items()):
        print('%5d  %s %s' % (adet, duzey, tur))
    print('%d sayfa denetlendi: %d hata, %d uyarı' % (len(secili), hata, uyari))
    sys.exit(1 if hata or (a.siki and uyari) else 0)


if __name__ == '__main__':
    main()
