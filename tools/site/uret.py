#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Wiki'nin markdown sayfalarından GitHub Pages sitesini üretir.

Kullanım (depo kökünden, Python 3.10+):

    pip install -r tools/site/requirements.txt
    python tools/site/uret.py              # _site/ klasörüne yazar
    python tools/site/uret.py --sun        # üretir ve http://localhost:8000 adresinde açar

GitHub'da .github/workflows/site.yml aynı komutu her push'ta çalıştırır.

Elle tutulan liste yoktur; her şey depodan okunur:

- İçinde .md olan her klasör siteye girer. Yeni klasör eklemek yeterlidir.
- Menünün grupları ve sırası wiki.md'den gelir: `##` başlıkları grup olur, üst
  klasör en çok bağlantı verildiği grubun altına düşer. wiki.md'de geçmeyen
  klasör "Diğer" altında görünür. Klasörün içindeki sıra, index.md'deki bağlantı
  sırasıdır; orada geçmeyen sayfalar sona ada göre eklenir.
- `ad.md`, `ad-2.md`, `ad-3.md` parçaları sitede tek sayfada birleşir. Ortadan
  bölünmüş kod blokları, listeler ve tablolar da birleştirilir.
- index.md'si olmayan klasöre giriş sayfası burada kurulur.
- Kod içindeki Mappet API çağrıları API sayfalarına bağlanır.
- raw/ gibi yerlerdeki .js, .json ve .txt dosyaları için ayrıca kopyalanabilir
  kaynak sayfası (`dosya.js.html`) üretilir; dosyanın kendisi de aynı adreste durur.
- llms.txt, llms-full.txt ve ai/ olduğu gibi kopyalanır.
- bootcamp/ sayfaları wiki'den değil tools/site/bootcamp/ altındaki derslerden
  gelir (bootcamp.py); bootcamp/index.md yalnızca GitHub'da görünür.

Kırık bağlantılar siteyi durdurmaz; sonda listelenir.
"""

import argparse
import collections
import datetime
import functools
import html
import http.server
import json
import multiprocessing
import os
import posixpath
import re
import shutil
import subprocess
import sys
import time
from urllib.parse import quote, unquote, urlsplit

from markdown_it import MarkdownIt
from pygments.lexers import get_lexer_by_name
from pygments.token import Comment, Keyword, Name, Number, Operator, String
from pygments.util import ClassNotFound

import bootcamp

DEPO = 'barkeser2002/MAPPET-ULTIMATE-WIKI'
DAL = 'main'
GITHUB = 'https://github.com/' + DEPO
SITE = 'https://mappet.bariskeser.com/'
SITE_ADI = 'Mappet Ultimate Wiki'

BURASI = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(os.path.dirname(BURASI))
TEMA = os.path.join(BURASI, 'tema')

# davet: sunucunun süresiz davet bağlantısı. giris: Discord girişini yapan Worker'ın adresi
# (tools/discord-worker/). Boş bırakılanın düğmeleri siteye hiç konmaz.
with open(os.path.join(BURASI, 'discord.json'), encoding='utf-8') as _d:
    DISCORD = json.load(_d)

# Site içeriği sayılmayan üst klasörler ve olduğu gibi kopyalananlar.
ATLANAN = {'tools', 'node_modules', 'docs'}
AYNEN = ('llms.txt', 'llms-full.txt', 'ai', 'bootcamp/anlatim')

# Kendi sayfasında gösterilen kaynak dosyalar.
KAYNAK_DILI = {'.js': 'javascript', '.json': 'json', '.txt': 'text', '.py': 'python', '.snbt': 'text'}
RESIM = {'.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'}
SES = {'.ogg', '.mp3', '.wav'}

# Java ve JavaScript'te de bulunan adlar: kodda API sayfasına bağlanmaz.
GENEL_ADLAR = {
    'add', 'get', 'set', 'has', 'remove', 'clear', 'size', 'copy', 'contains', 'length', 'isEmpty',
    'toString', 'equals', 'run', 'stringify', 'normalize', 'max', 'min', 'keys', 'main', 'handler',
}

# Ana sayfadaki editör penceresinde gösterilen kod: bu sayfanın ilk kod bloğu.
VITRIN = 'rehberler/hareket/atilma-ve-firlatma.md'

AI_SAYFASI = 'yapay-zeka/index.html'
YONTEM_DIZINI = 'api/yontem-dizini.html'


# --------------------------------------------------------------------------
# Küçük yardımcılar
# --------------------------------------------------------------------------

def oku(yol):
    with open(os.path.join(KOK, yol), encoding='utf-8-sig', errors='replace', newline='') as d:
        return d.read().replace('\r\n', '\n').replace('\r', '\n')


def kacir(metin):
    return html.escape(metin, quote=True)


def duz_metin(md):
    """Satır içi markdown'u düz metne indirir."""
    md = re.sub(r'!\[([^\]]*)\]\([^)]*\)', r'\1', md)
    md = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', md)
    md = re.sub(r'(`+)(.+?)\1', r'\2', md)
    md = re.sub(r'\*\*(.+?)\*\*', r'\1', md)
    md = re.sub(r'(?<![\w*])\*([^*\s][^*]*)\*(?!\w)', r'\1', md)
    md = re.sub(r'\\([\\`*_{}\[\]()#+\-.!|<>])', r'\1', md)
    return md.strip()


def capa(metin):
    """GitHub'ın başlık çapasını üretir (İ harfinin birleşik noktası atılmış hâliyle)."""
    metin = duz_metin(metin).lower().replace('\u0307', '')
    metin = re.sub(r'[^\w\- ]', '', metin)
    return metin.replace(' ', '-')


def tr_sira(metin):
    """Türkçe alfabeye göre, büyük küçük harfe bakmadan sıralama anahtarı."""
    alfabe = 'abcçdefgğhıijklmnoöpqrsştuüvwxyz'
    metin = metin.replace('İ', 'i').replace('I', 'ı').lower()
    return [(1, alfabe.index(h)) if h in alfabe else (0, ord(h)) for h in metin]


def kisalt(metin, sinir):
    metin = ' '.join(metin.split())
    if len(metin) <= sinir:
        return metin
    kesik = metin[:sinir]
    nokta = max(kesik.rfind('. '), kesik.rfind('? '), kesik.rfind('! '))
    if nokta > sinir * 0.45:
        return kesik[:nokta + 1]
    return kesik[:kesik.rfind(' ')].rstrip(' ,;:·(') + '…'


def boyut_yazi(bayt):
    return '%d bayt' % bayt if bayt < 1024 else ('%.1f KB' % (bayt / 1024)).replace('.', ',')


def goreli(kimden, kime):
    """Site içindeki iki çıktı dosyası arasında göreli adres. index.html yazılmaz."""
    if kime.endswith('index.html') and posixpath.basename(kime) == 'index.html':
        kime = posixpath.dirname(kime) + '/'
    kime = kime.lstrip('/')
    klasor = posixpath.dirname(kimden)
    adres = posixpath.relpath(kime or '.', klasor or '.')
    if kime.endswith('/') or not kime:
        adres = adres.rstrip('/') + '/'
    return quote(adres, safe="/.-_~()!*',")


def cit_satirlari(satirlar):
    """(satır, çit içinde mi) ikilileri. Çit satırının kendisi içeride sayılır."""
    cit = None
    for satir in satirlar:
        m = re.match(r' {0,3}(`{3,}|~{3,})', satir)
        if cit is None:
            if m:
                cit = m.group(1)
                yield satir, True
            else:
                yield satir, False
        else:
            yield satir, True
            if m and m.group(1).startswith(cit) and not satir.strip().strip(cit[0]):
                cit = None


# --------------------------------------------------------------------------
# Sayfaları toplama ve parçaları birleştirme
# --------------------------------------------------------------------------

class Sayfa:
    """Sitedeki bir sayfa: bir .md dosyası ya da onun birleştirilmiş parçaları."""

    def __init__(self, yol):
        self.yol = yol                        # ilk parçanın depo yolu
        self.klasor = posixpath.dirname(yol)
        self.dosya = posixpath.basename(yol)[:-3]
        self.cikti = yol[:-3] + '.html'
        self.taban = self.klasor              # göreli bağlantıların çözüldüğü klasör
        self.parcalar = []                    # depo yolları
        self.bloklar = []                     # (çapa, markdown)
        self.parca_capasi = {}                # parça no -> çapa
        self.basliklar = []                   # (düzey, metin, id)
        self.baslik_id = {}                   # (parça no, GitHub çapası) -> id
        self.ham_baslik = ''
        self.baslik = ''
        self.etiket = ''                      # menüdeki kısa ad
        self.aciklama = ''
        self.satir = None                     # script fonksiyonunun kaynak satırı
        self.ham = None                       # bağlı olduğu raw/ dosyası
        self.sanal = False                    # depoda karşılığı olmayan sayfa
        self.onceki = self.sonraki = None

    @property
    def index_mi(self):
        return self.dosya == 'index'

    @property
    def ust(self):
        return self.yol.split('/')[0] if '/' in self.yol else ''


