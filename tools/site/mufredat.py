"""Bootcamp müfredatını tek dosyada toplar: python3 tools/site/mufredat.py cikti.md

Kaynak: tools/site/bootcamp/mufredat/ içindeki kolay.txt, orta.txt, zor-1.txt, zor-2.txt ve kapsam.txt.
Yayındaki derslerin örnek kodu ders dosyasının son çözümünden alınır. Bilinmeyen slug, eksik alan ya da
hiçbir parçada geçmeyen API sınıfı hatadır; müfredat o halde yazılmaz.

Biçim: "# Konu" ve "Ortam: ..."; "@ slug" (yayındaki ders) ya da "@ slug | Başlık | yeni"; ardından
h hedef, k alt konular, s Bana sonucu göster, a Bana anlat adımları, y yaygın hata, g görev, z zor hali,
q soru = cevap; isteğe bağlı ``` örnek kod. k ve a içinde öğeler noktalı virgülle ayrılır.
"""
import os
import re
import sys

import bootcamp

YER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bootcamp', 'mufredat')
SEVIYE = [('Kolay', 'Hiç kod yazmamış olana.', ['kolay']), ('Orta', 'Kendi köyünü kurar: komut, eşya, bölge, NPC, diyalog, görev.', ['orta']),
          ('Zor', 'Profesyonel düzey: sağlam kod, arayüz, yetenekler, sunucu.', ['zor-1', 'zor-2'])]
DAKIKA = 5
ALAN = {'h': 'Hedef', 'k': 'Alt konular', 's': 'Bana sonucu göster', 'a': 'Bana anlat, nasıl yapıldı', 'y': 'Yaygın hata', 'g': 'Görev', 'z': 'Zor hali', 'q': 'Kendini sına'}


def oku(ad, dersler, hatalar):
    konular, parca, kod = [], None, None
    with open(os.path.join(YER, ad + '.txt'), encoding='utf-8') as d:
        for no, satir in enumerate(d.read().split('\n'), 1):
            if satir.startswith('```'):
                if kod is None:
                    kod = []
                else:
                    parca['kod'], kod = '\n'.join(kod), None
            elif kod is not None:
                kod.append(satir)
            elif satir.startswith('# '):
                konular.append({'ad': satir[2:], 'ortam': '', 'parca': []})
            elif satir.startswith('Ortam: '):
                konular[-1]['ortam'] = satir[7:]
            elif satir.startswith('@ '):
                a = [p.strip() for p in satir[2:].split('|')]
                parca = {'slug': a[0], 'yeni': len(a) > 2, 'kod': ''}
                ders = dersler.get(a[0])
                if parca['yeni']:
                    parca['ad'] = a[1]
                elif ders:
                    parca['ad'] = ders['baslik']
                    parca['kod'] = ([''] + [x['cozum'] for x in ders['adimlar'] if x['tur'] == 'kod'])[-1]   # panel dersinde örnek, müfredat satırındaki koddur
                else:
                    hatalar.append('%s.txt:%d: %s yayında yok' % (ad, no, a[0]))
                    parca['ad'] = a[0]
                konular[-1]['parca'].append(parca)
            elif satir[1:3] == ': ' and satir[0] in ALAN:
                parca[satir[0]] = satir[3:].strip()
            elif satir.strip():
                hatalar.append('%s.txt:%d: anlaşılmayan satır' % (ad, no))
    for k in konular:
        for p in k['parca']:
            eksik = [a for a in ALAN if not p.get(a)]
            if eksik:
                hatalar.append('%s: %s eksik: %s' % (ad, p['slug'], ', '.join(eksik)))
    return konular


