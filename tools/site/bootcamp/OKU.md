# Bootcamp dersleri

Sitedeki kurs (`bootcamp/`) bu klasörden üretilir. Bir ders = `dersler/NN-slug.md`. Sıra dosya adındaki sayıdan gelir; başka liste yoktur.

```text
python tools/site/bootcamp.py --json     dersleri JSON olarak yazar, biçim hatasını söyler
node tools/site/bootcamp/sina.js [slug]  her görevi çalıştırır (--ayrinti: kalanların mesajları)
python tools/site/uret.py --sun          siteyi üretip yerelde açar
```

## Ders dosyası

```text
# Başlık
slug: sayfa-adi            adres; yayına girince değiştirme, öğrencinin ilerlemesi buna bağlı
seviye: kolay              kolay, orta ya da zor
bolum: Kodun dili          seviyenin konusu; liste bootcamp.py, SEVIYELER
sure: 4                    sesli anlatımın hedef süresi, dakika
simge: chest               tema/bootcamp/simgeler.js içindeki bir eşya
hedef: ...                 dersin başında yazar
ozet: ...                  kurs sayfasında yazar

Giriş metni.

## Adım adı
ortam: {"can": 6, "kontrol": ["can"]}
bravo: Görev geçilince yazan cümle.

Anlatım. Bağlantılar depo köküne göre: [state](kopya-kagidi/state.md)
```

Adımın içindeki özel kod blokları:

| Blok | Ne |
| --- | --- |
| `gorev` | Öğrenciden istenen |
| `baslangic` | Editöre gelen kod. Denetimden **kalmalı** (yalnız çalıştırılacaksa `hazir: evet`) |
| `cozum` | Denetimden geçmeli |
| `ipucu` | Birden çok olabilir |
| `denetim` | Aşağıda |
| `baska`, `yanlis` | Sayfada görünmez. `baska` geçmeli, `yanlis` kalmalı; sina.js bakar |
| `secenek` | Kodlu görev yerine soru: `- [x] metin :: açıklama`, tek doğru |

`## Son` dersin kapanışıdır.

## Denetim

Her `dene(...)` temiz bir dünyada öğrencinin kodunu çalıştırır. `dene` satır başında olmalı; etiketi sayfada listelenir.

```javascript
dene("Canı 6 olan uyarı alıyor", function (d, kod) {
  d.calistir();
  d.olsun(d.gordu("canın az"), "Can 6 iken uyarı gelmedi.");
}, { can: 6 });
```

`d` ve `kod` neler yapabilir: `../tema/bootcamp/denetim.js`. Neden cümlesi öğrenciye gösterilir: ne beklendiğini ve ne olduğunu söyle, suçlama.

## Ortam

`can, enCok, aclik, seviye, egil, kos, suda, elde, esyalar, oyuncular, bloklar, defter, zaman, yagmur` dünyayı kurar. Sayfaya özel olanlar:

- `tetik`: `calistir` (varsayılan), `sagtik`, `giris`, `konsol`, `vurus`, `sohbet` (`mesaj` ile örnek yazı)
- `kontrol`: oyunun altında çıkacak ayarlar: `can, aclik, seviye, egil, kos, yagmur, gece, ilerlet`
- `defterGoster`: state defterini gösterir

## Taklit oyun

`../tema/bootcamp/taklit.js` Mappet'in kendisi değildir. Yeni bir yöntem kullanan ders yazarsan yöntemi oraya, Mappet kaynağındaki davranışıyla ekle. Eklenmemiş yöntemi kullanan öğrenci "gerçek Mappet'te var ama bu taklit oyun bilmiyor" mesajını görür.

## Sesli anlatım

`bootcamp/anlatim/<slug>.json` varsa dersin başında oynatıcı çıkar. Dosyaları anlatım işi üretir. `duraklar` içindeki `adim`, bu dosyadaki `##` başlığının sırasıdır; adımların sırasını değiştirirsen anlatımı da güncelle.
