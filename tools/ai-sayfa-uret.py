#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Yapay zekâ sayfalarını üretir.

Wiki sayfaları 2 KB'lık parçalara bölünmüş olduğu için bir yapay zekâ asistanı
hepsini tek tek gezemez. Bu script aynı içeriği asistanların tek istekte
okuyabileceği dosyalara toplar:

    llms.txt            giriş sayfası: kurallar + bütün paketlerin bağlantıları
    llms-full.txt       her şey tek dosyada
    ai/rehber-<konu>.txt  bir konunun bütün tarifleri
    ai/calisma-<bölüm>.txt  bir bölümün bütün çözümlü çalışmaları
    ai/kopya-kagidi.txt bütün kopya kâğıtları
    ai/sss.txt          sık sorulanlar ve sözlük
    ai/yeni-surum.txt   yeni Mappet sürümünün deneme rehberi
    ai/yenilikler-<bölüm>.txt  yeni sürüm başvurusunun bir bölümü (script, arayüz, paket-guvenlik)
    ai/nashorn.txt      Nashorn script motoru
    ai/ozel-alan.txt    oyuncuların kendi HUD, arayüz ve scriptlerini yaptığı özel alan
    ai/ornekler.txt     hazır örnek scriptlerin düzeyli ve mutlak bağlantılı listesi
    ai/teknikler.txt    bütün teknik notları
    ai/api-turkce.txt   bütün API sınıflarının Türkçe imza özeti (api/ sayfalarından)
    ai/api-turkce/<Sınıf>.txt  bir sınıfın bütün yöntemleri, açıklama ve örnekleriyle
    ai/api.txt          özgün İngilizce Javadoc'un imza özeti
    ai/api/<Sınıf>.txt  bir sınıfın özgün Javadoc belgesi
    ai/dizin.txt        scriptlerin ve sayfaların mutlak bağlantılı dizini
    index.html          GitHub Pages için giriş sayfası
    api/index*.md, scripts/index*.md, root-scripts/index*.md
                        wiki.md tablolarından kurulan bölüm giriş sayfaları
    ornekler/index*.md  ornekler/<kategori>/index.md tablolarından kurulan giriş sayfası

Kullanım (depo kökünden, Python 3, ek paket gerekmez):

    python tools/ai-sayfa-uret.py
    python tools/ai-sayfa-uret.py --javadoc "C:\\yol\\mappet-wiki-MAPPET"

İlk biçim rehberler/, calismalar/, kopya-kagidi/, sss/, sozluk/, teknikler/,
yeni-surum/, yenilikler/, nashorn/, ozel-alan/, ornekler/, api/ ve wiki.md
içeriğinden her şeyi yeniden kurar; yalnız Javadoc dosyalarına (ai/api.txt, ai/api/) dokunmaz.
Çıktının sonunda wiki.md ve README.md içindeki eski kalmış sayıları, wiki.md'de
satırı olmayan scriptleri ve API sınıflarını da söyler.
İkinci biçim Javadoc dosyalarını da metin dökümlerinden (her sınıf için bir .txt)
baştan üretir.

