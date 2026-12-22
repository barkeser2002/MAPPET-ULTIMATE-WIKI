# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](require.md) · [sonraki](require-3.md)

Kurallar:

| Konu | Davranış (koddan) |
|---|---|
| Modül başına bir kez çalışır | Aynı script başlatılırken `require` önbelleğe alınır, ikinci çağrı aynı `exports` nesnesini döner. |
| Önbellek kapsamı | Her script başlatılmasında yeni JS motoru kurulur ve modüller o motorda yeniden çalışır. Modül değeri scriptler arasında paylaşılmaz. |
| Dışa aktarma | Modül fabrikası `function (module, exports, require)` biçiminde sarılır. `exports` yalnız başlangıç nesnesidir; `exports = ...` ataması dışa aktarmaz, `module.exports = ...` dışa aktarır. |
| Çalışma zamanı | `require` yalnız önceden toplanmış modülleri çalıştırır; dosya okumaz. Adı değişkenle üretirsen (`require(ad)`) "not found" hatası alırsın. |

| Konu | Davranış (koddan) |
|---|---|
| Eksik modül | Dosya yoksa ya da `.js` değilse `require` hatası verir: `require: module '...' not found. ...` |
| Hata | Modül çalışırken hata olursa önbellek temizlenir ve hata yeniden fırlatılır. |

## Script API

Bu bölümde yeni bir `c.` ya da `mappet.` metodu yoktur. `require` JavaScript'in genel fonksiyonudur (Mappet ön eki `__mappet_define` yalnız içeride kullanılır).

### `require(String id)` — genel fonksiyon (JS)

- `id`: modül adı; yalnız metin sabiti olarak yazılmalıdır. Kök dizine göre göreli yol kabul eder; `..` kabul edilmez, nokta içeren adlar reddedilir (`ScriptModules.key`).
- Dönüş: modülün `module.exports` değeri.
- Ad 128 karakterden uzunsa, boş segment içeriyorsa ya da `. \ : * ? " < > |` karakterlerinden birini içeriyorsa modül sayılmaz.

```js
var sabit = require('lib/sabitler');
var yardim = require('./lib/yardim.js');
```