GEZINTI = re.compile(r'^(\[←|Parça \d+/\d+|Sayfa \d+/\d+|\[önceki|\[sonraki)')
GEZINTI_PARCASI = re.compile(r'^(\[←[^\]]*\]\([^)]*\)|Parça \d+/\d+|Sayfa \d+/\d+|\[(önceki|sonraki)[^\]]*\]\([^)]*\))$')
BAGLANTI = re.compile(r'\]\(<?([^)>\s]+)>?(?:\s+"[^"]*")?\)')


def temizle(metin):
    """Başlığı ayırır, wiki'nin elle yazılmış gezinti satırlarını atar."""
    baslik = ''
    kalan = []
    for satir, icerde in cit_satirlari(metin.split('\n')):
        if not icerde:
            if not baslik and satir.startswith('# '):
                baslik = satir[2:].strip()
                continue
            if GEZINTI.match(satir):
                parcalar = [p.strip() for p in satir.split(' · ')]
                parcalar = [p for p in parcalar if not GEZINTI_PARCASI.match(p)]
                if not parcalar:
                    continue
                satir = ' · '.join(parcalar)
            else:
                # "[main()](main.md) (3 parça)": parçalar sitede tek sayfa
                satir = re.sub(r'(\]\([^)]*\)) \(\d+ parça\)', r'\1', satir)
        kalan.append(satir)
    return baslik, '\n'.join(kalan).strip('\n')


LISTE = re.compile(r'^\s*([-*+]|\d+[.)])\s')


def son_blok(metin):
    satirlar = metin.rstrip('\n').split('\n')
    if not satirlar:
        return ''
    durum = list(cit_satirlari(satirlar))
    if durum[-1][1]:
        return 'kod'
    if satirlar[-1].startswith('|'):
        return 'tablo'
    # Girintili devam satırları da listeye aittir.
    for satir in reversed(satirlar):
        if LISTE.match(satir):
            return 'liste'
        if not satir.startswith('  '):
            break
    return 'metin'


def birlestir(a, b):
    """b, a'nın son bloğunun devamıysa birleşik metni, değilse None döndürür."""
    if not a.strip() or not b.strip():
        return None
    tur = son_blok(a)
    b_satir = b.split('\n')
    if tur == 'kod' and re.match(r'`{3,}\w*\s*$', b_satir[0]):
        acilis = [s for s, _ in cit_satirlari(a.split('\n')) if re.match(r'`{3,}\w+\s*$', s)]
        if acilis and acilis[-1].strip() == b_satir[0].strip():
            return a.rstrip('\n').rsplit('\n', 1)[0] + '\n' + '\n'.join(b_satir[1:])
    if tur == 'liste' and LISTE.match(b_satir[0]):
        return a + '\n' + b
    if tur == 'tablo' and b_satir[0].startswith('|') and len(b_satir) > 2:
        tablo = []
        for satir in reversed(a.split('\n')):
            if not satir.startswith('|'):
                break
            tablo.insert(0, satir)
        if tablo[:2] == b_satir[:2]:
            return a + '\n' + '\n'.join(b_satir[2:])
    return None


def baslik_topla(sayfa):
    """Başlıklara sayfada tekil id verir."""
    sayac = collections.Counter()
    for no, (_, metin) in enumerate(sayfa.bloklar, 1):
        yerel = collections.Counter()
        for satir, icerde in cit_satirlari(metin.split('\n')):
            m = None if icerde else re.match(r'(#{1,6})\s+(.+?)\s*#*$', satir)
            if not m:
                continue
            c = capa(m.group(2)) or 'bolum'
            yerel_c = c if not yerel[c] else '%s-%d' % (c, yerel[c])
            yerel[c] += 1
            kimlik = c if not sayac[c] else '%s-%d' % (c, sayac[c])
            sayac[c] += 1
            sayfa.basliklar.append((len(m.group(1)), duz_metin(m.group(2)), kimlik))
            sayfa.baslik_id.setdefault((no, yerel_c), kimlik)


def ilk_paragraf(metin):
    metin = re.sub(r'\n(?=\n)', '\n', metin)
    kod_disi = '\n'.join(s if not i else '' for s, i in cit_satirlari(metin.split('\n')))
    for paragraf in re.split(r'\n\s*\n', kod_disi):
        paragraf = paragraf.strip()
        if not paragraf or paragraf[0] in '#|-*>' and not paragraf.startswith('**'):
            continue
        if re.match(r'(Kaynak|Ham kod|Mappet API|Java\.type|Kaynak scriptler)\b', paragraf):
            continue
        return duz_metin(' '.join(paragraf.split('\n')))
    return ''


def sayfa_doldur(sayfa, metinler):
    """metinler: [(parça no, markdown)]"""
    for no, metin in metinler:
        baslik, govde = temizle(metin)
        if not sayfa.ham_baslik:
            sayfa.ham_baslik = baslik
        cipa = 'parca-%d' % no if no > 1 else ''
        birlesik = birlestir(sayfa.bloklar[-1][1], govde) if sayfa.bloklar else None
        if birlesik is not None:
            sayfa.bloklar[-1] = (sayfa.bloklar[-1][0], birlesik)
            sayfa.parca_capasi[no] = sayfa.bloklar[-1][0]
        else:
            sayfa.bloklar.append((cipa, govde))
            sayfa.parca_capasi[no] = cipa
    baslik_topla(sayfa)

    sayfa.baslik = duz_metin(sayfa.ham_baslik) or sayfa.dosya
    sayfa.baslik = re.sub(r' \(\d+\)$', '', sayfa.baslik) if len(metinler) > 1 else sayfa.baslik
    sayfa.aciklama = kisalt(ilk_paragraf(sayfa.bloklar[0][1]) if sayfa.bloklar else '', 170)


def topla():
    """Depodaki dosyaları gezer; (sayfalar, parça haritası, diğer dosyalar) döndürür."""
    md, diger = [], []
    for kok, klasorler, dosyalar in os.walk(KOK):
        bagil = os.path.relpath(kok, KOK).replace(os.sep, '/')
        bagil = '' if bagil == '.' else bagil
        klasorler[:] = sorted(k for k in klasorler if not k.startswith(('.', '_'))
                              and not (not bagil and k in ATLANAN) and posixpath.join(bagil, k) not in AYNEN)
        for ad in sorted(dosyalar):
            yol = posixpath.join(bagil, ad)
            if ad.lower().endswith('.md'):
                md.append(yol)
            elif bagil and not ad.startswith('.'):
                diger.append(yol)

    metin = {yol: oku(yol) for yol in md}
    gruplar = {}
    for yol in md:
        m = re.match(r'(.+)-(\d+)\.md$', yol)
        ilk = m and m.group(1) + '.md'
        if ilk and ilk in metin and int(m.group(2)) > 1:
            devam = re.search(r'^Parça %d/\d+' % int(m.group(2)), metin[yol][:1200], re.M)
            if devam or posixpath.basename(ilk) == 'index.md':
                gruplar.setdefault(ilk, []).append((int(m.group(2)), yol))
                continue
        gruplar.setdefault(yol, []).append((1, yol))

    sayfalar, harita = {}, {}
    for yol, parcalar in gruplar.items():
        sayfa = Sayfa(yol)
        parcalar.sort()
        sayfa.parcalar = [y for _, y in parcalar]
        sayfa_doldur(sayfa, [(no, metin[y]) for no, y in parcalar])
        sayfalar[yol] = sayfa
        for no, y in parcalar:
            harita[y] = (sayfa, no)
    return sayfalar, harita, diger


# --------------------------------------------------------------------------
# Klasör ağacı, menü sırası ve giriş sayfaları
# --------------------------------------------------------------------------

class Klasor:
    def __init__(self, yol):
        self.yol = yol
        self.index = None
        self.altlar = {}        # ad -> Klasor
        self.sayfalar = []
        self.sirali = []        # menü sırasıyla Klasor ve Sayfa
        self.etiket = ''
        self.ozet = ''

    @property
    def cikti(self):
        return self.index.cikti


BASLA = re.compile(r'nereden başla', re.I)