Giriş sayfasının elle yazılan kısmı tools/ai-giris.txt dosyasındadır.
"""

import argparse
import html
import os
import posixpath
import re
import sys
from urllib.parse import quote, unquote

DEPO = 'barkeser2002/MAPPET-ULTIMATE-WIKI'
DAL = 'main'
BASE = 'https://raw.githubusercontent.com/%s/%s' % (DEPO, DAL)
SITE = 'https://mappet.bariskeser.com'
GITHUB = 'https://github.com/%s' % DEPO

SAYFA_SINIRI = 2048

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

yazilanlar = []


# --------------------------------------------------------------------------
# Dosya yardımcıları
# --------------------------------------------------------------------------

def tam_yol(yol):
    return os.path.join(KOK, *yol.split('/'))


def var_mi(yol):
    return os.path.isfile(tam_yol(yol))


def oku(yol):
    with open(tam_yol(yol), encoding='utf-8-sig') as f:
        return f.read().replace('\r\n', '\n').replace('\r', '\n')


def yaz(yol, metin):
    """UTF-8 (BOM'suz), LF satır sonu, tek satır sonuyla biter."""
    metin = re.sub(r'[ \t]+\n', '\n', metin)
    metin = re.sub(r'\n{3,}', '\n\n', metin).strip('\n') + '\n'
    hedef = tam_yol(yol)
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    with open(hedef, 'w', encoding='utf-8', newline='\n') as f:
        f.write(metin)
    yazilanlar.append((yol, len(metin.encode('utf-8'))))
    return metin


def yaz_sayfa(yol, metin):
    """Wiki sayfası: UTF-8 (BOM'lu), CRLF, 2 KB sınırı."""
    ham = (metin.strip('\n') + '\n').replace('\n', '\r\n').encode('utf-8-sig')
    if len(ham) >= SAYFA_SINIRI:
        sys.exit('%s 2 KB sınırını aşıyor: %d bayt' % (yol, len(ham)))
    with open(tam_yol(yol), 'wb') as f:
        f.write(ham)


def url(yol):
    return BASE + '/' + quote(yol, safe='/')


# --------------------------------------------------------------------------
# Wiki sayfalarını okuma: parçaları birleştirme, bağlantıları çevirme
# --------------------------------------------------------------------------

def parca_dosyalari(yol):
    """ad.md, ad-2.md, ad-3.md ... (var olanlar)"""
    kok, uz = posixpath.splitext(yol)
    liste = [yol]
    n = 2
    while var_mi('%s-%d%s' % (kok, n, uz)):
        liste.append('%s-%d%s' % (kok, n, uz))
        n += 1
    return liste


def govde(metin):
    """Başlığı, gezinme satırını ve 'Parça i/n' satırını ayırır -> (başlık, gövde)"""
    satirlar = metin.split('\n')
    baslik = ''
    kalan = []
    for s in satirlar:
        if not baslik and s.startswith('# '):
            baslik = s[2:].strip()
            continue
        if s.startswith('[←') or re.match(r'^Parça \d+/\d+', s):
            continue
        kalan.append(s)
    return baslik, '\n'.join(kalan).strip('\n')


def tablo_devami(onceki, sonraki):
    """Parça sınırı bir tablonun ortasında mı: sonraki parça aynı başlık satırlarıyla mı başlıyor?"""
    yeni = sonraki.split('\n')
    if len(yeni) < 3 or not all(x.startswith('|') for x in yeni[:3]) or not re.match(r'^\|[\s:|-]+\|$', yeni[1]):
        return False
    eski = onceki.split('\n')
    i = len(eski)
    while i > 0 and eski[i - 1].startswith('|'):
        i -= 1
    return len(eski) - i >= 3 and eski[i:i + 2] == yeni[:2]


def birlestir(yol):
    """Bir sayfanın bütün parçalarını tek gövdede toplar -> (başlık, gövde)"""
    baslik = ''
    toplam = ''
    for p in parca_dosyalari(yol):
        b, g = govde(oku(p))
        baslik = baslik or b
        if not toplam:
            toplam = g
        elif toplam.count('```') % 2 == 1:
            toplam += '\n' + g          # parça sınırı kod bloğunun içinde
        elif tablo_devami(toplam, g):
            toplam += '\n' + g.split('\n', 2)[2]    # bölünmüş tablo: yinelenen başlığı at
        else:
            toplam += '\n\n' + g
    return baslik, toplam


def parca_koku(yol):
    """rehberler/x/ad-2.md -> rehberler/x/ad.md"""
    kok, uz = posixpath.splitext(yol)
    m = re.match(r'^(.*)-(\d+)$', kok)
    if m and var_mi(m.group(1) + uz):
        return m.group(1) + uz
    return yol


OZET_PAKETLERI = {'kopya-kagidi': 'ai/kopya-kagidi.txt', 'sss': 'ai/sss.txt', 'sozluk': 'ai/sss.txt',
                  'yeni-surum': 'ai/yeni-surum.txt'}
BAGLANTI = re.compile(r'\[([^\[\]\n]+)\]\(([^)\s]+)\)')
KOD_PARCASI = re.compile(r'`[^`\n]*`')


def hedef_cevir(hedef, dizin, kip, bu=''):
    """Göreli bağlantıyı çevirir -> (yeni_hedef ya da None, ek_metin)

    kip 'paket': her şey mutlak adres olur; tarif, teknik ve API bağlantıları
    ilgili pakete gider. kip 'tam': tek dosyada bulunan hedefler düz metne
    döner (yanına sayfa yolu yazılır), kalanı mutlak adres olur.
    """
    if re.match(r'^[a-z][a-z0-9+.-]*:', hedef) or hedef.startswith('#'):
        return hedef, ''
    yol = posixpath.normpath(posixpath.join(dizin, hedef.split('#')[0]))
    p = yol.split('/')
    if p[0] == 'rehberler' and len(p) == 3 and p[1] != 'kaynaklar':
        if kip == 'tam':
            return None, '' if p[2].startswith('index') else parca_koku(yol)
        paket = 'ai/rehber-%s.txt' % p[1]
        return (None, 'bu dosyada') if paket == bu else (url(paket), '')
    if p[0] == 'rehberler' and len(p) == 2:
        return (None, '') if kip == 'tam' else (url('llms.txt'), '')
    if p[0] == 'calismalar':
        if len(p) == 3:
            paket = 'ai/calisma-%s.txt' % p[1]
            if var_mi('calismalar/%s/index.md' % p[1]):
                return (None, 'bu dosyada') if paket == bu else (url(paket), '')
        return url('llms.txt'), ''
    if p[0] in OZET_PAKETLERI and len(p) == 2:
        paket = OZET_PAKETLERI[p[0]]
        if kip == 'tam':
            return None, '' if p[1].startswith('index') else parca_koku(yol)
        return (None, 'bu dosyada') if paket == bu else (url(paket), '')
    if p[0] == 'yenilikler' and len(p) == 3 and var_mi('yenilikler/%s/index.md' % p[1]):
        paket = 'ai/yenilikler-%s.txt' % p[1]
        return (None, 'bu dosyada') if paket == bu else (url(paket), '')
    if p[0] == 'nashorn' and len(p) == 2 and var_mi('nashorn/index.md'):
        return (None, 'bu dosyada') if bu == 'ai/nashorn.txt' else (url('ai/nashorn.txt'), '')
    if p[0] == 'ozel-alan' and len(p) == 2 and var_mi('ozel-alan/index.md'):
        return (None, 'bu dosyada') if bu == 'ai/ozel-alan.txt' else (url('ai/ozel-alan.txt'), '')
    if p[0] == 'teknikler':
        if kip == 'tam':
            return None, '' if p[-1].startswith('index') else parca_koku(yol)
        return (None, 'bu dosyada') if bu == 'ai/teknikler.txt' else (url('ai/teknikler.txt'), '')
    if p[0] == 'api' and len(p) == 2:
        return (None, '') if kip == 'tam' else (url('ai/api-turkce.txt'), '')
    if p[0] == 'api' and len(p) == 3 and var_mi('api/%s/index.md' % p[1]):
        paket = 'ai/api-turkce/%s.txt' % p[1]
        return (None, '') if kip == 'tam' or bu in (paket, 'ai/api-turkce.txt') else (url(paket), '')
    if p[0] == 'ornekler' and len(p) <= 3 and p[-1].startswith('index'):
        return url('ai/ornekler.txt'), ''
    if p[0] == 'guvenlik' and kip == 'tam':
        return None, ''
    return url(yol), ''


def baglantilari_cevir(metin, dizin, kip, bu=''):
    cikti = []
    kod = False
    for satir in metin.split('\n'):
        if satir.lstrip().startswith('```'):
            kod = not kod
            cikti.append(satir)
            continue
        if kod or '](' not in satir:
            cikti.append(satir)
            continue
        araliklar = [m.span() for m in KOD_PARCASI.finditer(satir)]

        def degistir(m):
            if any(a < m.start() < b for a, b in araliklar):
                return m.group(0)
            yeni, ek = hedef_cevir(m.group(2), dizin, kip, bu)
            if yeni is None:
                return m.group(1) + (' (%s)' % ek if ek else '')
            return '[%s](%s)' % (m.group(1), yeni)

        cikti.append(BAGLANTI.sub(degistir, satir))
    return '\n'.join(cikti)


def basliklari_indir(metin, kac):
    """Kod blokları dışındaki başlıkları kac seviye indirir."""
    cikti = []
    kod = False
    for satir in metin.split('\n'):
        if satir.lstrip().startswith('```'):
            kod = not kod
        elif not kod and re.match(r'^#{1,5} ', satir):
            satir = '#' * kac + satir
        cikti.append(satir)
    return '\n'.join(cikti)


MADDE = re.compile(r'^- \[([^\]]+)\]\(([^)]+)\)(?: \((\d+) [^)\s]+\))?(?::\s*(.*))?$')


def maddeler(metin):
    """'- [Başlık](dosya.md) (2 parça): açıklama' satırları -> [(başlık, dosya, açıklama)]"""
    liste = []
    for s in metin.split('\n'):
        m = MADDE.match(s.strip())
        if m:
            liste.append((m.group(1), m.group(2), (m.group(4) or '').strip()))
    return liste


# --------------------------------------------------------------------------
# Rehberler ve teknikler
# --------------------------------------------------------------------------

def konular():
    """rehberler/index*.md -> [(kısa_ad, başlık, açıklama)]"""
    _, g = birlestir('rehberler/index.md')
    liste = []
    for baslik, dosya, aciklama in maddeler(g):
        p = dosya.split('/')
        if len(p) == 2 and p[1] == 'index.md' and p[0] != 'kaynaklar' and var_mi('rehberler/' + dosya):
            liste.append((p[0], baslik, aciklama))
    return liste


def konu_icerigi(kisa):
    """-> (giriş metni, [(başlık, dosya, açıklama)])"""
    _, g = birlestir('rehberler/%s/index.md' % kisa)
    giris = g.split('\n## ')[0].strip()
    return giris, maddeler(g)


def tarif_metni(kisa, dosya, kip, seviye):
    yol = 'rehberler/%s/%s' % (kisa, dosya)
    baslik, g = birlestir(yol)
    baslik = re.sub(r'^Rehber:\s*', '', baslik)
    g = baglantilari_cevir(g, posixpath.dirname(yol), kip, 'ai/rehber-%s.txt' % kisa)
    g = basliklari_indir(g, seviye)
    return '%s %s\n\nSayfa: %s\n\n%s' % ('#' * seviye, baslik, yol, g)


def rehber_paketi(kisa, baslik):
    giris, tarifler = konu_icerigi(kisa)
    giris = baglantilari_cevir(giris, 'rehberler/' + kisa, 'paket', 'ai/rehber-%s.txt' % kisa)
    b = ['# Mappet rehberi: %s' % baslik, '']
    b.append('> MAPPET ULTIMATE WIKI içindeki "%s" konusunun bütün tarifleri tek dosyada (%d tarif). '
             'Giriş sayfası, temel kurallar ve diğer paketler: %s' % (baslik, len(tarifler), url('llms.txt')))
    b += ['', giris, '', '## Bu paketteki tarifler', '']
    for t_baslik, _, t_aciklama in tarifler:
        b.append('- %s%s' % (t_baslik, ': ' + t_aciklama if t_aciklama else ''))
    for _, dosya, _ in tarifler:
        b += ['', '---', '', tarif_metni(kisa, dosya, 'paket', 2)]
    return '\n'.join(b), len(tarifler)


def teknik_listesi():
    _, g = birlestir('teknikler/index.md')
    return [(b, d, a) for b, d, a in maddeler(g) if var_mi('teknikler/' + d)]


def teknik_metni(dosya, kip, seviye):
    yol = 'teknikler/' + dosya
    baslik, g = birlestir(yol)
    g = baglantilari_cevir(g, 'teknikler', kip, 'ai/teknikler.txt')
    g = basliklari_indir(g, seviye)
    return '%s %s\n\nSayfa: %s\n\n%s' % ('#' * seviye, baslik, yol, g)


def teknik_paketi():
    liste = teknik_listesi()
    b = ['# Mappet teknikleri ve kalıpları', '']
    b.append('> MAPPET ULTIMATE WIKI içindeki %d teknik notu tek dosyada: scriptlerden çıkarılmış, yeniden '
             'kullanılabilir kalıplar. Giriş sayfası ve diğer paketler: %s' % (len(liste), url('llms.txt')))
    b += ['', '## Bu paketteki notlar', '']
    for baslik, _, aciklama in liste:
        b.append('- %s%s' % (baslik, ': ' + aciklama if aciklama else ''))
    for _, dosya, _ in liste:
        b += ['', '---', '', teknik_metni(dosya, 'paket', 2)]
    return '\n'.join(b), len(liste)


# --------------------------------------------------------------------------
# Çalışmalar, kopya kâğıtları, sık sorulanlar ve sözlük
# --------------------------------------------------------------------------

def dizin_icerigi(dizin):
    """<dizin>/index.md -> (giriş metni, [(başlık, dosya, açıklama)])"""
    _, g = birlestir(dizin + '/index.md')
    liste = [(b, d, a) for b, d, a in maddeler(g) if '/' not in d and var_mi('%s/%s' % (dizin, d))]
    return g.split('\n## ')[0].strip(), liste


def sayfa_metni(yol, kip, seviye, bu, onek=''):
    baslik, g = birlestir(yol)
    if onek and baslik.startswith(onek):
        baslik = baslik[len(onek):]
    g = baglantilari_cevir(g, posixpath.dirname(yol), kip, bu)
    g = basliklari_indir(g, seviye)
    return '%s %s\n\nSayfa: %s\n\n%s' % ('#' * seviye, baslik, yol, g)


def calisma_bolumleri():
    """calismalar/index.md -> [(kısa_ad, başlık, açıklama)]"""
    if not var_mi('calismalar/index.md'):
        return []
    _, g = birlestir('calismalar/index.md')
    liste = []
    for baslik, dosya, aciklama in maddeler(g):
        p = dosya.split('/')
        if len(p) == 2 and p[1] == 'index.md' and var_mi('calismalar/' + dosya):
            liste.append((p[0], baslik, aciklama))
    return liste


def calisma_paketi(kisa, baslik):
    dizin = 'calismalar/' + kisa
    bu = 'ai/calisma-%s.txt' % kisa
    giris, sayfalar = dizin_icerigi(dizin)
    b = ['# Mappet çalışmaları: %s' % baslik, '']
    b.append('> MAPPET ULTIMATE WIKI içindeki "%s" çalışmalarının hepsi tek dosyada (%d sayfa): görev, ipuçları, '
             'çalışan çözüm ve çözümün gerekçesi. Giriş sayfası, temel kurallar ve diğer paketler: %s'
             % (baslik, len(sayfalar), url('llms.txt')))
    b += ['', baglantilari_cevir(giris, dizin, 'paket', bu), '', '## Bu paketteki sayfalar', '']
    for s_baslik, _, s_aciklama in sayfalar:
        b.append('- %s%s' % (s_baslik, ': ' + s_aciklama if s_aciklama else ''))
    for _, dosya, _ in sayfalar:
        b += ['', '---', '', sayfa_metni('%s/%s' % (dizin, dosya), 'paket', 2, bu)]
    return '\n'.join(b), len(sayfalar)


def kopya_bolumu(kip, seviye):
    """-> (metin, sayfa sayısı); kopya kâğıtları yoksa ('', 0)"""
    if not var_mi('kopya-kagidi/index.md'):
        return '', 0
    giris, sayfalar = dizin_icerigi('kopya-kagidi')
    bu = 'ai/kopya-kagidi.txt'
    b = [baglantilari_cevir(giris, 'kopya-kagidi', kip, bu)]
    b += [sayfa_metni('kopya-kagidi/' + dosya, kip, seviye, bu, 'Kopya kâğıdı: ') for _, dosya, _ in sayfalar]
    return '\n\n'.join(b), len(sayfalar)


def sss_bolumu(kip, seviye):
    """Sık sorulanlar, ardından sözlük -> (metin, konu sayısı)"""
    if not var_mi('sss/index.md'):
        return '', 0
    giris, sayfalar = dizin_icerigi('sss')
    bu = 'ai/sss.txt'
    b = [baglantilari_cevir(giris, 'sss', kip, bu)]
    b += [sayfa_metni('sss/' + dosya, kip, seviye, bu, 'SSS: ') for _, dosya, _ in sayfalar]
    if var_mi('sozluk/index.md'):
        b.append(sayfa_metni('sozluk/index.md', kip, seviye, bu))
    return '\n\n'.join(b), len(sayfalar)


def yeni_surum_bolumu(kip, seviye):
    """Yeni Mappet sürümünün deneme rehberi -> (metin, sayfa sayısı); yoksa ('', 0)"""
    if not var_mi('yeni-surum/index.md'):
        return '', 0
    giris, sayfalar = dizin_icerigi('yeni-surum')
    bu = 'ai/yeni-surum.txt'
    b = [baglantilari_cevir(giris, 'yeni-surum', kip, bu)]
    b += [sayfa_metni('yeni-surum/' + dosya, kip, seviye, bu, 'Yeni sürüm: ') for _, dosya, _ in sayfalar]
    return '\n\n'.join(b), len(sayfalar)


# Yeni sürüm başvurusu (Aralık 2026): yenilikler/<bölüm>/, nashorn/ ve ozel-alan/.
# llms-full.txt'ye girmez (yaklaşık 400 KB); her bölüm kendi paketindedir.
YENILIK_BOLUMLERI = [
    ('yenilikler/script', 'ai/yenilikler-script.txt', 'Script yenilikleri'),
    ('yenilikler/arayuz', 'ai/yenilikler-arayuz.txt', 'Arayüz ve paneller'),
    ('yenilikler/paket-guvenlik', 'ai/yenilikler-paket-guvenlik.txt', 'İçerik paketi ve güvenlik'),
    ('nashorn', 'ai/nashorn.txt', 'Nashorn script motoru'),
    ('ozel-alan', 'ai/ozel-alan.txt', 'Özel alan: oyuncuların kendi HUD, arayüz ve scriptleri'),
]


def yenilik_paketi(dizin, bu, baslik):
    """Bir başvuru bölümü -> (metin, konu sayısı); yoksa ('', 0)"""
    if not var_mi(dizin + '/index.md'):
        return '', 0
    giris, sayfalar = dizin_icerigi(dizin)
    b = ['# Mappet yeni sürüm başvurusu: %s' % baslik, '',
         '> MAPPET ULTIMATE WIKI içindeki "%s" bölümü (%d konu) tek dosyada. Mappet kaynak kodundan yazıldı; '
         'aksi yazmayan sayfalar oyunda denenmedi. %s Giriş sayfası ve diğer paketler: %s'
         % (baslik, len(sayfalar), 'Motorun genel işleyişi her sürümde aynıdır; ayarlar, require() ve script bütünlüğü '
            'gibi kısımlar yalnızca yeni Mappet sürümündedir.' if dizin == 'nashorn' else 'Buradaki yöntemler, ayarlar ve '
            'komutlar yalnızca yeni Mappet sürümünde vardır, genel Mappet\'te yoktur.', url('llms.txt')),
         '', baglantilari_cevir(giris, dizin, 'paket', bu), '', '## Bu paketteki konular', '']
    for s_baslik, _, s_aciklama in sayfalar:
        b.append('- %s%s' % (s_baslik, ': ' + s_aciklama if s_aciklama else ''))
    for _, dosya, _ in sayfalar:
        b += ['', '---', '', sayfa_metni('%s/%s' % (dizin, dosya), 'paket', 2, bu)]
    return '\n'.join(b), len(sayfalar)


# --------------------------------------------------------------------------
# API: Javadoc metin dökümlerini ayrıştırma
# --------------------------------------------------------------------------

AD = re.compile(r'^[A-Za-z_]\w*$')
ETIKETLER = ('Parameters:', 'Returns:', 'Overrides:', 'Specified by:', 'Throws:', 'See Also:', 'Type Parameters:')
IC_TIPLER = re.compile(r'\b(GuiElement|UIContext|Minecraft|NBTTagCompound|GuiSimpleContextMenu|GuiContext|Area|Set<)')
IC_ADLAR = ('isDataReserved', 'getDefaultUpdateDelay', 'getChildComponents', 'clearChanges', 'change', 'getChanges')
SINIF_SIRASI = (
    'IScriptEvent', 'IScriptFactory', 'IScriptServer', 'IScriptWorld', 'IScriptEntity', 'IScriptPlayer',
    'IScriptNpc', 'IScriptEntityItem', 'IMappetStates', 'IMappetQuests', 'IMappetLogger', 'IMappetSchematic',
    'IScriptItemStack', 'IScriptItem', 'IScriptInventory', 'IScriptBlockState', 'IScriptTileEntity',
    'IScriptRayTrace', 'ScriptVector', 'ScriptBox', 'INBT', 'INBTCompound', 'INBTList',
    'IMappetUIBuilder', 'IMappetUIContext', 'UIComponent', 'UIParentComponent', 'UILabelBaseComponent',
)


def kisa_tip(s):
    s = re.sub(r'\bjava\.(?:lang|util)\.', '', s)
    return re.sub(r'\b(?:[a-z_][a-z0-9_]*\.)+([A-Z]\w*)', r'\1', s)


def imza_temizle(s):
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'^(public|protected|private)\s+', '', s)
    s = re.sub(r'\b(abstract|default|final)\s+', '', s)
    return kisa_tip(s.replace('( ', '(').replace(' )', ')'))


