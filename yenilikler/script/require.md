# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](require-2.md)

JavaScript scriptleri başka `.js` scriptlerini `require('ad')` ile modül olarak yükler. Harita yapımcısı ortak yardımcı kodu tek bir scripte yazıp birden çok scriptten kullanabilir. Sunucu sahibi bu özelliği `scripts.allow_require` ile kapatabilir.

## Nasıl kullanılır

1. Modül olacak scripti scripts klasörüne `.js` olarak kaydet (ör. `lib/util.js`). Yalnız `.js` scriptleri modül olabilir. Panelde bu scriptin **Benzersiz** seçeneğini kapat: açık kalırsa sunucu açılışında ve `/mp script reload *` sonrasında modül tek başına da başlatılır, `module` tanımlı olmadığı için konsola hata yazılır.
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