def wiki_bolumleri(wiki):
    """wiki.md'yi bölümlere ayırır: {grup, baslik, satirlar, bağlantı sayıları}."""
    bolumler, grup = [], ''
    simdiki = None
    for satir, icerde in cit_satirlari('\n'.join(m for _, m in wiki.bloklar).split('\n')):
        m = None if icerde else re.match(r'(#{2,6})\s+(.+)', satir)
        if m and len(m.group(1)) <= 4:
            ad = duz_metin(m.group(2))
            if len(m.group(1)) == 2:
                grup = ad
            simdiki = {'grup': grup, 'baslik': ad, 'duzey': len(m.group(1)), 'satirlar': [],
                       'klasorler': collections.Counter(), 'girisler': []}
            bolumler.append(simdiki)
        elif simdiki is not None:
            simdiki['satirlar'].append(satir)
            for hedef in BAGLANTI.findall(satir):
                hedef = unquote(hedef)
                if '://' not in hedef and '/' in hedef and not hedef.startswith('.'):
                    simdiki['klasorler'][hedef.split('/')[0]] += 1
                    # "Dizin: [rehberler/index.md](rehberler/index.md)": bölüm bu klasörü anlatıyor
                    if '[%s](' % hedef in satir and re.fullmatch(r'[^/]+/index\.md', hedef):
                        simdiki['girisler'].append(hedef.split('/')[0])
    return bolumler


def agac_kur(sayfalar, diger):
    kok = Klasor('')

    def bul(yol):
        klasor = kok
        for i, ad in enumerate(yol.split('/') if yol else []):
            klasor = klasor.altlar.setdefault(ad, Klasor('/'.join(yol.split('/')[:i + 1])))
        return klasor

    for sayfa in sayfalar.values():
        klasor = bul(sayfa.klasor)
        if sayfa.index_mi:
            klasor.index = sayfa
        elif sayfa.klasor:
            klasor.sayfalar.append(sayfa)
    for yol in diger:
        bul(posixpath.dirname(yol))
    return kok


KLASOR_ADI = {'raw': 'Ham kaynak dosyaları', 'ornekler': 'Örnek scriptler'}


def klasor_adi(yol):
    if yol in KLASOR_ADI:
        return KLASOR_ADI[yol]
    ad = posixpath.basename(yol).replace('-', ' ').replace('_', ' ').strip()
    return ad[:1].replace('i', 'İ').upper() + ad[1:]


def giris_kur(klasor, bolumler, diger, sayfalar):
    """index.md'si olmayan klasöre giriş sayfası yazar."""
    for alt in klasor.altlar.values():
        giris_kur(alt, bolumler, diger, sayfalar)
    if klasor.index or not klasor.yol:
        return

    sayfa = Sayfa(klasor.yol + '/index.md')
    sayfa.sanal = True
    klasor.index = sayfa
    sayfalar[sayfa.yol] = sayfa

    # wiki.md'de bu klasörü anlatan bir bölüm varsa o bölüm giriş sayfası olur.
    uygun = [b for b in bolumler if b['klasorler'] and b['klasorler'].most_common(1)[0][0] == klasor.yol]
    if '/' not in klasor.yol and len(uygun) == 1:
        sayfa.taban = ''
        sayfa_doldur(sayfa, [(1, '# %s\n\n%s' % (uygun[0]['baslik'], '\n'.join(uygun[0]['satirlar'])))])
        return

    satirlar = ['# ' + klasor_adi(klasor.yol), '']
    for ad in sorted(klasor.altlar, key=tr_sira):
        alt = klasor.altlar[ad]
        aciklama = alt.index.aciklama
        satirlar.append('- [%s](%s/index.md)%s' % (alt.index.baslik, quote(ad), ': ' + aciklama if aciklama else ''))
    for s in sorted(klasor.sayfalar, key=lambda s: tr_sira(s.baslik)):
        satirlar.append('- [%s](%s.md)%s' % (s.baslik, quote(s.dosya), ': ' + s.aciklama if s.aciklama else ''))
    dosyalar = [y for y in diger if posixpath.dirname(y) == klasor.yol]
    if dosyalar:
        satirlar += ['', '## Dosyalar', ''] if len(satirlar) > 2 else []
        for yol in dosyalar:
            satirlar.append('- [%s](%s)' % (posixpath.basename(yol), quote(posixpath.basename(yol))))
    sayfa_doldur(sayfa, [(1, '\n'.join(satirlar))])


def ortak_onek(basliklar):
    """Kardeş sayfaların çoğu "Rehber: ..." diye başlıyorsa o öneki verir."""
    onekler = collections.Counter(b.split(': ')[0] for b in basliklar if ': ' in b)
    if onekler:
        onek, adet = onekler.most_common(1)[0]
        if adet > 1 and adet > len(basliklar) * 0.6:
            return onek + ': '
    return ''


def kisa_ad(baslik, ust_baslik):
    """Üst klasörün adını tekrar eden başlangıcı atar: "doom.js — sayi()" -> "sayi()"."""
    for bas in (ust_baslik + ' — ', ust_baslik + '.', ust_baslik + ': '):
        if baslik.startswith(bas) and len(baslik) > len(bas):
            return baslik[len(bas):]
    return baslik


def sirala(klasor, harita):
    """Klasörün menü sırasını index.md'deki bağlantı sırasından çıkarır, adları kısaltır."""
    if klasor.yol:
        sira = {}
        for _, metin in klasor.index.bloklar:
            for hedef in BAGLANTI.findall(metin):
                hedef = unquote(hedef.split('#')[0])
                if '://' in hedef or not hedef:
                    continue
                tam = posixpath.normpath(posixpath.join(klasor.index.taban, hedef))
                if tam in harita:
                    tam = harita[tam][0].yol
                sira.setdefault(tam, len(sira))
                sira.setdefault(posixpath.dirname(tam) if tam.endswith('/index.md') else tam, len(sira))

        def anahtar(dugum):
            return (sira.get(dugum.yol, len(sira) + 1), tr_sira(posixpath.basename(dugum.yol)))

        klasor.sirali = sorted(list(klasor.altlar.values()) + klasor.sayfalar, key=anahtar)
        onek = ortak_onek([s.baslik for s in klasor.sayfalar])
        alt_onek = ortak_onek([a.index.baslik for a in klasor.altlar.values()])
        for sayfa in klasor.sayfalar:
            m = re.match(r'(.*) \(satır (\d+)\)$', sayfa.baslik)
            if m:
                sayfa.baslik, sayfa.satir = m.group(1), int(m.group(2))
            sayfa.baslik = sayfa.baslik.removeprefix(onek)
            sayfa.etiket = kisa_ad(sayfa.baslik, klasor.index.baslik)
        for alt in klasor.altlar.values():
            alt.index.baslik = alt.index.baslik.removeprefix(alt_onek)
            alt.etiket = kisa_ad(alt.index.baslik, klasor.index.baslik)
            alt.index.etiket = alt.etiket
    for alt in klasor.altlar.values():
        sirala(alt, harita)


def bolum_ozeti(bolum):
    """wiki.md bölümünün ilk paragrafı, sondaki "Dizin: [x/index.md](...)" kısmı olmadan."""
    paragraf = '\n'.join(bolum['satirlar']).strip().split('\n\n')[0].replace('\n', ' ')
    if not paragraf or paragraf[0] in '|#-':
        return ''
    ozet = re.split(r'\[[^\]]*(?:\.md|/)\]\(', paragraf)[0]
    if ozet != paragraf:
        ozet = ozet[:ozet.rfind('. ') + 1] if '. ' in ozet else ozet.rstrip(' :·') + '.'
    return duz_metin(ozet)


def ust_gruplar(kok, bolumler):
    """Üst klasörleri wiki.md'deki `##` gruplarına dağıtır: [(grup adı, [Klasor])]."""
    puan = collections.defaultdict(collections.Counter)
    ilk = {}
    anlatan = collections.defaultdict(list)
    for no, bolum in enumerate(bolumler):
        # Yol gösteren giriş bölümü her yere bağlantı verir; gruplamada sayılmaz.
        if BASLA.match(bolum['grup']):
            continue
        for sira, (ad, adet) in enumerate(bolum['klasorler'].items()):
            puan[ad][bolum['grup']] += adet
            ilk.setdefault((ad, bolum['grup']), (no, sira))
        for ad in bolum['girisler']:
            anlatan[ad].append(bolum)

    gruplar = {}
    for bolum in bolumler:
        gruplar.setdefault(bolum['grup'], [])
    gruplar.setdefault('Diğer', [])
    for ad, klasor in kok.altlar.items():
        # Menüde ve ana sayfada, klasörün girişine bağlanan wiki.md bölümünün adı ve özeti kullanılır.
        bolum = anlatan[ad][0] if anlatan[ad] else None
        klasor.etiket = bolum['baslik'] if bolum else klasor.index.baslik
        klasor.ozet = kisalt((bolum_ozeti(bolum) if bolum else '') or klasor.index.aciklama, 150)
        klasor.index.etiket = klasor.etiket
        grup = puan[ad].most_common(1)[0][0] if puan[ad] else 'Diğer'
        gruplar[grup].append(klasor)
    for grup, klasorler in gruplar.items():
        klasorler.sort(key=lambda k: (ilk.get((k.yol, grup), (999, 0)), k.yol))
    sonuc = [(g, k) for g, k in gruplar.items() if k]
    # Her bölümde tek klasör varsa grup adı yalnızca tekrar olur.
    if not any(len(k) > 1 for g, k in sonuc if g != 'Diğer'):
        return [('', [k for _, liste in sonuc for k in liste])]
    return sonuc