def javadoc_oku(yol):
    with open(yol, encoding='utf-8-sig') as f:
        ham = f.read().replace('\r\n', '\n').replace('\t', ' ')
    satirlar = [s.rstrip() for s in ham.split('\n')]
    for i in range(len(satirlar) - 1, 0, -1):          # alttaki gezinme bağlantılarını at
        if satirlar[i].strip() == 'Skip navigation links':
            satirlar = satirlar[:i]
            break

    def bul(baslik, bas=0):
        for i in range(bas, len(satirlar)):
            if satirlar[i].strip() == baslik:
                return i
        return -1

    sinif = {'ad': os.path.basename(yol)[:-4], 'paket': '', 'tur': '', 'ust': '', 'aciklama': [],
             'alanlar': [], 'kurucular': [], 'yontemler': []}
    bildirim = -1
    for i, s in enumerate(satirlar):
        m = re.match(r'^public (?:abstract )?(interface|class) (\w+)', s)
        if m:
            bildirim, sinif['tur'] = i, m.group(1)
            break
    if bildirim < 0:
        raise ValueError('sınıf bildirimi bulunamadı: ' + yol)
    for i in range(bildirim - 1, 0, -1):
        if re.match(r'^[a-z]\w*(\.[a-z]\w*)+$', satirlar[i]):
            sinif['paket'] = satirlar[i]
    j = bildirim + 1
    ust = []
    while j < len(satirlar) and satirlar[j].startswith(('extends ', 'implements ')):
        ust.append(satirlar[j])
        j += 1
    sinif['ust'] = kisa_tip(' '.join(ust))
    if sinif['ust'] == 'extends Object':
        sinif['ust'] = ''
    duraklar = ('Method Summary', 'Field Summary', 'Constructor Summary', 'Nested Class Summary',
                'Method Detail', 'Field Detail', 'Constructor Detail')
    k = j
    while k < len(satirlar) and satirlar[k].strip() not in duraklar:
        k += 1
    sinif['aciklama'] = satirlar[j:k]

    def bolum(baslik):
        b = bul(baslik)
        if b < 0:
            return []
        s = len(satirlar)
        for t in ('Field Detail', 'Constructor Detail', 'Method Detail'):
            p = bul(t, b + 1)
            if b < p < s:
                s = p
        return satirlar[b + 1:s]

    def bloklar(bl, alan=False):
        baslar = []
        i = 0
        while i < len(bl):
            s = bl[i]
            if AD.match(s):
                n = i + 1
                while n < len(bl) and bl[n].strip() == '':
                    n += 1
                if n < len(bl) and not bl[n].startswith(' '):
                    if alan and re.match(r'^(public|protected|static|final)\b.*\b%s$' % re.escape(s), bl[n]):
                        baslar.append((i, n))
                        i = n + 1
                        continue
                    if not alan and re.search(r'(?<![\w.])%s\(' % re.escape(s), bl[n]):
                        baslar.append((i, n))
                        i = n + 1
                        continue
            i += 1
        cikti = []
        for sira, (b, n) in enumerate(baslar):
            son = baslar[sira + 1][0] if sira + 1 < len(baslar) else len(bl)
            imza = bl[n]
            m = n
            while imza.count('(') > imza.count(')') and m + 1 < son:
                m += 1
                imza += ' ' + bl[m].strip()
            if m + 1 < son and bl[m + 1].strip().startswith('throws '):
                m += 1
                imza += ' ' + bl[m].strip()
            cikti.append({'ad': bl[b], 'imza': imza_temizle(imza), 'govde': bl[m + 1:son],
                          'korumali': imza.strip().startswith('protected')})
        return cikti

    sinif['yontemler'] = bloklar(bolum('Method Detail'))
    sinif['kurucular'] = bloklar(bolum('Constructor Detail'))
    sinif['alanlar'] = bloklar(bolum('Field Detail'), alan=True)
    return sinif