def kapsam(slug, hatalar):
    l = {}
    with open(os.path.join(YER, 'kapsam.txt'), encoding='utf-8') as d:
        for satir in d:
            if satir.startswith('#') or not satir.strip():
                continue
            tur, ad, deger = [p.strip() for p in satir.split('|', 2)]
            if tur != 'disarida':
                deger = [s.strip() for s in deger.split(',')]
                hatalar.extend('kapsam: %s içinde bilinmeyen parça %s' % (ad, s) for s in deger if s not in slug)
            l.setdefault(tur, []).append((ad, deger))
    with open(os.path.join(bootcamp.KOK, 'ai', 'api-turkce.txt'), encoding='utf-8-sig') as d:
        siniflar = set(re.findall(r'^## (\w+)\s*$', d.read(), re.M))
    var = {ad for ad, _ in l['sınıf']}
    hatalar.extend('kapsam: %s sınıfı hiçbir parçada yok' % s for s in sorted(siniflar - var) if re.match(r'I?[A-Z]', s))
    hatalar.extend('kapsam: %s API özetinde yok' % s for s in sorted(var - siniflar))
    return l


def sure(dk):
    return ('%d sa %d dk' % divmod(dk, 60)).replace(' 0 dk', '') if dk >= 60 else '%d dk' % dk