# --------------------------------------------------------------------------
# Kod renklendirme
# --------------------------------------------------------------------------

# Renkler Mappet'in oyun içi script editöründeki varsayılan temadan (Monokai):
# mor/pembe anahtar sözcükler, mavi bildirimler, yeşil adlar.
IKINCIL = {'const', 'function', 'var', 'let', 'prototype', 'Math', 'JSON', 'mappet'}
OZEL = {'this', 'arguments'}


@functools.lru_cache(maxsize=None)
def cozucu(dil):
    try:
        return get_lexer_by_name(dil, stripnl=False, ensurenl=False)
    except ClassNotFound:
        return None


def kod_boya(metin, dil, api_adresi=None):
    """Kodu renkli HTML'e çevirir. api_adresi(ad) yöntemin sayfa adresini ya da None verir."""
    lexer = cozucu(dil) if dil and dil != 'text' else None
    if lexer is None:
        return kacir(metin)
    jetonlar = list(lexer.get_tokens(metin))
    cikti, onceki = [], ''
    for i, (tur, deger) in enumerate(jetonlar):
        sinif = ''
        yazi = kacir(deger)
        if deger in OZEL and (tur in Name or tur in Keyword):
            sinif = 'o'
        elif deger in IKINCIL and (tur in Name or tur in Keyword):
            sinif = 's'
        elif tur in Comment:
            sinif = 'c'
        elif tur in String:
            sinif = 'd'
        elif tur in Number or tur in Keyword.Constant:
            sinif = 'n'
        elif tur in Keyword or tur in Operator.Word:
            sinif = 'k'
        elif tur in Name:
            sonra = jetonlar[i + 1][1] if i + 1 < len(jetonlar) else ''
            if sonra.startswith('('):
                sinif = 'f'
                adres = api_adresi(deger) if api_adresi and onceki.endswith('.') else None
                if adres:
                    cikti.append('<a class="f" href="%s">%s</a>' % (kacir(adres), yazi))
                    onceki = deger
                    continue
        cikti.append('<i class="%s">%s</i>' % (sinif, yazi) if sinif and deger.strip() else yazi)
        if deger.strip():
            onceki = deger
    return ''.join(cikti)


# --------------------------------------------------------------------------
# Sayfa çizimi
# --------------------------------------------------------------------------

class Site:
    """Üretimin ortak verisi; işçi süreçlere fork ile geçer."""
    sayfalar = {}
    harita = {}
    agac = None
    gruplar = []
    diger = set()
    dosya_sayfasi = {}      # raw/x.js -> raw/x.js.html
    ham_script = {}         # raw/x.js -> script klasörünün giriş sayfası
    api = {}                # yöntem adı -> [Sayfa]
    kurs = []               # Bootcamp sayfaları: [(ad, çıktı, açıklama)]
    kurs_hatalari = []      # ders metinlerindeki kırık bağlantılar
    cikti = ''
    adres = SITE
    surum = ''


def api_hedefi(ad):
    if ad in GENEL_ADLAR or ad not in Site.api:
        return None
    sayfalar = Site.api[ad]
    return (sayfalar[0].cikti, '') if len(sayfalar) == 1 else (YONTEM_DIZINI, ad)


def api_adresi_yap(cikti):
    def adres(ad):
        hedef = api_hedefi(ad)
        if not hedef:
            return None
        return goreli(cikti, hedef[0]) + ('#' + hedef[1] if hedef[1] else '')
    return adres


def baglanti_coz(href, sayfa, hatalar):
    """Markdown bağlantısını site adresine çevirir. Hedef yoksa None döner."""
    parca = urlsplit(href)
    if parca.scheme or href.startswith('//'):
        return href
    yol = unquote(parca.path)
    cipa = unquote(parca.fragment).replace('\u0307', '')

    if not yol:
        hedef, no = Site.sayfalar.get(sayfa.yol, sayfa), 1
    else:
        tam = posixpath.normpath(posixpath.join(sayfa.taban, yol))
        if tam in Site.harita:
            hedef, no = Site.harita[tam]
        elif tam in Site.sayfalar:
            hedef, no = Site.sayfalar[tam], 1
        elif tam + '/index.md' in Site.sayfalar:
            hedef, no = Site.sayfalar[tam + '/index.md'], 1
        elif tam in Site.dosya_sayfasi:
            return goreli(sayfa.cikti, Site.dosya_sayfasi[tam]) + ('#' + cipa if cipa else '')
        elif tam in Site.diger:
            return goreli(sayfa.cikti, tam)
        elif tam == 'index.html':
            return goreli(sayfa.cikti, AI_SAYFASI)
        elif tam.split('/')[0] in AYNEN and os.path.exists(os.path.join(KOK, tam)):
            return goreli(sayfa.cikti, tam)
        elif not tam.startswith('..') and os.path.exists(os.path.join(KOK, tam)):
            return '%s/blob/%s/%s' % (GITHUB, DAL, quote(tam))
        else:
            hatalar.append((sayfa.yol, href, 'sayfa yok'))
            return None

    son = hedef.parca_capasi.get(no, '')
    if cipa:
        # Birleşen parçalarda aynı başlık birden çok kez geçebilir: önce bağlantının parçasına bak.
        adaylar = [k for (p, c), k in hedef.baslik_id.items() if c == cipa.lower()]
        if (no, cipa.lower()) in hedef.baslik_id:
            son = hedef.baslik_id[(no, cipa.lower())]
        elif adaylar:
            son = adaylar[0]
        elif not re.match(r'parca-\d+$', cipa):
            hatalar.append((sayfa.yol, href, 'başlık yok'))
    if hedef.cikti == sayfa.cikti:
        return '#' + quote(son) if son else '#icerik'
    return goreli(sayfa.cikti, hedef.cikti) + ('#' + quote(son) if son else '')


def md_kur():
    md = MarkdownIt('commonmark', {'html': False, 'linkify': True}).enable(['table', 'strikethrough', 'linkify'])
    md.linkify.set({'fuzzy_link': False, 'fuzzy_email': False, 'fuzzy_ip': False})
    md.linkify.add('//', None)     # "//c.getSubject()" gibi yorum satırları bağlantı değildir

    def cit(self, tokens, idx, options, env):
        dil = (tokens[idx].info or '').strip().split(' ')[0].lower()
        dil = {'js': 'javascript'}.get(dil, dil)
        adres = env['api'] if dil == 'javascript' else None
        return kod_kutusu(tokens[idx].content.rstrip('\n'), dil, adres)

    def satir_ici_kod(self, tokens, idx, options, env):
        yazi = tokens[idx].content
        govde = '<code>%s</code>' % kacir(yazi)
        m = re.match(r'(?:[\w]+\.)?(\w+)(?:\(.*\))?$', yazi)
        if m and not env['baglantida']:
            adres = env['api'](m.group(1))
            if adres:
                return '<a class="api" href="%s">%s</a>' % (kacir(adres), govde)
        return govde

    def baslik_ac(self, tokens, idx, options, env):
        kimlik = next(env['basliklar'], ('', '', ''))[2]
        tokens[idx].meta['kimlik'] = kimlik
        return '<%s id="%s">' % (tokens[idx].tag, kacir(kimlik))

    def baslik_kapat(self, tokens, idx, options, env):
        kimlik = tokens[idx - 2].meta.get('kimlik', '')
        return '<a class="cipa" href="#%s" aria-label="Bu başlığın bağlantısı">#</a></%s>\n' % (
            quote(kimlik), tokens[idx].tag)

    def baglanti_ac(self, tokens, idx, options, env):
        env['baglantida'] += 1
        adres = baglanti_coz(tokens[idx].attrs.get('href', ''), env['sayfa'], env['hatalar'])
        if adres is None:
            return '<a class="kirik" title="Bu sayfa henüz yok">'
        dis = ' rel="noopener"' if adres.startswith('http') else ''
        return '<a href="%s"%s>' % (kacir(adres), dis)

    def baglanti_kapat(self, tokens, idx, options, env):
        env['baglantida'] -= 1
        return '</a>'

    def resim(self, tokens, idx, options, env):
        t = tokens[idx]
        adres = baglanti_coz(t.attrs.get('src', ''), env['sayfa'], env['hatalar']) or ''
        return '<img src="%s" alt="%s" loading="lazy">' % (kacir(adres), kacir(t.content))

    for ad, kural in (('fence', cit), ('code_inline', satir_ici_kod), ('heading_open', baslik_ac),
                      ('heading_close', baslik_kapat), ('link_open', baglanti_ac),
                      ('link_close', baglanti_kapat), ('image', resim)):
        md.add_render_rule(ad, kural)
    md.add_render_rule('table_open', lambda self, t, i, o, e: '<div class="tablo"><table>')
    md.add_render_rule('table_close', lambda self, t, i, o, e: '</table></div>')
    return md