def govde_parcala(govde):
    """Javadoc gövdesi -> [('metin', str) | ('kod', str) | ('etiket', ad, [satır])]"""
    parcalar = []
    metin, kod = [], []
    etiket = None

    def metni_bitir():
        if metin:
            parcalar.append(('metin', ' '.join(metin)))
            del metin[:]

    def kodu_bitir():
        while kod and not kod[-1].strip():
            kod.pop()
        if kod:
            girinti = min(len(s) - len(s.lstrip()) for s in kod if s.strip())
            parcalar.append(('kod', '\n'.join(s[girinti:] if s.strip() else '' for s in kod)))
        del kod[:]

    for s in govde:
        d = s.strip()
        if d in ETIKETLER:
            metni_bitir()
            kodu_bitir()
            etiket = ('etiket', d, [])
            parcalar.append(etiket)
            continue
        if etiket is not None:
            if d:
                etiket[2].append(d)
            continue
        if s.startswith(' ') and d:
            metni_bitir()
            kod.append(s)
        elif not d:
            if kod:
                kod.append('')
            metni_bitir()
        else:
            kodu_bitir()
            metin.append(d)
    metni_bitir()
    kodu_bitir()
    return parcalar


def govde_yaz(parcalar):
    b = []
    for p in parcalar:
        if p[0] == 'metin':
            b += [p[1], '']
        elif p[0] == 'kod':
            b += ['```javascript', p[1], '```', '']
        elif p[1] in ('Parameters:', 'Returns:', 'Throws:') and p[2]:
            if p[1] == 'Returns:':
                b += ['Returns: ' + ' '.join(p[2]), '']
            else:
                b += [p[1]] + ['- ' + x for x in p[2]] + ['']
    return b


def ilk_paragraf(parcalar):
    for p in parcalar:
        if p[0] == 'metin':
            return p[1]
        if p[0] == 'etiket' and p[1] == 'Returns:' and p[2]:
            return 'Returns ' + ' '.join(p[2])
    return ''


def ic_yontem(sinif, y, parcalar):
    """Script yazarının çağırmadığı, arayüz bileşenlerinin iç yöntemleri."""
    if ilk_paragraf(parcalar):
        return False
    if y['korumali'] or y['ad'] in ('toString', 'equals', 'hashCode'):
        return True
    if '.ui.' not in sinif['paket'] and '.gui.' not in sinif['paket']:
        return False
    etiketler = [p[1] for p in parcalar if p[0] == 'etiket']
    return bool('Overrides:' in etiketler or 'Specified by:' in etiketler
                or IC_TIPLER.search(y['imza']) or y['ad'] in IC_ADLAR)


def sinif_basligi(s):
    return '%s%s · %s' % (s['tur'], ' ' + s['ust'] if s['ust'] else '', s['paket'])


def api_uret(javadoc_dizini):
    siniflar = {}
    for dosya in sorted(os.listdir(javadoc_dizini)):
        if dosya.lower().endswith('.txt'):
            s = javadoc_oku(os.path.join(javadoc_dizini, dosya))
            siniflar[s['ad']] = s
    if not siniflar:
        sys.exit('Javadoc klasöründe .txt dosyası yok: ' + javadoc_dizini)
    sira = [a for a in SINIF_SIRASI if a in siniflar] + sorted(a for a in siniflar if a not in SINIF_SIRASI)

    ozet = []
    toplam = 0
    for ad in sira:
        s = siniflar[ad]
        veri = s['paket'].endswith('.data')
        aciklama = govde_parcala(s['aciklama'])
        yontemler = []
        for y in s['yontemler']:
            parcalar = govde_parcala(y['govde'])
            if not ic_yontem(s, y, parcalar):
                yontemler.append((y, parcalar))
        toplam += len(yontemler)

        ust = re.match(r'^extends (\w+)$', s['ust'])
        ust = ust.group(1) if ust and ust.group(1) in siniflar else ''

        # --- sınıfın tam sayfası
        b = ['# %s' % ad, '']
        b.append('> %s. Mappet scripting API sınıfı, %d yöntem. Bütün sınıfların imza özeti: %s · '
                 'giriş sayfası: %s' % (sinif_basligi(s), len(yontemler), url('ai/api.txt'), url('llms.txt')))
        if ust:
            b += ['', 'Üst sınıfı %s içindeki yöntemler bu sınıfta da çağrılır: %s' % (ust, url('ai/api/%s.txt' % ust))]
        b += [''] + govde_yaz(aciklama)
        if veri and s['alanlar']:
            b += ['## Alanlar', '']
            for a in s['alanlar']:
                b.append('- `%s`%s' % (a['imza'], ' — ' + ilk_paragraf(govde_parcala(a['govde']))
                                       if ilk_paragraf(govde_parcala(a['govde'])) else ''))
            b.append('')
        if veri and s['kurucular']:
            b += ['## Kurucular', ''] + ['- `%s`' % k['imza'] for k in s['kurucular']] + ['']
        b += ['## Yöntemler', '']
        for y, parcalar in yontemler:
            b += ['### %s' % y['ad'], '', '`%s`' % y['imza'], ''] + govde_yaz(parcalar)
        yaz('ai/api/%s.txt' % ad, '\n'.join(b))

        # --- özet bölümü
        ozet += ['## %s' % ad, '', '%s%s. Örnekli tam belge: %s' % (
            sinif_basligi(s), ' (%s yöntemleri de geçerlidir)' % ust if ust else '', url('ai/api/%s.txt' % ad)), '']
        ilk = ilk_paragraf(aciklama)
        if ilk:
            ozet += [ilk, '']
        if veri:
            for a in s['alanlar']:
                ozet.append('- `%s` (alan)' % a['imza'])
            for k in s['kurucular']:
                ozet.append('- `new %s`' % k['imza'])
        for y, parcalar in yontemler:
            ilk = ilk_paragraf(parcalar)
            ozet.append('- `%s`%s' % (y['imza'], ' — ' + ilk if ilk else ''))
        ozet.append('')

    b = ['# Mappet scripting API özeti', '']
    b.append('> %d sınıf, %d yöntem: her yöntemin imzası ve tek cümlelik açıklaması. İmzalar Java '
             'biçimindedir (`DönüşTipi ad(parametreler)`), açıklamalar özgün Mappet Javadoc metnidir '
             '(İngilizce). Yeni sürümde eklenen sınıf ve yöntemler burada yoktur; onlarla birlikte bütün '
             'API\'nin Türkçe özeti: %s · Giriş sayfası: %s'
             % (len(sira), toplam, url('ai/api-turkce.txt'), url('llms.txt')))
    b += ['', oku('tools/ai-api-giris.txt').strip('\n'), '']
    yaz('ai/api.txt', '\n'.join(b + ozet))
    return len(sira), toplam


# --------------------------------------------------------------------------
# Türkçe API başvurusu: api/<Sınıf>/ sayfaları
# --------------------------------------------------------------------------

YENI_NOTU = re.compile(r'^\*\*Yalnızca yeni sürümde\.\*\*[^\n]*\n*', re.M)
YONTEM_MADDESI = re.compile(r'^- \[`([^`]+)`\]\(([^)\s]+\.md)\)(?::\s*(.*))?$')


def api_siniflari():
    """wiki.md'deki sırayla, sonra kalanlar -> [ad]"""
    adlar = sorted(ad for ad in os.listdir(tam_yol('api')) if var_mi('api/%s/index.md' % ad))
    sira = [m.group(1) for _, l in wiki_tablolari(API_SATIRI, 4) for m in l if m.group(1) in adlar]
    return sira + [ad for ad in adlar if ad not in sira]


def api_yontemi(sinif, dosya):
    """Yöntem sayfası -> {imzalar, yeni, metin, ornek}; metin ve örnek Markdown'dır"""
    _, g = birlestir('api/%s/%s' % (sinif, dosya))
    m = re.match(r'^```java\n(.*?)\n```\n*', g, flags=re.S)
    imzalar = [s.strip() for s in m.group(1).split('\n') if s.strip()] if m else []
    g = g[m.end():] if m else g
    yeni = bool(YENI_NOTU.search(g))
    metin, _, ornek = YENI_NOTU.sub('', g).partition('\n## ')
    ornek = ornek.partition('\n')[2]
    metin, ornek = (re.sub(r'^Ayrıca bak:.*$', '', x, flags=re.M).strip() for x in (metin, ornek))
    return {'imzalar': imzalar, 'yeni': yeni, 'metin': metin, 'ornek': ornek}


