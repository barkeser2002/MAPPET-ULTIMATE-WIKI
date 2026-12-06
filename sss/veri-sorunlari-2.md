# SSS: Kayıt ve değer sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](veri-sorunlari.md)

## Karşılaştırma tutmuyor

API'den gelen yazılar Java dizgisidir; `===` ile JavaScript dizgisine eşit çıkmayabilir. Karşılaştırmadan önce çevir:

```javascript
var ad = String(p.getName());
var son = String(ctx.getLast() || "");
var blok = String(c.getValue("block"));
```

Sayılarda da aynısı geçerlidir: tetikleyiciden gelen `x`, `y`, `z` ve hasar değerlerini `Number(...)` ile çevir. Nesne anahtarı olarak kullanacağın adı da `String(...)` içinden geçir.

## JSON.parse hata veriyor

Kayıt hiç yazılmamışsa `getString` boş dizgi döndürür ve `JSON.parse("")` hata verir. Boş kaydı ve bozuk kaydı ayrı ayrı ele alan okuma fonksiyonu yaz ([hata avı H10](../calismalar/hata-avi/bos-json.md), [state kopya kâğıdı](../kopya-kagidi/state.md)).

## Kayıt büyüdükçe script ağırlaşıyor

Her turda büyük bir JSON'u okuyup geri yazmak pahalıdır. Sık değişen küçük değerleri ayrı anahtarlarda tut; büyük kaydı yalnızca değiştiğinde yaz ([büyük veri](../rehberler/sistemler/buyuk-veri.md)).

## İki oyuncu aynı anda yazınca biri kayboluyor

Ortak bir listeyi (sıralama, pazar) iki ayrı yerde okuyup değiştirip yazıyorsan ikinci yazan birincinin eklediğini ezer. Okuma, değiştirme ve yazmayı tek fonksiyonda, arada zamanlama olmadan yap ([çalışma O8](../calismalar/orta/siralama-tablosu.md)).