MD = md_kur()


def kod_kutusu(metin, dil, api=None):
    return '<div class="kod" data-dil="%s"><pre tabindex="0"><code>%s</code></pre></div>\n' % (
        kacir({'javascript': 'js'}.get(dil, dil or '')), kod_boya(metin, dil, api))


API_IMZA = re.compile(r'^(\w+\([^\n]*\))\n+(?:(default |static )?([\w.<>\[\], ?]+?) (?=[A-Z(]|$)([^\n]*)|([\w.<>\[\]]+))$', re.M)


def imza_duzenle(sayfa, metin):
    """API sayfalarındaki "yöntem(...)" + "dönüş Açıklama" satırlarını imza kutusuna çevirir."""
    def yaz(m):
        donus = ((m.group(2) or '') + (m.group(3) or m.group(5) or '')).strip()
        return '```java\n%s %s\n```\n\n%s' % (donus, m.group(1), m.group(4) or '')
    ad = sayfa.dosya
    return API_IMZA.sub(lambda m: yaz(m) if m.group(1).startswith(ad + '(') else m.group(0), metin)


def govde_ciz(sayfa, hatalar):
    env = {'sayfa': sayfa, 'hatalar': hatalar, 'baglantida': 0, 'api': api_adresi_yap(sayfa.cikti),
           'basliklar': iter(sayfa.basliklar)}
    parcalar = []
    for cipa, metin in sayfa.bloklar:
        if cipa:
            parcalar.append('<span class="parca" id="%s"></span>' % cipa)
        if sayfa.ust == 'api' and not sayfa.index_mi and '```' not in metin:
            metin = imza_duzenle(sayfa, metin)
        parcalar.append(MD.render(metin, env))
    return ''.join(parcalar)


def yol_uzerinde(klasor, yol):
    return yol == klasor.yol or yol.startswith(klasor.yol + '/')


def menu_ciz(cikti, klasor_yolu, secili):
    """Yan menü: bütün üst bölümler, açık olanın yalnızca bulunulan dalı."""
    def satir(dugum, acik, ic=''):
        burada = dugum.cikti == secili
        sinif = ' class="acik"' if acik and not burada else ''
        return '<li><a href="%s"%s%s>%s</a>%s</li>' % (
            goreli(cikti, dugum.cikti), sinif, ' aria-current="page"' if burada else '', kacir(dugum.etiket), ic)

    def dal(klasor):
        acik = [d for d in klasor.sirali if isinstance(d, Klasor) and yol_uzerinde(d, klasor_yolu)]
        # Kalabalık klasörün içine girildiğinde kardeşleri değil, yalnızca açık dal gösterilir.
        gosterilen = acik if acik and len(klasor.sirali) > 30 else klasor.sirali
        ic = ''.join(satir(d, d in acik, dal(d) if d in acik else '') for d in gosterilen)
        if gosterilen is not klasor.sirali:
            ic += '<li><a class="tumu" href="%s">Tümünü göster (%d)</a></li>' % (
                goreli(cikti, klasor.cikti), len(klasor.sirali))
        return '<ul>%s</ul>' % ic if ic else ''

    parcalar = []
    for grup, klasorler in Site.gruplar:
        if grup:
            parcalar.append('<p>%s</p>' % kacir(grup))
        ic = ''
        for klasor in klasorler:
            acik = bool(klasor_yolu) and yol_uzerinde(klasor, klasor_yolu)
            ic += satir(klasor, acik, dal(klasor) if acik else '')
        parcalar.append('<ul>%s</ul>' % ic)
    return ''.join(parcalar)


def simge(ad):
    return '<svg class="simge" aria-hidden="true"><use href="#s-%s"/></svg>' % ad


SIMGELER = '''<svg hidden xmlns="http://www.w3.org/2000/svg">
<symbol id="s-ara" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/></symbol>
<symbol id="s-menu" viewBox="0 0 20 20"><path d="M3 5h14M3 10h14M3 15h14"/></symbol>
<symbol id="s-kapat" viewBox="0 0 20 20"><path d="m5 5 10 10M15 5 5 15"/></symbol>
<symbol id="s-tema" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7"/><path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor"/></symbol>
</svg>'''


def cerceve(cikti, baslik, aciklama, govde, *, klasor_yolu='', sinif='', kok=None, menu=True, endeks=True, ek_bas=''):
    """Ortak HTML iskeleti. ek_bas: <head> sonuna eklenecek etiketler."""
    kok = goreli(cikti, 'index.html') if kok is None else kok
    tam_baslik = baslik if baslik == SITE_ADI else '%s · %s' % (baslik, SITE_ADI)
    adres = Site.adres + goreli('index.html', cikti).removeprefix('./')
    s = Site.surum
    yan = ''
    if menu:
        yan = ('<nav class="yan" id="menu" aria-label="Bölümler"><div class="yan-ic">'
               '<a class="hepsi" href="%swiki.html"%s>Bütün içindekiler</a>%s</div></nav>') % (
                   kok, ' aria-current="page"' if cikti == 'wiki.html' else '', menu_ciz(cikti, klasor_yolu, cikti))
    return f'''<!DOCTYPE html>
<html lang="tr" data-kok="{kok}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{kacir(tam_baslik)}</title>
<meta name="description" content="{kacir(aciklama)}">
{'' if endeks else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{kacir(adres)}">
<meta property="og:title" content="{kacir(baslik)}">
<meta property="og:description" content="{kacir(aciklama)}">
<meta property="og:type" content="website">
<meta property="og:url" content="{kacir(adres)}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="{SITE_ADI}">
<meta property="og:image" content="{Site.adres}tema/paylasim.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#282923">
<link rel="icon" href="{kok}tema/logo.svg" type="image/svg+xml">
<link rel="preload" href="{kok}tema/yazi/rubik-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{kok}tema/stil.css?{s}">
<script>try{{var t=localStorage.getItem('tema');if(t)document.documentElement.dataset.tema=t}}catch(e){{}}</script>
<script src="{kok}tema/site.js?{s}" defer></script>
{ek_bas}</head>
<body class="{sinif}">
<a class="atla" href="#icerik">İçeriğe geç</a>
{SIMGELER}
<header class="ust">
{'<button class="dugme menu-ac" type="button" aria-label="Menüyü aç" aria-controls="menu" aria-expanded="false">' + simge('menu') + '</button>' if menu else ''}
<a class="marka" href="{kok}"><img src="{kok}tema/logo.svg" alt="" width="26" height="26"><span>Mappet <b>Ultimate Wiki</b></span></a>
<button class="ara-ac" type="button">{simge('ara')}<span>Wiki'de ara</span><kbd>/</kbd></button>
{'<a class="ust-bag kurs-bag" href="' + kok + 'bootcamp/">Bootcamp</a>' if Site.kurs else ''}
<a class="ust-bag" href="{kok}yapay-zeka/">Yapay zekâ</a>
{'<a class="ust-bag" href="' + kacir(DISCORD['davet']) + '" rel="noopener">Discord</a>' if DISCORD['davet'] else ''}
<a class="ust-bag" href="{GITHUB}" rel="noopener">GitHub</a>
<button class="dugme tema-degis" type="button" aria-label="Açık ya da koyu görünüm">{simge('tema')}</button>
</header>
<div class="govde">
{yan}
{govde}
</div>
<footer class="alt"><p>Mappet, McHorse'un açık kaynaklı Minecraft modudur. Bu wiki {kacir(Site.tarih)} tarihinde <a href="{GITHUB}" rel="noopener">GitHub'daki depodan</a> üretildi. <a href="{kok}README.html">Depo hakkında</a></p></footer>
</body>
</html>
'''


