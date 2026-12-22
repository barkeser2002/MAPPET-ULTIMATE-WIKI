# Kopya kâğıdı: Zamanlama

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](zamanlama-2.md)

Anlatımı: [zamanlama rehberi](../rehberler/zamanlama/index.md).

## Tick çevirme

| Süre | Tick | Süre | Tick |
| --- | --- | --- | --- |
| 1 tick | 50 ms | 30 saniye | 600 |
| Yarım saniye | 10 | 1 dakika | 1200 |
| 1 saniye | 20 | 5 dakika | 6000 |
| 5 saniye | 100 | 1 saat | 72000 |
| 10 saniye | 200 | Bir oyun günü | 24000 |

Sunucu yavaşlarsa tick uzar: 20 tick gerçekte bir saniyeden uzun sürebilir.

## scheduleScript biçimleri

| Yazım | Ne çağrılır |
| --- | --- |
| `c.scheduleScript(20, function (ctx) { ... })` | Verilen fonksiyon. Yerel değişkenleri görür; `ctx` yeni olay nesnesidir. |
| `c.scheduleScript("adim", 20)` | Aynı scriptteki `adim(c)`. Veri `c.setValue` ile taşınır. |
| `c.scheduleScript("script", "adim", 20)` | Başka scriptin fonksiyonu. |
| `c.scheduleScript(20)` | Şu an çalışan fonksiyon, yeniden. |

Zamanlanmış bir fonksiyonun içinden yazılan n, n + 1 tick bekler: döngüde her tick için `0`, saniyede bir için `19` yaz ([nedeni](../rehberler/zamanlama/dongu-kurma.md)).

`c.setValue` çağrısı `scheduleScript` çağrısından önce yapılır; sonra yazılan değer zamanlanan çağrıya ulaşmaz ([hata avı H4](../calismalar/hata-avi/deger-sirasi.md)).

## Hangi saat

| İhtiyaç | Kullanılacak | Neden |
| --- | --- | --- |
| "3 saniye sonra şunu yap" | `c.scheduleScript` | İşi sunucu zamanlar, kod beklemez. |
| "Son kullanımdan beri 30 saniye geçti mi" | `Date.now()` değerini state'e yaz | Sunucu kapanıp açılsa da doğru kalır. |
| "Bu dünya kaç tick'tir açık" | `c.getWorld().getTotalTime()` | Sunucu kapalıyken ilerlemez. |
| "Oyunda saat kaç" | `c.getWorld().getTime()` | `/time set` ile değişir; süre ölçmek için kullanma. |