def yaz(cikti):
    hatalar, dersler = [], {d['slug']: d for d in bootcamp.dersleri_oku()}
    seviyeler = [(ad, ozet, [k for f in dosya for k in oku(f, dersler, hatalar)]) for ad, ozet, dosya in SEVIYE]
    parcalar = [p for _, _, ks in seviyeler for k in ks for p in k['parca']]
    sluglar = {p['slug'] for p in parcalar}
    if len(sluglar) != len(parcalar):
        hatalar.append('aynı slug iki kez yazılmış')
    hatalar.extend('yayındaki %s müfredatta yok' % s for s in dersler if s not in sluglar)
    for i, p in enumerate(parcalar, 1):
        ad = '%03d-%s.md' % (i, p['slug'])
        if p['slug'] in dersler and dersler[p['slug']]['dosya'] != ad:
            hatalar.append('%s: dosyanın adı %s olmalı' % (dersler[p['slug']]['dosya'], ad))
    for (_, _, ks), s in zip(seviyeler, bootcamp.SEVIYELER):
        if [(k['ad'], len(k['parca'])) for k in ks] != [(k[0], k[2]) for k in s[4]]:
            hatalar.append('%s: konular bootcamp.py SEVIYELER ile uyuşmuyor' % s[1])
    kap = kapsam(sluglar, hatalar)
    if hatalar:
        sys.exit('\n'.join(hatalar))
    no = {p['slug']: i for i, p in enumerate(parcalar, 1)}

    o = ['# Mappet Bootcamp müfredatı', '', 'Bu kursu bitiren kişi Mappet\'i gerçekten bilir: panellerin hepsini kullanır, script yazar, kendi sistemini kurar ve gerçek bir sunucuda çalıştırır.', '',
         '| Seviye | Konu | Parça | Yeni | Anlatım |', '| --- | --- | --- | --- | --- |']
    for ad, _, ks in seviyeler:
        ps = [p for k in ks for p in k['parca']]
        o.append('| %s | %d | %d | %d | %s |' % (ad, len(ks), len(ps), sum(p['yeni'] for p in ps), sure(len(ps) * DAKIKA)))
    o += ['| **Toplam** | **%d** | **%d** | **%d** | **%s** |' % (sum(len(k) for _, _, k in seviyeler), len(parcalar), sum(p['yeni'] for p in parcalar), sure(len(parcalar) * DAKIKA)), '',
          'Her seviye bir öncekinin iki katıdır ve bir projeyle biter. Süre yalnız anlatımdır; senin görevlerin ve gerçek oyundaki denemelerin bunun üstüne gelir. **Yeni**, yazılmamış parça demektir; ötekilerin dersi yayındadır.', '',
          '## Bir parça nasıl işler', '',
          'Ayrı bir oynatıcı yoktur. Sayfanın kendisi sesle birlikte dersi oynar: editör, oyun, sanal fare ve animasyonlar aynı anda ilerler, sıra sana gelince durur ve yaptığına göre cevap verir.', '',
          '1. **Bana sonucu göster:** bitmiş iş oyunda çalışır (yaklaşık 30 saniye).',
          '2. **Bana anlat, nasıl yapıldı:** aynı iş sıfırdan, adım adım, canlı yazılarak kurulur.',
          '3. **Sıra sende:** anlatımın arasına yerleştirilmiş küçük görevler, sonunda asıl görev. Doğru, başka doğru yol, sık hata ve takılma için ayrı cevap vardır.',
          '4. **Zor hali:** isteyene bir adım ötesi.', '5. **Kendini sına:** tek soru.', '',
          'Panel işlerinde tarayıcıda panelin çalışan küçük kopyası kullanılır, ardından aynı iş gerçek oyunda kontrol listesiyle yapılır. Tarayıcı Mappet\'i taklit eder; gerçek oyundaki adımları sen işaretlersin.', '',
          '## Projeler ve sertifika', '',
          '| Seviye | Proje | Parça |', '| --- | --- | --- |',
          '| Kolay | Şans kutusu, gerçek oyunda | %d, %d |' % (no['sans-kutusu'], no['kutuyu-oyuna-koy']),
          '| Orta | Günlük görev ve yaşayan köy | %d ile %d |' % (no['gorev-tasarimi'], no['yasayan-koy']),
          '| Zor | Boss arenası | %d ile %d |' % (no['arena-tasarimi'], no['yayina-hazirlik']),
          '| Son | Kendi mezuniyet projen | %d |' % no['mezuniyet-projesi'], '',
          'Sertifika bütün parçalar ve mezuniyet projesi bitince açılır. Kurs bitirme belgesidir, resmî yeterlilik belgesi değildir.', '']
    for ad, ozet, ks in seviyeler:
        o += ['## %s' % ad, '', ozet, '']
        for k in ks:
            o += ['### %s' % k['ad'], '', '*Ortam: %s*' % k['ortam'], '']
            for p in k['parca']:
                o += ['#### %d. %s%s' % (no[p['slug']], p['ad'], ' · yeni' if p['yeni'] else ''), '', '`%s`' % p['slug'], '',
                      '**Hedef:** %s' % p['h'], '', '**Alt konular, sırayla:**', '']
                o += ['%d. %s' % (i, x.strip().rstrip('.')) for i, x in enumerate(p['k'].split(';'), 1)]
                o += ['', '**Bana sonucu göster:** %s' % p['s'], '', '**Bana anlat, nasıl yapıldı:**', '']
                o += ['%d. %s' % (i, x.strip().rstrip('.')) for i, x in enumerate(p['a'].split(';'), 1)]
                if p['kod']:
                    dil = 'text' if re.match(r'\s*/', p['kod']) and not p['kod'].lstrip().startswith('//') else 'javascript'
                    o += ['', '**Örnek:**', '', '```' + dil, p['kod'], '```']
                soru, _, cevap = p['q'].partition(' = ')
                o += ['', '**Yaygın hata:** %s' % p['y'], '', '**Görev:** %s' % p['g'], '', '**Zor hali:** %s' % p['z'], '', '**Kendini sına:** %s *%s*' % (soru, cevap), '']
    o += ['## Kapsam: Mappet\'in hangi bölümü hangi parçada', '']
    for tur, baslik in (('panel', 'Paneller'), ('blok', 'Bloklar'), ('eşya', 'Eşyalar'), ('sistem', 'Sistemler'), ('olay', 'Olaylar'), ('sınıf', 'API sınıfları'), ('wiki', 'Wiki bölümleri')):
        o += ['### %s (%d)' % (baslik, len(kap[tur])), '', '| Bölüm | Parça |', '| --- | --- |']
        o += ['| %s | %s |' % (ad, ', '.join('%d `%s`' % (no[s], s) for s in sorted(l, key=no.get))) for ad, l in kap[tur]] + ['']
    o += ['## Bilerek dışarıda bırakılanlar', '', '| Konu | Neden |', '| --- | --- |'] + ['| %s | %s |' % x for x in kap['disarida']] + ['']
    with open(cikti, 'w', encoding='utf-8', newline='\n') as d:
        d.write('\n'.join(o))
    print('%d parça, %d yeni, %s; %s' % (len(parcalar), sum(p['yeni'] for p in parcalar), sure(len(parcalar) * DAKIKA), cikti))


if __name__ == '__main__':
    yaz(sys.argv[1])