def ekmek(sayfa_cikti, klasor_yolu):
    """Üst klasörlere giden yol."""
    parcalar = [('Ana sayfa', 'index.html')]
    klasor = Site.agac
    for ad in klasor_yolu.split('/') if klasor_yolu else []:
        klasor = klasor.altlar[ad]
        parcalar.append((klasor.etiket, klasor.cikti))
    return '<nav class="yol" aria-label="Konum"><ol>%s</ol></nav>' % ''.join(
        '<li><a href="%s">%s</a></li>' % (goreli(sayfa_cikti, c), kacir(ad))
        for ad, c in parcalar if c != sayfa_cikti)


def bolum_adi(sayfa):
    return Site.agac.altlar[sayfa.ust].etiket if sayfa.ust in Site.agac.altlar else 'Genel'


def toc_ciz(basliklar):
    secilen = [b for b in basliklar if b[0] in (2, 3)]
    if len(secilen) < 3:
        return ''
    if len(secilen) > 40:
        secilen = [b for b in secilen if b[0] == 2]
    return ('<aside class="toc"><nav aria-label="Bu sayfada"><p>Bu sayfada</p><ul>%s</ul></nav></aside>' % ''.join(
        '<li class="d%d"><a href="#%s">%s</a></li>' % (d, quote(k), kacir(b)) for d, b, k in secilen))


def sayfa_yaz(yol):
    """Bir wiki sayfasını üretir; bulunan bağlantı hatalarını döndürür."""
    sayfa = Site.sayfalar[yol]
    hatalar = []
    govde = govde_ciz(sayfa, hatalar)
    ust_not = ''
    if sayfa.ham:
        kaynak = Site.dosya_sayfasi[sayfa.ham]
        satir = '#L%d' % sayfa.satir if sayfa.satir else ''
        ust_not = '<p class="kunye"><a href="%s%s">%s</a>%s</p>' % (
            goreli(sayfa.cikti, kaynak), satir, kacir(posixpath.basename(sayfa.ham)),
            ' dosyasında satır %d' % sayfa.satir if sayfa.satir else ' tam kaynağı')

    gecis = ''
    for ad, komsu, sinif in (('Önceki', sayfa.onceki, 'on'), ('Sonraki', sayfa.sonraki, 'son')):
        if komsu:
            gecis += '<a class="%s" href="%s"><small>%s</small>%s</a>' % (
                sinif, goreli(sayfa.cikti, komsu.cikti), ad, kacir(komsu.etiket or komsu.baslik))
    kaynak_bag = '' if sayfa.sanal else (
        '<p class="duzelt">%s<a href="%s/blob/%s/%s" rel="noopener">Bu sayfayı GitHub\'da aç</a></p>' % (
            '<a href="%s" rel="noopener">Takıldın mı? Discord\'da sor</a>' % kacir(DISCORD['davet']) if DISCORD['davet'] else '',
            GITHUB, DAL, quote(sayfa.yol)))

    # Script fonksiyonlarında dosya adı zaten yol satırında yazar.
    h1 = sayfa.etiket if sayfa.ham and not sayfa.index_mi and sayfa.etiket else sayfa.baslik
    # Kod ağırlıklı sayfalar aramada rehberlerin önüne geçmesin.
    agirlik = ' data-pagefind-weight="0.4"' if sayfa.ham and not sayfa.index_mi else ''
    ata = Site.agac
    for ad in sayfa.klasor.split('/') if sayfa.klasor else []:
        ata = ata.altlar[ad]
    ust_baslik = (ata.etiket or ata.index.baslik) if sayfa.klasor and not sayfa.index_mi else bolum_adi(sayfa)
    makale = f'''<main id="icerik" class="icerik">
{ekmek(sayfa.cikti, sayfa.klasor)}
<article{' data-pagefind-body' if not sayfa.sanal else ''}{agirlik} data-bolum="{kacir(bolum_adi(sayfa))}" data-ust="{kacir(ust_baslik)}" data-pagefind-filter="bolum[data-bolum]" data-pagefind-meta="ust[data-ust]">
<h1 data-pagefind-meta="title">{kacir(h1).replace('.', '.<wbr>')}</h1>
{ust_not}
{govde}
</article>
{'<nav class="gecis" aria-label="Komşu sayfalar">' + gecis + '</nav>' if gecis else ''}
{kaynak_bag}
</main>
{toc_ciz(sayfa.basliklar)}'''
    baslik = sayfa.baslik
    if sayfa.klasor and not sayfa.index_mi and ata.index.baslik not in baslik:
        baslik = '%s · %s' % (baslik, ata.index.baslik)
    aciklama = sayfa.aciklama or '%s: Mappet (Minecraft 1.12.2) script wikisi.' % sayfa.baslik
    yaz(sayfa.cikti, cerceve(sayfa.cikti, baslik, aciklama, makale, klasor_yolu=sayfa.klasor))
    return hatalar


def yaz(cikti, metin):
    tam = os.path.join(Site.cikti, cikti)
    os.makedirs(os.path.dirname(tam), exist_ok=True)
    with open(tam, 'w', encoding='utf-8', newline='\n') as d:
        d.write(metin)


def kaynak_yaz(yol):
    """raw/x.js gibi bir dosya için kopyalanabilir, satır numaralı sayfa."""
    metin = oku(yol).rstrip('\n')
    ad = posixpath.basename(yol)
    cikti = Site.dosya_sayfasi[yol]
    satir = metin.count('\n') + 1
    boyut = os.path.getsize(os.path.join(KOK, yol))
    dil = KAYNAK_DILI[posixpath.splitext(yol)[1].lower()]
    script = Site.ham_script.get(yol)
    bag = '<a href="%s">Fonksiyon fonksiyon oku</a>' % goreli(cikti, script.cikti) if script else ''
    govde = f'''<main id="icerik" class="icerik genis">
{ekmek(cikti, posixpath.dirname(yol))}
<article>
<h1>{kacir(ad)}</h1>
<p class="kunye">{satir} satır, {boyut_yazi(boyut)}. <a href="{quote(ad)}" download>Dosyayı indir</a> {bag}</p>
<div class="kod kaynak" data-dil="{kacir(posixpath.splitext(ad)[1][1:])}"><pre class="no" aria-hidden="true">{chr(10).join(map(str, range(1, satir + 1)))}</pre><pre tabindex="0"><code>{kod_boya(metin, dil, api_adresi_yap(cikti))}</code></pre></div>
</article>
</main>'''
    yaz(cikti, cerceve(cikti, ad, '%s tam kaynak kodu (%d satır).' % (ad, satir), govde,
                       klasor_yolu=posixpath.dirname(yol)))


def is_yap(gorev):
    tur, yol = gorev
    if tur == 'sayfa':
        return sayfa_yaz(yol)
    kaynak_yaz(yol)
    return []


# --------------------------------------------------------------------------
# Özel sayfalar
# --------------------------------------------------------------------------

def basla_listesi():
    """wiki.md ya da README.md'deki "Nereden başlamalı" bölümü."""
    for yol in ('wiki.md', 'README.md'):
        sayfa = Site.sayfalar.get(yol)
        if not sayfa:
            continue
        for bolum in wiki_bolumleri(sayfa):
            if BASLA.match(bolum['baslik']):
                metin = '\n'.join(bolum['satirlar']).strip()
                if metin:
                    env = {'sayfa': sayfa_kopya(sayfa, 'index.html'), 'hatalar': [], 'baglantida': 0,
                           'api': lambda ad: None, 'basliklar': iter(())}
                    return MD.render(metin, env)
    return ''


def sayfa_kopya(sayfa, cikti):
    """Sayfanın bağlantılarını başka bir çıktı dosyasında çözmek için ince kopya."""
    kopya = Sayfa(sayfa.yol)
    kopya.cikti, kopya.taban = cikti, sayfa.taban
    return kopya