def api_sinifi(ad):
    """-> (giriş metni, yeni mi, [(grup, [(yöntem, tek cümle, sayfa bilgisi)])])"""
    _, g = birlestir('api/%s/index.md' % ad)
    giris, _, kalan = g.partition('\n## ')
    yeni = bool(YENI_NOTU.search(giris))
    giris = '\n'.join(s for s in YENI_NOTU.sub('', giris).split('\n')
                      if not re.match(r'^(Yöntem grupları:|- Özgün İngilizce|- \[Tam örnek\])', s))
    gruplar = []
    for s in ('\n## ' + kalan).split('\n') if kalan else []:
        if s.startswith('## '):
            baslik = re.sub(r' \(devam\)$', '', s[3:].strip())
            if not gruplar or gruplar[-1][0] != baslik:
                gruplar.append((baslik, []))
        m = YONTEM_MADDESI.match(s.strip())
        if m:
            gruplar[-1][1].append((m.group(1), (m.group(3) or '').rstrip('.'), api_yontemi(ad, m.group(2))))
    return re.sub(r'\n{3,}', '\n\n', giris).strip(), yeni, gruplar


def api_turkce():
    """ai/api-turkce.txt ve ai/api-turkce/<Sınıf>.txt -> (özet gövdesi, sınıf sayısı, yöntem sayısı)"""
    ozet = []
    toplam = 0
    adlar = api_siniflari()
    for ad in adlar:
        giris, yeni, gruplar = api_sinifi(ad)
        dizin, paket = 'api/' + ad, 'ai/api-turkce/%s.txt' % ad
        sayi = sum(len(l) for _, l in gruplar)
        toplam += sayi

        # --- sınıfın tam sayfası
        b = ['# %s%s' % (ad, ' (yalnızca yeni sürümde)' if yeni else ''), '',
             '> Mappet scripting API sınıfı, %d yöntem: imza, Türkçe açıklama ve örnek. "Yeni sürüm" işaretli yöntemler eski Mappet '
             'sürümlerinde yoktur. Bütün sınıfların özeti: %s · giriş sayfası: %s%s'
             % (sayi, url('ai/api-turkce.txt'), url('llms.txt'),
                ' · özgün Javadoc: ' + url('ai/api/%s.txt' % ad) if var_mi('ai/api/%s.txt' % ad) else ''),
             '', baglantilari_cevir(giris, dizin, 'paket', paket)]
        if var_mi(dizin + '/_giris.md'):
            kod = re.search(r'^```javascript\n.*?^```$', birlestir(dizin + '/_giris.md')[1], flags=re.S | re.M)
            if kod:
                b += ['', '## Tam örnek', '', kod.group(0)]
        for grup, l in gruplar:
            b += ['', '## ' + grup]
            for yontem, _, y in l:
                b += ['', '### %s%s' % (yontem, ' (yeni sürüm)' if y['yeni'] and not yeni else ''), '']
                b += ['```java'] + y['imzalar'] + ['```', '', baglantilari_cevir(y['metin'], dizin, 'paket', paket)]
                if y['ornek']:
                    b += ['', baglantilari_cevir(y['ornek'], dizin, 'paket', paket)]
        yaz(paket, '\n'.join(b))

        # --- özet bölümü
        ozet += ['## ' + ad, '']
        ozet += [('Yalnızca yeni sürümde. ' if yeni else '') + baglantilari_cevir(giris, dizin, 'paket', 'ai/api-turkce.txt'), '']
        for grup, l in gruplar:
            ozet += ['### ' + grup, '']
            for yontem, cumle, y in l:
                ozet.append('- %s%s%s' % (' · '.join('`%s`' % i for i in y['imzalar']), ' [yeni sürüm]' if y['yeni'] and not yeni else '',
                                          ': ' + baglantilari_cevir(cumle, dizin, 'paket', 'ai/api-turkce.txt') if cumle else ''))
            ozet.append('')
    klasor = tam_yol('ai/api-turkce')
    for dosya in os.listdir(klasor):                        # api/ içinden kaldırılmış sınıflar
        if dosya.endswith('.txt') and dosya[:-4] not in adlar:
            os.remove(os.path.join(klasor, dosya))
    govde_metni = '\n'.join([oku('tools/ai-api-giris.txt').strip('\n'), ''] + ozet).strip('\n')
    yaz('ai/api-turkce.txt', '\n'.join([
        '# Mappet scripting API özeti', '',
        '> %d sınıf, %d yöntem: her yöntemin imzası ve tek cümlelik Türkçe açıklaması. İmzalar Java biçimindedir '
        '(`DönüşTipi ad(parametreler)`). "[yeni sürüm]" işaretli yöntemler ve "Yalnızca yeni sürümde" yazan sınıflar eski Mappet '
        'sürümlerinde yoktur. Burada olmayan bir yöntemi var sayma. Bir sınıfın ayrıntısı ve örnekleri: %s (<Sınıf> yerine '
        'sınıfın adı). Giriş sayfası: %s' % (len(adlar), toplam, BASE + '/ai/api-turkce/<Sınıf>.txt', url('llms.txt')),
        '', govde_metni]))
    return govde_metni, len(adlar), toplam


# --------------------------------------------------------------------------
# Dizin: scriptler ve diğer sayfalar
# --------------------------------------------------------------------------

SCRIPT_SATIRI = re.compile(r'^\| \[([^\]]+)\]\(((?:root-)?scripts/([^)/]+)/index\.md)\) \| (.*?) \| (\d+) \| (evet|-) \|$')
API_SATIRI = re.compile(r'^\| \[(\w+)\]\((api/\w+/index\.md)\) \| (.*?) \| (\d+) \|$')


def wiki_tablolari(desen, seviye):
    """wiki.md'de desene uyan satırlar, üstlerindeki başlığa göre -> [(başlık, [eşleşme])]

    Daha derin başlıklar (bir grubun içindeki alt başlıklar) grubu değiştirmez.
    """
    gruplar = []
    baslik = ''
    for s in oku('wiki.md').split('\n'):
        b = re.match(r'^(#+) (.+)$', s)
        if b:
            if len(b.group(1)) <= seviye:
                baslik = b.group(2).strip() if len(b.group(1)) == seviye else ''
            continue
        m = desen.match(s.strip())
        if m:
            if not gruplar or gruplar[-1][0] != baslik:
                gruplar.append((baslik, []))
            gruplar[-1][1].append(m)
    return gruplar


def ham_kaynak(sayfa):
    """Script dizin sayfasındaki 'Ham kod' bağlantısı -> depo yolu ya da ''"""
    m = re.search(r'Ham kod: \[[^\]]+\]\(([^)\s]+)\)', oku(sayfa)) if var_mi(sayfa) else None
    yol = posixpath.normpath(posixpath.join(posixpath.dirname(sayfa), unquote(m.group(1)))) if m else ''
    return yol if yol and var_mi(yol) else ''


def script_gruplari():
    """wiki.md'deki script tabloları -> [(kategori, [(ad, dizin sayfası, açıklama)])]"""
    return [(b, [(m.group(1), m.group(2), m.group(4)) for m in l]) for b, l in wiki_tablolari(SCRIPT_SATIRI, 3)]


# --------------------------------------------------------------------------
# Örnek scriptler: ornekler/<kategori>/index.md tabloları
# --------------------------------------------------------------------------

DUZEYLER = ('Başlangıç', 'Orta', 'İleri')
ORNEK_SATIRI = re.compile(r'^\| \[([^\]]+)\]\(([^)\s]+)\) \| (.*?) \| (%s) \|$' % '|'.join(DUZEYLER))
HAM_BAGLANTI = re.compile(r'\]\(((?:\.\./)+raw/[^)\s]+)\)')


def ornek_kategorileri():
    """-> [(kısa ad, başlık, giriş, [(konu, [(ad, sayfa, açıklama, düzey)])])], wiki.md'deki sırayla"""
    if not os.path.isdir(tam_yol('ornekler')):
        return []
    sira = re.findall(r'^\| \[[^\]]+\]\(ornekler/([^/)]+)/index\.md\)', oku('wiki.md'), flags=re.M)
    adlar = sorted((ad for ad in os.listdir(tam_yol('ornekler')) if var_mi('ornekler/%s/index.md' % ad)),
                   key=lambda ad: (sira.index(ad) if ad in sira else len(sira), ad))
    liste = []
    for kisa in adlar:
        dizin = 'ornekler/' + kisa
        baslik, g = birlestir(dizin + '/index.md')
        giris = next((p for p in g.split('\n\n') if p.strip() and not re.match(r'^\s*[#|\[-]', p)), '').strip()
        konu_listesi = []
        konu = ''
        for s in g.split('\n'):
            if s.startswith('## '):
                konu = re.sub(r' \(devam\)$', '', s[3:].strip())
            m = ORNEK_SATIRI.match(s.strip())
            if m:
                if not konu_listesi or konu_listesi[-1][0] != konu:
                    konu_listesi.append((konu, []))
                sayfa = posixpath.normpath(posixpath.join(dizin, m.group(2)))
                konu_listesi[-1][1].append((m.group(1), sayfa, m.group(3).rstrip('.'), m.group(4)))
        liste.append((kisa, baslik, giris, konu_listesi))
    return liste


def ornek_hami(sayfa):
    """Örnek sayfasındaki ilk raw/ bağlantısı -> depo yolu ya da ''"""
    if not var_mi(sayfa):
        return ''
    for p in parca_dosyalari(sayfa):
        m = HAM_BAGLANTI.search(oku(p))
        if m:
            yol = posixpath.normpath(posixpath.join(posixpath.dirname(sayfa), unquote(m.group(1))))
            return yol if var_mi(yol) else ''
    return ''


