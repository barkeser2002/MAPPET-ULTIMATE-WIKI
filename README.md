# MAPPET ULTIMATE WIKI

Minecraft 1.12.2 için [Mappet](https://github.com/mchorse/mappet) modunda script yazmayı anlatan Türkçe bilgi bankası: adım adım rehberler, çözümlü çalışmalar, API başvurusu ve sunucuda kullanılan gerçek scriptlerin kaynak kodu.

*English: a Turkish knowledge base for scripting the Mappet mod (Minecraft 1.12.2, JavaScript on Nashorn). It holds the API reference, how-to recipes and real server scripts. AI assistants should start at [llms.txt](llms.txt).*

**Okumaya buradan başla: [wiki.md](wiki.md)**

## Nereden başlamalı

- **Hiç kod yazmadım:** [Bootcamp](https://mappet.bariskeser.com/bootcamp/), tarayıcıda kod yazarak ilerlenen kurs; kurulum gerekmez. Aynı konuların yazılı hali [ilk adımlar](calismalar/ilk-adimlar/index.md).
- **Kod biliyorum, Mappet'i öğreneceğim:** [Temeller](rehberler/temeller/index.md) rehberi, ardından [başlangıç çalışmaları](calismalar/baslangic/index.md). Bilmediğin terim için [sözlük](sozluk/index.md).
- **Script yazıyorum:** [yapmak istediğin iş](wiki.md#yapmak-istediğin-iş) tablosu her iş için rehberi, hazır örnekleri ve benzer gerçek scriptleri gösterir.
- **Bir şey arıyorum:** yöntem, hata mesajı, komut, ses ya da renk için [aradığın bilgi](wiki.md#aradığın-bilgi) tablosu.
- **Scriptim çalışmıyor:** [sık sorulanlar](sss/index.md), önce [hata mesajları](sss/hata-mesajlari.md).
- **Yapay zekâya yazdıracağım:** [aşağıdaki bağlantıyı](#yapay-zekâ-ile-kullanma) asistanına ver.

## Kategoriler

### Öğren

| Bölüm | İçerik |
|---|---|
| [Bootcamp](bootcamp/index.md) | Hiç kod bilmeyenler için, tarayıcıda kod yazarak ilerlenen kurs: tanıtımı ve ders listesi |
| [Nasıl yapılır rehberleri](rehberler/index.md) | 21 konuda 130 tarif: ne işe yarar, en kısa çalışan kod, dikkat edilecek yerler |
| [Çalışmalar](calismalar/index.md) | 90 çözümlü çalışma: ilk adımlar, başlangıç, orta, ileri, projeler, hata avı, kod okuma |
| [Sık sorulanlar](sss/index.md) | Belirtiden çözüme 13 konu, hata mesajlarının anlamı, kısa "nasıl yaparım" cevapları |
| [Sözlük](sozluk/index.md) | 103 terimin kısa tanımı |

### Başvuru

| Bölüm | İçerik |
|---|---|
| [Mappet API](api/index.md) | 56 sınıf, 822 yöntem: imza, Türkçe açıklama ve kısa örnek; tek dosyalık özeti [ai/api-turkce.txt](ai/api-turkce.txt) |
| [Kopya kâğıtları](kopya-kagidi/index.md) | 23 özet sayfa: çağrı ve tetikleyici tabloları; blok, varlık, parçacık, ses ve iksir adları; renkler, komutlar, hazır fonksiyonlar |
| [Teknikler ve kalıplar](teknikler/index.md) | 17 yeniden kullanılabilir kalıp: tick döngüsü, iptal jetonu, anahtar kare, parçacık şekilleri |
| [Güvenlik](guvenlik/index.md) | Scripte açık ve kapalı Java sınıfları, kod taraması, komut ve dosya sınırları, etkilenen scriptler |
| [Modeller](modeller/index.md) | OBJ dokuları ve 3B model döndürme |

### Örnekler ve gerçek scriptler

Öğrenmek ve kopyalayıp değiştirmek için yazılmış 174 hazır örnek ([bölümler](ornekler/index.md)):

| Bölüm | Örnek |
|---|---|
| [Güç ve efekt](ornekler/guc-efekt/index.md) | 36 |
| [NPC ve görev](ornekler/npc-gorev/index.md) | 33 |
| [Arayüz ve mini oyun](ornekler/arayuz-minioyun/index.md) | 47 |
| [Sunucu ve RP](ornekler/sunucu-rp/index.md) | 58 |

Sunucuda kullanılan 262 gerçek script, yaptıkları işe göre gruplu. Her fonksiyon ayrı sayfada, tam dosyalar [raw/](raw/) klasöründe.

| Grup | Script |
|---|---|
| [Güç setleri ve saldırılar](wiki.md#güç-setleri-ve-saldırılar) | 53 |
| [Patlama, alan ve blok etkileri](wiki.md#patlama-alan-ve-blok-etkileri) | 27 |
| [Kilitleme, tutma ve kontrol](wiki.md#kilitleme-tutma-ve-kontrol) | 38 |
| [Hareket ve ışınlanma](wiki.md#hareket-ve-ışınlanma) | 16 |
| [Morph, klon ve animasyon](wiki.md#morph-klon-ve-animasyon) | 31 |
| [Görünmezlik, gökyüzü ve ekran](wiki.md#görünmezlik-gökyüzü-ve-ekran) | 23 |
| [NPC ve muhafızlar](wiki.md#npc-ve-muhafızlar) | 12 |
| [Mini oyunlar](wiki.md#mini-oyunlar) | 13 |
| [Eşya, envanter ve market](wiki.md#eşya-envanter-ve-market) | 13 |
| [Rol yapma sistemleri ve paneller](wiki.md#rol-yapma-sistemleri-ve-paneller) | 21 |
| [Yönetim ve yardımcı araçlar](wiki.md#yönetim-ve-yardımcı-araçlar) | 15 |

### Yeni sürüm

Bu bölümdeki özellikler yalnızca yeni Mappet sürümünde (v1.2.451 ve üstü) vardır; "Mappet 1.3.38 ve üstü" ya da "1.3.41 ve üstü" yazan sayfalar en yenileridir. Son sürümde değişenler: [1.3.41 sürüm notları](yenilikler/surum-notlari.md).

| Bölüm | İçerik |
|---|---|
| [Deneme rehberi](yeni-surum/index.md) | Yeni arayüz, ses, doku, diyalog, üretim ve güvenlik özelliklerini oyunda sırayla denemek için 10 sayfa |
| [Ayrıntılı başvuru](yenilikler/index.md) | Aralık 2026 değişiklikleri, metot metot ve ayar ayar: 26 script, 14 arayüz, 6 paket ve güvenlik konusu |
| [Özel alan](ozel-alan/index.md) | Oyuncunun kendi script, HUD ve arayüzleri, tuşları, eşya deposu ve morph yedekleri: 11 konu (Mappet 1.3.38 ve üstü) |
| [Nashorn script motoru](nashorn/index.md) | Motor, script dosyası, kütüphaneler, hata akışı |

## Yapay zekâ ile kullanma

Wiki sayfaları 2 KB'lık küçük parçalara bölünmüştür; bir asistanın binlerce sayfayı tek tek gezmesi beklenemez. Bu yüzden aynı içerik, asistanların tek istekte okuyabileceği dosyalarda da durur. ChatGPT, Claude, Gemini ya da başka bir asistana şu bağlantıyı ver:

```
https://raw.githubusercontent.com/barkeser2002/MAPPET-ULTIMATE-WIKI/main/llms.txt
```

Örnek istem:

```
Şu sayfayı oku ve oradaki kurallara uyarak bana bir Mappet scripti yaz:
https://raw.githubusercontent.com/barkeser2002/MAPPET-ULTIMATE-WIKI/main/llms.txt

İstediğim: sağ tıklayınca baktığım oyuncuyu 5 saniye donduran bir eşya scripti.
```

Asistan bağlantı açamıyorsa [llms-full.txt](llms-full.txt) dosyasını indirip sohbete yükle. Web sitesi yayındayken aynı giriş, kopyalama düğmeli bir sayfa olarak <https://mappet.bariskeser.com/yapay-zeka/> adresinde de durur.

| Dosya | Ne işe yarar |
|---|---|
| [llms.txt](llms.txt) | Giriş sayfası: asistan için talimat, temel kurallar ve bütün paketlerin bağlantıları. Küçüktür, her asistan okuyabilir. |
| [llms-full.txt](llms-full.txt) | Her şey tek dosyada: kurallar, 130 tarif, 17 teknik, API özeti, güvenlik, kopya kâğıtları, sık sorulanlar, sözlük ve yeni sürüm rehberi (çalışmalar ve yeni sürüm başvurusu hariç). Yaklaşık 800 KB; geniş bağlamlı modeller ve dosya olarak yüklemek için. |
| `ai/rehber-<konu>.txt` | Bir konunun bütün tarifleri tek dosyada (21 dosya). |
| `ai/calisma-<bölüm>.txt` | Bir bölümün bütün çözümlü çalışmaları tek dosyada (7 dosya). |
| [ai/kopya-kagidi.txt](ai/kopya-kagidi.txt) | Bütün kopya kâğıtları. |
| [ai/sss.txt](ai/sss.txt) | Sık sorulanlar ve sözlük. |
| [ai/yeni-surum.txt](ai/yeni-surum.txt) | Yeni Mappet sürümünün deneme rehberi; yöntemleri genel Mappet'te yoktur. |
| `ai/yenilikler-<bölüm>.txt` | Yeni sürüm başvurusunun bir bölümü tek dosyada: script, arayüz, paket-guvenlik (3 dosya). llms-full.txt'de yoktur. |
| [ai/nashorn.txt](ai/nashorn.txt) | Nashorn script motoru: motor, script dosyası, kütüphaneler, hata akışı. |
| [ai/ozel-alan.txt](ai/ozel-alan.txt) | Özel alan: oyuncunun kendi script, HUD ve arayüzleri. |
| [ai/teknikler.txt](ai/teknikler.txt) | Bütün teknik notları. |
| [ai/ornekler.txt](ai/ornekler.txt) | Hazır örnek scriptlerin düzeyli listesi; her satırda örneğin ham `.js` adresi var. |
| [ai/api-turkce.txt](ai/api-turkce.txt) | Bütün API sınıflarının yöntemleri: imza ve tek cümlelik Türkçe açıklama; yeni sürümde eklenenler işaretli. |
| `ai/api-turkce/<Sınıf>.txt` | Tek bir sınıfın bütün yöntemleri, açıklama ve örnekleriyle (56 dosya). |
| [ai/api.txt](ai/api.txt), `ai/api/<Sınıf>.txt` | Özgün İngilizce Mappet Javadoc metni: özet ve sınıf sınıf (43 dosya; yeni sürümde eklenenler yok). |
| [ai/dizin.txt](ai/dizin.txt) | Bütün scriptlerin, yaptıkları işe göre gruplu ve mutlak adresli dizini. |
| [index.html](index.html) | llms.txt'nin tek dosyalık web sürümü. Yayınlanan site bunu kullanmaz, kendi ana sayfasını üretir. |

Bu dosyalar elle düzenlenmez. Bir rehber, çalışma, kopya kâğıdı, teknik, API sayfası ya da `wiki.md` tablosu değişince depo kökünde şu komutla yeniden üretilir (Python 3, ek paket gerekmez):

```
python tools/ai-sayfa-uret.py
```

Aynı komut `api/index.md`, `scripts/index.md` ve `root-scripts/index.md` giriş sayfalarını `wiki.md` tablolarından, `ornekler/index.md` sayfasını da örnek bölümlerinin dizinlerinden kurar; eskimiş sayı ya da tabloda satırı olmayan script ve API sınıfı varsa `UYARI` yazar.

Giriş sayfasının elle yazılan kısmı (talimat ve temel kurallar) [tools/ai-giris.txt](tools/ai-giris.txt) dosyasındadır. Türkçe API dosyaları `api/` sayfalarından üretilir. İngilizce olanlar Mappet Javadoc metin dökümlerinden gelir; onları yeniden kurmak için komuta `--javadoc <klasör>` eklenir.

## Web sitesi

`main` dalına giden her değişiklikte [.github/workflows/site.yml](.github/workflows/site.yml) wiki'yi aranabilir bir siteye çevirir ve GitHub Pages'te yayınlar: <https://mappet.bariskeser.com/>. Yayının başlaması için depo ayarlarında **Settings > Pages > Source** bir kez "GitHub Actions" yapılmalıdır. Alan adı aynı sayfadaki **Custom domain** kutusundan gelir; DNS'te `mappet` adında, `barkeser2002.github.io` hedefli bir CNAME kaydı vardır. Siteyi kendi bilgisayarında görmek için:

```
pip install -r tools/site/requirements.txt
python tools/site/uret.py --sun
```

Menü `wiki.md` başlıklarından kurulur; ayrıca tutulan bir sayfa listesi yoktur.

Discord davet bağlantısı ve Discord girişinin adresi [tools/site/discord.json](tools/site/discord.json) içindedir. Girişin sunucu tarafı ve kurulumu: [tools/discord-worker/OKU.md](tools/discord-worker/OKU.md).

## Depo yapısı

```
wiki.md            ana sayfa: kategoriler, işe göre bulma tabloları, script ve API tabloları
rehberler/         nasıl yapılır tarifleri: rehberler/<konu>/<tarif>.md
bootcamp/          kursun tanıtımı ve ders listesi; derslerin kendisi tools/site/bootcamp/ içinde
calismalar/        çözümlü çalışmalar: calismalar/<bölüm>/<çalışma>.md
kopya-kagidi/      özet sayfalar: çağrı tabloları, ad listeleri, hazır fonksiyonlar
sss/               sık sorulanlar, belirtiden çözüme
sozluk/            terimler
teknikler/         yeniden kullanılabilir kalıplar
api/               API başvurusu: api/<Sınıf>/<yöntem>.md
ornekler/          hazır örnek scriptler: ornekler/<bölüm>/<örnek>.md
scripts/           sunucu scriptleri, fonksiyon fonksiyon
root-scripts/      kök scriptler, fonksiyon fonksiyon
raw/               scriptlerin tam kaynak dosyaları; örneklerinki raw/ornekler/<bölüm>/ içinde
guvenlik/          scripte açık ve kapalı olanlar: Java sınıfları, komutlar, dosyalar
yeni-surum/        yeni Mappet sürümünün özelliklerini deneme rehberi
yenilikler/        yeni sürümün ayrıntılı başvurusu: yenilikler/<bölüm>/<konu>.md
nashorn/           Nashorn script motoru
modeller/          model dosyalarının listesi
llms.txt, llms-full.txt, ai/, index.html   yapay zekâ için üretilen dosyalar
tools/             yapay zekâ dosyalarının üreticisi ve sayfa denetleyicisi (kontrol.py)
tools/site/        web sitesinin üreticisi ve teması
tools/discord-worker/  Discord girişi, ilerleme kaydı ve seviye rolleri (Cloudflare Worker)
.github/workflows/ siteyi üretip yayınlayan iş akışı (site.yml)
```

## Sayfa biçimi

Wiki'ye sayfa eklerken ya da sayfa düzenlerken:

- Her `.md` dosyası UTF-8 (BOM'lu) ve CRLF satır sonludur.
- `wiki.md` ve `README.md` dışındaki her `.md` 2 KB'ın altında kalır. Uzun sayfa `ad.md`, `ad-2.md`, `ad-3.md` diye bölünür ve başına `Parça 1/3 · [sonraki](ad-2.md)` satırı konur.
- Yalnızca büyük küçük harfle ayrılan iki dosya adı kullanılmaz; depo Windows'ta da açılıyor.
- Yeni bir script sayfası eklenince `wiki.md` içinde yaptığı işe uyan gruba, yeni bir örnek eklenince `ornekler/<bölüm>/index.md` tablosuna bir satır eklenir; yeni rehber, çalışma ya da kopya kâğıdı kendi bölümünün tablosuna yazılır.
- Yazılar Türkçedir.
- Depo herkese açıktır: sayfalara oyuncu adı, yetkili listesi, şifre ya da anahtar yazılmaz.
- Sayfa ekledikten sonra depo kökünde `python tools/kontrol.py` çalıştır; hata kalmamalı (kod denetimi için Node gerekir).
- Üretilen dosyalar (`llms.txt`, `llms-full.txt`, `ai/`, `index.html`) UTF-8 (BOM'suz) ve LF satır sonludur.

## Kaynak

Mappet, McHorse tarafından yazılmış açık kaynaklı bir Minecraft modudur: <https://github.com/mchorse/mappet>. `ai/api/` altındaki İngilizce açıklamalar modun özgün Javadoc metnidir; Türkçe API açıklamaları, rehberler, teknikler ve script sayfaları bu depoda yazılmıştır.