def ana_sayfa():
    cikti = 'index.html'
    vitrin = ''
    ornek = Site.sayfalar.get(VITRIN)
    m = ornek and re.search(r'```(?:javascript|js)\n(.*?)\n```', ornek.bloklar[0][1], re.S)
    if m:
        ad = posixpath.basename(VITRIN)[:-3].split('-')[0] + '.js'
        vitrin = f'''<figure class="editor">
<div class="editor-ust"><span>{kacir(ad)}</span></div>
<div class="kod kaynak" data-dil="js"><pre class="no" aria-hidden="true">{chr(10).join(str(i + 1) for i in range(m.group(1).count(chr(10)) + 1))}</pre><pre tabindex="0"><code>{kod_boya(m.group(1), 'javascript', api_adresi_yap(cikti))}</code></pre></div>
<figcaption>Bakılan yöne atılma. <a href="{goreli(cikti, ornek.cikti)}">Tarifin tamamı</a></figcaption>
</figure>'''

    bolumler = ''
    for grup, klasorler in Site.gruplar:
        kartlar = ''
        for k in klasorler:
            kartlar += '<li><a href="%s"><h3>%s</h3><p>%s</p></a></li>' % (
                goreli(cikti, k.cikti), kacir(k.etiket),
                kacir(k.ozet or '%d dosya' % sum(y.startswith(k.yol + '/') for y in Site.diger)))
        ayrinti = '<a href="wiki.html#%s">Ayrıntılı liste</a>' % quote(capa(grup)) if grup and grup != 'Diğer' else ''
        bolumler += '<section class="raf"><h2>%s</h2>%s<ul>%s</ul></section>' % (
            kacir(grup or 'Bölümler'), ayrinti, kartlar)

    basla = basla_listesi()
    api_sinif = Site.agac.altlar['api'] if 'api' in Site.agac.altlar else None
    kisayol = [('rehberler/temeller/index.md', 'İlk scriptimi yazacağım'), ('ornekler/index.md', 'Hazır örnek arıyorum'),
               ('sss/index.md', 'Scriptim çalışmıyor')]
    oyun = '<a class="oyuna-basla" href="%s">Mappet öğrenmeye başla<small>Hiç kod bilmeyenler için, tarayıcıda, oyun gibi</small></a>\n' % goreli(
        cikti, bootcamp.GIRIS) if Site.kurs else ''
    kisayollar = ''.join('<a href="%s">%s</a>' % (goreli(cikti, Site.sayfalar[y].cikti), ad)
                         for y, ad in kisayol if y in Site.sayfalar)
    if api_sinif:
        kisayollar += '<a href="%s">API\'ye bakacağım</a>' % goreli(cikti, api_sinif.cikti)
    if DISCORD['davet']:
        kisayollar += '<a href="%s" rel="noopener">Birine sormak istiyorum</a>' % kacir(DISCORD['davet'])
    govde = f'''<main id="icerik" class="ana">
<section class="giris">
<div>
<h1>Mappet script yazmanın Türkçe kaynağı</h1>
<p>Minecraft 1.12.2 için tarifler, çözümlü çalışmalar, API başvurusu ve gerçek sunucu scriptleri. Hepsi aranabilir, hepsi kopyalanabilir.</p>
{oyun}<button class="ara-ac buyuk" type="button">{simge('ara')}<span>Yöntem, konu ya da hata mesajı ara</span><kbd>/</kbd></button>
<div class="kisayol">{kisayollar}</div>
</div>
{vitrin}
</section>
{bolumler}
{'<section class="basla"><h2>Nereden başlamalı</h2>' + basla + '</section>' if basla else ''}
</main>'''
    yaz(cikti, cerceve(cikti, SITE_ADI,
                       'Minecraft 1.12.2 Mappet modunda script yazmak için Türkçe bilgi bankası: tarifler, API, çalışmalar ve gerçek scriptler.',
                       govde, sinif='ana-sayfa'))


def ai_sayfasi():
    """llms.txt'nin, kopyalama düğmeli insan okur sürümü."""
    if not os.path.exists(os.path.join(KOK, 'llms.txt')):
        return
    ham = 'https://raw.githubusercontent.com/%s/%s/' % (DEPO, DAL)
    sayfa = Sayfa('yapay-zeka/index.md')
    sayfa.taban = ''
    sayfa_doldur(sayfa, [(1, oku('llms.txt'))])
    govde_md = govde_ciz(sayfa, [])
    istem = 'Şu sayfayı oku ve oradaki kurallara uyarak bana bir Mappet scripti yaz: %sllms.txt\n\nİstediğim: ' % ham
    boyut = os.path.getsize(os.path.join(KOK, 'llms-full.txt')) // 1024 if os.path.exists(
        os.path.join(KOK, 'llms-full.txt')) else 0
    govde = f'''<main id="icerik" class="icerik">
{ekmek(AI_SAYFASI, '')}
<article data-pagefind-ignore="all">
<h1>Yapay zekâ ile kullan</h1>
<p>Aşağıdaki bağlantıyı ChatGPT, Claude, Gemini ya da başka bir asistana ver; Mappet scripti yazmayı bu wiki'den öğrensin.</p>
<h2>Bağlantı</h2>
<p>Küçük giriş dosyası. Asistan gerekeni kendisi açar.</p>
{kod_kutusu(ham + 'llms.txt', 'text')}
<h2>Örnek istem</h2>
<p>Sonuna ne istediğini yaz ve asistana yapıştır.</p>
{kod_kutusu(istem, 'text')}
<h2>Her şey tek dosyada</h2>
<p>Yaklaşık {boyut} KB. Geniş bağlamlı modeller için ya da <a href="../llms-full.txt" download>indirip</a> sohbete dosya olarak yüklemek için.</p>
{kod_kutusu(ham + 'llms-full.txt', 'text')}
<hr>
<p>Buradan aşağısı <a href="../llms.txt">llms.txt</a> dosyasının aynısıdır; bu sayfayı açan asistan da aynı içeriği okur.</p>
{govde_md}
</article>
</main>'''
    yaz(AI_SAYFASI, cerceve(AI_SAYFASI, 'Yapay zekâ ile kullan',
                            'Mappet scripti yazdırmak için ChatGPT, Claude ya da Gemini\'ye verilecek bağlantı.', govde))


def yontem_dizini():
    """Bütün API yöntemleri tek sayfada; aynı ad birden çok sınıftaysa kod bağlantıları buraya gelir."""
    if not Site.api:
        return
    satirlar, harf = [], ''
    for ad in sorted(Site.api, key=lambda a: a.lower()):
        if ad[0].lower() != harf:
            harf = ad[0].lower()
            satirlar.append('</dl><h2 id="harf-%s">%s</h2><dl class="dizin">' % (harf, harf.upper()))
        siniflar = ''.join('<li><a href="%s">%s</a> %s</li>' % (
            goreli(YONTEM_DIZINI, s.cikti), kacir(posixpath.basename(s.klasor)),
            kacir(api_ozeti(s))) for s in Site.api[ad])
        satirlar.append('<dt id="%s">%s</dt><dd><ul>%s</ul></dd>' % (kacir(ad), kacir(ad), siniflar))
    govde = f'''<main id="icerik" class="icerik">
{ekmek(YONTEM_DIZINI, 'api')}
<article data-pagefind-ignore="all">
<h1>Yöntem dizini</h1>
<p>{len(Site.api)} API yönteminin alfabetik listesi. Kod örneklerindeki çağrılara tıkladığında, yöntem birden çok sınıfta varsa buraya gelirsin.</p>
{''.join(satirlar).removeprefix('</dl>')}</dl>
</article>
</main>'''
    yaz(YONTEM_DIZINI, cerceve(YONTEM_DIZINI, 'Yöntem dizini', 'Mappet scripting API yöntemlerinin alfabetik dizini.',
                               govde, klasor_yolu='api'))


def api_ozeti(sayfa):
    m = API_IMZA.search(sayfa.bloklar[0][1])
    return kisalt(m.group(4) or '', 110) if m else kisalt(sayfa.aciklama, 110)


def bulunamadi():
    kok = urlsplit(Site.adres).path
    govde = f'''<main id="icerik" class="icerik">
<article>
<h1>Bu sayfa yok</h1>
<p>Adres değişmiş ya da yanlış yazılmış olabilir. Ada göre aramak çoğu zaman yeter.</p>
<button class="ara-ac buyuk" type="button">{simge('ara')}<span>Wiki'de ara</span><kbd>/</kbd></button>
<p><a href="{kok}">Ana sayfa</a> · <a href="{kok}wiki.html">Bütün içindekiler</a></p>
</article>
</main>'''
    yaz('404.html', cerceve('404.html', 'Bu sayfa yok', 'Aranan sayfa bulunamadı.', govde, kok=kok, menu=False,
                            endeks=False))


def arama_dizini():
    """Arama kutusunun anında sonuç verdiği başlık listesi: [ad, adres, üst, bölüm, script fonksiyonu mu]."""
    kayit = []
    for sayfa in Site.sayfalar.values():
        if not sayfa.klasor:
            continue
        ata = Site.agac
        for ad in sayfa.klasor.split('/'):
            onceki, ata = ata, ata.altlar[ad]
        ust = onceki.index.baslik if sayfa.index_mi and onceki.index and onceki.yol else (
            '' if sayfa.index_mi else ata.index.baslik)
        ad = sayfa.baslik if sayfa.index_mi else sayfa.etiket or sayfa.baslik
        kayit.append([ad, goreli('index.html', sayfa.cikti), ust, bolum_adi(sayfa),
                      1 if sayfa.ham and not sayfa.index_mi else 0])
    for ad, adres, _ in Site.kurs[1:]:
        kayit.append([ad, goreli('index.html', adres), 'Bootcamp', 'Bootcamp', 0])
    yaz('arama.json', json.dumps(kayit, ensure_ascii=False, separators=(',', ':')))