def ornek_paketi(kategoriler):
    """ai/ornekler.txt: kodlar paketin içinde değildir, her örneğin ham dosyası tek istekte okunur."""
    toplam = sum(len(l) for _, _, _, konu_listesi in kategoriler for _, l in konu_listesi)
    b = ['# Mappet örnek scriptleri', '',
         '> MAPPET ULTIMATE WIKI içindeki %d hazır örnek scriptin listesi. İşe en yakın örneği seç, ".js" adresini aç ve kodu '
         'ona göre uyarla; ".md" adresi aynı örneğin açıklamalı sayfasıdır. Giriş sayfası, temel kurallar ve diğer paketler: %s'
         % (toplam, url('llms.txt'))]
    for kisa, baslik, giris, konu_listesi in kategoriler:
        b += ['', '## %s (%d)' % (baslik, sum(len(l) for _, l in konu_listesi)), '',
              baglantilari_cevir(giris, 'ornekler/' + kisa, 'paket', 'ai/ornekler.txt')]
        for konu, satirlar in konu_listesi:
            b += [''] + (['### ' + konu, ''] if konu else [])
            for ad, sayfa, aciklama, duzey in satirlar:
                kaynak = ornek_hami(sayfa)
                b.append('- %s (%s): %s. %s' % (ad, duzey.replace('İ', 'i').lower(), aciklama, ' · '.join(
                    url(y) for y in (kaynak, sayfa) if y)))
    return '\n'.join(b), toplam


# --------------------------------------------------------------------------
# Bölüm giriş sayfaları: api/, scripts/, root-scripts/ ve ornekler/ index.md
# --------------------------------------------------------------------------

def sirali_sayfalar(dizin, baslik, bloklar):
    """Satır öbeklerini 2 KB sınırına göre index.md, index-2.md ... sayfalarına böler.

    bloklar: [(bölüm başlığı ya da '', [satır])]. Bölünen bölümün başlığı sonraki sayfada yinelenir.
    """
    def ust(i, n):
        s = ['# ' + baslik, '', '[← Master](../wiki.md)', '']
        if n > 1:
            bag = []
            if i > 1:
                bag.append('[önceki](index%s.md)' % ('' if i == 2 else '-%d' % (i - 1)))
            if i < n:
                bag.append('[sonraki](index-%d.md)' % (i + 1))
            s += ['Parça %d/%d · %s' % (i, n, ' · '.join(bag)), '']
        return s

    def boy(satirlar):
        return len('\r\n'.join(ust(88, 99) + satirlar + ['']).encode('utf-8')) + 3

    sayfalar = [[]]
    for bolum, satirlar in bloklar:
        on_ek = (['', '## ' + bolum, ''] if bolum else [''])
        ilk = True
        for satir in satirlar:
            ek = (on_ek if ilk else []) + [satir]
            if sayfalar[-1] and boy(sayfalar[-1] + ek) >= SAYFA_SINIRI:
                sayfalar.append([])
                ek = on_ek + [satir]
            sayfalar[-1] += ek
            ilk = False
    for i, satirlar in enumerate(sayfalar, 1):
        yol = '%s/index%s.md' % (dizin, '' if i == 1 else '-%d' % i)
        yaz_sayfa(yol, re.sub(r'\n{3,}', '\n\n', '\n'.join(ust(i, len(sayfalar)) + satirlar)))
    n = len(sayfalar) + 1
    while var_mi('%s/index-%d.md' % (dizin, n)):            # önceki üretimden artan parçalar
        os.remove(tam_yol('%s/index-%d.md' % (dizin, n)))
        n += 1


def giris_sayfalari():
    """wiki.md'nin API ve script tablolarından klasör giriş sayfalarını kurar."""
    bloklar = [('', ['Mappet scripting API sınıfları, ne işe yaradıklarına göre. Sınıf sayfası yöntemleri listeler; her yöntemin '
                     'imzası ve açıklaması kendi sayfasındadır.', '',
                     'Hepsi tek dosyada: [ai/api-turkce.txt](../ai/api-turkce.txt). En çok kullanılan çağrılar: '
                     '[kopya kâğıtları](../kopya-kagidi/index.md).'])]
    for grup, satirlar in wiki_tablolari(API_SATIRI, 4):
        bloklar.append((grup, ['- [%s](%s/index.md): %s' % (m.group(1), m.group(1), m.group(3)) for m in satirlar]))
    sirali_sayfalar('api', 'Mappet API sınıfları', bloklar)

    for dizin, baslik, giris in (
            ('scripts', 'Sunucu scriptleri', 'Sunucu klasöründen alınan %d script, alfabetik.'),
            ('root-scripts', 'Kök scriptler', 'Ayrıca yüklenen %d script, alfabetik.')):
        liste = sorted(((ad, sayfa) for _, l in script_gruplari() for ad, sayfa, _ in l if sayfa.startswith(dizin + '/')),
                       key=lambda x: (x[0].lower(), x[0]))
        harfler = {}
        for ad, sayfa in liste:
            harfler.setdefault(ad[0].upper() if ad[0].isalpha() else '0-9', []).append('[%s](%s)' % (ad, sayfa[len(dizin) + 1:]))
        satirlar = ['- **%s**: %s' % (harf, ' · '.join(baglar)) for harf, baglar in harfler.items()]
        sirali_sayfalar(dizin, baslik, [
            ('', [giris % len(liste) + ' Ne yaptıkları ve işe göre gruplu hâli: '
                  '[ana sayfa](../wiki.md#örnekler-ve-gerçek-scriptler).']), ('', satirlar)])

    kategoriler = ornek_kategorileri()
    if not kategoriler:
        return
    tablo = ['| Bölüm | %s | Toplam |' % ' | '.join(DUZEYLER), '|---' * (len(DUZEYLER) + 2) + '|']
    ilkler = []
    for kisa, baslik, _, konu_listesi in kategoriler:
        sayi = [sum(d == duzey for _, l in konu_listesi for _, _, _, d in l) for duzey in DUZEYLER]
        tablo.append('| [%s](%s/index.md) | %s | %d |' % (baslik, kisa, ' | '.join(map(str, sayi)), sum(sayi)))
        satirlar = []
        for konu, l in konu_listesi:
            baglar = ['[%s](%s)' % (ad, sayfa[len('ornekler/'):]) for ad, sayfa, _, duzey in l if duzey == DUZEYLER[0]]
            if baglar:
                satirlar.append('- %s%s' % ('**%s:** ' % konu if konu else '', ' · '.join(baglar)))
        if satirlar:
            ilkler.append(('Başlangıç: ' + baslik, satirlar))
    toplam = sum(len(l) for _, _, _, konu_listesi in kategoriler for _, l in konu_listesi)
    sirali_sayfalar('ornekler', 'Örnek scriptler', [
        ('', ['Kopyalayıp kendine göre değiştirebileceğin %d hazır örnek script. Her örneğin sayfası ne yaptığını, nasıl '
              'kurulduğunu ve kodunu anlatır; düzeyi listesinde yazar.' % toplam, '',
              'Sunucuda kullanılan gerçek scriptler için: [ana sayfa](../wiki.md#örnekler-ve-gerçek-scriptler).']),
        ('Bölümler', ['\n'.join(tablo)])] + ilkler)


def capa(baslik):
    """GitHub'ın başlık çapası: 'Güç setleri ve saldırılar' -> 'güç-setleri-ve-saldırılar'"""
    return re.sub(r'[^\w\- ]', '', baslik.lower()).replace(' ', '-')


