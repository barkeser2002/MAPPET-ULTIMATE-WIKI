# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](require-2.md)

JavaScript scriptleri başka `.js` scriptlerini `require('ad')` ile modül olarak yükler. Harita yapımcısı ortak yardımcı kodu tek bir scripte yazıp birden çok scriptten kullanabilir. Sunucu sahibi bu özelliği `scripts.allow_require` ile kapatabilir.

## Nasıl kullanılır

1. Modül olacak scripti scripts klasörüne `.js` olarak kaydet (ör. `lib/util.js`). Yalnız `.js` scriptleri modül olabilir.
2. Kullanan scriptte adı metin sabiti olarak yaz: `require('lib/util')` veya `require("lib/util")`.
3. Ad, scripts klasörünün kökünden alınan script kimliğidir. Şu üçü aynı modüldür: `lib/util`, `lib/util.js`, `./lib/util.js`.
4. Modül `module.exports` ya da `exports` ile değer dışa aktarır. Kullanan script `require` dönüşünü değişken olarak tutar.

```js
// lib/util.js
function topla(a, b) { return a + b; }
module.exports = { topla: topla };
```

```js
// ana script
function main(c) {
    var util = require('lib/util');
    c.getPlayer().send('Toplam: ' + util.topla(2, 3));
}
```

Kurallar:

| Konu | Davranış (koddan) |
|---|---|
| Modül başına bir kez çalışır | Aynı script başlatılırken `require` önbelleğe alınır, ikinci çağrı aynı `exports` nesnesini döner. |
| Önbellek kapsamı | Her script başlatılmasında yeni JS motoru kurulur ve modüller o motorda yeniden çalışır. Modül değeri scriptler arasında paylaşılmaz. |
| Dışa aktarma | Modül fabrikası `function (module, exports, require)` biçiminde sarılır. `exports` yalnız başlangıç nesnesidir; `exports = ...` ataması dışa aktarmaz, `module.exports = ...` dışa aktarır. |
| Çalışma zamanı | `require` yalnız önceden toplanmış modülleri çalıştırır; dosya okumaz. Adı değişkenle üretirsen (`require(ad)`) "not found" hatası alırsın. |