def site_haritasi():
    adresler = ['index.html', AI_SAYFASI] + [s.cikti for s in Site.sayfalar.values()]
    adresler += [c for _, c, _ in Site.kurs if c not in adresler]
    yaz('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n%s</urlset>\n' % ''.join(
        '<url><loc>%s</loc></url>\n' % kacir(Site.adres + goreli('index.html', a).removeprefix('./')) for a in adresler))


# --------------------------------------------------------------------------
# Akış
# --------------------------------------------------------------------------

def hazirla():
    sayfalar, harita, diger = topla()
    if 'wiki.md' not in sayfalar:
        sys.exit('wiki.md bulunamadı: menü sırası oradan okunuyor.')
    Site.sayfalar, Site.harita, Site.diger = sayfalar, harita, set(diger)
    bolumler = wiki_bolumleri(sayfalar['wiki.md'])
    Site.agac = agac_kur(sayfalar, diger)
    giris_kur(Site.agac, bolumler, diger, sayfalar)
    sirala(Site.agac, harita)
    Site.gruplar = ust_gruplar(Site.agac, bolumler)

    Site.dosya_sayfasi = {y: y + '.html' for y in diger if posixpath.splitext(y)[1].lower() in KAYNAK_DILI}

    # Script klasörü: giriş sayfasında "Ham kod: [x.js](../../raw/x.js)" satırı olan klasör.
    for sayfa in sayfalar.values():
        if not sayfa.index_mi or sayfa.sanal or not sayfa.bloklar:
            continue
        m = re.search(r'^Ham kod: \[[^\]]*\]\(([^)]+)\)', sayfa.bloklar[0][1], re.M)
        ham = m and posixpath.normpath(posixpath.join(sayfa.klasor, unquote(m.group(1))))
        if ham and ham in Site.dosya_sayfasi:
            Site.ham_script[ham] = sayfa
            sayfa.ham = ham
            sayfa.bloklar[0] = (sayfa.bloklar[0][0], sayfa.bloklar[0][1].replace(m.group(0), '', 1).strip('\n'))
            klasor = Site.agac
            for ad in sayfa.klasor.split('/'):
                klasor = klasor.altlar[ad]
            for alt in klasor.sayfalar:
                alt.ham = ham

    for ad, klasor in (Site.agac.altlar['api'].altlar.items() if 'api' in Site.agac.altlar else ()):
        for sayfa in klasor.sayfalar:
            if re.fullmatch(r'[A-Za-z]\w*', sayfa.dosya):
                Site.api.setdefault(sayfa.dosya, []).append(sayfa)

    for klasor in klasorleri_gez(Site.agac):
        sira = [klasor.index] if klasor.index else []
        sira += [d if isinstance(d, Sayfa) else d.index for d in klasor.sirali]
        for a, b in zip(sira, sira[1:]):
            a.sonraki = a.sonraki or b
            b.onceki = a


def klasorleri_gez(klasor):
    yield klasor
    for alt in klasor.altlar.values():
        yield from klasorleri_gez(alt)


def kopyala():
    shutil.copytree(TEMA, os.path.join(Site.cikti, 'tema'))
    for ad in AYNEN:
        kaynak = os.path.join(KOK, ad)
        if os.path.isdir(kaynak):
            shutil.copytree(kaynak, os.path.join(Site.cikti, ad))
        elif os.path.exists(kaynak):
            shutil.copy(kaynak, os.path.join(Site.cikti, ad))
    for yol in Site.diger:
        hedef = os.path.join(Site.cikti, yol)
        os.makedirs(os.path.dirname(hedef), exist_ok=True)
        shutil.copy(os.path.join(KOK, yol), hedef)
    yaz('.nojekyll', '')


def hepsini_ciz():
    gorevler = [('kaynak', y) for y in sorted(Site.dosya_sayfasi, key=lambda y: -os.path.getsize(os.path.join(KOK, y)))]
    gorevler += [('sayfa', y) for y in Site.sayfalar]
    if 'fork' in multiprocessing.get_all_start_methods():
        with multiprocessing.get_context('fork').Pool() as havuz:
            sonuc = havuz.map(is_yap, gorevler, chunksize=8)
    else:
        sonuc = [is_yap(g) for g in gorevler]
    return [h for liste in sonuc for h in liste]


def rapor(hatalar, sure):
    satirlar = ['%d sayfa ve %d kaynak dosya %.0f saniyede üretildi.' % (
        len(Site.sayfalar), len(Site.dosya_sayfasi), sure)]
    if hatalar:
        satirlar += ['', '%d kırık bağlantı var:' % len(hatalar), '']
        satirlar += ['- `%s` içinde `%s`: %s' % h for h in sorted(set(hatalar))[:200]]
    metin = '\n'.join(satirlar)
    print(metin)
    if os.environ.get('GITHUB_STEP_SUMMARY'):
        with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as d:
            d.write('## Site üretimi\n\n%s\n' % metin)


def sun(klasor, port):
    """Siteyi GitHub Pages'teki gibi, yayın adresinin yolunda sunar."""
    on_ek = urlsplit(Site.adres).path

    class Isleyici(http.server.SimpleHTTPRequestHandler):
        def translate_path(self, path):
            path = '/' + path[len(on_ek):] if path.startswith(on_ek) else '/yok'
            return super().translate_path(path)

        def do_GET(self):
            if self.path == '/' != on_ek:
                self.send_response(302)
                self.send_header('Location', on_ek)
                self.end_headers()
                return
            super().do_GET()

        def send_error(self, code, message=None, explain=None):
            if code != 404:
                return super().send_error(code, message, explain)
            with open(os.path.join(klasor, '404.html'), 'rb') as d:
                veri = d.read()
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(veri)))
            self.end_headers()
            self.wfile.write(veri)

        def log_message(self, *a):
            pass

    print('http://localhost:%d%s' % (port, on_ek))
    http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Isleyici, directory=klasor)).serve_forever()


def main():
    ayr = argparse.ArgumentParser(description='Wiki sitesini üretir.')
    ayr.add_argument('--cikti', default=os.path.join(KOK, '_site'), help='çıktı klasörü (varsayılan: _site)')
    ayr.add_argument('--adres', default=SITE, help='sitenin yayın adresi')
    ayr.add_argument('--aramasiz', action='store_true', help='tam metin arama dizinini kurma (daha hızlı)')
    ayr.add_argument('--taslak-dersler', action='store_true', help='bootcamp\'te anlatımı olmayan dersleri de aç (deneme için, yayında kullanma)')
    ayr.add_argument('--sun', action='store_true', help='üretimden sonra yerelde sun')
    ayr.add_argument('--port', type=int, default=8000)
    secenek = ayr.parse_args()

    basla = time.time()
    Site.cikti = os.path.abspath(secenek.cikti)
    Site.adres = secenek.adres.rstrip('/') + '/'
    Site.surum = '%x' % int(basla)
    bootcamp.TASLAK = secenek.taslak_dersler
    aylar = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split()
    bugun = datetime.date.today()
    Site.tarih = '%d %s %d' % (bugun.day, aylar[bugun.month - 1], bugun.year)

    if os.path.isdir(Site.cikti):
        if not os.path.exists(os.path.join(Site.cikti, 'arama.json')) and os.listdir(Site.cikti):
            sys.exit('%s boş değil ve bu araçla üretilmemiş; silmiyorum.' % Site.cikti)
        shutil.rmtree(Site.cikti)
    os.makedirs(Site.cikti)

    hazirla()
    kopyala()
    try:
        Site.kurs = bootcamp.sayfalar()
    except bootcamp.DersHatasi as e:
        sys.exit('Bootcamp ders dosyası hatalı: %s' % e)
    hatalar = hepsini_ciz()
    ana_sayfa()
    bootcamp.uret(sys.modules[__name__])
    hatalar += Site.kurs_hatalari
    ai_sayfasi()
    yontem_dizini()
    bulunamadi()
    arama_dizini()
    site_haritasi()
    if not secenek.aramasiz:
        subprocess.run([sys.executable, '-m', 'pagefind', '--site', Site.cikti, '--force-language', 'tr',
                        '--exclude-selectors', '.cipa', '--quiet'],
                       check=True)
    rapor(hatalar, time.time() - basla)
    if secenek.sun:
        sun(Site.cikti, secenek.port)


if __name__ == '__main__':
    main()