def denetim(sayilar):
    """Elle yazılan sayfalarda eskimiş sayıları ve dizinlerde satırı olmayan sayfaları söyler."""
    uyari = []
    for sayfa, kaliplar in (
            ('wiki.md', ('{konu} konuda {tarif} tarif', '{calisma} çözümlü çalışma', '{kopya} özet sayfa', '{teknik} yeniden',
                         '{api} sınıf', '{script} gerçek script', '{ornek} hazır örnek')),
            ('README.md', ('{konu} konuda {tarif} tarif', '{calisma} çözümlü çalışma', '{kopya} özet sayfa', '{teknik} yeniden',
                           '{api} sınıf', '{yontem} yöntem', '{script} gerçek script', '{ornek} hazır örnek'))):
        metin = oku(sayfa)
        for k in kaliplar:
            if ('{ornek}' not in k or sayilar['ornek']) and k.format(**sayilar) not in metin:
                uyari.append('%s: "%s" geçmiyor, sayıyı düzelt' % (sayfa, k.format(**sayilar)))
    for kisa, _, _, konu_listesi in ornek_kategorileri():
        n = sum(len(l) for _, l in konu_listesi)
        if not re.search(r'^\| \[[^\]]+\]\(ornekler/%s/index\.md\) \| .* \| %d \|$' % (re.escape(kisa), n), oku('wiki.md'), flags=re.M):
            uyari.append('wiki.md: ornekler/%s satırı yok ya da sayısı %d değil' % (kisa, n))
        dizin = 'ornekler/' + kisa
        yazili = set(sayfa for _, l in konu_listesi for _, sayfa, _, _ in l)
        _, metin = birlestir(dizin + '/index.md')           # tablo dışı yardımcı sayfalar düz bağlantıyla durur
        bagli = set(posixpath.normpath(posixpath.join(dizin, m.group(2))) for m in BAGLANTI.finditer(metin))
        for ad in sorted(os.listdir(tam_yol(dizin))):
            sayfa = '%s/%s' % (dizin, ad) if ad.endswith('.md') else '%s/%s/index.md' % (dizin, ad)
            if var_mi(sayfa) and not ad.startswith('index') and parca_koku(sayfa) not in bagli:
                uyari.append('%s/index.md: %s için satır yok' % (dizin, sayfa))
        uyari += ['%s: raw/ bağlantısı yok' % s for s in sorted(yazili) if not ornek_hami(s)]
    kb = re.search(r'Yaklaşık (\d+) KB', oku('README.md'))
    if not kb or abs(int(kb.group(1)) - sayilar['tam_kb']) > sayilar['tam_kb'] * 0.05:
        uyari.append('README.md: llms-full.txt boyutu yaklaşık %d KB' % sayilar['tam_kb'])
    satirli = set()
    for m in re.finditer(r'^\| \[.*\]\(((?:yenilikler|nashorn|ozel-alan)/\S+\.md)\) \| (?:.* \| )?(\d+) \|$', oku('wiki.md'), flags=re.M):
        satirli.add(m.group(1))
        n = len(parca_dosyalari(m.group(1)))
        if n != int(m.group(2)):
            uyari.append('wiki.md: %s satırının parça sayısı %d değil' % (m.group(1), n))
    for dizin in [d for d, _, _ in YENILIK_BOLUMLERI]:
        for ad in sorted(os.listdir(tam_yol(dizin))):
            sayfa = parca_koku('%s/%s' % (dizin, ad))
            if ad.endswith('.md') and not ad.startswith('index') and sayfa not in satirli:
                satirli.add(sayfa)
                uyari.append('wiki.md: %s için satır yok' % sayfa)
    satirlar = dict((m.group(1), int(m.group(4))) for _, l in wiki_tablolari(API_SATIRI, 4) for m in l)
    for ad in api_siniflari():
        n = sum(len(l) for _, l in api_sinifi(ad)[2])
        if satirlar.get(ad) != n:
            uyari.append('wiki.md: api/%s satırı yok ya da sayısı %d değil' % (ad, n))
        listeli = set(posixpath.basename(m.group(2)) for m in BAGLANTI.finditer(birlestir('api/%s/index.md' % ad)[1])
                      if '/' not in m.group(2))
        uyari += ['api/%s/index.md: %s listede yok' % (ad, d) for d in sorted(os.listdir(tam_yol('api/' + ad)))
                  if d.endswith('.md') and not d.startswith('index') and posixpath.basename(parca_koku('api/%s/%s' % (ad, d))) not in listeli]
    for grup, l in script_gruplari():
        if '(#%s) | %d |' % (capa(grup), len(l)) not in oku('wiki.md'):
            uyari.append('wiki.md: "%s" grubunun sayısı %d değil' % (grup, len(l)))
        if '(wiki.md#%s) | %d |' % (capa(grup), len(l)) not in oku('README.md'):
            uyari.append('README.md: "%s" grubunun sayısı %d değil' % (grup, len(l)))
    yazili = set(sayfa for _, l in script_gruplari() for _, sayfa, _ in l)
    for dizin in ('scripts', 'root-scripts'):
        for ad in sorted(os.listdir(tam_yol(dizin))):
            sayfa = '%s/%s/index.md' % (dizin, ad)
            if var_mi(sayfa) and sayfa not in yazili:
                uyari.append('wiki.md: %s için satır yok' % sayfa)
    for u in uyari:
        print('UYARI  ' + u)


def dizin_uret():
    b = ['# MAPPET ULTIMATE WIKI: tam dizin', '']
    b.append('> Wiki\'deki her bölümün mutlak adresi. Göreli bağlantıları izleyemeyen asistanlar için. '
             'Giriş sayfası ve temel kurallar: %s' % url('llms.txt'))
    b += ['', '## Paketler', '', '- Giriş sayfası: %s' % url('llms.txt'), '- Her şey tek dosyada: %s' % url('llms-full.txt')]
    for kisa, baslik, _ in konular():
        b.append('- Rehber, %s: %s' % (baslik, url('ai/rehber-%s.txt' % kisa)))
    for kisa, baslik, _ in calisma_bolumleri():
        b.append('- Çalışmalar, %s: %s' % (baslik, url('ai/calisma-%s.txt' % kisa)))
    if var_mi('kopya-kagidi/index.md'):
        b.append('- Kopya kâğıtları: %s' % url('ai/kopya-kagidi.txt'))
    if var_mi('sss/index.md'):
        b.append('- Sık sorulanlar ve sözlük: %s' % url('ai/sss.txt'))
    if var_mi('yeni-surum/index.md'):
        b.append('- Yeni sürüm deneme rehberi (yalnızca yeni Mappet sürümü): %s' % url('ai/yeni-surum.txt'))
    for dizin, paket, baslik in YENILIK_BOLUMLERI:
        if var_mi(dizin + '/index.md'):
            b.append('- Yeni sürüm başvurusu, %s (yalnızca yeni Mappet sürümü): %s' % (baslik, url(paket)))
    if ornek_kategorileri():
        b.append('- Hazır örnek scriptler: %s' % url('ai/ornekler.txt'))
    b.append('- Teknikler ve kalıplar: %s' % url('ai/teknikler.txt'))
    b.append('- API özeti: %s' % url('ai/api-turkce.txt'))
    b += ['', '## API sınıfları (örnekli tam belge)', '']
    for ad in api_siniflari():
        b.append('- %s: %s' % (ad, url('ai/api-turkce/%s.txt' % ad)))
    gruplar = script_gruplari()
    toplam = sum(len(l) for _, l in gruplar)
    b += ['', '## Gerçek scriptler (%d)' % toplam, '',
          'Yaptıkları işe göre gruplu. Her satır: script adı, ne yaptığı, tam kaynak kodu, fonksiyon fonksiyon bölünmüş wiki sayfası.']
    for kategori, liste in gruplar:
        b += ['', '### %s (%d)' % (kategori, len(liste)), '']
        for ad, sayfa, aciklama in liste:
            kaynak = ham_kaynak(sayfa)
            b.append('- %s: %s. %s · %s' % (ad, aciklama, url(kaynak) if kaynak else '(kaynak dosyası depoda yok)', url(sayfa)))
    b += ['', '## Diğer sayfalar', '',
          '- Wiki ana sayfası (bütün tablolar, göreli bağlantılı): %s' % url('wiki.md'),
          '- Bootcamp, hiç kod yazmamış olanlar için tarayıcıda çalışan kurs: %s/bootcamp/ (ders listesi: %s)' % (SITE, url('bootcamp/index-2.md')),
          '- Güvenlik, çalışmayacak Java sınıfları: %s' % url('guvenlik/index.md'),
          '- Hangi script hangi tarifte: %s' % url('rehberler/kaynaklar/index.md'),
          '- Modeller: %s' % url('modeller/index.md'),
          '- GitHub deposu: %s' % GITHUB]
    yaz('ai/dizin.txt', '\n'.join(b))
    return toplam


# --------------------------------------------------------------------------
# llms.txt, llms-full.txt, index.html
# --------------------------------------------------------------------------

def sablon_doldur(metin, degerler):
    for anahtar, deger in degerler.items():
        metin = metin.replace('{{%s}}' % anahtar, str(deger))
    kalan = re.findall(r'\{\{\w+\}\}', metin)
    if kalan:
        sys.exit('Şablonda doldurulmamış alan: ' + ', '.join(sorted(set(kalan))))
    return metin


def sablon_bolumu(ad):
    """tools/ai-giris.txt içinde '=== ad ===' ile başlayan bölüm"""
    m = re.search(r'^=== %s ===\n(.*?)(?=^=== \w+ ===\n|\Z)' % re.escape(ad), oku('tools/ai-giris.txt'),
                  flags=re.M | re.S)
    if not m:
        sys.exit('tools/ai-giris.txt içinde bölüm yok: ' + ad)
    return m.group(1).strip('\n')


def guvenlik_metni():
    _, g = birlestir('guvenlik/index.md')
    return basliklari_indir(baglantilari_cevir(g, 'guvenlik', 'tam'), 1)


def md_html(metin):
    """llms.txt'nin kullandığı kadar Markdown: başlık, alıntı, liste, kod, paragraf."""
    def satir_ici(s):
        s = html.escape(s, quote=False)
        s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
        s = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s)
        s = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', r'<a href="\2">\1</a>', s)
        return re.sub(r'(?<![">])(https://[^\s<)]+[^\s<).,;:])', r'<a href="\1">\1</a>', s)

    cikti = []
    liste = None
    kod = None
    paragraf = []

    def kapat():
        nonlocal liste
        if paragraf:
            cikti.append('<p>%s</p>' % satir_ici(' '.join(paragraf)))
            del paragraf[:]
        if liste:
            cikti.append('</%s>' % liste)
            liste = None

    for s in metin.split('\n'):
        if kod is not None:
            if s.startswith('```'):
                cikti.append('<pre><code>%s</code></pre>' % html.escape('\n'.join(kod), quote=False))
                kod = None
            else:
                kod.append(s)
            continue
        if s.startswith('```'):
            kapat()
            kod = []
            continue
        b = re.match(r'^(#{1,4}) (.*)$', s)
        m = re.match(r'^(-|\d+\.) (.*)$', s)
        if b:
            kapat()
            cikti.append('<h%d>%s</h%d>' % (len(b.group(1)), satir_ici(b.group(2)), len(b.group(1))))
        elif m:
            tur = 'ul' if m.group(1) == '-' else 'ol'
            if paragraf or liste != tur:
                kapat()
                cikti.append('<%s>' % tur)
                liste = tur
            cikti.append('<li>%s</li>' % satir_ici(m.group(2)))
        elif s.startswith('> '):
            kapat()
            cikti.append('<blockquote><p>%s</p></blockquote>' % satir_ici(s[2:]))
        elif not s.strip():
            kapat()
        else:
            if liste:
                kapat()
            paragraf.append(s.strip())
    kapat()
    return '\n'.join(cikti)


