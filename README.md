# MAPPET ULTIMATE WIKI

Minecraft 1.12.2 için [Mappet](https://github.com/mchorse/mappet) modunda script yazmayı anlatan Türkçe bilgi bankası. Mappet'in scripting API'sini, konu konu "nasıl yapılır" tariflerini, çözümlü çalışmaları ve bir sunucuda gerçekten kullanılan scriptlerin kaynak kodunu tek yerde toplar.

*English: a Turkish knowledge base for scripting the Mappet mod (Minecraft 1.12.2, JavaScript on Nashorn). It holds the API reference, how-to recipes and real server scripts. AI assistants should start at [llms.txt](llms.txt).*

**Okumaya buradan başla: [wiki.md](wiki.md)**

## İçinde ne var

| Bölüm | İçerik | Giriş |
|---|---|---|
| Nasıl yapılır rehberleri | 18 konuda 112 tarif. Her tarif tek bir işi anlatır: ne işe yarar, en kısa çalışan kod, dikkat edilecek yerler. | [rehberler/index.md](rehberler/index.md) |
| Çalışmalar | 44 çözümlü çalışma: başlangıç, orta ve ileri düzey alıştırmalar, adım adım 4 proje, 13 hata avı, gerçek scriptlerde 5 kod okuma. Her biri görev, ipuçları, çalışan çözüm ve gerekçesiyle. | [calismalar/index.md](calismalar/index.md) |
| Kopya kâğıtları | 11 özet sayfa: çağrı tabloları, 1.12.2 parçacık, ses ve iksir adları, renk kodları, ES5 karşılıkları, komutlar, hazır küçük fonksiyonlar. | [kopya-kagidi/index.md](kopya-kagidi/index.md) |
| Sık sorulanlar ve sözlük | Belirtiden çözüme 7 konu ("butona basıyorum, bir şey olmuyor"), hata mesajlarının anlamı ve 48 terimlik sözlük. | [sss/index.md](sss/index.md) · [sozluk/index.md](sozluk/index.md) |
| Teknikler ve kalıplar | Scriptlerden çıkarılmış 17 yeniden kullanılabilir kalıp: tick döngüsü, iptal jetonu, anahtar kare koreografisi, parçacık şekilleri ve diğerleri. | [teknikler/index.md](teknikler/index.md) |
| Mappet API | 43 sınıf: olay nesnesi, oyuncu, dünya, sunucu, state, NBT, arayüz bileşenleri. Yöntemler imzası ve açıklamasıyla ayrı sayfalarda; hepsinin tek dosyalık özeti [ai/api.txt](ai/api.txt). | [wiki.md](wiki.md#mappet-api-sınıfları) |
| Scriptler | 131 gerçek script. Her fonksiyon ayrı sayfada, kullandığı API çağrılarıyla birlikte. | [wiki.md](wiki.md#sunucu-scriptleri) |
| Ham kaynaklar | Scriptlerin bölünmemiş tam dosyaları. | [raw/](raw/) |
| Güvenlik | Nashorn sınıf süzgecinin engellediği Java sınıfları ve bundan etkilenen scriptler. | [guvenlik/index.md](guvenlik/index.md) |
| Yeni sürüm deneme rehberi | Yeni Mappet sürümünün (v1.2.451 ve üstü) arayüz, ses, doku, diyalog, üretim ve güvenlik değişikliklerini oyunda sırayla denemek için 10 sayfa. Bu özellikler genel Mappet'te yoktur. | [yeni-surum/index.md](yeni-surum/index.md) |
| Yeni sürüm başvurusu | Aynı yeni sürümün Aralık 2026 değişiklikleri, Mappet kaynak kodundan metot metot ve ayar ayar: 23 script konusu, 14 arayüz ve panel konusu, 5 içerik paketi ve güvenlik konusu, ayrıca Nashorn script motoru. Oyunda denenmedi. | [yenilikler/index.md](yenilikler/index.md) |

## Nereden başlamalı

- İlk scriptini yazacaksan: [Temeller](rehberler/temeller/index.md), ardından [Zamanlama](rehberler/zamanlama/index.md) ve [Veri saklama](rehberler/veri-saklama/index.md).
- Menü yapacaksan: [Arayüz](rehberler/arayuz/index.md); özel çizim ve tuş atama için [Grafik](rehberler/grafik/index.md).
- Yetenek yazacaksan: [Hedef bulma](rehberler/hedefleme/index.md), [Hareket](rehberler/hareket/index.md), [Efektler](rehberler/efektler/index.md), [Hasar](rehberler/hasar/index.md).
- Yeteneği bir eşyaya bağlayacaksan: [Scriptli eşyalar](rehberler/esya-tetikleyici/index.md).
- Okuduğunu denemek istiyorsan: [Çalışmalar](calismalar/index.md), B1'den başlayarak. Yazarken [kopya kâğıtlarını](kopya-kagidi/index.md) açık tut.
- Scriptin çalışmıyorsa: [Sık sorulanlar](sss/index.md), önce [hata mesajları](sss/hata-mesajlari.md).
- Yeni Mappet sürümünü deneyeceksen: [Yeni sürüm deneme rehberi](yeni-surum/index.md), ardından [kontrol listesi](yeni-surum/kontrol-listesi.md).
- Yeni sürümde bir yöntemin, ayarın ya da komutun ayrıntısını arıyorsan: [Yeni sürüm başvurusu](yenilikler/index.md).
- Bir yöntemin imzasını arıyorsan: [wiki.md](wiki.md) içindeki API tablosu ya da tek dosyalık özet [ai/api.txt](ai/api.txt).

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

Asistan bağlantı açamıyorsa [llms-full.txt](llms-full.txt) dosyasını indirip sohbete yükle. Depo ayarlarında GitHub Pages açıkken aynı giriş, kopyalama düğmeli bir web sayfası olarak <https://barkeser2002.github.io/MAPPET-ULTIMATE-WIKI/> adresinde de yayınlanır.

| Dosya | Ne işe yarar |
|---|---|
| [llms.txt](llms.txt) | Giriş sayfası: asistan için talimat, temel kurallar ve bütün paketlerin bağlantıları. Küçüktür, her asistan okuyabilir. |
| [llms-full.txt](llms-full.txt) | Her şey tek dosyada: kurallar, 112 tarif, 17 teknik, API özeti, güvenlik, kopya kâğıtları, sık sorulanlar, sözlük ve yeni sürüm rehberi (çalışmalar ve yeni sürüm başvurusu hariç). Yaklaşık 550 KB; geniş bağlamlı modeller ve dosya olarak yüklemek için. |
| `ai/rehber-<konu>.txt` | Bir konunun bütün tarifleri tek dosyada (18 dosya). |
| `ai/calisma-<bölüm>.txt` | Bir bölümün bütün çözümlü çalışmaları tek dosyada (6 dosya). |
| [ai/kopya-kagidi.txt](ai/kopya-kagidi.txt) | Bütün kopya kâğıtları. |
| [ai/sss.txt](ai/sss.txt) | Sık sorulanlar ve sözlük. |
| [ai/yeni-surum.txt](ai/yeni-surum.txt) | Yeni Mappet sürümünün deneme rehberi; yöntemleri genel Mappet'te yoktur. |
| `ai/yenilikler-<bölüm>.txt` | Yeni sürüm başvurusunun bir bölümü tek dosyada: script, arayüz, paket-guvenlik (3 dosya). llms-full.txt'de yoktur. |
| [ai/nashorn.txt](ai/nashorn.txt) | Nashorn script motoru: motor, script dosyası, kütüphaneler, hata akışı. |
| [ai/teknikler.txt](ai/teknikler.txt) | Bütün teknik notları. |
| [ai/api.txt](ai/api.txt) | 43 API sınıfının 736 yönteminin imzası ve kısa açıklaması. |
| `ai/api/<Sınıf>.txt` | Tek bir sınıfın örnekli tam belgesi (43 dosya). |
| [ai/dizin.txt](ai/dizin.txt) | Bütün scriptlerin ve bölümlerin mutlak adresli dizini. |
| [index.html](index.html) | GitHub Pages için giriş sayfası. |

Bu dosyalar elle düzenlenmez. Rehberler, çalışmalar, kopya kâğıtları, sık sorulanlar, sözlük, teknikler yeni sürüm rehberi ya da yeni sürüm başvurusu değişince depo kökünde şu komutla yeniden üretilir (Python 3, ek paket gerekmez):

```
python tools/ai-sayfa-uret.py
```

Giriş sayfasının elle yazılan kısmı (talimat ve temel kurallar) [tools/ai-giris.txt](tools/ai-giris.txt) dosyasındadır. API dosyaları Mappet Javadoc metin dökümlerinden üretilir; yeniden kurmak için komuta `--javadoc <klasör>` eklenir.

## Depo yapısı

```
wiki.md            tek giriş sayfası, her şeye buradan gidilir
rehberler/         nasıl yapılır tarifleri: rehberler/<konu>/<tarif>.md
calismalar/        çözümlü çalışmalar: calismalar/<bölüm>/<çalışma>.md
kopya-kagidi/      özet sayfalar: çağrı tabloları, ad listeleri, hazır fonksiyonlar
sss/               sık sorulanlar, belirtiden çözüme
sozluk/            terimler
teknikler/         yeniden kullanılabilir kalıplar
api/               API sınıfları: api/<Sınıf>/<yöntem>.md
scripts/           sunucu scriptleri, fonksiyon fonksiyon
root-scripts/      kök scriptler, fonksiyon fonksiyon
raw/               scriptlerin tam kaynak dosyaları
guvenlik/          çalışmayan Java sınıfları
yeni-surum/        yeni Mappet sürümünün özelliklerini deneme rehberi
yenilikler/        yeni sürümün ayrıntılı başvurusu: yenilikler/<bölüm>/<konu>.md
nashorn/           Nashorn script motoru
modeller/          model dosyalarının listesi
llms.txt, llms-full.txt, ai/, index.html   yapay zekâ için üretilen dosyalar
tools/             üretici script ve şablonları
```

## Sayfa biçimi

Wiki'ye sayfa eklerken ya da sayfa düzenlerken:

- Her `.md` dosyası UTF-8 (BOM'lu) ve CRLF satır sonludur.
- `wiki.md` ve `README.md` dışındaki her `.md` 2 KB'ın altında kalır. Uzun sayfa `ad.md`, `ad-2.md`, `ad-3.md` diye bölünür ve başına `Parça 1/3 · [sonraki](ad-2.md)` satırı konur.
- Yalnızca büyük küçük harfle ayrılan iki dosya adı kullanılmaz; depo Windows'ta da açılıyor.
- Yazılar Türkçedir.
- Depo herkese açıktır: sayfalara oyuncu adı, yetkili listesi, şifre ya da anahtar yazılmaz.
- Üretilen dosyalar (`llms.txt`, `llms-full.txt`, `ai/`, `index.html`) UTF-8 (BOM'suz) ve LF satır sonludur.

## Kaynak

Mappet, McHorse tarafından yazılmış açık kaynaklı bir Minecraft modudur: <https://github.com/mchorse/mappet>. API açıklamaları modun özgün Javadoc metnidir; rehberler, teknikler ve script sayfaları bu depoda yazılmıştır.
