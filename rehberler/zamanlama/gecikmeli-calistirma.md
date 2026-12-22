# Rehber: Gecikmeli çalıştırma: scheduleScript

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](gecikmeli-calistirma-2.md)

`c.scheduleScript` bir fonksiyonu belirli tick sonra çalıştırır. 20 tick bir saniyedir.

```javascript
// 1) Fonksiyon adıyla: aynı scriptteki "geriAl" 40 tick sonra
c.scheduleScript("geriAl", 40);

// 2) İsimsiz fonksiyonla: değişkenler kapanışla taşınır
c.scheduleScript(200, function (ctx)
{
    coz(ctx, hedefAdi);
});

// 3) Yalnızca süre: şu an çalışan fonksiyon yeniden çağrılır
c.scheduleScript(1);

// 4) Başka script: "kalkan" scriptindeki "kalkanTick"
c.scheduleScript("kalkan", "kalkanTick", 1);
```

Süre nereden sayılır: tetikleyiciden çağrılırsa n tick, zamanlanmış bir fonksiyonun içinden çağrılırsa n + 1 tick sonra çalışır. Tek seferlik gecikmede fark önemsizdir; [döngüde](dongu-kurma.md) hızı değiştirir.

Hangisi ne zaman:

- İsimsiz fonksiyon en rahat olanıdır: `oyuncu`, `tick`, `morph` gibi yerel değişkenleri doğrudan kullanır. Arşivdeki yeni scriptlerin çoğu bunu kullanır.
- Fonksiyon adıyla çağrıda veri `c.setValue` ile taşınır. Script yeniden yüklense bile çalışır.
- Yalnızca süre veren biçim `main` fonksiyonunu döngüye çevirir; elle mi yoksa döngüden mi çağrıldığını ayırt etmek gerekir. `AbyssalGlitchDalga.js` bunun için state'e `glitch_devam` bayrağı yazar.

Değerlerin taşınması: zamanlama anında olay bağlamının kopyası alınır (Mappet kaynağında `context.copy()`). Yani `c.setValue` çağrısını `scheduleScript` çağrısından önce yapmalısın; sonra yazılan değer zamanlanan çağrıya ulaşmaz.

```javascript
c.setValue("blocksToRestore", blocks);
c.setValue("currentRestoreY", minY);
c.scheduleScript("restoreLayerStep", 40);   // değerler artık kopyada
```