def main():
    if hasattr(sys.stdout, 'reconfigure'):          # Windows konsolunda Türkçe harf hatası vermesin
        sys.stdout.reconfigure(errors='replace')
    ap = argparse.ArgumentParser(description='Yapay zekâ sayfalarını (llms.txt, ai/, index.html) üretir.')
    ap.add_argument('--javadoc', metavar='KLASÖR', help='Javadoc metin dökümlerinin klasörü; verilirse API dosyaları da yeniden kurulur')
    a = ap.parse_args()

    if a.javadoc:
        api_uret(a.javadoc)
    api_metni, api_sinif, api_yontem = api_turkce()

    # --- konu paketleri
    konu_listesi = konular()
    tarif_sayisi = 0
    rehber_maddeleri = []
    for kisa, baslik, aciklama in konu_listesi:
        metin, n = rehber_paketi(kisa, baslik)
        yaz('ai/rehber-%s.txt' % kisa, metin)
        tarif_sayisi += n
        rehber_maddeleri.append('- [%s](%s): %d tarif. %s' % (baslik, url('ai/rehber-%s.txt' % kisa), n, aciklama))
    metin, teknik_sayisi = teknik_paketi()
    yaz('ai/teknikler.txt', metin)

    # --- çalışma paketleri, kopya kâğıtları, sık sorulanlar
    calisma_sayisi = 0
    calisma_maddeleri = []
    for kisa, baslik, aciklama in calisma_bolumleri():
        metin, n = calisma_paketi(kisa, baslik)
        yaz('ai/calisma-%s.txt' % kisa, metin)
        calisma_sayisi += n
        calisma_maddeleri.append('- [%s](%s): %d sayfa. %s' % (baslik, url('ai/calisma-%s.txt' % kisa), n, aciklama))
    kopya, kopya_sayisi = kopya_bolumu('paket', 2)
    if kopya_sayisi:
        yaz('ai/kopya-kagidi.txt', '# Mappet kopya kâğıtları\n\n> MAPPET ULTIMATE WIKI içindeki %d kopya kâğıdı tek dosyada: '
            'çağrı tabloları, ad listeleri, çevirme tabloları ve hazır küçük fonksiyonlar. Giriş sayfası ve diğer paketler: %s\n\n%s'
            % (kopya_sayisi, url('llms.txt'), kopya))
    sss, sss_sayisi = sss_bolumu('paket', 2)
    if sss_sayisi:
        yaz('ai/sss.txt', '# Mappet sık sorulanlar ve sözlük\n\n> MAPPET ULTIMATE WIKI içindeki sık sorulanlar (%d konu) ve terim '
            'sözlüğü tek dosyada: belirtiden çözüme kısa cevaplar ve hata mesajlarının anlamı. Giriş sayfası ve diğer paketler: %s\n\n%s'
            % (sss_sayisi, url('llms.txt'), sss))
    yeni, yeni_sayisi = yeni_surum_bolumu('paket', 2)
    if yeni_sayisi:
        yaz('ai/yeni-surum.txt', '# Mappet yeni sürüm deneme rehberi\n\n> MAPPET ULTIMATE WIKI içindeki yeni sürüm rehberi (%d sayfa) '
            'tek dosyada: yeni Mappet sürümünün (v1.2.451 ve üstü) arayüz, ses, doku, diyalog, üretim ve güvenlik değişiklikleri. '
            'Buradaki yöntemler ve komutlar genel Mappet\'te yoktur. Giriş sayfası ve diğer paketler: %s\n\n%s'
            % (yeni_sayisi, url('llms.txt'), yeni))
    yenilik_maddeleri = []
    for dizin, paket, baslik in YENILIK_BOLUMLERI:
        metin, n = yenilik_paketi(dizin, paket, baslik)
        if n:
            yaz(paket, metin)
            _, ilk = birlestir(dizin + '/index.md')
            aciklama = ilk.split('\n\n')[0].strip()
            aciklama = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', aciklama)
            yenilik_maddeleri.append('- [%s](%s): %d konu. %s' % (baslik, url(paket), n, aciklama))
    kategoriler = ornek_kategorileri()
    metin, ornek_sayisi = ornek_paketi(kategoriler)
    if ornek_sayisi:
        yaz('ai/ornekler.txt', metin)
    script_sayisi = dizin_uret()
    giris_sayfalari()

    degerler = {
        'BASE': BASE, 'SITE': SITE, 'GITHUB': GITHUB,
        'KONU_SAYISI': len(konu_listesi), 'TARIF_SAYISI': tarif_sayisi, 'TEKNIK_SAYISI': teknik_sayisi,
        'API_SINIF': api_sinif, 'API_YONTEM': api_yontem, 'SCRIPT_SAYISI': script_sayisi,
        'SCRIPT_GRUPLARI': '; '.join(b.lower() if not b.startswith('NPC') else b for b, _ in script_gruplari()),
        'REHBERLER': '\n'.join(rehber_maddeleri),
        'CALISMA_SAYISI': calisma_sayisi, 'CALISMALAR': '\n'.join(calisma_maddeleri),
        'KOPYA_SAYISI': kopya_sayisi, 'SSS_SAYISI': sss_sayisi, 'YENI_SAYISI': yeni_sayisi,
        'YENILIKLER': '\n'.join(yenilik_maddeleri),
        'ORNEK_SAYISI': ornek_sayisi, 'ORNEK_BOLUMLERI': '; '.join(b for _, b, _, _ in kategoriler),
        'API_SINIFLARI': '\n'.join('- [%s](%s)' % (ad, url('ai/api-turkce/%s.txt' % ad)) for ad in api_siniflari()),
    }
    bas = sablon_doldur(sablon_bolumu('BAS'), degerler)
    kurallar = sablon_doldur(sablon_bolumu('KURALLAR'), degerler)
    tam_giris = sablon_doldur(sablon_bolumu('TAM'), degerler)

    # --- llms-full.txt
    b = [bas.split('\n## ')[0].strip(), tam_giris, kurallar, '---', '# Bölüm 1: Nasıl yapılır rehberleri']
    for kisa, baslik, _ in konu_listesi:
        giris, tarifler = konu_icerigi(kisa)
        b += ['## Konu: %s' % baslik, baglantilari_cevir(giris, 'rehberler/' + kisa, 'tam')]
        b += [tarif_metni(kisa, dosya, 'tam', 3) for _, dosya, _ in tarifler]
    b += ['---', '# Bölüm 2: Teknikler ve kalıplar']
    b += [teknik_metni(dosya, 'tam', 2) for _, dosya, _ in teknik_listesi()]
    b += ['---', '# Bölüm 3: Mappet scripting API özeti',
          '%d sınıf, %d yöntem: imza ve tek cümlelik açıklama. "[yeni sürüm]" işaretli yöntemler ve "Yalnızca yeni sürümde" yazan '
          'sınıflar eski Mappet sürümlerinde yoktur. Burada olmayan bir yöntemi var sayma.' % (api_sinif, api_yontem), api_metni]
    b += ['---', '# Bölüm 4: Güvenlik süzgeci (çalışmayan Java sınıfları)', guvenlik_metni()]
    if kopya_sayisi:
        b += ['---', '# Bölüm 5: Kopya kâğıtları', kopya_bolumu('tam', 2)[0]]
    if sss_sayisi:
        b += ['---', '# Bölüm 6: Sık sorulanlar ve sözlük', sss_bolumu('tam', 2)[0]]
    if yeni_sayisi:
        b += ['---', '# Bölüm 7: Yeni sürüm deneme rehberi (yalnızca yeni Mappet sürümü)', yeni_surum_bolumu('tam', 2)[0]]
    tam = yaz('llms-full.txt', '\n\n'.join(b))

    # --- llms.txt
    degerler['TAM_KB'] = int(round(len(tam.encode('utf-8')) / 1024.0, -1))
    belgeler = sablon_doldur(sablon_bolumu('BELGELER'), degerler)
    llms = yaz('llms.txt', '\n\n'.join([bas, kurallar, belgeler]))

    # --- index.html
    sayfa = sablon_doldur(oku('tools/ai-sayfa-sablon.html'), dict(degerler, ICERIK=md_html(llms.split('\n', 1)[1])))
    yaz('index.html', sayfa)

    for yol, boyut in yazilanlar:
        if not yol.startswith(('ai/api/', 'ai/api-turkce/')):
            print('%8.1f KB  %s' % (boyut / 1024.0, yol))
    for dizin in ('ai/api/', 'ai/api-turkce/'):
        boyutlar = [b for y, b in yazilanlar if y.startswith(dizin)]
        if boyutlar:
            print('%8.1f KB  %s*.txt (%d dosya)' % (sum(boyutlar) / 1024.0, dizin, len(boyutlar)))
    print('%d konu, %d tarif, %d çalışma sayfası, %d kopya kâğıdı, %d SSS konusu, %d yeni sürüm sayfası, %d teknik, '
          '%d API sınıfı, %d yöntem, %d script, %d örnek'
          % (len(konu_listesi), tarif_sayisi, calisma_sayisi, kopya_sayisi, sss_sayisi, yeni_sayisi, teknik_sayisi, api_sinif,
             api_yontem, script_sayisi, ornek_sayisi))
    denetim({'konu': len(konu_listesi), 'tarif': tarif_sayisi, 'calisma': calisma_sayisi, 'kopya': kopya_sayisi,
             'teknik': teknik_sayisi, 'api': api_sinif, 'yontem': api_yontem, 'script': script_sayisi, 'ornek': ornek_sayisi,
             'tam_kb': degerler['TAM_KB']})


if __name__ == '__main__':
    main()
