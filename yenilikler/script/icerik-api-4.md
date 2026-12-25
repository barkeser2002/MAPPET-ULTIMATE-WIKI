# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/10 · [önceki](icerik-api-3.md) · [sonraki](icerik-api-5.md)

### Klasörler ve adlar

- [`keys(klasör)`](../../api/IMappetContent/keys.md) alt klasörlerdekileri de sayar; klasör yoksa hata verir. Emin değilsen önce [`hasFolder`](../../api/IMappetContent/hasFolder.md) ile sor.
- Klasör kendiliğinden açılmaz. Önce [`createFolder`](../../api/IMappetContent/createFolder.md) çağır; klasör varsa `false` döner ve bir şey bozulmaz. `createFolder("a/b")` üstteki `a` klasörünü de açar.
- [`deleteFolder(klasör)`](../../api/IMappetContent/deleteFolder.md) yalnız boş klasörü siler, dolu klasörde hata verir. İkinci değer `true` ise içindekilerle birlikte siler; geri alma yoktur.
- Adlarda `\ : * ? " < > |` karakterleri kullanılamaz ve ad 200 karakteri geçemez. Ad ya da klasör adı nokta veya boşlukla başlayıp bitemez.

### İçerik olarak ne verilir

| Verilen | Nereye kaydedilir |
| --- | --- |
| Event kurucu | Event ve fonksiyon |
| Fonksiyon kurucu | Yalnız fonksiyon |
| `mappet.createUI(...)` sonucu | Yalnız arayüz |
| NBT ya da aynı anahtarları taşıyan JS nesnesi | Hepsi |

- En üst düzeyde tanınmayan bir alan yazarsan hata gelir ve geçerli alanları sayar. İç içe alanlar denetlenmez: HUD'da `Morphs` içine `OrthoX` yerine `orthoX` yazarsan hata çıkmaz, değer yok sayılır.
- HUD, video ve diyalog için kurucu yoktur. En kolay yol, panelde bir örnek hazırlayıp `c.send(server.getHUDs().get("ornek").stringify())` ile biçimine bakmaktır.
- `mappet.createAthenaUI()` ile yapılan ekran kaydedilemez.
